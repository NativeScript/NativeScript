/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Network.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/WebKit" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSHTTPCookie, NSHTTPURLResponse, NSLocale, NSProgress, NSProgressReporting, NSSecureCoding, NSSet, NSURL, NSURLAuthenticationChallenge, NSURLCredential, NSURLRequest, NSURLResponse, NSURLSessionAuthChallengeDisposition, NSUUID } from "ns:native/ios/Foundation";
import { OS_nw_proxy_config } from "ns:native/ios/Network";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIColor, UIContextMenuConfiguration, UIContextMenuInteractionCommitAnimating, UIConversationContext, UIEdgeInsets, UIEditMenuInteractionAnimating, UIEventButtonMask, UIFindInteraction, UIImage, UIInputSuggestion, UIKeyCommand, UIKeyModifierFlags, UIMenuElement, UIPreviewActionItem, UIScrollView, UITraitCollection, UIView, UIViewController, UIWritingToolsBehavior } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Network";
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
export var NSReadAccessURLDocumentOption: string;

/**
 * @since 10.0
 */
export const enum WKAudiovisualMediaTypes {

	None = 0,

	Audio = 1,

	Video = 2,

	All = -1
}

/**
 * @since 8.0
 */
export class WKBackForwardList extends NSObject {

	readonly backItem: WKBackForwardListItem | null;

	readonly backList: NSArray<WKBackForwardListItem>;

	readonly currentItem: WKBackForwardListItem | null;

	readonly forwardItem: WKBackForwardListItem | null;

	readonly forwardList: NSArray<WKBackForwardListItem>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKBackForwardList.Initializers>);

	itemAtIndex(index: number): WKBackForwardListItem | null;
}

export namespace WKBackForwardList {
	/** The initializer token objects WKBackForwardList answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class WKBackForwardListItem extends NSObject {

	readonly URL: NSURL;

	readonly initialURL: NSURL;

	readonly title: string | null;
}

export namespace WKBackForwardListItem {
	/** The initializer token objects WKBackForwardListItem answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum WKContentMode {

	Recommended = 0,

	Mobile = 1,

	Desktop = 2
}

/**
 * @since 11.0
 */
export class WKContentRuleList extends NSObject {

	readonly identifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKContentRuleList.Initializers>);
}

export namespace WKContentRuleList {
	/** The initializer token objects WKContentRuleList answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class WKContentRuleListStore extends NSObject {

	static defaultStore(): WKContentRuleListStore;

	static storeWithURL(url: NSURL): WKContentRuleListStore;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKContentRuleListStore.Initializers>);

	compileContentRuleListForIdentifierEncodedContentRuleListCompletionHandler(identifier: string, encodedContentRuleList: string, completionHandler: (p1: WKContentRuleList, p2: NSError) => void): void;

	getAvailableContentRuleListIdentifiers(completionHandler: (p1: NSArray<string>) => void): void;

	lookUpContentRuleListForIdentifierCompletionHandler(identifier: string, completionHandler: (p1: WKContentRuleList, p2: NSError) => void): void;

	removeContentRuleListForIdentifierCompletionHandler(identifier: string, completionHandler: (p1: NSError) => void): void;
}

export namespace WKContentRuleListStore {
	/** The initializer token objects WKContentRuleListStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class WKContentWorld extends NSObject {

	/**
	 * @since 27.0
	 */
	static worldWithConfiguration(configuration: WKContentWorldConfiguration): WKContentWorld;

	static worldWithName(name: string): WKContentWorld;

	readonly name: string | null;

	static readonly defaultClientWorld: WKContentWorld;

	static readonly pageWorld: WKContentWorld;
}

export namespace WKContentWorld {
	/** The initializer token objects WKContentWorld answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class WKContentWorldConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	allowAccessingClosedShadowRoots: boolean;

	autofillScriptingEnabled: boolean;

	elementUserInfoEnabled: boolean;

	inspectable: boolean;

	jsHandleCreationEnabled: boolean;

	legacyBuiltinOverridesEnabled: boolean;

	nodeSnapshotCreationEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKContentWorldConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace WKContentWorldConfiguration {
	/** The initializer token objects WKContentWorldConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class WKContextMenuElementInfo extends NSObject {

	readonly linkURL: NSURL | null;
}

export namespace WKContextMenuElementInfo {
	/** The initializer token objects WKContextMenuElementInfo answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export const enum WKCookiePolicy {

	Allow = 0,

	Disallow = 1
}

/**
 * @since 27.0
 */
export class WKDOMNodeSnapshot extends NSObject {
}

export namespace WKDOMNodeSnapshot {
	/** The initializer token objects WKDOMNodeSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum WKDataDetectorTypes {

	None = 0,

	PhoneNumber = 1,

	Link = 2,

	Address = 4,

	CalendarEvent = 8,

	TrackingNumber = 16,

	FlightNumber = 32,

	LookupSuggestion = 64,

	All = -1,

	SpotlightSuggestion = 64
}

/**
 * @since 16.0
 */
export const enum WKDialogResult {

	ShowDefault = 1,

	AskAgain = 2,

	Handled = 3
}

/**
 * @since 14.5
 */
export class WKDownload extends NSObject implements NSProgressReporting {

	delegate: WKDownloadDelegate | null;

	readonly originalRequest: NSURLRequest | null;

	/**
	 * @since 18.2
	 */
	readonly originatingFrame: WKFrameInfo;

	/**
	 * @since 18.2
	 */
	readonly userInitiated: boolean;

	readonly webView: WKWebView | null;

	readonly progress: NSProgress; // inherited from NSProgressReporting

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKDownload.Initializers>);

	cancel(completionHandler: (p1: NSData | null) => void | null): void;
}

export namespace WKDownload {
	/** The initializer token objects WKDownload answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface WKDownloadDelegate extends NSObjectProtocol {

	downloadDecideDestinationUsingResponseSuggestedFilenameCompletionHandler(download: WKDownload, response: NSURLResponse, suggestedFilename: string, completionHandler: (p1: NSURL | null) => void): void;

	/**
	 * @since 18.2
	 */
	downloadDecidePlaceholderPolicy?(download: WKDownload, completionHandler: (p1: WKDownloadPlaceholderPolicy, p2: NSURL | null) => void): void;

	downloadDidFailWithErrorResumeData?(download: WKDownload, error: NSError, resumeData: NSData | null): void;

	downloadDidFinish?(download: WKDownload): void;

	downloadDidReceiveAuthenticationChallengeCompletionHandler?(download: WKDownload, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;

	/**
	 * @since 18.2
	 */
	downloadDidReceiveFinalURL?(download: WKDownload, url: NSURL): void;

	/**
	 * @since 18.2
	 */
	downloadDidReceivePlaceholderURLCompletionHandler?(download: WKDownload, url: NSURL, completionHandler: () => void): void;

	downloadWillPerformHTTPRedirectionNewRequestDecisionHandler?(download: WKDownload, response: NSHTTPURLResponse, request: NSURLRequest, decisionHandler: (p1: WKDownloadRedirectPolicy) => void): void;
}
export var WKDownloadDelegate: {

	prototype: WKDownloadDelegate;
};

/**
 * @since 18.2
 */
export const enum WKDownloadPlaceholderPolicy {

	Disable = 0,

	Enable = 1
}

/**
 * @since 14.5
 */
export const enum WKDownloadRedirectPolicy {

	Cancel = 0,

	Allow = 1
}

/**
 * @since 8.0
 */
export const enum WKErrorCode {

	Unknown = 1,

	WebContentProcessTerminated = 2,

	WebViewInvalidated = 3,

	JavaScriptExceptionOccurred = 4,

	JavaScriptResultTypeIsUnsupported = 5,

	ContentRuleListStoreCompileFailed = 6,

	ContentRuleListStoreLookUpFailed = 7,

	ContentRuleListStoreRemoveFailed = 8,

	ContentRuleListStoreVersionMismatch = 9,

	AttributedStringContentFailedToLoad = 10,

	AttributedStringContentLoadTimedOut = 11,

	JavaScriptInvalidFrameTarget = 12,

	NavigationAppBoundDomain = 13,

	JavaScriptAppBoundDomain = 14,

	DuplicateCredential = 15,

	MalformedCredential = 16,

	CredentialNotFound = 17
}

/**
 * @since 8.0
 */
export var WKErrorDomain: string;

/**
 * @since 13.4
 */
export class WKFindConfiguration extends NSObject implements NSCopying {

	backwards: boolean;

	caseSensitive: boolean;

	wraps: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKFindConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKFindConfiguration {
	/** The initializer token objects WKFindConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.4
 */
export class WKFindResult extends NSObject implements NSCopying {

	readonly matchFound: boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKFindResult {
	/** The initializer token objects WKFindResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class WKFormInfo extends NSObject {

	readonly formValues: NSDictionary<string, string>;

	readonly httpMethod: string;

	readonly sourceFrame: WKFrameInfo;

	readonly submissionURL: NSURL;

	readonly targetFrame: WKFrameInfo;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKFormInfo.Initializers>);
}

export namespace WKFormInfo {
	/** The initializer token objects WKFormInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class WKFrameInfo extends NSObject implements NSCopying {

	readonly mainFrame: boolean;

	readonly request: NSURLRequest;

	/**
	 * @since 9.0
	 */
	readonly securityOrigin: WKSecurityOrigin;

	/**
	 * @since 11.0
	 */
	readonly webView: WKWebView | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKFrameInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKFrameInfo {
	/** The initializer token objects WKFrameInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum WKFullscreenState {

	NotInFullscreen = 0,

	EnteringFullscreen = 1,

	InFullscreen = 2,

	ExitingFullscreen = 3
}

/**
 * @since 11.0
 */
export class WKHTTPCookieStore extends NSObject {

	addObserver(observer: WKHTTPCookieStoreObserver): void;

	deleteCookieCompletionHandler(cookie: NSHTTPCookie, completionHandler: () => void | null): void;

	getAllCookies(completionHandler: (p1: NSArray<NSHTTPCookie>) => void): void;

	/**
	 * @since 17.0
	 */
	getCookiePolicy(completionHandler: (p1: WKCookiePolicy) => void): void;

	/**
	 * @since 27.0
	 */
	getCookiesForURLCompletionHandler(url: NSURL, completionHandler: (p1: NSArray<NSHTTPCookie>) => void): void;

	removeObserver(observer: WKHTTPCookieStoreObserver): void;

	setCookieCompletionHandler(cookie: NSHTTPCookie, completionHandler: () => void | null): void;

	/**
	 * @since 17.0
	 */
	setCookiePolicyCompletionHandler(policy: WKCookiePolicy, completionHandler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	setCookiesCompletionHandler(cookies: NSArray<NSHTTPCookie> | NSHTTPCookie[], completionHandler: () => void | null): void;
}

export namespace WKHTTPCookieStore {
	/** The initializer token objects WKHTTPCookieStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export interface WKHTTPCookieStoreObserver extends NSObjectProtocol {

	cookiesDidChangeInCookieStore?(cookieStore: WKHTTPCookieStore): void;
}
export var WKHTTPCookieStoreObserver: {

	prototype: WKHTTPCookieStoreObserver;
};

/**
 * @since 17.0
 */
export const enum WKInactiveSchedulingPolicy {

	Suspend = 0,

	Throttle = 1,

	None = 2
}

/**
 * @since 27.0
 */
export class WKJSHandle extends NSObject implements NSCopying {

	readonly contentWorld: WKContentWorld | null;

	readonly sourceFrame: WKFrameInfo;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	getWindowProxyFrameWithCompletionHandler(completionHandler: (p1: WKFrameInfo | null) => void): void;
}

export namespace WKJSHandle {
	/** The initializer token objects WKJSHandle answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export const enum WKMediaCaptureState {

	None = 0,

	Active = 1,

	Muted = 2
}

/**
 * @since 15.0
 */
export const enum WKMediaCaptureType {

	Camera = 0,

	Microphone = 1,

	CameraAndMicrophone = 2
}

/**
 * @since 14.5
 */
export const enum WKMediaPlaybackState {

	None = 0,

	Playing = 1,

	Paused = 2,

	Suspended = 3
}

/**
 * @since 8.0
 */
export class WKNavigation extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly effectiveContentMode: WKContentMode;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKNavigation.Initializers>);
}

export namespace WKNavigation {
	/** The initializer token objects WKNavigation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class WKNavigationAction extends NSObject {

	/**
	 * @since 18.4
	 */
	readonly buttonNumber: UIEventButtonMask;

	/**
	 * @since 26.0
	 */
	readonly isContentRuleListRedirect: boolean;

	/**
	 * @since 27.0
	 */
	readonly mainFrameNavigation: WKNavigation | null;

	/**
	 * @since 18.4
	 */
	readonly modifierFlags: UIKeyModifierFlags;

	readonly navigationType: WKNavigationType;

	readonly request: NSURLRequest;

	/**
	 * @since 14.5
	 */
	readonly shouldPerformDownload: boolean;

	readonly sourceFrame: WKFrameInfo;

	readonly targetFrame: WKFrameInfo | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKNavigationAction.Initializers>);
}

export namespace WKNavigationAction {
	/** The initializer token objects WKNavigationAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum WKNavigationActionPolicy {

	Cancel = 0,

	Allow = 1,

	Download = 2
}

export interface WKNavigationDelegate extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	webViewAuthenticationChallengeShouldAllowDeprecatedTLS?(webView: WKWebView, challenge: NSURLAuthenticationChallenge, decisionHandler: (p1: boolean) => void): void;

	webViewDecidePolicyForNavigationActionDecisionHandler?(webView: WKWebView, navigationAction: WKNavigationAction, decisionHandler: (p1: WKNavigationActionPolicy) => void): void;

	/**
	 * @since 13.0
	 */
	webViewDecidePolicyForNavigationActionPreferencesDecisionHandler?(webView: WKWebView, navigationAction: WKNavigationAction, preferences: WKWebpagePreferences, decisionHandler: (p1: WKNavigationActionPolicy, p2: WKWebpagePreferences) => void): void;

	webViewDecidePolicyForNavigationResponseDecisionHandler?(webView: WKWebView, navigationResponse: WKNavigationResponse, decisionHandler: (p1: WKNavigationResponsePolicy) => void): void;

	webViewDidCommitNavigation?(webView: WKWebView, navigation: WKNavigation): void;

	webViewDidFailNavigationWithError?(webView: WKWebView, navigation: WKNavigation, error: NSError): void;

	webViewDidFailProvisionalNavigationWithError?(webView: WKWebView, navigation: WKNavigation, error: NSError): void;

	webViewDidFinishNavigation?(webView: WKWebView, navigation: WKNavigation): void;

	webViewDidReceiveAuthenticationChallengeCompletionHandler?(webView: WKWebView, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;

	webViewDidReceiveServerRedirectForProvisionalNavigation?(webView: WKWebView, navigation: WKNavigation): void;

	webViewDidStartProvisionalNavigation?(webView: WKWebView, navigation: WKNavigation): void;

	/**
	 * @since 14.5
	 */
	webViewNavigationActionDidBecomeDownload?(webView: WKWebView, navigationAction: WKNavigationAction, download: WKDownload): void;

	/**
	 * @since 14.5
	 */
	webViewNavigationResponseDidBecomeDownload?(webView: WKWebView, navigationResponse: WKNavigationResponse, download: WKDownload): void;

	/**
	 * @since 26.0
	 */
	webViewShouldGoToBackForwardListItemWillUseInstantBackCompletionHandler?(webView: WKWebView, backForwardListItem: WKBackForwardListItem, willUseInstantBack: boolean, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 9.0
	 */
	webViewWebContentProcessDidTerminate?(webView: WKWebView): void;

	/**
	 * @since 27.0
	 */
	webViewWillSubmitFormSubmissionHandler?(webView: WKWebView, formInfo: WKFormInfo, submissionHandler: () => void): void;
}
export var WKNavigationDelegate: {

	prototype: WKNavigationDelegate;
};

/**
 * @since 8.0
 */
export class WKNavigationResponse extends NSObject {

	readonly canShowMIMEType: boolean;

	readonly forMainFrame: boolean;

	/**
	 * @since 27.0
	 */
	readonly mainFrameNavigation: WKNavigation | null;

	readonly response: NSURLResponse;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKNavigationResponse.Initializers>);
}

export namespace WKNavigationResponse {
	/** The initializer token objects WKNavigationResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum WKNavigationResponsePolicy {

	Cancel = 0,

	Allow = 1,

	Download = 2
}

/**
 * @since 8.0
 */
export const enum WKNavigationType {

	LinkActivated = 0,

	FormSubmitted = 1,

	BackForward = 2,

	Reload = 3,

	FormResubmitted = 4,

	Other = -1
}

/**
 * @since 18.4
 */
export class WKOpenPanelParameters extends NSObject {

	/**
	 * @since 18.4
	 */
	readonly allowsDirectories: boolean;

	readonly allowsMultipleSelection: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKOpenPanelParameters.Initializers>);
}

export namespace WKOpenPanelParameters {
	/** The initializer token objects WKOpenPanelParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.4
 */
export class WKPDFConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 17.0
	 */
	allowTransparentBackground: boolean;

	rect: CGRect;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKPDFConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKPDFConfiguration {
	/** The initializer token objects WKPDFConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum WKPermissionDecision {

	Prompt = 0,

	Grant = 1,

	Deny = 2
}

/**
 * @since 8.0
 */
export class WKPreferences extends NSObject implements NSSecureCoding {

	/**
	 * @since 15.4
	 */
	elementFullscreenEnabled: boolean;

	/**
	 * @since 13.0
	 */
	fraudulentWebsiteWarningEnabled: boolean;

	/**
	 * @since 17.0
	 */
	inactiveSchedulingPolicy: WKInactiveSchedulingPolicy;

	javaScriptCanOpenWindowsAutomatically: boolean;

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	javaScriptEnabled: boolean;

	minimumFontSize: number;

	/**
	 * @since 16.4
	 */
	shouldPrintBackgrounds: boolean;

	/**
	 * @since 15.4
	 */
	siteSpecificQuirksModeEnabled: boolean;

	/**
	 * @since 14.5
	 */
	textInteractionEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKPreferences.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace WKPreferences {
	/** The initializer token objects WKPreferences answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface WKPreviewActionItem extends UIPreviewActionItem {

	identifier: string;
}
export var WKPreviewActionItem: {

	prototype: WKPreviewActionItem;
};

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var WKPreviewActionItemIdentifierAddToReadingList: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var WKPreviewActionItemIdentifierCopy: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var WKPreviewActionItemIdentifierOpen: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var WKPreviewActionItemIdentifierShare: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export class WKPreviewElementInfo extends NSObject implements NSCopying {

	readonly linkURL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKPreviewElementInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKPreviewElementInfo {
	/** The initializer token objects WKPreviewElementInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 * @deprecated 15.0
 */
export class WKProcessPool extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKProcessPool.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace WKProcessPool {
	/** The initializer token objects WKProcessPool answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class WKScriptMessage extends NSObject {

	readonly body: any;

	readonly frameInfo: WKFrameInfo;

	readonly name: string;

	readonly webView: WKWebView | null;

	/**
	 * @since 14.0
	 */
	readonly world: WKContentWorld;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKScriptMessage.Initializers>);
}

export namespace WKScriptMessage {
	/** The initializer token objects WKScriptMessage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface WKScriptMessageHandler extends NSObjectProtocol {

	userContentControllerDidReceiveScriptMessage(userContentController: WKUserContentController, message: WKScriptMessage): void;
}
export var WKScriptMessageHandler: {

	prototype: WKScriptMessageHandler;
};

export interface WKScriptMessageHandlerWithReply extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	userContentControllerDidReceiveScriptMessageReplyHandler(userContentController: WKUserContentController, message: WKScriptMessage, replyHandler: (p1: any | null, p2: string | null) => void): void;
}
export var WKScriptMessageHandlerWithReply: {

	prototype: WKScriptMessageHandlerWithReply;
};

/**
 * @since 9.0
 */
export class WKSecurityOrigin extends NSObject {

	readonly host: string;

	readonly port: number;

	readonly protocol: string;
}

export namespace WKSecurityOrigin {
	/** The initializer token objects WKSecurityOrigin answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.4
 */
export const enum WKSecurityRestrictionMode {

	None = 0,

	MaximizeCompatibility = 1,

	Lockdown = 2
}

/**
 * @since 8.0
 * @deprecated 11.0
 */
export const enum WKSelectionGranularity {

	Dynamic = 0,

	Character = 1
}

/**
 * @since 11.0
 */
export class WKSnapshotConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 13.0
	 */
	afterScreenUpdates: boolean;

	rect: CGRect;

	snapshotWidth: number | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKSnapshotConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace WKSnapshotConfiguration {
	/** The initializer token objects WKSnapshotConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface WKUIDelegate extends NSObjectProtocol {

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	webViewCommitPreviewingViewController?(webView: WKWebView, previewingViewController: UIViewController): void;

	/**
	 * @since 13.0
	 */
	webViewContextMenuConfigurationForElementCompletionHandler?(webView: WKWebView, elementInfo: WKContextMenuElementInfo, completionHandler: (p1: UIContextMenuConfiguration | null) => void): void;

	/**
	 * @since 13.0
	 */
	webViewContextMenuDidEndForElement?(webView: WKWebView, elementInfo: WKContextMenuElementInfo): void;

	/**
	 * @since 13.0
	 */
	webViewContextMenuForElementWillCommitWithAnimator?(webView: WKWebView, elementInfo: WKContextMenuElementInfo, animator: UIContextMenuInteractionCommitAnimating): void;

	/**
	 * @since 13.0
	 */
	webViewContextMenuWillPresentForElement?(webView: WKWebView, elementInfo: WKContextMenuElementInfo): void;

	webViewCreateWebViewWithConfigurationForNavigationActionWindowFeatures?(webView: WKWebView, configuration: WKWebViewConfiguration, navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures): WKWebView | null;

	/**
	 * @since 9.0
	 */
	webViewDidClose?(webView: WKWebView): void;

	/**
	 * @since 26.0
	 */
	webViewInsertInputSuggestion?(webView: WKWebView, inputSuggestion: UIInputSuggestion): void;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	webViewPreviewingViewControllerForElementDefaultActions?(webView: WKWebView, elementInfo: WKPreviewElementInfo, previewActions: NSArray<WKPreviewActionItem> | WKPreviewActionItem[]): UIViewController | null;

	/**
	 * @since 15.0
	 */
	webViewRequestDeviceOrientationAndMotionPermissionForOriginInitiatedByFrameDecisionHandler?(webView: WKWebView, origin: WKSecurityOrigin, frame: WKFrameInfo, decisionHandler: (p1: WKPermissionDecision) => void): void;

	/**
	 * @since 27.0
	 */
	webViewRequestGeolocationPermissionForOriginInitiatedByFrameDecisionHandler?(webView: WKWebView, origin: WKSecurityOrigin, frame: WKFrameInfo, decisionHandler: (p1: WKPermissionDecision) => void): void;

	/**
	 * @since 15.0
	 */
	webViewRequestMediaCapturePermissionForOriginInitiatedByFrameTypeDecisionHandler?(webView: WKWebView, origin: WKSecurityOrigin, frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: (p1: WKPermissionDecision) => void): void;

	webViewRunJavaScriptAlertPanelWithMessageInitiatedByFrameCompletionHandler?(webView: WKWebView, message: string, frame: WKFrameInfo, completionHandler: () => void): void;

	webViewRunJavaScriptConfirmPanelWithMessageInitiatedByFrameCompletionHandler?(webView: WKWebView, message: string, frame: WKFrameInfo, completionHandler: (p1: boolean) => void): void;

	webViewRunJavaScriptTextInputPanelWithPromptDefaultTextInitiatedByFrameCompletionHandler?(webView: WKWebView, prompt: string, defaultText: string | null, frame: WKFrameInfo, completionHandler: (p1: string | null) => void): void;

	/**
	 * @since 18.4
	 */
	webViewRunOpenPanelWithParametersInitiatedByFrameCompletionHandler?(webView: WKWebView, parameters: WKOpenPanelParameters, frame: WKFrameInfo, completionHandler: (p1: NSArray<NSURL> | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	webViewShouldPreviewElement?(webView: WKWebView, elementInfo: WKPreviewElementInfo): boolean;

	/**
	 * @since 16.0
	 */
	webViewShowLockdownModeFirstUseMessageCompletionHandler?(webView: WKWebView, message: string, completionHandler: (p1: WKDialogResult) => void): void;

	/**
	 * @since 16.4
	 */
	webViewWillDismissEditMenuWithAnimator?(webView: WKWebView, animator: UIEditMenuInteractionAnimating): void;

	/**
	 * @since 16.4
	 */
	webViewWillPresentEditMenuWithAnimator?(webView: WKWebView, animator: UIEditMenuInteractionAnimating): void;
}
export var WKUIDelegate: {

	prototype: WKUIDelegate;
};

/**
 * @since 11.0
 */
export interface WKURLSchemeHandler extends NSObjectProtocol {

	webViewStartURLSchemeTask(webView: WKWebView, urlSchemeTask: WKURLSchemeTask): void;

	webViewStopURLSchemeTask(webView: WKWebView, urlSchemeTask: WKURLSchemeTask): void;
}
export var WKURLSchemeHandler: {

	prototype: WKURLSchemeHandler;
};

/**
 * @since 11.0
 */
export interface WKURLSchemeTask extends NSObjectProtocol {

	request: NSURLRequest;

	didFailWithError(error: NSError): void;

	didFinish(): void;

	didReceiveData(data: NSData): void;

	didReceiveResponse(response: NSURLResponse): void;
}
export var WKURLSchemeTask: {

	prototype: WKURLSchemeTask;
};

/**
 * @since 8.0
 */
export class WKUserContentController extends NSObject implements NSSecureCoding {

	readonly userScripts: NSArray<WKUserScript>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKUserContentController.Initializers>);

	/**
	 * @since 27.0
	 */
	addBufferNameContentWorld(buffer: NSData, name: string, world: WKContentWorld): void;

	/**
	 * @since 11.0
	 */
	addContentRuleList(contentRuleList: WKContentRuleList): void;

	/**
	 * @since 14.0
	 */
	addScriptMessageHandlerContentWorldName(scriptMessageHandler: WKScriptMessageHandler, world: WKContentWorld, name: string): void;

	addScriptMessageHandlerName(scriptMessageHandler: WKScriptMessageHandler, name: string): void;

	/**
	 * @since 14.0
	 */
	addScriptMessageHandlerWithReplyContentWorldName(scriptMessageHandlerWithReply: WKScriptMessageHandlerWithReply, contentWorld: WKContentWorld, name: string): void;

	addUserScript(userScript: WKUserScript): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	removeAllContentRuleLists(): void;

	/**
	 * @since 14.0
	 */
	removeAllScriptMessageHandlers(): void;

	/**
	 * @since 14.0
	 */
	removeAllScriptMessageHandlersFromContentWorld(contentWorld: WKContentWorld): void;

	removeAllUserScripts(): void;

	/**
	 * @since 27.0
	 */
	removeBufferWithNameContentWorld(name: string, world: WKContentWorld): void;

	/**
	 * @since 11.0
	 */
	removeContentRuleList(contentRuleList: WKContentRuleList): void;

	removeScriptMessageHandlerForName(name: string): void;

	/**
	 * @since 14.0
	 */
	removeScriptMessageHandlerForNameContentWorld(name: string, contentWorld: WKContentWorld): void;
}

export namespace WKUserContentController {
	/** The initializer token objects WKUserContentController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class WKUserScript extends NSObject implements NSCopying {

	readonly forMainFrameOnly: boolean;

	readonly injectionTime: WKUserScriptInjectionTime;

	readonly source: string;

	constructor(); // inherited from NSObject

	constructor(o: { source: string; injectionTime: WKUserScriptInjectionTime; forMainFrameOnly: boolean; });

	/**
	 * @since 14.0
	 */
	constructor(o: { source: string; injectionTime: WKUserScriptInjectionTime; forMainFrameOnly: boolean; inContentWorld: WKContentWorld; });

	constructor(args: interop.Args<{}, WKUserScript.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithSourceInjectionTimeForMainFrameOnly(source: string, injectionTime: WKUserScriptInjectionTime, forMainFrameOnly: boolean): this;

	/**
	 * @since 14.0
	 */
	initWithSourceInjectionTimeForMainFrameOnlyInContentWorld(source: string, injectionTime: WKUserScriptInjectionTime, forMainFrameOnly: boolean, contentWorld: WKContentWorld): this;
}

export namespace WKUserScript {
	/** The initializer token objects WKUserScript answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { source: string; injectionTime: WKUserScriptInjectionTime; forMainFrameOnly: boolean; } | { source: string; injectionTime: WKUserScriptInjectionTime; forMainFrameOnly: boolean; inContentWorld: WKContentWorld; };
}

/**
 * @since 8.0
 */
export const enum WKUserScriptInjectionTime {

	AtDocumentStart = 0,

	AtDocumentEnd = 1
}

/**
 * @since 18.4
 */
export class WKWebExtension extends NSObject {

	static extensionWithAppExtensionBundleCompletionHandler(appExtensionBundle: NSBundle, completionHandler: (p1: WKWebExtension | null, p2: NSError | null) => void): void;

	static extensionWithResourceBaseURLCompletionHandler(resourceBaseURL: NSURL, completionHandler: (p1: WKWebExtension | null, p2: NSError | null) => void): void;

	readonly allRequestedMatchPatterns: NSSet<WKWebExtensionMatchPattern>;

	readonly defaultLocale: NSLocale | null;

	readonly displayActionLabel: string | null;

	readonly displayDescription: string | null;

	readonly displayName: string | null;

	readonly displayShortName: string | null;

	readonly displayVersion: string | null;

	readonly errors: NSArray<NSError>;

	readonly hasBackgroundContent: boolean;

	readonly hasCommands: boolean;

	readonly hasContentModificationRules: boolean;

	readonly hasInjectedContent: boolean;

	readonly hasOptionsPage: boolean;

	readonly hasOverrideNewTabPage: boolean;

	readonly hasPersistentBackgroundContent: boolean;

	readonly manifest: NSDictionary<string, any>;

	readonly manifestVersion: number;

	readonly optionalPermissionMatchPatterns: NSSet<WKWebExtensionMatchPattern>;

	readonly optionalPermissions: NSSet<string>;

	readonly requestedPermissionMatchPatterns: NSSet<WKWebExtensionMatchPattern>;

	readonly requestedPermissions: NSSet<string>;

	readonly version: string | null;

	actionIconForSize(size: CGSize): UIImage | null;

	iconForSize(size: CGSize): UIImage | null;

	supportsManifestVersion(manifestVersion: number): boolean;
}

export namespace WKWebExtension {
	/** The initializer token objects WKWebExtension answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export class WKWebExtensionAction extends NSObject {

	readonly associatedTab: WKWebExtensionTab | null;

	readonly badgeText: string;

	readonly enabled: boolean;

	hasUnreadBadgeText: boolean;

	inspectionName: string | null;

	readonly label: string;

	readonly menuItems: NSArray<UIMenuElement>;

	readonly popupViewController: UIViewController | null;

	readonly popupWebView: WKWebView | null;

	readonly presentsPopup: boolean;

	readonly webExtensionContext: WKWebExtensionContext | null;

	closePopup(): void;

	iconForSize(size: CGSize): UIImage | null;
}

export namespace WKWebExtensionAction {
	/** The initializer token objects WKWebExtensionAction answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export class WKWebExtensionCommand extends NSObject {

	activationKey: string | null;

	readonly identifier: string;

	readonly keyCommand: UIKeyCommand | null;

	readonly menuItem: UIMenuElement;

	modifierFlags: UIKeyModifierFlags;

	readonly title: string;

	readonly webExtensionContext: WKWebExtensionContext | null;
}

export namespace WKWebExtensionCommand {
	/** The initializer token objects WKWebExtensionCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export class WKWebExtensionContext extends NSObject {

	static contextForExtension(extension: WKWebExtension): WKWebExtensionContext;

	baseURL: NSURL;

	readonly commands: NSArray<WKWebExtensionCommand>;

	readonly currentPermissionMatchPatterns: NSSet<WKWebExtensionMatchPattern>;

	readonly currentPermissions: NSSet<string>;

	deniedPermissionMatchPatterns: NSDictionary<WKWebExtensionMatchPattern, Date>;

	deniedPermissions: NSDictionary<string, Date>;

	readonly errors: NSArray<NSError>;

	readonly focusedWindow: WKWebExtensionWindow | null;

	grantedPermissionMatchPatterns: NSDictionary<WKWebExtensionMatchPattern, Date>;

	grantedPermissions: NSDictionary<string, Date>;

	readonly hasAccessToAllHosts: boolean;

	readonly hasAccessToAllURLs: boolean;

	hasAccessToPrivateData: boolean;

	readonly hasContentModificationRules: boolean;

	readonly hasInjectedContent: boolean;

	hasRequestedOptionalAccessToAllHosts: boolean;

	inspectable: boolean;

	inspectionName: string | null;

	readonly loaded: boolean;

	readonly openTabs: NSSet<WKWebExtensionTab>;

	readonly openWindows: NSArray<WKWebExtensionWindow>;

	readonly optionsPageURL: NSURL | null;

	readonly overrideNewTabPageURL: NSURL | null;

	uniqueIdentifier: string;

	unsupportedAPIs: NSSet<string>;

	readonly webExtension: WKWebExtension;

	readonly webExtensionController: WKWebExtensionController | null;

	readonly webViewConfiguration: WKWebViewConfiguration | null;

	constructor(o: { forExtension: WKWebExtension; });

	constructor(args: interop.Args<{}, WKWebExtensionContext.Initializers>);

	actionForTab(tab: WKWebExtensionTab | null): WKWebExtensionAction | null;

	clearUserGestureInTab(tab: WKWebExtensionTab): void;

	didActivateTabPreviousActiveTab(activatedTab: WKWebExtensionTab, previousTab: WKWebExtensionTab | null): void;

	didChangeTabPropertiesForTab(properties: WKWebExtensionTabChangedProperties, changedTab: WKWebExtensionTab): void;

	didCloseTabWindowIsClosing(closedTab: WKWebExtensionTab, windowIsClosing: boolean): void;

	didCloseWindow(closedWindow: WKWebExtensionWindow): void;

	didDeselectTabs(deselectedTabs: NSArray<WKWebExtensionTab> | WKWebExtensionTab[]): void;

	didFocusWindow(focusedWindow: WKWebExtensionWindow | null): void;

	didMoveTabFromIndexInWindow(movedTab: WKWebExtensionTab, index: number, oldWindow: WKWebExtensionWindow | null): void;

	didOpenTab(newTab: WKWebExtensionTab): void;

	didOpenWindow(newWindow: WKWebExtensionWindow): void;

	didReplaceTabWithTab(oldTab: WKWebExtensionTab, newTab: WKWebExtensionTab): void;

	didSelectTabs(selectedTabs: NSArray<WKWebExtensionTab> | WKWebExtensionTab[]): void;

	hasAccessToURL(url: NSURL): boolean;

	hasAccessToURLInTab(url: NSURL, tab: WKWebExtensionTab | null): boolean;

	hasActiveUserGestureInTab(tab: WKWebExtensionTab): boolean;

	hasInjectedContentForURL(url: NSURL): boolean;

	hasPermission(permission: string): boolean;

	hasPermissionInTab(permission: string, tab: WKWebExtensionTab | null): boolean;

	initForExtension(extension: WKWebExtension): this;

	loadBackgroundContentWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	menuItemsForTab(tab: WKWebExtensionTab): NSArray<UIMenuElement>;

	performActionForTab(tab: WKWebExtensionTab | null): void;

	performCommand(command: WKWebExtensionCommand): void;

	performCommandForKeyCommand(keyCommand: UIKeyCommand): boolean;

	permissionStatusForMatchPattern(pattern: WKWebExtensionMatchPattern): WKWebExtensionContextPermissionStatus;

	permissionStatusForMatchPatternInTab(pattern: WKWebExtensionMatchPattern, tab: WKWebExtensionTab | null): WKWebExtensionContextPermissionStatus;

	permissionStatusForPermission(permission: string): WKWebExtensionContextPermissionStatus;

	permissionStatusForPermissionInTab(permission: string, tab: WKWebExtensionTab | null): WKWebExtensionContextPermissionStatus;

	permissionStatusForURL(url: NSURL): WKWebExtensionContextPermissionStatus;

	permissionStatusForURLInTab(url: NSURL, tab: WKWebExtensionTab | null): WKWebExtensionContextPermissionStatus;

	setPermissionStatusForMatchPattern(status: WKWebExtensionContextPermissionStatus, pattern: WKWebExtensionMatchPattern): void;

	setPermissionStatusForMatchPatternExpirationDate(status: WKWebExtensionContextPermissionStatus, pattern: WKWebExtensionMatchPattern, expirationDate: Date | null): void;

	setPermissionStatusForPermission(status: WKWebExtensionContextPermissionStatus, permission: string): void;

	setPermissionStatusForPermissionExpirationDate(status: WKWebExtensionContextPermissionStatus, permission: string, expirationDate: Date | null): void;

	setPermissionStatusForURL(status: WKWebExtensionContextPermissionStatus, url: NSURL): void;

	setPermissionStatusForURLExpirationDate(status: WKWebExtensionContextPermissionStatus, url: NSURL, expirationDate: Date | null): void;

	userGesturePerformedInTab(tab: WKWebExtensionTab): void;
}

export namespace WKWebExtensionContext {
	/** The initializer token objects WKWebExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = { forExtension: WKWebExtension; };
}

/**
 * @since 18.4
 */
export var WKWebExtensionContextDeniedPermissionMatchPatternsWereRemovedNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextDeniedPermissionsWereRemovedNotification: string;

/**
 * @since 18.4
 */
export const enum WKWebExtensionContextError {

	Unknown = 1,

	AlreadyLoaded = 2,

	NotLoaded = 3,

	BaseURLAlreadyInUse = 4,

	NoBackgroundContent = 5,

	BackgroundContentFailedToLoad = 6
}

/**
 * @since 18.4
 */
export var WKWebExtensionContextErrorDomain: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextErrorsDidUpdateNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextGrantedPermissionMatchPatternsWereRemovedNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextGrantedPermissionsWereRemovedNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextNotificationUserInfoKeyMatchPatterns: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextNotificationUserInfoKeyPermissions: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextPermissionMatchPatternsWereDeniedNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextPermissionMatchPatternsWereGrantedNotification: string;

/**
 * @since 18.4
 */
export const enum WKWebExtensionContextPermissionStatus {

	DeniedExplicitly = -3,

	DeniedImplicitly = -2,

	RequestedImplicitly = -1,

	Unknown = 0,

	RequestedExplicitly = 1,

	GrantedImplicitly = 2,

	GrantedExplicitly = 3
}

/**
 * @since 18.4
 */
export var WKWebExtensionContextPermissionsWereDeniedNotification: string;

/**
 * @since 18.4
 */
export var WKWebExtensionContextPermissionsWereGrantedNotification: string;

/**
 * @since 18.4
 */
export class WKWebExtensionController extends NSObject {

	readonly configuration: WKWebExtensionControllerConfiguration;

	delegate: WKWebExtensionControllerDelegate | null;

	readonly extensionContexts: NSSet<WKWebExtensionContext>;

	readonly extensions: NSSet<WKWebExtension>;

	static readonly allExtensionDataTypes: NSSet<string>;

	constructor(); // inherited from NSObject

	constructor(o: { configuration: WKWebExtensionControllerConfiguration; });

	constructor(args: interop.Args<{}, WKWebExtensionController.Initializers>);

	didActivateTabPreviousActiveTab(activatedTab: WKWebExtensionTab, previousTab: WKWebExtensionTab | null): void;

	didChangeTabPropertiesForTab(properties: WKWebExtensionTabChangedProperties, changedTab: WKWebExtensionTab): void;

	didCloseTabWindowIsClosing(closedTab: WKWebExtensionTab, windowIsClosing: boolean): void;

	didCloseWindow(closedWindow: WKWebExtensionWindow): void;

	didDeselectTabs(deselectedTabs: NSArray<WKWebExtensionTab> | WKWebExtensionTab[]): void;

	didFocusWindow(focusedWindow: WKWebExtensionWindow | null): void;

	didMoveTabFromIndexInWindow(movedTab: WKWebExtensionTab, index: number, oldWindow: WKWebExtensionWindow | null): void;

	didOpenTab(newTab: WKWebExtensionTab): void;

	didOpenWindow(newWindow: WKWebExtensionWindow): void;

	didReplaceTabWithTab(oldTab: WKWebExtensionTab, newTab: WKWebExtensionTab): void;

	didSelectTabs(selectedTabs: NSArray<WKWebExtensionTab> | WKWebExtensionTab[]): void;

	extensionContextForExtension(extension: WKWebExtension): WKWebExtensionContext | null;

	extensionContextForURL(URL: NSURL): WKWebExtensionContext | null;

	fetchDataRecordOfTypesForExtensionContextCompletionHandler(dataTypes: NSSet<string>, extensionContext: WKWebExtensionContext, completionHandler: (p1: WKWebExtensionDataRecord | null) => void): void;

	fetchDataRecordsOfTypesCompletionHandler(dataTypes: NSSet<string>, completionHandler: (p1: NSArray<WKWebExtensionDataRecord>) => void): void;

	initWithConfiguration(configuration: WKWebExtensionControllerConfiguration): this;

	loadExtensionContextError(extensionContext: WKWebExtensionContext, error?: interop.Reference<NSError>): boolean;

	removeDataOfTypesFromDataRecordsCompletionHandler(dataTypes: NSSet<string>, dataRecords: NSArray<WKWebExtensionDataRecord> | WKWebExtensionDataRecord[], completionHandler: () => void): void;

	unloadExtensionContextError(extensionContext: WKWebExtensionContext, error?: interop.Reference<NSError>): boolean;
}

export namespace WKWebExtensionController {
	/** The initializer token objects WKWebExtensionController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { configuration: WKWebExtensionControllerConfiguration; };
}

/**
 * @since 18.4
 */
export class WKWebExtensionControllerConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	static configurationWithIdentifier(identifier: NSUUID): WKWebExtensionControllerConfiguration;

	static defaultConfiguration(): WKWebExtensionControllerConfiguration;

	static nonPersistentConfiguration(): WKWebExtensionControllerConfiguration;

	defaultWebsiteDataStore: WKWebsiteDataStore;

	readonly identifier: NSUUID | null;

	readonly persistent: boolean;

	webViewConfiguration: WKWebViewConfiguration;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKWebExtensionControllerConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace WKWebExtensionControllerConfiguration {
	/** The initializer token objects WKWebExtensionControllerConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.4
 */
export interface WKWebExtensionControllerDelegate extends NSObjectProtocol {

	webExtensionControllerConnectUsingMessagePortForExtensionContextCompletionHandler?(controller: WKWebExtensionController, port: WKWebExtensionMessagePort, extensionContext: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	webExtensionControllerDidUpdateActionForExtensionContext?(controller: WKWebExtensionController, action: WKWebExtensionAction, context: WKWebExtensionContext): void;

	webExtensionControllerFocusedWindowForExtensionContext?(controller: WKWebExtensionController, extensionContext: WKWebExtensionContext): WKWebExtensionWindow | null;

	webExtensionControllerOpenNewTabUsingConfigurationForExtensionContextCompletionHandler?(controller: WKWebExtensionController, configuration: WKWebExtensionTabConfiguration, extensionContext: WKWebExtensionContext, completionHandler: (p1: WKWebExtensionTab, p2: NSError | null) => void): void;

	webExtensionControllerOpenNewWindowUsingConfigurationForExtensionContextCompletionHandler?(controller: WKWebExtensionController, configuration: WKWebExtensionWindowConfiguration, extensionContext: WKWebExtensionContext, completionHandler: (p1: WKWebExtensionWindow, p2: NSError | null) => void): void;

	webExtensionControllerOpenOptionsPageForExtensionContextCompletionHandler?(controller: WKWebExtensionController, extensionContext: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	webExtensionControllerOpenWindowsForExtensionContext?(controller: WKWebExtensionController, extensionContext: WKWebExtensionContext): NSArray<WKWebExtensionWindow>;

	webExtensionControllerPresentPopupForActionForExtensionContextCompletionHandler?(controller: WKWebExtensionController, action: WKWebExtensionAction, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	webExtensionControllerPromptForPermissionMatchPatternsInTabForExtensionContextCompletionHandler?(controller: WKWebExtensionController, matchPatterns: NSSet<WKWebExtensionMatchPattern>, tab: WKWebExtensionTab | null, extensionContext: WKWebExtensionContext, completionHandler: (p1: NSSet<WKWebExtensionMatchPattern>, p2: Date | null) => void): void;

	webExtensionControllerPromptForPermissionToAccessURLsInTabForExtensionContextCompletionHandler?(controller: WKWebExtensionController, urls: NSSet<NSURL>, tab: WKWebExtensionTab | null, extensionContext: WKWebExtensionContext, completionHandler: (p1: NSSet<NSURL>, p2: Date | null) => void): void;

	webExtensionControllerPromptForPermissionsInTabForExtensionContextCompletionHandler?(controller: WKWebExtensionController, permissions: NSSet<string>, tab: WKWebExtensionTab | null, extensionContext: WKWebExtensionContext, completionHandler: (p1: NSSet<string>, p2: Date | null) => void): void;

	webExtensionControllerSendMessageToApplicationWithIdentifierForExtensionContextReplyHandler?(controller: WKWebExtensionController, message: any, applicationIdentifier: string | null, extensionContext: WKWebExtensionContext, replyHandler: (p1: any, p2: NSError | null) => void): void;
}
export var WKWebExtensionControllerDelegate: {

	prototype: WKWebExtensionControllerDelegate;
};

/**
 * @since 18.4
 */
export class WKWebExtensionDataRecord extends NSObject {

	readonly containedDataTypes: NSSet<string>;

	readonly displayName: string;

	readonly errors: NSArray<NSError>;

	readonly totalSizeInBytes: number;

	readonly uniqueIdentifier: string;

	sizeInBytesOfTypes(dataTypes: NSSet<string>): number;
}

export namespace WKWebExtensionDataRecord {
	/** The initializer token objects WKWebExtensionDataRecord answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export const enum WKWebExtensionDataRecordError {

	Unknown = 1,

	LocalStorageFailed = 2,

	SessionStorageFailed = 3,

	SynchronizedStorageFailed = 4
}

/**
 * @since 18.4
 */
export var WKWebExtensionDataRecordErrorDomain: string;

/**
 * @since 18.4
 */
export var WKWebExtensionDataTypeLocal: string;

/**
 * @since 18.4
 */
export var WKWebExtensionDataTypeSession: string;

/**
 * @since 18.4
 */
export var WKWebExtensionDataTypeSynchronized: string;

/**
 * @since 18.4
 */
export const enum WKWebExtensionError {

	Unknown = 1,

	ResourceNotFound = 2,

	InvalidResourceCodeSignature = 3,

	InvalidManifest = 4,

	UnsupportedManifestVersion = 5,

	InvalidManifestEntry = 6,

	InvalidDeclarativeNetRequestEntry = 7,

	InvalidBackgroundPersistence = 8,

	InvalidArchive = 9
}

/**
 * @since 18.4
 */
export var WKWebExtensionErrorDomain: string;

/**
 * @since 18.4
 */
export class WKWebExtensionMatchPattern extends NSObject implements NSCopying, NSSecureCoding {

	static allHostsAndSchemesMatchPattern(): WKWebExtensionMatchPattern;

	static allURLsMatchPattern(): WKWebExtensionMatchPattern;

	static matchPatternWithSchemeHostPath(scheme: string, host: string, path: string): WKWebExtensionMatchPattern;

	static matchPatternWithString(string: string): WKWebExtensionMatchPattern;

	static registerCustomURLScheme(urlScheme: string): void;

	readonly host: string | null;

	readonly matchesAllHosts: boolean;

	readonly matchesAllURLs: boolean;

	readonly path: string | null;

	readonly scheme: string | null;

	readonly string: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { scheme: string; host: string; path: string; });

	constructor(o: { string: string; });

	constructor(args: interop.Args<{}, WKWebExtensionMatchPattern.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSchemeHostPathError(scheme: string, host: string, path: string, error?: interop.Reference<NSError>): this;

	initWithStringError(string: string, error?: interop.Reference<NSError>): this;

	matchesPattern(pattern: WKWebExtensionMatchPattern | null): boolean;

	matchesPatternOptions(pattern: WKWebExtensionMatchPattern | null, options: WKWebExtensionMatchPatternOptions): boolean;

	matchesURL(url: NSURL | null): boolean;

	matchesURLOptions(url: NSURL | null, options: WKWebExtensionMatchPatternOptions): boolean;
}

export namespace WKWebExtensionMatchPattern {
	/** The initializer token objects WKWebExtensionMatchPattern answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { scheme: string; host: string; path: string; } | { string: string; };
}

/**
 * @since 18.4
 */
export const enum WKWebExtensionMatchPatternError {

	Unknown = 1,

	InvalidScheme = 2,

	InvalidHost = 3,

	InvalidPath = 4
}

/**
 * @since 18.4
 */
export var WKWebExtensionMatchPatternErrorDomain: string;

/**
 * @since 18.4
 */
export const enum WKWebExtensionMatchPatternOptions {

	None = 0,

	IgnoreSchemes = 1,

	IgnorePaths = 2,

	MatchBidirectionally = 4
}

/**
 * @since 18.4
 */
export class WKWebExtensionMessagePort extends NSObject {

	readonly applicationIdentifier: string | null;

	disconnectHandler: (p1: NSError | null) => void | null;

	readonly disconnected: boolean;

	messageHandler: (p1: any | null, p2: NSError | null) => void | null;

	disconnect(): void;

	disconnectWithError(error: NSError | null): void;

	sendMessageCompletionHandler(message: any | null, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace WKWebExtensionMessagePort {
	/** The initializer token objects WKWebExtensionMessagePort answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export const enum WKWebExtensionMessagePortError {

	Unknown = 1,

	NotConnected = 2,

	MessageInvalid = 3
}

/**
 * @since 18.4
 */
export var WKWebExtensionMessagePortErrorDomain: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionActiveTab: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionAlarms: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionClipboardWrite: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionContextMenus: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionCookies: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionDeclarativeNetRequest: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionDeclarativeNetRequestFeedback: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionDeclarativeNetRequestWithHostAccess: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionMenus: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionNativeMessaging: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionScripting: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionStorage: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionTabs: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionUnlimitedStorage: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionWebNavigation: string;

/**
 * @since 18.4
 */
export var WKWebExtensionPermissionWebRequest: string;

/**
 * @since 18.4
 */
export interface WKWebExtensionTab extends NSObjectProtocol {

	activateForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	closeForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	detectWebpageLocaleForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSLocale, p2: NSError | null) => void): void;

	duplicateUsingConfigurationForWebExtensionContextCompletionHandler?(configuration: WKWebExtensionTabConfiguration, context: WKWebExtensionContext, completionHandler: (p1: WKWebExtensionTab, p2: NSError | null) => void): void;

	goBackForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	goForwardForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	indexInWindowForWebExtensionContext?(context: WKWebExtensionContext): number;

	isLoadingCompleteForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isMutedForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isPinnedForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isPlayingAudioForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isReaderModeActiveForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isReaderModeAvailableForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	isSelectedForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	loadURLForWebExtensionContextCompletionHandler?(url: NSURL, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	parentTabForWebExtensionContext?(context: WKWebExtensionContext): WKWebExtensionTab | null;

	pendingURLForWebExtensionContext?(context: WKWebExtensionContext): NSURL | null;

	reloadFromOriginForWebExtensionContextCompletionHandler?(fromOrigin: boolean, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setMutedForWebExtensionContextCompletionHandler?(muted: boolean, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setParentTabForWebExtensionContextCompletionHandler?(parentTab: WKWebExtensionTab | null, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setPinnedForWebExtensionContextCompletionHandler?(pinned: boolean, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setReaderModeActiveForWebExtensionContextCompletionHandler?(active: boolean, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setSelectedForWebExtensionContextCompletionHandler?(selected: boolean, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setZoomFactorForWebExtensionContextCompletionHandler?(zoomFactor: number, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	shouldBypassPermissionsForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	shouldGrantPermissionsOnUserGestureForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	sizeForWebExtensionContext?(context: WKWebExtensionContext): CGSize;

	takeSnapshotUsingConfigurationForWebExtensionContextCompletionHandler?(configuration: WKSnapshotConfiguration, context: WKWebExtensionContext, completionHandler: (p1: UIImage, p2: NSError | null) => void): void;

	titleForWebExtensionContext?(context: WKWebExtensionContext): string | null;

	urlForWebExtensionContext?(context: WKWebExtensionContext): NSURL | null;

	webViewForWebExtensionContext?(context: WKWebExtensionContext): WKWebView | null;

	windowForWebExtensionContext?(context: WKWebExtensionContext): WKWebExtensionWindow | null;

	zoomFactorForWebExtensionContext?(context: WKWebExtensionContext): number;
}
export var WKWebExtensionTab: {

	prototype: WKWebExtensionTab;
};

/**
 * @since 18.4
 */
export const enum WKWebExtensionTabChangedProperties {

	None = 0,

	Loading = 2,

	Muted = 4,

	Pinned = 8,

	PlayingAudio = 16,

	ReaderMode = 32,

	Size = 64,

	Title = 128,

	URL = 256,

	ZoomFactor = 512
}

/**
 * @since 18.4
 */
export class WKWebExtensionTabConfiguration extends NSObject {

	readonly index: number;

	readonly parentTab: WKWebExtensionTab | null;

	readonly shouldAddToSelection: boolean;

	readonly shouldBeActive: boolean;

	readonly shouldBeMuted: boolean;

	readonly shouldBePinned: boolean;

	readonly shouldReaderModeBeActive: boolean;

	readonly url: NSURL | null;

	readonly window: WKWebExtensionWindow | null;
}

export namespace WKWebExtensionTabConfiguration {
	/** The initializer token objects WKWebExtensionTabConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export interface WKWebExtensionWindow extends NSObjectProtocol {

	activeTabForWebExtensionContext?(context: WKWebExtensionContext): WKWebExtensionTab | null;

	closeForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	focusForWebExtensionContextCompletionHandler?(context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	frameForWebExtensionContext?(context: WKWebExtensionContext): CGRect;

	isPrivateForWebExtensionContext?(context: WKWebExtensionContext): boolean;

	setFrameForWebExtensionContextCompletionHandler?(frame: CGRect, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	setWindowStateForWebExtensionContextCompletionHandler?(state: WKWebExtensionWindowState, context: WKWebExtensionContext, completionHandler: (p1: NSError | null) => void): void;

	tabsForWebExtensionContext?(context: WKWebExtensionContext): NSArray<WKWebExtensionTab>;

	windowStateForWebExtensionContext?(context: WKWebExtensionContext): WKWebExtensionWindowState;

	windowTypeForWebExtensionContext?(context: WKWebExtensionContext): WKWebExtensionWindowType;
}
export var WKWebExtensionWindow: {

	prototype: WKWebExtensionWindow;
};

/**
 * @since 18.4
 */
export class WKWebExtensionWindowConfiguration extends NSObject {

	readonly frame: CGRect;

	readonly shouldBeFocused: boolean;

	readonly shouldBePrivate: boolean;

	readonly tabURLs: NSArray<NSURL>;

	readonly tabs: NSArray<WKWebExtensionTab>;

	readonly windowState: WKWebExtensionWindowState;

	readonly windowType: WKWebExtensionWindowType;
}

export namespace WKWebExtensionWindowConfiguration {
	/** The initializer token objects WKWebExtensionWindowConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.4
 */
export const enum WKWebExtensionWindowState {

	Normal = 0,

	Minimized = 1,

	Maximized = 2,

	Fullscreen = 3
}

/**
 * @since 18.4
 */
export const enum WKWebExtensionWindowType {

	Normal = 0,

	Popup = 1
}

/**
 * @since 8.0
 */
export class WKWebView extends UIView {

	static appearance(): WKWebView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): WKWebView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): WKWebView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): WKWebView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): WKWebView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): WKWebView; // inherited from UIAppearance

	/**
	 * @since 11.0
	 */
	static handlesURLScheme(urlScheme: string): boolean;

	UIDelegate: WKUIDelegate | null;

	readonly URL: NSURL | null;

	allowsBackForwardNavigationGestures: boolean;

	/**
	 * @since 9.0
	 */
	allowsLinkPreview: boolean;

	readonly backForwardList: WKBackForwardList;

	/**
	 * @since 15.0
	 */
	readonly cameraCaptureState: WKMediaCaptureState;

	readonly canGoBack: boolean;

	readonly canGoForward: boolean;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	readonly certificateChain: NSArray<any>;

	readonly configuration: WKWebViewConfiguration;

	/**
	 * @since 26.0
	 */
	conversationContext: UIConversationContext;

	/**
	 * @since 9.0
	 */
	customUserAgent: string | null;

	readonly estimatedProgress: number;

	/**
	 * @since 16.0
	 */
	readonly findInteraction: UIFindInteraction | null;

	/**
	 * @since 16.0
	 */
	findInteractionEnabled: boolean;

	/**
	 * @since 16.0
	 */
	readonly fullscreenState: WKFullscreenState;

	readonly hasOnlySecureContent: boolean;

	/**
	 * @since 16.4
	 */
	inspectable: boolean;

	/**
	 * @since 15.0
	 */
	interactionState: any | null;

	/**
	 * @since 26.0
	 */
	readonly isBlockedByScreenTime: boolean;

	readonly loading: boolean;

	/**
	 * @since 15.5
	 */
	readonly maximumViewportInset: UIEdgeInsets;

	/**
	 * @since 14.0
	 */
	mediaType: string | null;

	/**
	 * @since 15.0
	 */
	readonly microphoneCaptureState: WKMediaCaptureState;

	/**
	 * @since 15.5
	 */
	readonly minimumViewportInset: UIEdgeInsets;

	navigationDelegate: WKNavigationDelegate | null;

	/**
	 * @since 26.0
	 */
	obscuredContentInsets: UIEdgeInsets;

	/**
	 * @since 14.0
	 */
	pageZoom: number;

	readonly scrollView: UIScrollView;

	/**
	 * @since 10.0
	 */
	readonly serverTrust: any | null;

	/**
	 * @since 15.0
	 */
	readonly themeColor: UIColor | null;

	readonly title: string | null;

	/**
	 * @since 15.0
	 */
	underPageBackgroundColor: UIColor;

	/**
	 * @since 18.0
	 */
	readonly writingToolsActive: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; configuration: WKWebViewConfiguration; });

	constructor(args: interop.Args<{}, WKWebView.Initializers>);

	/**
	 * @since 14.0
	 */
	callAsyncJavaScriptArgumentsInFrameInContentWorldCompletionHandler(functionBody: string, _arguments: NSDictionary<string, any> | null, frame: WKFrameInfo | null, contentWorld: WKContentWorld, completionHandler: (p1: any, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.5
	 * @deprecated 15.0
	 */
	closeAllMediaPresentations(): void;

	/**
	 * @since 15.0
	 */
	closeAllMediaPresentationsWithCompletionHandler(completionHandler: () => void | null): void;

	/**
	 * @since 14.0
	 */
	createPDFWithConfigurationCompletionHandler(pdfConfiguration: WKPDFConfiguration | null, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	createWebArchiveDataWithCompletionHandler(completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	evaluateJavaScriptCompletionHandler(javaScriptString: string, completionHandler: (p1: any, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	evaluateJavaScriptInFrameInContentWorldCompletionHandler(javaScriptString: string, frame: WKFrameInfo | null, contentWorld: WKContentWorld, completionHandler: (p1: any, p2: NSError | null) => void | null): void;

	/**
	 * @since 26.0
	 */
	fetchDataOfTypesCompletionHandler(dataTypes: WKWebViewDataType, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	findStringWithConfigurationCompletionHandler(string: string, configuration: WKFindConfiguration | null, completionHandler: (p1: WKFindResult) => void): void;

	goBack(): WKNavigation | null;

	goForward(): WKNavigation | null;

	goToBackForwardListItem(item: WKBackForwardListItem): WKNavigation | null;

	initWithFrameConfiguration(frame: CGRect, configuration: WKWebViewConfiguration): this;

	/**
	 * @since 9.0
	 */
	loadDataMIMETypeCharacterEncodingNameBaseURL(data: NSData, MIMEType: string, characterEncodingName: string, baseURL: NSURL): WKNavigation | null;

	/**
	 * @since 15.0
	 */
	loadFileRequestAllowingReadAccessToURL(request: NSURLRequest, readAccessURL: NSURL): WKNavigation;

	/**
	 * @since 9.0
	 */
	loadFileURLAllowingReadAccessToURL(URL: NSURL, readAccessURL: NSURL): WKNavigation | null;

	loadHTMLStringBaseURL(string: string, baseURL: NSURL | null): WKNavigation | null;

	loadRequest(request: NSURLRequest): WKNavigation | null;

	/**
	 * @since 15.0
	 */
	loadSimulatedRequestResponseHTMLString(request: NSURLRequest, string: string): WKNavigation;

	/**
	 * @since 15.0
	 */
	loadSimulatedRequestResponseResponseData(request: NSURLRequest, response: NSURLResponse, data: NSData): WKNavigation;

	/**
	 * @since 15.0
	 * @deprecated 15.0
	 */
	loadSimulatedRequestWithResponseHTMLString(request: NSURLRequest, string: string): WKNavigation;

	/**
	 * @since 15.0
	 * @deprecated 15.0
	 */
	loadSimulatedRequestWithResponseResponseData(request: NSURLRequest, response: NSURLResponse, data: NSData): WKNavigation;

	/**
	 * @since 27.0
	 */
	loadURL(url: NSURL): WKNavigation | null;

	/**
	 * @since 14.5
	 * @deprecated 15.0
	 */
	pauseAllMediaPlayback(completionHandler: () => void | null): void;

	/**
	 * @since 15.0
	 */
	pauseAllMediaPlaybackWithCompletionHandler(completionHandler: () => void | null): void;

	reload(): WKNavigation | null;

	reloadFromOrigin(): WKNavigation | null;

	/**
	 * @since 14.5
	 * @deprecated 15.0
	 */
	requestMediaPlaybackState(completionHandler: (p1: WKMediaPlaybackState) => void): void;

	/**
	 * @since 15.0
	 */
	requestMediaPlaybackStateWithCompletionHandler(completionHandler: (p1: WKMediaPlaybackState) => void): void;

	/**
	 * @since 26.0
	 */
	restoreDataCompletionHandler(data: NSData, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.5
	 * @deprecated 15.0
	 */
	resumeAllMediaPlayback(completionHandler: () => void | null): void;

	/**
	 * @since 14.5
	 */
	resumeDownloadFromResumeDataCompletionHandler(resumeData: NSData, completionHandler: (p1: WKDownload) => void): void;

	/**
	 * @since 15.0
	 */
	setAllMediaPlaybackSuspendedCompletionHandler(suspended: boolean, completionHandler: () => void | null): void;

	/**
	 * @since 15.0
	 */
	setCameraCaptureStateCompletionHandler(state: WKMediaCaptureState, completionHandler: () => void | null): void;

	/**
	 * @since 15.0
	 */
	setMicrophoneCaptureStateCompletionHandler(state: WKMediaCaptureState, completionHandler: () => void | null): void;

	/**
	 * @since 15.5
	 */
	setMinimumViewportInsetMaximumViewportInset(minimumViewportInset: UIEdgeInsets, maximumViewportInset: UIEdgeInsets): void;

	/**
	 * @since 14.5
	 */
	startDownloadUsingRequestCompletionHandler(request: NSURLRequest, completionHandler: (p1: WKDownload) => void): void;

	stopLoading(): void;

	/**
	 * @since 14.5
	 * @deprecated 15.0
	 */
	suspendAllMediaPlayback(completionHandler: () => void | null): void;

	/**
	 * @since 11.0
	 */
	takeSnapshotWithConfigurationCompletionHandler(snapshotConfiguration: WKSnapshotConfiguration | null, completionHandler: (p1: UIImage | null, p2: NSError | null) => void): void;
}

export namespace WKWebView {
	/** The initializer token objects WKWebView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; configuration: WKWebViewConfiguration; };
}

/**
 * @since 8.0
 */
export class WKWebViewConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	allowsAirPlayForMediaPlayback: boolean;

	allowsInlineMediaPlayback: boolean;

	/**
	 * @since 17.0
	 */
	allowsInlinePredictions: boolean;

	/**
	 * @since 9.0
	 */
	allowsPictureInPictureMediaPlayback: boolean;

	/**
	 * @since 9.0
	 */
	applicationNameForUserAgent: string | null;

	/**
	 * @since 10.0
	 */
	dataDetectorTypes: WKDataDetectorTypes;

	/**
	 * @since 13.0
	 */
	defaultWebpagePreferences: WKWebpagePreferences;

	/**
	 * @since 10.0
	 */
	ignoresViewportScaleLimits: boolean;

	/**
	 * @since 14.0
	 */
	limitsNavigationsToAppBoundDomains: boolean;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	mediaPlaybackAllowsAirPlay: boolean;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	mediaPlaybackRequiresUserAction: boolean;

	/**
	 * @since 10.0
	 */
	mediaTypesRequiringUserActionForPlayback: WKAudiovisualMediaTypes;

	preferences: WKPreferences;

	/**
	 * @since 8.0
	 * @deprecated 15.0
	 */
	processPool: WKProcessPool;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	requiresUserActionForMediaPlayback: boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	selectionGranularity: WKSelectionGranularity;

	/**
	 * @since 26.0
	 */
	showsSystemScreenTimeBlockingView: boolean;

	/**
	 * @since 18.0
	 */
	supportsAdaptiveImageGlyph: boolean;

	suppressesIncrementalRendering: boolean;

	/**
	 * @since 14.5
	 */
	upgradeKnownHostsToHTTPS: boolean;

	userContentController: WKUserContentController;

	/**
	 * @since 18.4
	 */
	webExtensionController: WKWebExtensionController | null;

	/**
	 * @since 9.0
	 */
	websiteDataStore: WKWebsiteDataStore;

	/**
	 * @since 18.0
	 */
	writingToolsBehavior: UIWritingToolsBehavior;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKWebViewConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	setURLSchemeHandlerForURLScheme(urlSchemeHandler: WKURLSchemeHandler | null, urlScheme: string): void;

	/**
	 * @since 11.0
	 */
	urlSchemeHandlerForURLScheme(urlScheme: string): WKURLSchemeHandler | null;
}

export namespace WKWebViewConfiguration {
	/** The initializer token objects WKWebViewConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export const enum WKWebViewDataType {

	SessionStorage = 1
}

/**
 * @since 13.0
 */
export class WKWebpagePreferences extends NSObject {

	/**
	 * @since 14.0
	 */
	allowsContentJavaScript: boolean;

	/**
	 * @since 27.0
	 */
	allowsJSHandleCreationInPageWorld: boolean;

	/**
	 * @since 27.0
	 */
	alternateRequest: NSURLRequest | null;

	/**
	 * @since 27.0
	 */
	globalPrivacyControlEnabled: boolean;

	/**
	 * @since 16.0
	 */
	lockdownModeEnabled: boolean;

	/**
	 * @since 27.0
	 */
	overrideReferrer: string | null;

	/**
	 * @since 13.0
	 */
	preferredContentMode: WKContentMode;

	/**
	 * @since 18.2
	 */
	preferredHTTPSNavigationPolicy: WKWebpagePreferencesUpgradeToHTTPSPolicy;

	/**
	 * @since 26.4
	 */
	securityRestrictionMode: WKSecurityRestrictionMode;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKWebpagePreferences.Initializers>);
}

export namespace WKWebpagePreferences {
	/** The initializer token objects WKWebpagePreferences answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.2
 */
export const enum WKWebpagePreferencesUpgradeToHTTPSPolicy {

	KeepAsRequested = 0,

	AutomaticFallbackToHTTP = 1,

	UserMediatedFallbackToHTTP = 2,

	ErrorOnFailure = 3
}

/**
 * @since 9.0
 */
export class WKWebsiteDataRecord extends NSObject {

	readonly dataTypes: NSSet<string>;

	readonly displayName: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKWebsiteDataRecord.Initializers>);
}

export namespace WKWebsiteDataRecord {
	/** The initializer token objects WKWebsiteDataRecord answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class WKWebsiteDataStore extends NSObject implements NSSecureCoding {

	static allWebsiteDataTypes(): NSSet<string>;

	/**
	 * @since 17.0
	 */
	static dataStoreForIdentifier(identifier: NSUUID): WKWebsiteDataStore;

	static defaultDataStore(): WKWebsiteDataStore;

	/**
	 * @since 17.0
	 */
	static fetchAllDataStoreIdentifiers(completionHandler: (p1: NSArray<NSUUID>) => void): void;

	static nonPersistentDataStore(): WKWebsiteDataStore;

	/**
	 * @since 17.0
	 */
	static removeDataStoreForIdentifierCompletionHandler(identifier: NSUUID, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	readonly httpCookieStore: WKHTTPCookieStore;

	/**
	 * @since 17.0
	 */
	readonly identifier: NSUUID | null;

	readonly persistent: boolean;

	/**
	 * @since 17.0
	 */
	proxyConfigurations: NSArray<NSObject & OS_nw_proxy_config> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WKWebsiteDataStore.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 26.0
	 */
	fetchDataOfTypesCompletionHandler(dataTypes: NSSet<string>, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	fetchDataRecordsOfTypesCompletionHandler(dataTypes: NSSet<string>, completionHandler: (p1: NSArray<WKWebsiteDataRecord>) => void): void;

	initWithCoder(coder: NSCoder): this;

	removeDataOfTypesForDataRecordsCompletionHandler(dataTypes: NSSet<string>, dataRecords: NSArray<WKWebsiteDataRecord> | WKWebsiteDataRecord[], completionHandler: () => void): void;

	removeDataOfTypesModifiedSinceCompletionHandler(dataTypes: NSSet<string>, date: Date, completionHandler: () => void): void;

	/**
	 * @since 26.0
	 */
	restoreDataCompletionHandler(data: NSData, completionHandler: (p1: NSError | null) => void): void;
}

export namespace WKWebsiteDataStore {
	/** The initializer token objects WKWebsiteDataStore answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeCookies: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeDiskCache: string;

/**
 * @since 11.3
 */
export var WKWebsiteDataTypeFetchCache: string;

/**
 * @since 16.0
 */
export var WKWebsiteDataTypeFileSystem: string;

/**
 * @since 17.0
 */
export var WKWebsiteDataTypeHashSalt: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeIndexedDBDatabases: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeLocalStorage: string;

/**
 * @since 17.0
 */
export var WKWebsiteDataTypeMediaKeys: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeMemoryCache: string;

/**
 * @since 9.0
 * @deprecated 26.2
 */
export var WKWebsiteDataTypeOfflineWebApplicationCache: string;

/**
 * @since 26.0
 */
export var WKWebsiteDataTypeScreenTime: string;

/**
 * @since 17.0
 */
export var WKWebsiteDataTypeSearchFieldRecentSearches: string;

/**
 * @since 11.3
 */
export var WKWebsiteDataTypeServiceWorkerRegistrations: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeSessionStorage: string;

/**
 * @since 9.0
 */
export var WKWebsiteDataTypeWebSQLDatabases: string;

/**
 * @since 8.0
 */
export class WKWindowFeatures extends NSObject {

	readonly allowsResizing: number | null;

	readonly height: number | null;

	readonly menuBarVisibility: number | null;

	readonly statusBarVisibility: number | null;

	readonly toolbarsVisibility: number | null;

	readonly width: number | null;

	readonly x: number | null;

	readonly y: number | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WKWindowFeatures.Initializers>);
}

export namespace WKWindowFeatures {
	/** The initializer token objects WKWindowFeatures answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export namespace NSAttributedString {

	/**
	 * @since 13.0
	 */
	function loadFromHTMLWithDataOptionsCompletionHandler(data: NSData, options: NSDictionary<string, any>, completionHandler: (p1: NSAttributedString | null, p2: NSDictionary<string, any> | null, p3: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	function loadFromHTMLWithFileURLOptionsCompletionHandler(fileURL: NSURL, options: NSDictionary<string, any>, completionHandler: (p1: NSAttributedString | null, p2: NSDictionary<string, any> | null, p3: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	function loadFromHTMLWithRequestOptionsCompletionHandler(request: NSURLRequest, options: NSDictionary<string, any>, completionHandler: (p1: NSAttributedString | null, p2: NSDictionary<string, any> | null, p3: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	function loadFromHTMLWithStringOptionsCompletionHandler(string: string, options: NSDictionary<string, any>, completionHandler: (p1: NSAttributedString | null, p2: NSDictionary<string, any> | null, p3: NSError | null) => void): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/WebKit": typeof import("ns:native/ios/WebKit");
	}
}

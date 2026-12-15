/// <reference path="./ns!BrowserEngineKit.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SafariServices" {
import type * as interop from "ns:interop";
import { BEWebAppManifest } from "ns:native/ios/BrowserEngineKit";
import { NSArray, NSCoder, NSCopying, NSError, NSHTTPCookie, NSItemProvider, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIActivity, UIColor, UIEventAttribution, UIImage, UIViewController } from "ns:native/ios/UIKit";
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
 * @since 17.4
 */
export interface SFAddToHomeScreenActivityItem extends NSObjectProtocol {

	URL: NSURL;

	iconItemProvider?: NSItemProvider | null;

	title: string;

	/**
	 * @since 18.2
	 */
	getHomeScreenWebAppInfoWithCompletionHandler?(completionHandler: (p1: SFAddToHomeScreenInfo | null) => void): void;

	/**
	 * @since 17.5
	 * @deprecated 100000
	 */
	getWebAppManifestWithCompletionHandler?(completionHandler: (p1: BEWebAppManifest | null) => void): void;
}
export var SFAddToHomeScreenActivityItem: {

	prototype: SFAddToHomeScreenActivityItem;
};

/**
 * @since 18.2
 */
export class SFAddToHomeScreenInfo extends NSObject implements NSCopying {

	readonly manifest: BEWebAppManifest;

	websiteCookies: NSArray<NSHTTPCookie>;

	constructor(o: { manifest: BEWebAppManifest; });

	constructor(args: interop.Args<{}, SFAddToHomeScreenInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithManifest(manifest: BEWebAppManifest): this;
}

export namespace SFAddToHomeScreenInfo {
	/** The initializer token objects SFAddToHomeScreenInfo answers to, for [interop.initializer.args]. */
	type Initializers = { manifest: BEWebAppManifest; };
}

/**
 * @since 11.0
 * @deprecated 12.0
 */
export const enum SFAuthenticationError {

	CanceledLogin = 1
}

/**
 * @since 11.0
 * @deprecated 12.0
 */
export var SFAuthenticationErrorDomain: string;

/**
 * @since 11.0
 * @deprecated 12.0
 */
export class SFAuthenticationSession extends NSObject {

	constructor(o: { URL: NSURL; callbackURLScheme: string | null; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; });

	constructor(args: interop.Args<{}, SFAuthenticationSession.Initializers>);

	cancel(): void;

	initWithURLCallbackURLSchemeCompletionHandler(URL: NSURL, callbackURLScheme: string | null, completionHandler: (p1: NSURL | null, p2: NSError | null) => void): this;

	start(): boolean;
}

export namespace SFAuthenticationSession {
	/** The initializer token objects SFAuthenticationSession answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; callbackURLScheme: string | null; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; };
}

/**
 * @since 9.0
 * @deprecated 10.0
 */
export const enum SFContentBlockerErrorCode {

	NoExtensionFound = 1,

	NoAttachmentFound = 2,

	LoadingInterrupted = 3
}

/**
 * @since 9.0
 * @deprecated 10.0
 */
export var SFContentBlockerErrorDomain: string;

/**
 * @since 9.0
 */
export class SFContentBlockerManager extends NSObject {

	/**
	 * @since 10.0
	 */
	static getStateOfContentBlockerWithIdentifierCompletionHandler(identifier: string, completionHandler: (p1: SFContentBlockerState | null, p2: NSError | null) => void): void;

	static reloadContentBlockerWithIdentifierCompletionHandler(identifier: string, completionHandler: (p1: NSError | null) => void | null): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFContentBlockerManager.Initializers>);
}

export namespace SFContentBlockerManager {
	/** The initializer token objects SFContentBlockerManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class SFContentBlockerState extends NSObject {

	readonly enabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFContentBlockerState.Initializers>);
}

export namespace SFContentBlockerState {
	/** The initializer token objects SFContentBlockerState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum SFErrorCode {

	NoExtensionFound = 1,

	NoAttachmentFound = 2,

	LoadingInterrupted = 3,

	InternalError = 4,

	MissingEntitlement = 5,

	MaximumAttemptsExceeded = 6
}

/**
 * @since 10.0
 */
export var SFErrorDomain: string;

/**
 * @since 15.0
 */
export var SFExtensionMessageKey: string;

/**
 * @since 17.0
 */
export var SFExtensionProfileKey: string;

/**
 * @since 26.2
 */
export class SFSafariExtensionManager extends NSObject {

	static getStateOfExtensionWithIdentifierCompletionHandler(identifier: string, completionHandler: (p1: SFSafariExtensionState | null, p2: NSError | null) => void): void;
}

export namespace SFSafariExtensionManager {
	/** The initializer token objects SFSafariExtensionManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.2
 */
export class SFSafariExtensionState extends NSObject {

	readonly enabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSafariExtensionState.Initializers>);
}

export namespace SFSafariExtensionState {
	/** The initializer token objects SFSafariExtensionState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class SFSafariSettings extends NSObject {

	static openExportBrowsingDataSettingsWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 26.2
	 */
	static openExtensionsSettingsForIdentifiersCompletionHandler(extensionIdentifiers: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace SFSafariSettings {
	/** The initializer token objects SFSafariSettings answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum SFSafariSettingsError {

	NotAllowed = 0,

	Failed = 1
}

/**
 * @since 9.0
 */
export class SFSafariViewController extends UIViewController {

	/**
	 * @since 15.0
	 */
	static prewarmConnectionsToURLs(URLs: NSArray<NSURL> | NSURL[]): SFSafariViewControllerPrewarmingToken;

	/**
	 * @since 11.0
	 */
	readonly configuration: SFSafariViewControllerConfiguration;

	delegate: SFSafariViewControllerDelegate | null;

	/**
	 * @since 11.0
	 */
	dismissButtonStyle: SFSafariViewControllerDismissButtonStyle;

	/**
	 * @since 10.0
	 * @deprecated 26.0
	 */
	preferredBarTintColor: UIColor | null;

	/**
	 * @since 10.0
	 * @deprecated 26.0
	 */
	preferredControlTintColor: UIColor | null;

	constructor(o: { URL: NSURL; });

	/**
	 * @since 11.0
	 */
	constructor(o: { URL: NSURL; configuration: SFSafariViewControllerConfiguration; });

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	constructor(o: { URL: NSURL; entersReaderIfAvailable: boolean; });

	constructor(args: interop.Args<{}, SFSafariViewController.Initializers>);

	initWithURL(URL: NSURL): this;

	/**
	 * @since 11.0
	 */
	initWithURLConfiguration(URL: NSURL, configuration: SFSafariViewControllerConfiguration): this;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	initWithURLEntersReaderIfAvailable(URL: NSURL, entersReaderIfAvailable: boolean): this;
}

export namespace SFSafariViewController {
	/** The initializer token objects SFSafariViewController answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; } | { URL: NSURL; configuration: SFSafariViewControllerConfiguration; } | { URL: NSURL; entersReaderIfAvailable: boolean; };
}

/**
 * @since 15.0
 */
export class SFSafariViewControllerActivityButton extends NSObject implements NSCopying, NSSecureCoding {

	readonly extensionIdentifier: string | null;

	readonly templateImage: UIImage | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { templateImage: UIImage; extensionIdentifier: string; });

	constructor(args: interop.Args<{}, SFSafariViewControllerActivityButton.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTemplateImageExtensionIdentifier(templateImage: UIImage, extensionIdentifier: string): this;
}

export namespace SFSafariViewControllerActivityButton {
	/** The initializer token objects SFSafariViewControllerActivityButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { templateImage: UIImage; extensionIdentifier: string; };
}

/**
 * @since 11.0
 */
export class SFSafariViewControllerConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 15.0
	 */
	activityButton: SFSafariViewControllerActivityButton | null;

	barCollapsingEnabled: boolean;

	entersReaderIfAvailable: boolean;

	/**
	 * @since 15.2
	 */
	eventAttribution: UIEventAttribution | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSafariViewControllerConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace SFSafariViewControllerConfiguration {
	/** The initializer token objects SFSafariViewControllerConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class SFSafariViewControllerDataStore extends NSObject {

	static readonly defaultDataStore: SFSafariViewControllerDataStore;

	clearWebsiteDataWithCompletionHandler(completion: () => void | null): void;
}

export namespace SFSafariViewControllerDataStore {
	/** The initializer token objects SFSafariViewControllerDataStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export interface SFSafariViewControllerDelegate extends NSObjectProtocol {

	safariViewControllerActivityItemsForURLTitle?(controller: SFSafariViewController, URL: NSURL, title: string | null): NSArray<UIActivity>;

	safariViewControllerDidCompleteInitialLoad?(controller: SFSafariViewController, didLoadSuccessfully: boolean): void;

	safariViewControllerDidFinish?(controller: SFSafariViewController): void;

	/**
	 * @since 11.0
	 */
	safariViewControllerExcludedActivityTypesForURLTitle?(controller: SFSafariViewController, URL: NSURL, title: string | null): NSArray<string>;

	/**
	 * @since 11.0
	 */
	safariViewControllerInitialLoadDidRedirectToURL?(controller: SFSafariViewController, URL: NSURL): void;

	/**
	 * @since 14.0
	 */
	safariViewControllerWillOpenInBrowser?(controller: SFSafariViewController): void;
}
export var SFSafariViewControllerDelegate: {

	prototype: SFSafariViewControllerDelegate;
};

/**
 * @since 11.0
 */
export const enum SFSafariViewControllerDismissButtonStyle {

	Done = 0,

	Close = 1,

	Cancel = 2
}

/**
 * @since 15.0
 */
export class SFSafariViewControllerPrewarmingToken extends NSObject {

	invalidate(): void;
}

export namespace SFSafariViewControllerPrewarmingToken {
	/** The initializer token objects SFSafariViewControllerPrewarmingToken answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export class SSReadingList extends NSObject {

	static defaultReadingList(): SSReadingList | null;

	static supportsURL(URL: NSURL): boolean;

	addReadingListItemWithURLTitlePreviewTextError(URL: NSURL, title: string | null, previewText: string | null, error?: interop.Reference<NSError>): boolean;
}

export namespace SSReadingList {
	/** The initializer token objects SSReadingList answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export const enum SSReadingListErrorCode {

	URLSchemeNotAllowed = 1
}

/**
 * @since 7.0
 */
export var SSReadingListErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SafariServices": typeof import("ns:native/ios/SafariServices");
	}
}

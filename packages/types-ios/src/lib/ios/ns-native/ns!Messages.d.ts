/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Messages" {
import type * as interop from "ns:interop";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCopying, NSError, NSSecureCoding, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIColor, UIEdgeInsets, UIImage, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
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
 * @since 10.0
 */
export class MSConversation extends NSObject {

	readonly localParticipantIdentifier: NSUUID;

	readonly remoteParticipantIdentifiers: NSArray<NSUUID>;

	readonly selectedMessage: MSMessage | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MSConversation.Initializers>);

	insertAttachmentWithAlternateFilenameCompletionHandler(URL: NSURL, filename: string | null, completionHandler: (p1: NSError | null) => void | null): void;

	insertMessageCompletionHandler(message: MSMessage, completionHandler: (p1: NSError | null) => void | null): void;

	insertStickerCompletionHandler(sticker: MSSticker, completionHandler: (p1: NSError | null) => void | null): void;

	insertTextCompletionHandler(text: string, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	sendAttachmentWithAlternateFilenameCompletionHandler(URL: NSURL, filename: string | null, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	sendMessageCompletionHandler(message: MSMessage, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	sendStickerCompletionHandler(sticker: MSSticker, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	sendTextCompletionHandler(text: string, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace MSConversation {
	/** The initializer token objects MSConversation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MSMessage extends NSObject implements NSCopying, NSSecureCoding {

	URL: NSURL | null;

	error: NSError | null;

	layout: MSMessageLayout | null;

	/**
	 * @since 11.0
	 */
	readonly pending: boolean;

	readonly senderParticipantIdentifier: NSUUID;

	readonly session: MSSession | null;

	shouldExpire: boolean;

	summaryText: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { session: MSSession; });

	constructor(args: interop.Args<{}, MSMessage.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSession(session: MSSession): this;
}

export namespace MSMessage {
	/** The initializer token objects MSMessage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { session: MSSession; };
}

/**
 * @since 10.0
 */
export const enum MSMessageErrorCode {

	Unknown = -1,

	FileNotFound = 1,

	FileUnreadable = 2,

	ImproperFileType = 3,

	ImproperFileURL = 4,

	StickerFileImproperFileAttributes = 5,

	StickerFileImproperFileSize = 6,

	StickerFileImproperFileFormat = 7,

	URLExceedsMaxSize = 8,

	SendWithoutRecentInteraction = 9,

	SendWhileNotVisible = 10,

	APIUnavailableInPresentationContext = 11
}

/**
 * @since 10.0
 */
export class MSMessageLayout extends NSObject implements NSCopying {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MSMessageLayout.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MSMessageLayout {
	/** The initializer token objects MSMessageLayout answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MSMessageLiveLayout extends MSMessageLayout {

	readonly alternateLayout: MSMessageTemplateLayout;

	constructor(o: { alternateLayout: MSMessageTemplateLayout; });

	constructor(args: interop.Args<{}, MSMessageLiveLayout.Initializers>);

	initWithAlternateLayout(alternateLayout: MSMessageTemplateLayout): this;
}

export namespace MSMessageLiveLayout {
	/** The initializer token objects MSMessageLiveLayout answers to, for [interop.initializer.args]. */
	type Initializers = { alternateLayout: MSMessageTemplateLayout; };
}

/**
 * @since 10.0
 */
export class MSMessageTemplateLayout extends MSMessageLayout {

	caption: string | null;

	image: UIImage | null;

	imageSubtitle: string | null;

	imageTitle: string | null;

	mediaFileURL: NSURL | null;

	subcaption: string | null;

	trailingCaption: string | null;

	trailingSubcaption: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MSMessageTemplateLayout.Initializers>);
}

export namespace MSMessageTemplateLayout {
	/** The initializer token objects MSMessageTemplateLayout answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export const enum MSMessagesAppPresentationContext {

	Messages = 0,

	Media = 1
}

/**
 * @since 10.0
 */
export const enum MSMessagesAppPresentationStyle {

	Compact = 0,

	Expanded = 1,

	Transcript = 2
}

/**
 * @since 11.0
 */
export interface MSMessagesAppTranscriptPresentation {

	/**
	 * @since 26.0
	 */
	messageCornerRadius: number;

	/**
	 * @since 26.0
	 */
	messageTintColor: UIColor | null;

	/**
	 * @since 11.0
	 */
	contentSizeThatFits(size: CGSize): CGSize;

	/**
	 * @since 26.0
	 */
	invalidateMessageTintColor(): void;
}
export var MSMessagesAppTranscriptPresentation: {

	prototype: MSMessagesAppTranscriptPresentation;
};

/**
 * @since 10.0
 */
export class MSMessagesAppViewController extends UIViewController implements MSMessagesAppTranscriptPresentation {

	readonly activeConversation: MSConversation | null;

	/**
	 * @since 12.0
	 */
	readonly presentationContext: MSMessagesAppPresentationContext;

	readonly presentationStyle: MSMessagesAppPresentationStyle;

	/**
	 * @since 26.0
	 */
	readonly messageCornerRadius: number; // inherited from MSMessagesAppTranscriptPresentation

	/**
	 * @since 26.0
	 */
	readonly messageTintColor: UIColor | null; // inherited from MSMessagesAppTranscriptPresentation

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, MSMessagesAppViewController.Initializers>);

	/**
	 * @since 11.0
	 */
	contentSizeThatFits(size: CGSize): CGSize;

	didBecomeActiveWithConversation(conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	didCancelSendingMessageConversation(message: MSMessage, conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	didReceiveMessageConversation(message: MSMessage, conversation: MSConversation): void;

	didResignActiveWithConversation(conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	didSelectMessageConversation(message: MSMessage, conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	didStartSendingMessageConversation(message: MSMessage, conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	didTransitionToPresentationStyle(presentationStyle: MSMessagesAppPresentationStyle): void;

	/**
	 * @since 10.0
	 */
	dismiss(): void;

	/**
	 * @since 26.0
	 */
	invalidateMessageTintColor(): void;

	requestPresentationStyle(presentationStyle: MSMessagesAppPresentationStyle): void;

	willBecomeActiveWithConversation(conversation: MSConversation): void;

	willResignActiveWithConversation(conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	willSelectMessageConversation(message: MSMessage, conversation: MSConversation): void;

	/**
	 * @since 10.0
	 */
	willTransitionToPresentationStyle(presentationStyle: MSMessagesAppPresentationStyle): void;
}

export namespace MSMessagesAppViewController {
	/** The initializer token objects MSMessagesAppViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 10.0
 */
export var MSMessagesErrorDomain: string;

/**
 * @since 10.0
 */
export class MSSession extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MSSession.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MSSession {
	/** The initializer token objects MSSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class MSSticker extends NSObject {

	readonly imageFileURL: NSURL;

	readonly localizedDescription: string;

	constructor(o: { contentsOfFileURL: NSURL; localizedDescription: string; });

	constructor(args: interop.Args<{}, MSSticker.Initializers>);

	initWithContentsOfFileURLLocalizedDescriptionError(fileURL: NSURL, localizedDescription: string, error?: interop.Reference<NSError>): this;
}

export namespace MSSticker {
	/** The initializer token objects MSSticker answers to, for [interop.initializer.args]. */
	type Initializers = { contentsOfFileURL: NSURL; localizedDescription: string; };
}

/**
 * @since 10.0
 */
export class MSStickerBrowserView extends UIView {

	static appearance(): MSStickerBrowserView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MSStickerBrowserView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MSStickerBrowserView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MSStickerBrowserView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MSStickerBrowserView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MSStickerBrowserView; // inherited from UIAppearance

	contentInset: UIEdgeInsets;

	contentOffset: CGPoint;

	dataSource: MSStickerBrowserViewDataSource | null;

	readonly stickerSize: MSStickerSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; stickerSize: MSStickerSize; });

	constructor(args: interop.Args<{}, MSStickerBrowserView.Initializers>);

	initWithFrameStickerSize(frame: CGRect, stickerSize: MSStickerSize): this;

	reloadData(): void;

	setContentOffsetAnimated(contentOffset: CGPoint, animated: boolean): void;
}

export namespace MSStickerBrowserView {
	/** The initializer token objects MSStickerBrowserView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; stickerSize: MSStickerSize; };
}

/**
 * @since 10.0
 */
export class MSStickerBrowserViewController extends UIViewController implements MSStickerBrowserViewDataSource {

	readonly stickerBrowserView: MSStickerBrowserView;

	readonly stickerSize: MSStickerSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { stickerSize: MSStickerSize; });

	constructor(args: interop.Args<{}, MSStickerBrowserViewController.Initializers>);

	initWithStickerSize(stickerSize: MSStickerSize): this;

	numberOfStickersInStickerBrowserView(stickerBrowserView: MSStickerBrowserView): number;

	stickerBrowserViewStickerAtIndex(stickerBrowserView: MSStickerBrowserView, index: number): MSSticker;
}

export namespace MSStickerBrowserViewController {
	/** The initializer token objects MSStickerBrowserViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { stickerSize: MSStickerSize; };
}

/**
 * @since 10.0
 */
export interface MSStickerBrowserViewDataSource extends NSObjectProtocol {

	numberOfStickersInStickerBrowserView(stickerBrowserView: MSStickerBrowserView): number;

	stickerBrowserViewStickerAtIndex(stickerBrowserView: MSStickerBrowserView, index: number): MSSticker;
}
export var MSStickerBrowserViewDataSource: {

	prototype: MSStickerBrowserViewDataSource;
};

/**
 * @since 10.0
 */
export const enum MSStickerSize {

	Small = 0,

	Regular = 1,

	Large = 2
}

/**
 * @since 10.0
 */
export class MSStickerView extends UIView {

	static appearance(): MSStickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MSStickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MSStickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MSStickerView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MSStickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MSStickerView; // inherited from UIAppearance

	readonly animationDuration: number;

	sticker: MSSticker | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; sticker: MSSticker | null; });

	constructor(args: interop.Args<{}, MSStickerView.Initializers>);

	initWithFrameSticker(frame: CGRect, sticker: MSSticker | null): this;

	isAnimating(): boolean;

	startAnimating(): void;

	stopAnimating(): void;
}

export namespace MSStickerView {
	/** The initializer token objects MSStickerView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; sticker: MSSticker | null; };
}

/**
 * @since 10.0
 */
export var MSStickersErrorDomain: string;

/**
 * @since 27.0
 */
export class MSUPIRequest extends NSObject {

	readonly recipients: NSArray<string>;

	readonly validationToken: string;

	constructor(); // inherited from NSObject

	constructor(o: { validationToken: string; recipients: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, MSUPIRequest.Initializers>);

	initWithValidationTokenRecipients(validationToken: string, recipients: NSArray<string> | string[]): this;

	sendWithCompletionHandler(completionHandler: (p1: boolean) => void): void;
}

export namespace MSUPIRequest {
	/** The initializer token objects MSUPIRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { validationToken: string; recipients: NSArray<string> | string[]; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Messages": typeof import("ns:native/ios/Messages");
	}
}

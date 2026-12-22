/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Messages.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MessageUI" {
import type * as interop from "ns:interop";
import { NSArray, NSAttributedString, NSBundle, NSCoder, NSData, NSDictionary, NSError, NSItemProvider, NSURL } from "ns:native/ios/Foundation";
import { MSMessage } from "ns:native/ios/Messages";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UINavigationController, UIViewController } from "ns:native/ios/UIKit";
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

export class MFComposeAssistantViewController extends UIViewController {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { delegate: MFComposeAssistantViewControllerDelegate; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, MFComposeAssistantViewController.Initializers>);

	initWithDelegate(delegate: MFComposeAssistantViewControllerDelegate): this;
}

export namespace MFComposeAssistantViewController {
	/** The initializer token objects MFComposeAssistantViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { delegate: MFComposeAssistantViewControllerDelegate; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface MFComposeAssistantViewControllerDelegate extends NSObjectProtocol {

	composeAssistantViewControllerDidComposeDraft(controller: MFComposeAssistantViewController, draft: MFMailDraft): void;
}
export var MFComposeAssistantViewControllerDelegate: {

	prototype: MFComposeAssistantViewControllerDelegate;
};

export const enum MFMailComposeControllerDeferredAction {

	None = 0,

	AdjustInsertionPoint = 1,

	AddMissingRecipients = 2
}

/**
 * @since 3.0
 */
export const enum MFMailComposeErrorCode {

	SaveFailed = 0,

	SendFailed = 1
}

/**
 * @since 3.0
 */
export var MFMailComposeErrorDomain: string;

/**
 * @since 3.0
 */
export const enum MFMailComposeResult {

	Cancelled = 0,

	Saved = 1,

	Sent = 2,

	Failed = 3
}

/**
 * @since 3.0
 */
export class MFMailComposeViewController extends UINavigationController {

	static canSendMail(): boolean;

	mailComposeDelegate: MFMailComposeViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, MFMailComposeViewController.Initializers>);

	addAttachmentDataMimeTypeFileName(attachment: NSData, mimeType: string, filename: string): void;

	/**
	 * @since 18.4
	 */
	insertCollaborationItemProviderCompletionHandler(itemProvider: NSItemProvider, completionHandler: (p1: boolean) => void): void;

	setBccRecipients(bccRecipients: NSArray<string> | string[] | null): void;

	setCcRecipients(ccRecipients: NSArray<string> | string[] | null): void;

	setMessageBodyIsHTML(body: string, isHTML: boolean): void;

	/**
	 * @since 11.0
	 */
	setPreferredSendingEmailAddress(emailAddress: string): void;

	setSubject(subject: string): void;

	setToRecipients(toRecipients: NSArray<string> | string[] | null): void;
}

export namespace MFMailComposeViewController {
	/** The initializer token objects MFMailComposeViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

export interface MFMailComposeViewControllerDelegate extends NSObjectProtocol {

	mailComposeControllerDidFinishWithResultError?(controller: MFMailComposeViewController, result: MFMailComposeResult, error: NSError | null): void;
}
export var MFMailComposeViewControllerDelegate: {

	prototype: MFMailComposeViewControllerDelegate;
};

export class MFMailDraft extends NSObject {

	readonly body: NSAttributedString;

	readonly cc: NSArray<string>;

	readonly from: string | null;

	readonly subject: string;

	readonly to: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(o: { subject: string; body: NSAttributedString; from: string; to: NSArray<string> | string[]; cc: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, MFMailDraft.Initializers>);

	initWithSubjectBodyFromToCc(subject: string, body: NSAttributedString, from: string, to: NSArray<string> | string[], cc: NSArray<string> | string[]): this;
}

export namespace MFMailDraft {
	/** The initializer token objects MFMailDraft answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { subject: string; body: NSAttributedString; from: string; to: NSArray<string> | string[]; cc: NSArray<string> | string[]; };
}

/**
 * @since 4.0
 */
export class MFMessageComposeViewController extends UINavigationController {

	/**
	 * @since 7.0
	 */
	static canSendAttachments(): boolean;

	/**
	 * @since 7.0
	 */
	static canSendSubject(): boolean;

	static canSendText(): boolean;

	/**
	 * @since 7.0
	 */
	static isSupportedAttachmentUTI(uti: string): boolean;

	/**
	 * @since 7.0
	 */
	readonly attachments: NSArray<NSDictionary<any, any>> | null;

	body: string | null;

	/**
	 * @since 10.0
	 */
	message: MSMessage | null;

	messageComposeDelegate: MFMessageComposeViewControllerDelegate | null;

	recipients: NSArray<string> | null;

	/**
	 * @since 7.0
	 */
	subject: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, MFMessageComposeViewController.Initializers>);

	/**
	 * @since 7.0
	 */
	addAttachmentDataTypeIdentifierFilename(attachmentData: NSData, uti: string, filename: string): boolean;

	/**
	 * @since 7.0
	 */
	addAttachmentURLWithAlternateFilename(attachmentURL: NSURL, alternateFilename: string | null): boolean;

	/**
	 * @since 7.0
	 */
	disableUserAttachments(): void;

	/**
	 * @since 16.0
	 */
	insertCollaborationItemProvider(itemProvider: NSItemProvider): boolean;

	/**
	 * @since 17.0
	 */
	setUPIVerificationCodeSendCompletion(completion: (p1: boolean) => void): void;
}

export namespace MFMessageComposeViewController {
	/** The initializer token objects MFMessageComposeViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

export var MFMessageComposeViewControllerAttachmentAlternateFilename: string;

export var MFMessageComposeViewControllerAttachmentURL: string;

export interface MFMessageComposeViewControllerDelegate extends NSObjectProtocol {

	messageComposeViewControllerDidFinishWithResult(controller: MFMessageComposeViewController, result: MessageComposeResult): void;
}
export var MFMessageComposeViewControllerDelegate: {

	prototype: MFMessageComposeViewControllerDelegate;
};

/**
 * @since 5.0
 */
export var MFMessageComposeViewControllerTextMessageAvailabilityDidChangeNotification: string;

/**
 * @since 5.0
 */
export var MFMessageComposeViewControllerTextMessageAvailabilityKey: string;

/**
 * @since 4.0
 */
export const enum MessageComposeResult {

	Cancelled = 0,

	Sent = 1,

	Failed = 2
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MessageUI": typeof import("ns:native/ios/MessageUI");
	}
}

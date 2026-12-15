/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!SharedWithYouCore.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SharedWithYou" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSError, NSItemProvider, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { SWPerson, SWPersonIdentity, SWSignedPersonIdentityProof } from "ns:native/ios/SharedWithYouCore";
import { UICloudSharingControllerDelegate, UIImage, UIMenu, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/SharedWithYouCore";
export * from "ns:native/ios/UIKit";
export * from "ns:native/ios/UniformTypeIdentifiers";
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
 * @since 16.0
 */
export class SWAttributionView extends UIView {

	static appearance(): SWAttributionView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): SWAttributionView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): SWAttributionView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SWAttributionView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): SWAttributionView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SWAttributionView; // inherited from UIAppearance

	backgroundStyle: SWAttributionViewBackgroundStyle;

	displayContext: SWAttributionViewDisplayContext;

	highlight: SWHighlight | null;

	readonly highlightMenu: UIMenu;

	horizontalAlignment: SWAttributionViewHorizontalAlignment;

	menuTitleForHideAction: string | null;

	preferredMaxLayoutWidth: number;

	supplementalMenu: UIMenu | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, SWAttributionView.Initializers>);
}

export namespace SWAttributionView {
	/** The initializer token objects SWAttributionView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 16.0
 */
export const enum SWAttributionViewBackgroundStyle {

	Default = 0,

	Color = 1,

	Material = 2
}

/**
 * @since 16.0
 */
export const enum SWAttributionViewDisplayContext {

	Summary = 0,

	Detail = 1
}

/**
 * @since 16.0
 */
export const enum SWAttributionViewHorizontalAlignment {

	Default = 0,

	Leading = 1,

	Center = 2,

	Trailing = 3
}

/**
 * @since 16.0
 */
export class SWCollaborationHighlight extends SWHighlight implements NSCopying, NSSecureCoding {

	readonly collaborationIdentifier: string;

	readonly contentType: UTType;

	readonly creationDate: Date;

	readonly title: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWCollaborationHighlight.Initializers>);
}

export namespace SWCollaborationHighlight {
	/** The initializer token objects SWCollaborationHighlight answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export var SWCollaborationMetadataTypeIdentifier: string;

/**
 * @since 16.0
 */
export class SWCollaborationView extends UIView {

	static appearance(): SWCollaborationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): SWCollaborationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): SWCollaborationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SWCollaborationView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): SWCollaborationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SWCollaborationView; // inherited from UIAppearance

	activeParticipantCount: number;

	cloudSharingControllerDelegate: UICloudSharingControllerDelegate | null;

	cloudSharingDelegate: UICloudSharingControllerDelegate | null;

	delegate: SWCollaborationViewDelegate | null;

	headerImage: UIImage;

	headerSubtitle: string;

	headerTitle: string;

	manageButtonTitle: string;

	/**
	 * @since 27.0
	 */
	pendingAccessRequestsCount: number;

	/**
	 * @since 27.2
	 */
	showsParticipantCount: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { itemProvider: NSItemProvider; });

	constructor(args: interop.Args<{}, SWCollaborationView.Initializers>);

	dismissPopover(completion: () => void | null): void;

	initWithItemProvider(itemProvider: NSItemProvider): this;

	setContentView(detailViewListContentView: UIView): void;

	setShowManageButton(showManageButton: boolean): void;
}

export namespace SWCollaborationView {
	/** The initializer token objects SWCollaborationView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { itemProvider: NSItemProvider; };
}

/**
 * @since 16.0
 */
export interface SWCollaborationViewDelegate extends NSObjectProtocol {

	collaborationViewDidDismissPopover?(collaborationView: SWCollaborationView): void;

	collaborationViewShouldPresentPopover?(collaborationView: SWCollaborationView): boolean;

	collaborationViewWillPresentPopover?(collaborationView: SWCollaborationView): void;
}
export var SWCollaborationViewDelegate: {

	prototype: SWCollaborationViewDelegate;
};

/**
 * @since 27.0
 */
export var SWCopyRepresentationTypeIdentifier: string;

/**
 * @since 16.0
 */
export class SWHighlight extends NSObject implements NSCopying, NSSecureCoding {

	readonly URL: NSURL;

	readonly identifier: any;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWHighlight.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SWHighlight {
	/** The initializer token objects SWHighlight answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class SWHighlightCenter extends NSObject {

	delegate: SWHighlightCenterDelegate | null;

	readonly highlights: NSArray<SWHighlight>;

	static readonly highlightCollectionTitle: string;

	static readonly systemCollaborationSupportAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SWHighlightCenter.Initializers>);

	/**
	 * @since 16.1
	 */
	clearNoticesForHighlight(highlight: SWCollaborationHighlight): void;

	collaborationHighlightForIdentifierError(collaborationIdentifier: string, error?: interop.Reference<NSError>): SWCollaborationHighlight | null;

	/**
	 * @since 16.0
	 */
	getCollaborationHighlightForURLCompletionHandler(URL: NSURL, completionHandler: (p1: SWCollaborationHighlight | null, p2: NSError | null) => void): void;

	getHighlightForURLCompletionHandler(URL: NSURL, completionHandler: (p1: SWHighlight | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	getSignedIdentityProofForCollaborationHighlightUsingDataCompletionHandler(collaborationHighlight: SWCollaborationHighlight, data: NSData, completionHandler: (p1: SWSignedPersonIdentityProof | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	postNoticeForHighlightEvent(event: SWHighlightEvent): void;
}

export namespace SWHighlightCenter {
	/** The initializer token objects SWHighlightCenter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface SWHighlightCenterDelegate extends NSObjectProtocol {

	highlightCenterHighlightsDidChange(highlightCenter: SWHighlightCenter): void;
}
export var SWHighlightCenterDelegate: {

	prototype: SWHighlightCenterDelegate;
};

/**
 * @since 16.0
 */
export const enum SWHighlightCenterErrorCode {

	NoError = 0,

	InternalError = 1,

	InvalidURL = 2,

	AccessDenied = 3
}

/**
 * @since 16.0
 */
export class SWHighlightChangeEvent extends NSObject implements SWHighlightEvent {

	readonly changeEventTrigger: SWHighlightChangeEventTrigger;

	readonly highlightURL: NSURL; // inherited from SWHighlightEvent

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { highlight: SWHighlight; trigger: SWHighlightChangeEventTrigger; });

	constructor(args: interop.Args<{}, SWHighlightChangeEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHighlightTrigger(highlight: SWHighlight, trigger: SWHighlightChangeEventTrigger): this;
}

export namespace SWHighlightChangeEvent {
	/** The initializer token objects SWHighlightChangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { highlight: SWHighlight; trigger: SWHighlightChangeEventTrigger; };
}

/**
 * @since 16.0
 */
export const enum SWHighlightChangeEventTrigger {

	Edit = 1,

	Comment = 2
}

/**
 * @since 16.0
 */
export interface SWHighlightEvent extends NSCopying, NSObjectProtocol, NSSecureCoding {

	highlightURL: NSURL;
}
export var SWHighlightEvent: {

	prototype: SWHighlightEvent;
};

/**
 * @since 16.0
 */
export class SWHighlightMembershipEvent extends NSObject implements SWHighlightEvent {

	readonly membershipEventTrigger: SWHighlightMembershipEventTrigger;

	readonly highlightURL: NSURL; // inherited from SWHighlightEvent

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { highlight: SWHighlight; trigger: SWHighlightMembershipEventTrigger; });

	constructor(args: interop.Args<{}, SWHighlightMembershipEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHighlightTrigger(highlight: SWHighlight, trigger: SWHighlightMembershipEventTrigger): this;
}

export namespace SWHighlightMembershipEvent {
	/** The initializer token objects SWHighlightMembershipEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { highlight: SWHighlight; trigger: SWHighlightMembershipEventTrigger; };
}

/**
 * @since 16.0
 */
export const enum SWHighlightMembershipEventTrigger {

	AddedCollaborator = 1,

	RemovedCollaborator = 2
}

/**
 * @since 16.0
 */
export class SWHighlightMentionEvent extends NSObject implements SWHighlightEvent {

	readonly mentionedPersonHandle: string;

	readonly highlightURL: NSURL; // inherited from SWHighlightEvent

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { highlight: SWHighlight; mentionedPersonCloudKitShareHandle: string; });

	constructor(o: { highlight: SWHighlight; mentionedPersonIdentity: SWPersonIdentity; });

	constructor(args: interop.Args<{}, SWHighlightMentionEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHighlightMentionedPersonCloudKitShareHandle(highlight: SWHighlight, handle: string): this;

	initWithHighlightMentionedPersonIdentity(highlight: SWHighlight, identity: SWPersonIdentity): this;
}

export namespace SWHighlightMentionEvent {
	/** The initializer token objects SWHighlightMentionEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { highlight: SWHighlight; mentionedPersonCloudKitShareHandle: string; } | { highlight: SWHighlight; mentionedPersonIdentity: SWPersonIdentity; };
}

/**
 * @since 16.0
 */
export class SWHighlightPersistenceEvent extends NSObject implements SWHighlightEvent {

	readonly persistenceEventTrigger: SWHighlightPersistenceEventTrigger;

	readonly highlightURL: NSURL; // inherited from SWHighlightEvent

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { highlight: SWHighlight; trigger: SWHighlightPersistenceEventTrigger; });

	constructor(args: interop.Args<{}, SWHighlightPersistenceEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHighlightTrigger(highlight: SWHighlight, trigger: SWHighlightPersistenceEventTrigger): this;
}

export namespace SWHighlightPersistenceEvent {
	/** The initializer token objects SWHighlightPersistenceEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { highlight: SWHighlight; trigger: SWHighlightPersistenceEventTrigger; };
}

/**
 * @since 16.0
 */
export const enum SWHighlightPersistenceEventTrigger {

	Created = 1,

	Deleted = 2,

	Renamed = 3,

	Moved = 4
}

/**
 * @since 16.0
 */
export class SWRemoveParticipantAlertController extends UIViewController {

	static alertControllerWithParticipantHighlight(participant: SWPerson, highlight: SWCollaborationHighlight): SWRemoveParticipantAlertController;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, SWRemoveParticipantAlertController.Initializers>);
}

export namespace SWRemoveParticipantAlertController {
	/** The initializer token objects SWRemoveParticipantAlertController answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}
}

declare module "ns:native/ios/SharedWithYouCore" {
import type * as interop from "ns:interop";
import { NSArray, NSData, NSError, NSItemProviderRepresentationVisibility, NSProgress } from "ns:native/ios/Foundation";

export interface SWCollaborationMetadata {

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;
}

export namespace SWCollaborationMetadata {

	function itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	function objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): SWCollaborationMetadata;

	const readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	const writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SharedWithYou": typeof import("ns:native/ios/SharedWithYou");
	}
}

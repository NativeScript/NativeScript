/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!BrowserEngineCore.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!QuartzCore.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!XPC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/BrowserEngineKit" {
import type * as interop from "ns:interop";
import { AVCaptureSession } from "ns:native/ios/AVFoundation";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSProgress, NSRange, NSSecureCoding, NSURL, NSUUID, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CALayer } from "ns:native/ios/QuartzCore";
import { NSWritingDirection, UIColor, UIContextMenuConfiguration, UIContextMenuInteraction, UIContextMenuInteractionDelegate, UIDragInteraction, UIDragInteractionDelegate, UIDragItem, UIDragSession, UIEditMenuArrowDirection, UIEditMenuInteractionAnimating, UIGestureRecognizerState, UIInteraction, UIKey, UIKeyInput, UIMenu, UIMenuElement, UIResponderStandardEditActions, UIScrollView, UIScrollViewDelegate, UITextGranularity, UITextInputTraits, UITextLayoutDirection, UITextPlaceholder, UITextPosition, UITextRange, UITextSelectionDisplayInteraction, UITextSelectionRect, UITextStorageDirection, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
import { OS_xpc_object } from "ns:native/ios/XPC";
export * from "ns:native/ios/BrowserEngineCore";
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
 * @since 18.0
 */
export const enum BEAccessibilityContainerType {

	None = 0,

	Landmark = 1,

	Table = 2,

	List = 4,

	Fieldset = 8,

	Dialog = 16,

	Tree = 32,

	Frame = 64,

	Article = 128,

	SemanticGroup = 256,

	ScrollArea = 512,

	Alert = 1024,

	DescriptionList = 2048
}

/**
 * @since 27
 */
export const enum BEAccessibilityOrientation {

	Unknown = 0,

	Vertical = 1,

	Horizontal = 2
}

/**
 * @since 18.0
 */
export const enum BEAccessibilityPressedState {

	Undefined = 0,

	False = 1,

	True = 2,

	Mixed = 3
}

/**
 * @since 26.0
 */
export class BEAccessibilityRemoteElement extends NSObject {

	constructor(o: { identifier: string; hostPid: number; });

	constructor(args: interop.Args<{}, BEAccessibilityRemoteElement.Initializers>);

	initWithIdentifierHostPid(identifier: string, hostPid: number): this;
}

export namespace BEAccessibilityRemoteElement {
	/** The initializer token objects BEAccessibilityRemoteElement answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; hostPid: number; };
}

/**
 * @since 26.0
 */
export class BEAccessibilityRemoteHostElement extends NSObject {

	accessibilityContainer: any | null;

	constructor(o: { identifier: string; remotePid: number; });

	constructor(args: interop.Args<{}, BEAccessibilityRemoteHostElement.Initializers>);

	initWithIdentifierRemotePid(identifier: string, remotePid: number): this;
}

export namespace BEAccessibilityRemoteHostElement {
	/** The initializer token objects BEAccessibilityRemoteHostElement answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; remotePid: number; };
}

/**
 * @since 18.0
 */
export var BEAccessibilitySelectionChangedNotification: number;

/**
 * @since 18.2
 */
export class BEAccessibilityTextMarker extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, BEAccessibilityTextMarker.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace BEAccessibilityTextMarker {
	/** The initializer token objects BEAccessibilityTextMarker answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.2
 */
export class BEAccessibilityTextMarkerRange extends NSObject implements NSCopying, NSSecureCoding {

	endMarker: BEAccessibilityTextMarker;

	startMarker: BEAccessibilityTextMarker;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, BEAccessibilityTextMarkerRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace BEAccessibilityTextMarkerRange {
	/** The initializer token objects BEAccessibilityTextMarkerRange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.2
 */
export interface BEAccessibilityTextMarkerSupport extends NSObjectProtocol {

	accessibilityBoundsForTextMarkerRange(range: BEAccessibilityTextMarkerRange): CGRect;

	accessibilityContentForTextMarkerRange(range: BEAccessibilityTextMarkerRange): string | null;

	accessibilityLineEndMarkerForMarker(marker: BEAccessibilityTextMarker): BEAccessibilityTextMarker | null;

	accessibilityLineStartMarkerForMarker(marker: BEAccessibilityTextMarker): BEAccessibilityTextMarker | null;

	accessibilityMarkerForPoint(point: CGPoint): BEAccessibilityTextMarker | null;

	accessibilityNextTextMarker(marker: BEAccessibilityTextMarker): BEAccessibilityTextMarker | null;

	accessibilityPreviousTextMarker(marker: BEAccessibilityTextMarker): BEAccessibilityTextMarker | null;

	accessibilityRangeForTextMarkerRange(range: BEAccessibilityTextMarkerRange): NSRange;

	accessibilityTextMarkerForPosition(position: number): BEAccessibilityTextMarker | null;

	accessibilityTextMarkerRange(): BEAccessibilityTextMarkerRange;

	accessibilityTextMarkerRangeForCurrentSelection(): BEAccessibilityTextMarkerRange | null;

	accessibilityTextMarkerRangeForRange(range: NSRange): BEAccessibilityTextMarkerRange | null;
}
export var BEAccessibilityTextMarkerSupport: {

	prototype: BEAccessibilityTextMarkerSupport;
};

/**
 * @since 18.0
 */
export var BEAccessibilityTraitMenuItem: number;

/**
 * @since 18.0
 */
export var BEAccessibilityTraitPopUpButton: number;

/**
 * @since 18.0
 */
export var BEAccessibilityTraitRadioButton: number;

/**
 * @since 18.0
 */
export var BEAccessibilityTraitReadOnly: number;

/**
 * @since 18.0
 */
export var BEAccessibilityTraitVisited: number;

/**
 * @since 18.0
 */
export var BEAccessibilityValueChangedNotification: number;

/**
 * @since 17.4
 */
export class BEAutoFillTextSuggestion extends BETextSuggestion {

	readonly contents: NSDictionary<string, string>;

	constructor(o: { inputText: string; }); // inherited from BETextSuggestion

	constructor(args: interop.Args<{}, BEAutoFillTextSuggestion.Initializers>);
}

export namespace BEAutoFillTextSuggestion {
	/** The initializer token objects BEAutoFillTextSuggestion answers to, for [interop.initializer.args]. */
	type Initializers = { inputText: string; };
}

/**
 * @since 17.4
 */
export class BEContextMenuConfiguration extends UIContextMenuConfiguration {

	static configurationWithIdentifierPreviewProviderActionProvider(identifier: any | null, previewProvider: () => UIViewController | null | null, actionProvider: (p1: NSArray<UIMenuElement>) => UIMenu | null | null): BEContextMenuConfiguration; // inherited from UIContextMenuConfiguration

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BEContextMenuConfiguration.Initializers>);

	fulfillUsingConfiguration(configuration: UIContextMenuConfiguration | null): boolean;
}

export namespace BEContextMenuConfiguration {
	/** The initializer token objects BEContextMenuConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface BEDirectionalTextRange {
	offset: number;
	length: number;
}
export var BEDirectionalTextRange: interop.StructType<BEDirectionalTextRange>;

/**
 * @since 18.2
 */
export class BEDownloadMonitor extends NSObject {

	static createAccessToken(): NSData | null;

	readonly destinationURL: NSURL;

	readonly identifier: NSUUID;

	readonly sourceURL: NSURL;

	constructor(o: { sourceURL: NSURL; destinationURL: NSURL; observedProgress: NSProgress; liveActivityAccessToken: NSData; });

	constructor(args: interop.Args<{}, BEDownloadMonitor.Initializers>);

	beginMonitoring(completion: (p1: BEDownloadMonitorLocation | null, p2: NSError | null) => void): void;

	initWithSourceURLDestinationURLObservedProgressLiveActivityAccessToken(sourceURL: NSURL, destinationURL: NSURL, observedProgress: NSProgress, liveActivityAccessToken: NSData): this;

	resumeMonitoringCompletionHandler(url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	useDownloadsFolderWithPlaceholderTypeFinalFileCreatedHandler(type: UTType | null, finalFileCreatedHandler: (p1: BEDownloadMonitorLocation | null) => void): void;
}

export namespace BEDownloadMonitor {
	/** The initializer token objects BEDownloadMonitor answers to, for [interop.initializer.args]. */
	type Initializers = { sourceURL: NSURL; destinationURL: NSURL; observedProgress: NSProgress; liveActivityAccessToken: NSData; };
}

/**
 * @since 18.2
 */
export class BEDownloadMonitorLocation extends NSObject {

	readonly bookmarkData: NSData;

	readonly url: NSURL;
}

export namespace BEDownloadMonitorLocation {
	/** The initializer token objects BEDownloadMonitorLocation answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class BEDragInteraction extends UIDragInteraction {

	readonly delegate: BEDragInteractionDelegate | null;

	constructor(o: { delegate: BEDragInteractionDelegate; });

	constructor(args: interop.Args<{}, BEDragInteraction.Initializers>);

	initWithDelegate(delegate: BEDragInteractionDelegate): this;
}

export namespace BEDragInteraction {
	/** The initializer token objects BEDragInteraction answers to, for [interop.initializer.args]. */
	type Initializers = { delegate: BEDragInteractionDelegate; };
}

/**
 * @since 17.4
 */
export interface BEDragInteractionDelegate extends UIDragInteractionDelegate {

	dragInteractionItemsForAddingToSessionForTouchAtPointCompletion?(dragInteraction: BEDragInteraction, session: UIDragSession, point: CGPoint, completion: (p1: NSArray<UIDragItem>) => boolean): void;

	dragInteractionPrepareDragSessionCompletion?(dragInteraction: BEDragInteraction, session: UIDragSession, completion: () => boolean): void;
}
export var BEDragInteractionDelegate: {

	prototype: BEDragInteractionDelegate;
};

/**
 * @since 17.4
 */
export interface BEExtendedTextInputTraits extends UITextInputTraits {

	insertionPointColor?: UIColor | null;

	selectionHandleColor?: UIColor | null;

	selectionHighlightColor?: UIColor | null;

	singleLineDocument?: boolean;

	typingAdaptationEnabled?: boolean;
}
export var BEExtendedTextInputTraits: {

	prototype: BEExtendedTextInputTraits;
};

/**
 * @since 26.0
 */
export interface BEExtensionProcess extends NSObjectProtocol {

	invalidate(): void;

	makeLibXPCConnectionError(error?: interop.Reference<NSError>): NSObject & OS_xpc_object | null;
}
export var BEExtensionProcess: {

	prototype: BEExtensionProcess;
};

/**
 * @since 17.4
 */
export const enum BEGestureType {

	Loupe = 0,

	OneFingerTap = 1,

	DoubleTapAndHold = 2,

	DoubleTap = 3,

	OneFingerDoubleTap = 8,

	OneFingerTripleTap = 9,

	TwoFingerSingleTap = 10,

	TwoFingerRangedSelectGesture = 11,

	IMPhraseBoundaryDrag = 14,

	ForceTouch = 15
}

/**
 * @since 17.4
 */
export class BEKeyEntry extends NSObject {

	readonly key: UIKey;

	readonly keyRepeating: boolean;

	readonly state: BEKeyPressState;

	readonly timestamp: number;
}

export namespace BEKeyEntry {
	/** The initializer token objects BEKeyEntry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class BEKeyEntryContext extends NSObject {

	documentEditable: boolean;

	readonly keyEntry: BEKeyEntry;

	shouldEvaluateForInputSystemHandling: boolean;

	shouldInsertCharacter: boolean;

	constructor(o: { keyEntry: BEKeyEntry; });

	constructor(args: interop.Args<{}, BEKeyEntryContext.Initializers>);

	initWithKeyEntry(keyEntry: BEKeyEntry): this;
}

export namespace BEKeyEntryContext {
	/** The initializer token objects BEKeyEntryContext answers to, for [interop.initializer.args]. */
	type Initializers = { keyEntry: BEKeyEntry; };
}

/**
 * @since 17.4
 */
export const enum BEKeyModifierFlags {

	None = 0,

	Shift = 1,

	CapsLock = 2
}

/**
 * @since 17.4
 */
export const enum BEKeyPressState {

	Down = 1,

	Up = 2
}

/**
 * @since 17.4
 */
export class BELayerHierarchy extends NSObject {

	static layerHierarchyWithError(error?: interop.Reference<NSError>): BELayerHierarchy | null;

	readonly handle: BELayerHierarchyHandle;

	layer: CALayer | null;

	invalidate(): void;
}

export namespace BELayerHierarchy {
	/** The initializer token objects BELayerHierarchy answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class BELayerHierarchyHandle extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.0
	 */
	static handleWithPortDataError(port: number, data: NSData, error?: interop.Reference<NSError>): BELayerHierarchyHandle | null;

	static handleWithXPCRepresentationError(xpcRepresentation: NSObject & OS_xpc_object | null, error?: interop.Reference<NSError>): BELayerHierarchyHandle | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, BELayerHierarchyHandle.Initializers>);

	createXPCRepresentation(): NSObject & OS_xpc_object;

	/**
	 * @since 26.0
	 */
	encodeWithBlock(block: (p1: number, p2: NSData) => void): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace BELayerHierarchyHandle {
	/** The initializer token objects BELayerHierarchyHandle answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class BELayerHierarchyHostingTransactionCoordinator extends NSObject implements NSSecureCoding {

	static coordinatorWithError(error?: interop.Reference<NSError>): BELayerHierarchyHostingTransactionCoordinator | null;

	/**
	 * @since 26.0
	 */
	static coordinatorWithPortDataError(port: number, data: NSData, error?: interop.Reference<NSError>): BELayerHierarchyHostingTransactionCoordinator | null;

	static coordinatorWithXPCRepresentationError(xpcRepresentation: NSObject & OS_xpc_object | null, error?: interop.Reference<NSError>): BELayerHierarchyHostingTransactionCoordinator | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, BELayerHierarchyHostingTransactionCoordinator.Initializers>);

	addLayerHierarchy(layerHierarchy: BELayerHierarchy): void;

	addLayerHierarchyHostingView(hostingView: BELayerHierarchyHostingView): void;

	commit(): void;

	createXPCRepresentation(): NSObject & OS_xpc_object;

	/**
	 * @since 26.0
	 */
	encodeWithBlock(block: (p1: number, p2: NSData) => void): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace BELayerHierarchyHostingTransactionCoordinator {
	/** The initializer token objects BELayerHierarchyHostingTransactionCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class BELayerHierarchyHostingView extends UIView {

	static appearance(): BELayerHierarchyHostingView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): BELayerHierarchyHostingView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): BELayerHierarchyHostingView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BELayerHierarchyHostingView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): BELayerHierarchyHostingView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BELayerHierarchyHostingView; // inherited from UIAppearance

	handle: BELayerHierarchyHandle | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, BELayerHierarchyHostingView.Initializers>);
}

export namespace BELayerHierarchyHostingView {
	/** The initializer token objects BELayerHierarchyHostingView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 17.4
 */
export class BEMediaEnvironment extends NSObject {

	constructor(o: { webPageURL: NSURL; });

	constructor(o: { XPCRepresentation: NSObject & OS_xpc_object; });

	constructor(args: interop.Args<{}, BEMediaEnvironment.Initializers>);

	/**
	 * @since 17.4
	 * @deprecated 27.0
	 */
	activateWithError(error?: interop.Reference<NSError>): boolean;

	createXPCRepresentation(): NSObject & OS_xpc_object;

	initWithWebPageURL(url: NSURL): this;

	initWithXPCRepresentationError(xpcRepresentation: NSObject & OS_xpc_object, error?: interop.Reference<NSError>): this;

	makeCaptureSessionWithError(error?: interop.Reference<NSError>): AVCaptureSession | null;

	/**
	 * @since 17.4
	 * @deprecated 27.0
	 */
	suspendWithError(error?: interop.Reference<NSError>): boolean;
}

export namespace BEMediaEnvironment {
	/** The initializer token objects BEMediaEnvironment answers to, for [interop.initializer.args]. */
	type Initializers = { webPageURL: NSURL; } | { XPCRepresentation: NSObject & OS_xpc_object; };
}

/**
 * @since 17.4
 */
export class BENetworkingProcess extends NSObject implements BEExtensionProcess {

	/**
	 * @since 18.2
	 */
	static networkProcessWithBundleIDInterruptionHandlerCompletion(bundleID: string, interruptionHandler: () => void, completion: (p1: BENetworkingProcess | null, p2: NSError | null) => void): void;

	static networkProcessWithInterruptionHandlerCompletion(interruptionHandler: () => void, completion: (p1: BENetworkingProcess | null, p2: NSError | null) => void): void;

	grantCapabilityError(capability: BEProcessCapability, error?: interop.Reference<NSError>): BEProcessCapabilityGrant | null;

	grantCapabilityErrorInvalidationHandler(capability: BEProcessCapability, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, invalidationHandler: () => void): BEProcessCapabilityGrant | null;

	invalidate(): void;

	makeLibXPCConnectionError(error?: interop.Reference<NSError>): NSObject & OS_xpc_object | null;
}

export namespace BENetworkingProcess {
	/** The initializer token objects BENetworkingProcess answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class BEProcessCapability extends NSObject {

	static background(): BEProcessCapability;

	static foreground(): BEProcessCapability;

	static mediaPlaybackAndCaptureWithEnvironment(environment: BEMediaEnvironment): BEProcessCapability;

	/**
	 * @since 27.0
	 */
	static screenCaptureWithEnvironment(environment: BEMediaEnvironment): BEProcessCapability;

	static suspended(): BEProcessCapability;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BEProcessCapability.Initializers>);

	/**
	 * @since 27.0
	 */
	activateWithError(error?: interop.Reference<NSError>): boolean;

	requestWithError(error?: interop.Reference<NSError>): BEProcessCapabilityGrant;

	/**
	 * @since 27.0
	 */
	suspendWithError(error?: interop.Reference<NSError>): boolean;
}

export namespace BEProcessCapability {
	/** The initializer token objects BEProcessCapability answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export interface BEProcessCapabilityGrant extends NSObjectProtocol {

	valid: boolean;

	invalidate(): boolean;
}
export var BEProcessCapabilityGrant: {

	prototype: BEProcessCapabilityGrant;
};

/**
 * @since 17.4
 */
export class BERenderingProcess extends NSObject implements BEExtensionProcess {

	/**
	 * @since 18.2
	 */
	static renderingProcessWithBundleIDInterruptionHandlerCompletion(bundleID: string, interruptionHandler: () => void, completion: (p1: BERenderingProcess | null, p2: NSError | null) => void): void;

	static renderingProcessWithInterruptionHandlerCompletion(interruptionHandler: () => void, completion: (p1: BERenderingProcess | null, p2: NSError | null) => void): void;

	createVisibilityPropagationInteraction(): UIInteraction;

	grantCapabilityError(capability: BEProcessCapability, error?: interop.Reference<NSError>): BEProcessCapabilityGrant | null;

	grantCapabilityErrorInvalidationHandler(capability: BEProcessCapability, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, invalidationHandler: () => void): BEProcessCapabilityGrant | null;

	invalidate(): void;

	makeLibXPCConnectionError(error?: interop.Reference<NSError>): NSObject & OS_xpc_object | null;
}

export namespace BERenderingProcess {
	/** The initializer token objects BERenderingProcess answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export interface BEResponderEditActions extends UIResponderStandardEditActions {

	addShortcut?(sender: any | null): void;

	findSelected?(sender: any | null): void;

	lookup?(sender: any | null): void;

	promptForReplace?(sender: any | null): void;

	replace?(sender: any | null): void;

	share?(sender: any | null): void;

	translate?(sender: any | null): void;

	transliterateChinese?(sender: any | null): void;
}
export var BEResponderEditActions: {

	prototype: BEResponderEditActions;
};

/**
 * @since 17.4
 */
export class BEScrollView extends UIScrollView {

	static appearance(): BEScrollView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): BEScrollView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): BEScrollView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BEScrollView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): BEScrollView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BEScrollView; // inherited from UIAppearance

	delegate: BEScrollViewDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, BEScrollView.Initializers>);
}

export namespace BEScrollView {
	/** The initializer token objects BEScrollView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 17.4
 */
export interface BEScrollViewDelegate extends UIScrollViewDelegate {

	parentScrollViewForScrollView?(scrollView: BEScrollView): BEScrollView | null;

	scrollViewHandleScrollUpdateCompletion?(scrollView: BEScrollView, scrollUpdate: BEScrollViewScrollUpdate, completion: (p1: boolean) => void): void;
}
export var BEScrollViewDelegate: {

	prototype: BEScrollViewDelegate;
};

/**
 * @since 17.4
 */
export class BEScrollViewScrollUpdate extends NSObject {

	readonly phase: BEScrollViewScrollUpdatePhase;

	readonly timestamp: number;

	locationInView(view: UIView | null): CGPoint;

	translationInView(view: UIView | null): CGPoint;
}

export namespace BEScrollViewScrollUpdate {
	/** The initializer token objects BEScrollViewScrollUpdate answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export const enum BEScrollViewScrollUpdatePhase {

	Began = 0,

	Changed = 1,

	Ended = 2,

	Cancelled = 3
}

/**
 * @since 17.4
 */
export const enum BESelectionFlags {

	SelectionFlagsNone = 0,

	WordIsNearTap = 1,

	SelectionFlipped = 2,

	PhraseBoundaryChanged = 4
}

/**
 * @since 17.4
 */
export const enum BESelectionTouchPhase {

	Started = 0,

	Moved = 1,

	Ended = 2,

	EndedMovingForward = 3,

	EndedMovingBackward = 4,

	EndedNotMoving = 5
}

/**
 * @since 17.4
 */
export class BETextAlternatives extends NSObject {

	readonly alternativeStrings: NSArray<string>;

	readonly primaryString: string;
}

export namespace BETextAlternatives {
	/** The initializer token objects BETextAlternatives answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class BETextDocumentContext extends NSObject {

	autocorrectedRanges: NSArray<NSValue>;

	constructor(o: { attributedSelectedText: NSAttributedString | null; contextBefore: NSAttributedString | null; contextAfter: NSAttributedString | null; markedText: NSAttributedString | null; selectedRangeInMarkedText: NSRange; });

	constructor(o: { selectedText: string | null; contextBefore: string | null; contextAfter: string | null; markedText: string | null; selectedRangeInMarkedText: NSRange; });

	constructor(args: interop.Args<{}, BETextDocumentContext.Initializers>);

	addTextRectForCharacterRange(rect: CGRect, range: NSRange): void;

	initWithAttributedSelectedTextContextBeforeContextAfterMarkedTextSelectedRangeInMarkedText(selectedText: NSAttributedString | null, contextBefore: NSAttributedString | null, contextAfter: NSAttributedString | null, markedText: NSAttributedString | null, selectedRangeInMarkedText: NSRange): this;

	initWithSelectedTextContextBeforeContextAfterMarkedTextSelectedRangeInMarkedText(selectedText: string | null, contextBefore: string | null, contextAfter: string | null, markedText: string | null, selectedRangeInMarkedText: NSRange): this;
}

export namespace BETextDocumentContext {
	/** The initializer token objects BETextDocumentContext answers to, for [interop.initializer.args]. */
	type Initializers = { attributedSelectedText: NSAttributedString | null; contextBefore: NSAttributedString | null; contextAfter: NSAttributedString | null; markedText: NSAttributedString | null; selectedRangeInMarkedText: NSRange; } | { selectedText: string | null; contextBefore: string | null; contextAfter: string | null; markedText: string | null; selectedRangeInMarkedText: NSRange; };
}

/**
 * @since 17.4
 */
export class BETextDocumentRequest extends NSObject {

	granularityCount: number;

	options: BETextDocumentRequestOptions;

	surroundingGranularity: UITextGranularity;
}

export namespace BETextDocumentRequest {
	/** The initializer token objects BETextDocumentRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export const enum BETextDocumentRequestOptions {

	OptionNone = 0,

	OptionText = 1,

	OptionAttributedText = 2,

	OptionTextRects = 4,

	OptionMarkedTextRects = 32,

	OptionAutocorrectedRanges = 128
}

/**
 * @since 17.4
 */
export interface BETextInput extends BEResponderEditActions, BETextSelectionDirectionNavigation, UIKeyInput {

	asyncInputDelegate: BETextInputDelegate | null;

	attributedMarkedText: NSAttributedString | null;

	automaticallyPresentEditMenu: boolean;

	editable: boolean;

	extendedTextInputTraits: BEExtendedTextInputTraits | null;

	hasMarkedText: boolean;

	markedText: string | null;

	markedTextRange: UITextRange | null;

	replaceAllowed: boolean;

	selectedText: string | null;

	selectedTextRange: UITextRange | null;

	selectionAtDocumentStart: boolean;

	selectionClipRect: CGRect;

	/**
	 * @since 26.0
	 */
	selectionContainerViewAboveText?: UIView | null;

	/**
	 * @since 26.0
	 */
	selectionContainerViewBelowText?: UIView | null;

	textFirstRect: CGRect;

	textInputView: UIView;

	textLastRect: CGRect;

	unobscuredContentRect: CGRect;

	unscaledView: UIView;

	addTextAlternatives(alternatives: BETextAlternatives): void;

	adjustSelectionBoundaryToPointTouchPhaseBaseIsStartFlags(point: CGPoint, touch: BESelectionTouchPhase, boundaryIsStart: boolean, flags: BESelectionFlags): void;

	adjustSelectionByRangeCompletionHandler(range: BEDirectionalTextRange, completionHandler: () => void): void;

	alternativesForSelectedText(): NSArray<BETextAlternatives> | null;

	autoscrollToPoint(point: CGPoint): void;

	canPerformActionWithSender(action: string, sender: any | null): boolean;

	cancelAutoscroll(): void;

	caretRectForPosition(position: UITextPosition): CGRect;

	deleteInDirectionToGranularity(direction: UITextStorageDirection, granularity: UITextGranularity): void;

	didInsertFinalDictationResult(): void;

	handleKeyEntryWithCompletionHandler(entry: BEKeyEntry, completionHandler: (p1: BEKeyEntry, p2: boolean) => void): void;

	insertTextAlternatives(alternatives: BETextAlternatives): void;

	insertTextPlaceholderWithSizeCompletionHandler(size: CGSize, completionHandler: (p1: UITextPlaceholder) => void): void;

	insertTextSuggestion(textSuggestion: BETextSuggestion): void;

	isPointNearMarkedText(point: CGPoint): boolean;

	/**
	 * @since 18.0
	 */
	keyboardWillDismiss?(): void;

	moveByOffset(offset: number): void;

	moveSelectionAtBoundaryInStorageDirectionCompletionHandler(granularity: UITextGranularity, direction: UITextStorageDirection, completionHandler: () => void): void;

	offsetFromPositionToPosition(from: UITextPosition, toPosition: UITextPosition): number;

	/**
	 * @since 18.0
	 */
	removeTextAlternatives?(): void;

	removeTextPlaceholderWillInsertTextCompletionHandler(placeholder: UITextPlaceholder, willInsertText: boolean, completionHandler: () => void): void;

	replaceDictatedTextWithText(oldText: string, newText: string): void;

	replaceSelectedTextWithText(text: string, replacementText: string): void;

	replaceTextWithTextOptionsCompletionHandler(originalText: string, replacementText: string, options: BETextReplacementOptions, completionHandler: (p1: NSArray<UITextSelectionRect>) => void): void;

	requestDocumentContextCompletionHandler(request: BETextDocumentRequest, completionHandler: (p1: BETextDocumentContext) => void): void;

	requestPreferredArrowDirectionForEditMenuWithCompletionHandler(completionHandler: (p1: UIEditMenuArrowDirection) => void): void;

	requestTextContextForAutocorrectionWithCompletionHandler(completionHandler: (p1: BETextDocumentContext) => void): void;

	requestTextRectsForStringWithCompletionHandler(input: string, completionHandler: (p1: NSArray<UITextSelectionRect>) => void): void;

	selectPositionAtPointCompletionHandler(point: CGPoint, completionHandler: () => void): void;

	selectPositionAtPointWithContextRequestCompletionHandler(point: CGPoint, request: BETextDocumentRequest, completionHandler: (p1: BETextDocumentContext) => void): void;

	selectTextForEditMenuWithLocationInViewCompletionHandler(locationInView: CGPoint, completionHandler: (p1: boolean, p2: string | null, p3: NSRange) => void): void;

	selectTextInGranularityAtPointCompletionHandler(granularity: UITextGranularity, point: CGPoint, completionHandler: () => void): void;

	selectWordForReplacement(): void;

	selectionRectsForRange(range: UITextRange): NSArray<UITextSelectionRect>;

	setAttributedMarkedTextSelectedRange(markedText: NSAttributedString | null, selectedRange: NSRange): void;

	setBaseWritingDirectionForRange(writingDirection: NSWritingDirection, range: UITextRange): void;

	setMarkedTextSelectedRange(markedText: string | null, selectedRange: NSRange): void;

	setSelectionFromPointToPointGestureState(from: CGPoint, to: CGPoint, gesture: BEGestureType, state: UIGestureRecognizerState): void;

	shiftKeyStateChangedFromStateToState(oldState: BEKeyModifierFlags, newState: BEKeyModifierFlags): void;

	systemWillDismissEditMenuWithAnimator(animator: UIEditMenuInteractionAnimating): void;

	systemWillPresentEditMenuWithAnimator(animator: UIEditMenuInteractionAnimating): void;

	textInRange(range: UITextRange): string | null;

	textInteractionGestureShouldBeginAtPoint(gestureType: BEGestureType, point: CGPoint): boolean;

	textStylingAtPositionInDirection(position: UITextPosition, direction: UITextStorageDirection): NSDictionary<string, any> | null;

	transposeCharactersAroundSelection(): void;

	unmarkText(): void;

	updateCurrentSelectionToFromGestureInState(point: CGPoint, gestureType: BEGestureType, state: UIGestureRecognizerState): void;

	updateSelectionWithExtentPointBoundaryCompletionHandler(point: CGPoint, granularity: UITextGranularity, completionHandler: (p1: boolean) => void): void;

	willInsertFinalDictationResult(): void;
}
export var BETextInput: {

	prototype: BETextInput;
};

/**
 * @since 17.4
 */
export interface BETextInputDelegate {

	invalidateTextEntryContextForTextInput(textInput: BETextInput): void;

	selectionDidChangeForTextInput(textInput: BETextInput): void;

	selectionWillChangeForTextInput(textInput: BETextInput): void;

	shouldDeferEventHandlingToSystemForTextInputContext(textInput: BETextInput, keyEventContext: BEKeyEntryContext): boolean;

	textInputDeferReplaceTextActionToSystem(textInput: BETextInput, sender: any): void;

	textInputSetCandidateSuggestions(textInput: BETextInput, suggestions: NSArray<BETextSuggestion> | BETextSuggestion[] | null): void;
}
export var BETextInputDelegate: {

	prototype: BETextInputDelegate;
};

/**
 * @since 17.4
 */
export class BETextInteraction extends NSObject implements UIInteraction {

	readonly contextMenuInteraction: UIContextMenuInteraction;

	contextMenuInteractionDelegate: UIContextMenuInteractionDelegate | null;

	delegate: BETextInteractionDelegate | null;

	readonly textSelectionDisplayInteraction: UITextSelectionDisplayInteraction;

	readonly view: UIView | null; // inherited from UIInteraction

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BETextInteraction.Initializers>);

	addShortcutForTextFromRect(text: string, presentationRect: CGRect): void;

	didMoveToView(view: UIView | null): void;

	dismissEditMenuForSelection(): void;

	editabilityChanged(): void;

	presentEditMenuForSelection(): void;

	refreshKeyboardUI(): void;

	selectionBoundaryAdjustedToPointTouchPhaseFlags(point: CGPoint, touch: BESelectionTouchPhase, flags: BESelectionFlags): void;

	selectionChangedWithGestureAtPointGestureStateFlags(point: CGPoint, gestureType: BEGestureType, gestureState: UIGestureRecognizerState, flags: BESelectionFlags): void;

	shareTextFromRect(text: string, presentationRect: CGRect): void;

	showDictionaryForTextInContextDefiningTextInRangeFromRect(textWithContext: string, range: NSRange, presentationRect: CGRect): void;

	showReplacementsForText(text: string): void;

	translateTextFromRect(text: string, presentationRect: CGRect): void;

	transliterateChineseForText(text: string): void;

	willMoveToView(view: UIView | null): void;
}

export namespace BETextInteraction {
	/** The initializer token objects BETextInteraction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export interface BETextInteractionDelegate {

	systemDidChangeSelectionForInteraction(textInteraction: BETextInteraction): void;

	systemWillChangeSelectionForInteraction(textInteraction: BETextInteraction): void;
}
export var BETextInteractionDelegate: {

	prototype: BETextInteractionDelegate;
};

/**
 * @since 17.4
 */
export const enum BETextReplacementOptions {

	None = 0,

	AddUnderline = 1
}

/**
 * @since 17.4
 */
export interface BETextSelectionDirectionNavigation {

	extendInLayoutDirection(direction: UITextLayoutDirection): void;

	extendInStorageDirectionByGranularity(direction: UITextStorageDirection, granularity: UITextGranularity): void;

	moveInLayoutDirection(direction: UITextLayoutDirection): void;

	moveInStorageDirectionByGranularity(direction: UITextStorageDirection, granularity: UITextGranularity): void;
}
export var BETextSelectionDirectionNavigation: {

	prototype: BETextSelectionDirectionNavigation;
};

/**
 * @since 17.4
 */
export class BETextSuggestion extends NSObject {

	readonly inputText: string;

	constructor(o: { inputText: string; });

	constructor(args: interop.Args<{}, BETextSuggestion.Initializers>);

	initWithInputText(inputText: string): this;
}

export namespace BETextSuggestion {
	/** The initializer token objects BETextSuggestion answers to, for [interop.initializer.args]. */
	type Initializers = { inputText: string; };
}

/**
 * @since 17.5
 */
export class BEWebAppManifest extends NSObject {

	readonly jsonData: NSData;

	readonly manifestURL: NSURL;

	constructor(o: { JSONData: NSData; manifestURL: NSURL; });

	constructor(args: interop.Args<{}, BEWebAppManifest.Initializers>);

	initWithJSONDataManifestURL(jsonData: NSData, manifestURL: NSURL): this;
}

export namespace BEWebAppManifest {
	/** The initializer token objects BEWebAppManifest answers to, for [interop.initializer.args]. */
	type Initializers = { JSONData: NSData; manifestURL: NSURL; };
}

/**
 * @since 26.2
 */
export class BEWebContentFilter extends NSObject {

	static readonly shouldEvaluateURLs: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BEWebContentFilter.Initializers>);

	allowURLCompletionHandler(url: NSURL, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	evaluateURLCompletionHandler(url: NSURL, completionHandler: (p1: boolean, p2: NSData | null) => void): void;

	/**
	 * @since 27.0
	 */
	evaluateURLMainFrameURLIsMainFrameCompletionHandler(url: NSURL, mainFrameURL: NSURL, isMainFrame: boolean, completionHandler: (p1: boolean, p2: NSData | null) => void): void;

	/**
	 * @since 27.0
	 */
	requestPermissionForURLReferrerURLPresentingViewCompletionHandler(url: NSURL, referrerURL: NSURL | null, presentingView: UIView | null, completionHandler: (p1: BEWebContentFilterPermissionDecision, p2: NSError | null) => void): void;
}

export namespace BEWebContentFilter {
	/** The initializer token objects BEWebContentFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export const enum BEWebContentFilterPermissionDecision {

	Error = 0,

	Allowed = 1,

	Denied = 2,

	Pending = 3
}

/**
 * @since 17.4
 */
export class BEWebContentProcess extends NSObject implements BEExtensionProcess {

	/**
	 * @since 18.2
	 */
	static webContentProcessWithBundleIDInterruptionHandlerCompletion(bundleID: string, interruptionHandler: () => void, completion: (p1: BEWebContentProcess | null, p2: NSError | null) => void): void;

	static webContentProcessWithInterruptionHandlerCompletion(interruptionHandler: () => void, completion: (p1: BEWebContentProcess | null, p2: NSError | null) => void): void;

	createVisibilityPropagationInteraction(): UIInteraction;

	grantCapabilityError(capability: BEProcessCapability, error?: interop.Reference<NSError>): BEProcessCapabilityGrant | null;

	grantCapabilityErrorInvalidationHandler(capability: BEProcessCapability, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, invalidationHandler: () => void): BEProcessCapabilityGrant | null;

	invalidate(): void;

	makeLibXPCConnectionError(error?: interop.Reference<NSError>): NSObject & OS_xpc_object | null;
}

export namespace BEWebContentProcess {
	/** The initializer token objects BEWebContentProcess answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native/ios/ObjectiveC" {
import type * as interop from "ns:interop";
import { BEAccessibilityContainerType, BEAccessibilityOrientation, BEAccessibilityPressedState } from "ns:native/ios/BrowserEngineKit";
import { NSArray, NSAttributedString, NSDictionary, NSRange, NSValue } from "ns:native/ios/Foundation";

export interface NSObject {

	/**
	 * @since 18.0
	 */
	browserAccessibilityContainerType: BEAccessibilityContainerType;

	/**
	 * @since 18.0
	 */
	browserAccessibilityCurrentStatus: string | null;

	/**
	 * @since 27
	 */
	browserAccessibilityDetailsElements: NSArray<NSObject>;

	/**
	 * @since 18.0
	 */
	browserAccessibilityHasDOMFocus: boolean;

	/**
	 * @since 18.0
	 */
	browserAccessibilityIsRequired: boolean;

	/**
	 * @since 27
	 */
	browserAccessibilityKeyboardShortcuts: string | null;

	/**
	 * @since 27
	 */
	browserAccessibilityOrientation: BEAccessibilityOrientation;

	/**
	 * @since 18.0
	 */
	browserAccessibilityPressedState: BEAccessibilityPressedState;

	/**
	 * @since 18.0
	 */
	browserAccessibilityRoleDescription: string | null;

	/**
	 * @since 18.0
	 */
	browserAccessibilitySortDirection: string | null;

	/**
	 * @since 18.2
	 */
	accessibilityLineEndPositionFromCurrentSelection(): number;

	/**
	 * @since 18.2
	 */
	accessibilityLineRangeForPosition(position: number): NSRange;

	/**
	 * @since 18.2
	 */
	accessibilityLineStartPositionFromCurrentSelection(): number;

	/**
	 * @since 18.0
	 */
	browserAccessibilityAttributedValueInRange(range: NSRange): NSAttributedString;

	/**
	 * @since 18.0
	 */
	browserAccessibilityDeleteTextAtCursor(numberOfCharacters: number): void;

	/**
	 * @since 27
	 */
	browserAccessibilityImageData(attributes: NSDictionary<any, any>): any | null;

	/**
	 * @since 27
	 */
	browserAccessibilityImageDataSize(): NSValue | null;

	/**
	 * @since 18.0
	 */
	browserAccessibilityInsertTextAtCursor(text: string): void;

	/**
	 * @since 18.0
	 */
	browserAccessibilitySelectedTextRange(): NSRange;

	/**
	 * @since 18.0
	 */
	browserAccessibilitySetSelectedTextRange(range: NSRange): void;

	/**
	 * @since 18.0
	 */
	browserAccessibilityValueInRange(range: NSRange): string;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/BrowserEngineKit": typeof import("ns:native/ios/BrowserEngineKit");
	}
}

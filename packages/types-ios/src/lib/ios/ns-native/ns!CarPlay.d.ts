/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!MapKit.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CarPlay" {
import type * as interop from "ns:interop";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CMTime } from "ns:native/ios/CoreMedia";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSError, NSIndexPath, NSLocale, NSMeasurement, NSSecureCoding, NSSet, NSTimeZone, NSUUID, NSUnitAngle, NSUnitElectricPotentialDifference, NSUnitEnergy, NSUnitLength, NSUnitMass, NSUnitPower, NSUnitVolume } from "ns:native/ios/Foundation";
import { MKCoordinateRegion, MKMapItem } from "ns:native/ios/MapKit";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIApplication, UIApplicationDelegate, UIColor, UIImage, UILayoutGuide, UIScene, UISceneConnectionOptions, UISceneDelegate, UISceneSession, UITabBarSystemItem, UITraitCollection, UIUserInterfaceStyle, UIWindow, UIWindowScene } from "ns:native/ios/UIKit";
export * from "ns:native/ios/CoreMedia";
export * from "ns:native/ios/MapKit";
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
 * @since 12.0
 */
export class CPActionSheetTemplate extends CPTemplate {

	readonly actions: NSArray<CPAlertAction>;

	readonly message: string | null;

	readonly title: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; message: string | null; actions: NSArray<CPAlertAction> | CPAlertAction[]; });

	constructor(args: interop.Args<{}, CPActionSheetTemplate.Initializers>);

	initWithTitleMessageActions(title: string | null, message: string | null, actions: NSArray<CPAlertAction> | CPAlertAction[]): this;
}

export namespace CPActionSheetTemplate {
	/** The initializer token objects CPActionSheetTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; message: string | null; actions: NSArray<CPAlertAction> | CPAlertAction[]; };
}

/**
 * @since 12.0
 */
export class CPAlertAction extends NSObject implements NSSecureCoding {

	/**
	 * @since 16.0
	 */
	readonly color: UIColor | null;

	readonly handler: (p1: CPAlertAction) => void;

	readonly style: CPAlertActionStyle;

	readonly title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 16.0
	 */
	constructor(o: { title: string; color: UIColor; handler: (p1: CPAlertAction) => void; });

	constructor(o: { title: string; style: CPAlertActionStyle; handler: (p1: CPAlertAction) => void; });

	constructor(args: interop.Args<{}, CPAlertAction.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 16.0
	 */
	initWithTitleColorHandler(title: string, color: UIColor, handler: (p1: CPAlertAction) => void): this;

	initWithTitleStyleHandler(title: string, style: CPAlertActionStyle, handler: (p1: CPAlertAction) => void): this;
}

export namespace CPAlertAction {
	/** The initializer token objects CPAlertAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; color: UIColor; handler: (p1: CPAlertAction) => void; } | { title: string; style: CPAlertActionStyle; handler: (p1: CPAlertAction) => void; };
}

/**
 * @since 12.0
 */
export const enum CPAlertActionStyle {

	Default = 0,

	Cancel = 1,

	Destructive = 2
}

/**
 * @since 12.0
 */
export class CPAlertTemplate extends CPTemplate {

	readonly actions: NSArray<CPAlertAction>;

	readonly titleVariants: NSArray<string>;

	/**
	 * @since 14.0
	 */
	static readonly maximumActionCount: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { titleVariants: NSArray<string> | string[]; actions: NSArray<CPAlertAction> | CPAlertAction[]; });

	constructor(args: interop.Args<{}, CPAlertTemplate.Initializers>);

	initWithTitleVariantsActions(titleVariants: NSArray<string> | string[], actions: NSArray<CPAlertAction> | CPAlertAction[]): this;
}

export namespace CPAlertTemplate {
	/** The initializer token objects CPAlertTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { titleVariants: NSArray<string> | string[]; actions: NSArray<CPAlertAction> | CPAlertAction[]; };
}

/**
 * @since 12.0
 * @deprecated 13.0
 */
export interface CPApplicationDelegate extends UIApplicationDelegate {

	applicationDidConnectCarInterfaceControllerToWindow(application: UIApplication, interfaceController: CPInterfaceController, window: CPWindow): void;

	applicationDidDisconnectCarInterfaceControllerFromWindow(application: UIApplication, interfaceController: CPInterfaceController, window: CPWindow): void;

	applicationDidSelectManeuver?(application: UIApplication, maneuver: CPManeuver): void;

	applicationDidSelectNavigationAlert?(application: UIApplication, navigationAlert: CPNavigationAlert): void;
}
export var CPApplicationDelegate: {

	prototype: CPApplicationDelegate;
};

/**
 * @since 15.0
 */
export const enum CPAssistantCellActionType {

	PlayMedia = 0,

	StartCall = 1
}

/**
 * @since 15.0
 */
export class CPAssistantCellConfiguration extends NSObject implements NSSecureCoding {

	readonly assistantAction: CPAssistantCellActionType;

	readonly position: CPAssistantCellPosition;

	readonly visibility: CPAssistantCellVisibility;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: CPAssistantCellPosition; visibility: CPAssistantCellVisibility; assistantAction: CPAssistantCellActionType; });

	constructor(args: interop.Args<{}, CPAssistantCellConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPositionVisibilityAssistantAction(position: CPAssistantCellPosition, visibility: CPAssistantCellVisibility, assistantAction: CPAssistantCellActionType): this;
}

export namespace CPAssistantCellConfiguration {
	/** The initializer token objects CPAssistantCellConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { position: CPAssistantCellPosition; visibility: CPAssistantCellVisibility; assistantAction: CPAssistantCellActionType; };
}

/**
 * @since 15.0
 */
export const enum CPAssistantCellPosition {

	Top = 0,

	Bottom = 1
}

/**
 * @since 15.0
 */
export const enum CPAssistantCellVisibility {

	Off = 0,

	WhileLimitedUIActive = 1,

	Always = 2
}

/**
 * @since 12.0
 */
export class CPBarButton extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	buttonStyle: CPBarButtonStyle;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	readonly buttonType: CPBarButtonType;

	enabled: boolean;

	image: UIImage | null;

	title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { image: UIImage; handler: (p1: CPBarButton) => void | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { title: string; handler: (p1: CPBarButton) => void | null; });

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	constructor(o: { type: CPBarButtonType; handler: (p1: CPBarButton) => void | null; });

	constructor(args: interop.Args<{}, CPBarButton.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 14.0
	 */
	initWithImageHandler(image: UIImage, handler: (p1: CPBarButton) => void | null): this;

	/**
	 * @since 14.0
	 */
	initWithTitleHandler(title: string, handler: (p1: CPBarButton) => void | null): this;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	initWithTypeHandler(type: CPBarButtonType, handler: (p1: CPBarButton) => void | null): this;
}

export namespace CPBarButton {
	/** The initializer token objects CPBarButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { image: UIImage; handler: (p1: CPBarButton) => void | null; } | { title: string; handler: (p1: CPBarButton) => void | null; } | { type: CPBarButtonType; handler: (p1: CPBarButton) => void | null; };
}

/**
 * @since 12.0
 */
export interface CPBarButtonProviding extends NSObjectProtocol {

	backButton: CPBarButton | null;

	leadingNavigationBarButtons: NSArray<CPBarButton>;

	trailingNavigationBarButtons: NSArray<CPBarButton>;
}
export var CPBarButtonProviding: {

	prototype: CPBarButtonProviding;
};

/**
 * @since 14.0
 */
export const enum CPBarButtonStyle {

	None = 0,

	Rounded = 1
}

/**
 * @since 12.0
 */
export const enum CPBarButtonType {

	Text = 0,

	Image = 1
}

/**
 * @since 14.0
 */
export class CPButton extends NSObject {

	enabled: boolean;

	readonly image: UIImage | null;

	title: string | null;

	constructor(o: { image: UIImage; handler: (p1: CPButton) => void | null; });

	constructor(args: interop.Args<{}, CPButton.Initializers>);

	initWithImageHandler(image: UIImage, handler: (p1: CPButton) => void | null): this;
}

export namespace CPButton {
	/** The initializer token objects CPButton answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; handler: (p1: CPButton) => void | null; };
}

export var CPButtonMaximumImageSize: CGSize;

/**
 * @since 27.0
 */
export class CPChargingStationConnection extends NSObject implements NSCopying, NSSecureCoding {

	readonly connector: CPChargingStationConnectionConnector;

	readonly power: NSMeasurement<NSUnitPower>;

	readonly voltage: NSMeasurement<NSUnitElectricPotentialDifference>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { connector: CPChargingStationConnectionConnector; voltage: NSMeasurement<NSUnitElectricPotentialDifference>; power: NSMeasurement<NSUnitPower>; });

	constructor(args: interop.Args<{}, CPChargingStationConnection.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithConnectorVoltagePower(connector: CPChargingStationConnectionConnector, voltage: NSMeasurement<NSUnitElectricPotentialDifference>, power: NSMeasurement<NSUnitPower>): this;
}

export namespace CPChargingStationConnection {
	/** The initializer token objects CPChargingStationConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { connector: CPChargingStationConnectionConnector; voltage: NSMeasurement<NSUnitElectricPotentialDifference>; power: NSMeasurement<NSUnitPower>; };
}

export const enum CPChargingStationConnectionConnector {

	CCS1 = 0,

	CCS2 = 1,

	J1772 = 2,

	CHAdeMO = 3,

	Mennekes = 4,

	GBTDC = 5,

	GBTAC = 6,

	NACSDC = 7,

	NACSAC = 8
}

/**
 * @since 14.0
 */
export class CPContact extends NSObject implements NSSecureCoding {

	actions: NSArray<CPButton> | null;

	image: UIImage;

	informativeText: string | null;

	name: string;

	subtitle: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; image: UIImage; });

	constructor(args: interop.Args<{}, CPContact.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameImage(name: string, image: UIImage): this;
}

export namespace CPContact {
	/** The initializer token objects CPContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; image: UIImage; };
}

/**
 * @since 14.0
 */
export class CPContactCallButton extends CPButton {

	constructor(o: { handler: (p1: CPButton) => void | null; });

	constructor(args: interop.Args<{}, CPContactCallButton.Initializers>);

	initWithHandler(handler: (p1: CPButton) => void | null): this;
}

export namespace CPContactCallButton {
	/** The initializer token objects CPContactCallButton answers to, for [interop.initializer.args]. */
	type Initializers = { handler: (p1: CPButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPContactDirectionsButton extends CPButton {

	constructor(o: { handler: (p1: CPButton) => void | null; });

	constructor(args: interop.Args<{}, CPContactDirectionsButton.Initializers>);

	initWithHandler(handler: (p1: CPButton) => void | null): this;
}

export namespace CPContactDirectionsButton {
	/** The initializer token objects CPContactDirectionsButton answers to, for [interop.initializer.args]. */
	type Initializers = { handler: (p1: CPButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPContactMessageButton extends CPButton {

	readonly phoneOrEmail: string;

	constructor(o: { image: UIImage; handler: (p1: CPButton) => void | null; }); // inherited from CPButton

	constructor(o: { phoneOrEmail: string; });

	constructor(args: interop.Args<{}, CPContactMessageButton.Initializers>);

	initWithPhoneOrEmail(phoneOrEmail: string): this;
}

export namespace CPContactMessageButton {
	/** The initializer token objects CPContactMessageButton answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; handler: (p1: CPButton) => void | null; } | { phoneOrEmail: string; };
}

/**
 * @since 14.0
 */
export class CPContactTemplate extends CPTemplate implements CPBarButtonProviding {

	contact: CPContact;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contact: CPContact; });

	constructor(args: interop.Args<{}, CPContactTemplate.Initializers>);

	initWithContact(contact: CPContact): this;
}

export namespace CPContactTemplate {
	/** The initializer token objects CPContactTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { contact: CPContact; };
}

/**
 * @since 13.0
 */
export const enum CPContentStyle {

	Light = 1,

	Dark = 2
}

/**
 * @since 13.4
 */
export class CPDashboardButton extends NSObject implements NSSecureCoding {

	readonly image: UIImage;

	readonly subtitleVariants: NSArray<string>;

	readonly titleVariants: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[]; image: UIImage; handler: (p1: CPDashboardButton) => void | null; });

	constructor(args: interop.Args<{}, CPDashboardButton.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleVariantsSubtitleVariantsImageHandler(titleVariants: NSArray<string> | string[], subtitleVariants: NSArray<string> | string[], image: UIImage, handler: (p1: CPDashboardButton) => void | null): this;
}

export namespace CPDashboardButton {
	/** The initializer token objects CPDashboardButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[]; image: UIImage; handler: (p1: CPDashboardButton) => void | null; };
}

/**
 * @since 13.4
 */
export class CPDashboardController extends NSObject {

	shortcutButtons: NSArray<CPDashboardButton>;
}

export namespace CPDashboardController {
	/** The initializer token objects CPDashboardController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class CPGridButton extends NSObject implements NSSecureCoding {

	enabled: boolean;

	readonly image: UIImage;

	/**
	 * @since 26.0
	 */
	readonly messageConfiguration: CPMessageGridItemConfiguration | null;

	readonly titleVariants: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { titleVariants: NSArray<string> | string[]; image: UIImage; handler: (p1: CPGridButton) => void | null; });

	/**
	 * @since 26.0
	 */
	constructor(o: { titleVariants: NSArray<string> | string[]; image: UIImage; messageConfiguration: CPMessageGridItemConfiguration | null; handler: (p1: CPGridButton) => void | null; });

	constructor(args: interop.Args<{}, CPGridButton.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleVariantsImageHandler(titleVariants: NSArray<string> | string[], image: UIImage, handler: (p1: CPGridButton) => void | null): this;

	/**
	 * @since 26.0
	 */
	initWithTitleVariantsImageMessageConfigurationHandler(titleVariants: NSArray<string> | string[], image: UIImage, messageConfiguration: CPMessageGridItemConfiguration | null, handler: (p1: CPGridButton) => void | null): this;

	/**
	 * @since 26.0
	 */
	updateImage(image: UIImage): void;

	/**
	 * @since 26.0
	 */
	updateTitleVariants(titleVariants: NSArray<string> | string[]): void;
}

export namespace CPGridButton {
	/** The initializer token objects CPGridButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { titleVariants: NSArray<string> | string[]; image: UIImage; handler: (p1: CPGridButton) => void | null; } | { titleVariants: NSArray<string> | string[]; image: UIImage; messageConfiguration: CPMessageGridItemConfiguration | null; handler: (p1: CPGridButton) => void | null; };
}

/**
 * @since 12.0
 */
export class CPGridTemplate extends CPTemplate implements CPBarButtonProviding {

	readonly gridButtons: NSArray<CPGridButton>;

	readonly title: string;

	/**
	 * @since 26.0
	 */
	static readonly maximumGridButtonImageSize: CGSize;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; gridButtons: NSArray<CPGridButton> | CPGridButton[]; });

	constructor(args: interop.Args<{}, CPGridTemplate.Initializers>);

	initWithTitleGridButtons(title: string | null, gridButtons: NSArray<CPGridButton> | CPGridButton[]): this;

	/**
	 * @since 15.0
	 */
	updateGridButtons(gridButtons: NSArray<CPGridButton> | CPGridButton[]): void;

	/**
	 * @since 15.0
	 */
	updateTitle(title: string): void;
}

export namespace CPGridTemplate {
	/** The initializer token objects CPGridTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; gridButtons: NSArray<CPGridButton> | CPGridButton[]; };
}

/**
 * @since 15.0
 */
export var CPGridTemplateMaximumItems: number;

/**
 * @since 26.4
 */
export class CPImageOverlay extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.4
	 */
	readonly alignment: CPImageOverlayAlignment;

	/**
	 * @since 26.4
	 */
	readonly backgroundColor: UIColor | null;

	/**
	 * @since 26.4
	 */
	readonly image: UIImage | null;

	/**
	 * @since 26.4
	 */
	readonly text: string | null;

	/**
	 * @since 26.4
	 */
	readonly textColor: UIColor | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { image: UIImage; alignment: CPImageOverlayAlignment; });

	/**
	 * @since 26.4
	 */
	constructor(o: { text: string; textColor: UIColor; backgroundColor: UIColor; alignment: CPImageOverlayAlignment; });

	constructor(args: interop.Args<{}, CPImageOverlay.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.4
	 */
	initWithImageAlignment(image: UIImage, alignment: CPImageOverlayAlignment): this;

	/**
	 * @since 26.4
	 */
	initWithTextTextColorBackgroundColorAlignment(text: string, textColor: UIColor, backgroundColor: UIColor, alignment: CPImageOverlayAlignment): this;
}

export namespace CPImageOverlay {
	/** The initializer token objects CPImageOverlay answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { image: UIImage; alignment: CPImageOverlayAlignment; } | { text: string; textColor: UIColor; backgroundColor: UIColor; alignment: CPImageOverlayAlignment; };
}

export const enum CPImageOverlayAlignment {

	Leading = 0,

	Center = 1,

	Trailing = 2
}

/**
 * @since 12.0
 */
export class CPImageSet extends NSObject implements NSSecureCoding {

	readonly darkContentImage: UIImage;

	readonly lightContentImage: UIImage;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { lightContentImage: UIImage; darkContentImage: UIImage; });

	constructor(args: interop.Args<{}, CPImageSet.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLightContentImageDarkContentImage(lightImage: UIImage, darkImage: UIImage): this;
}

export namespace CPImageSet {
	/** The initializer token objects CPImageSet answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { lightContentImage: UIImage; darkContentImage: UIImage; };
}

/**
 * @since 14.0
 */
export class CPInformationItem extends NSObject implements NSSecureCoding {

	readonly detail: string | null;

	readonly title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; detail: string | null; });

	constructor(args: interop.Args<{}, CPInformationItem.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleDetail(title: string | null, detail: string | null): this;
}

export namespace CPInformationItem {
	/** The initializer token objects CPInformationItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; detail: string | null; };
}

/**
 * @since 14.0
 */
export class CPInformationRatingItem extends CPInformationItem {

	readonly maximumRating: number | null;

	readonly rating: number | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rating: number | null; maximumRating: number | null; title: string | null; detail: string | null; });

	constructor(o: { title: string | null; detail: string | null; }); // inherited from CPInformationItem

	constructor(args: interop.Args<{}, CPInformationRatingItem.Initializers>);

	initWithRatingMaximumRatingTitleDetail(rating: number | null, maximumRating: number | null, title: string | null, detail: string | null): this;
}

export namespace CPInformationRatingItem {
	/** The initializer token objects CPInformationRatingItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { rating: number | null; maximumRating: number | null; title: string | null; detail: string | null; } | { title: string | null; detail: string | null; };
}

/**
 * @since 14.0
 */
export class CPInformationTemplate extends CPTemplate implements CPBarButtonProviding {

	actions: NSArray<CPTextButton>;

	items: NSArray<CPInformationItem>;

	readonly layout: CPInformationTemplateLayout;

	title: string;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string; layout: CPInformationTemplateLayout; items: NSArray<CPInformationItem> | CPInformationItem[]; actions: NSArray<CPTextButton> | CPTextButton[]; });

	constructor(args: interop.Args<{}, CPInformationTemplate.Initializers>);

	initWithTitleLayoutItemsActions(title: string, layout: CPInformationTemplateLayout, items: NSArray<CPInformationItem> | CPInformationItem[], actions: NSArray<CPTextButton> | CPTextButton[]): this;
}

export namespace CPInformationTemplate {
	/** The initializer token objects CPInformationTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; layout: CPInformationTemplateLayout; items: NSArray<CPInformationItem> | CPInformationItem[]; actions: NSArray<CPTextButton> | CPTextButton[]; };
}

/**
 * @since 14.0
 */
export const enum CPInformationTemplateLayout {

	Leading = 0,

	TwoColumn = 1
}

/**
 * @since 15.4
 */
export class CPInstrumentClusterController extends NSObject {

	attributedInactiveDescriptionVariants: NSArray<NSAttributedString>;

	readonly compassSetting: CPInstrumentClusterSetting;

	delegate: CPInstrumentClusterControllerDelegate | null;

	inactiveDescriptionVariants: NSArray<string>;

	readonly instrumentClusterWindow: UIWindow | null;

	readonly speedLimitSetting: CPInstrumentClusterSetting;
}

export namespace CPInstrumentClusterController {
	/** The initializer token objects CPInstrumentClusterController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.4
 */
export interface CPInstrumentClusterControllerDelegate extends NSObjectProtocol {

	instrumentClusterControllerDidChangeCompassSetting?(instrumentClusterController: CPInstrumentClusterController, compassSetting: CPInstrumentClusterSetting): void;

	instrumentClusterControllerDidChangeSpeedLimitSetting?(instrumentClusterController: CPInstrumentClusterController, speedLimitSetting: CPInstrumentClusterSetting): void;

	instrumentClusterControllerDidConnectWindow(instrumentClusterWindow: UIWindow): void;

	instrumentClusterControllerDidDisconnectWindow(instrumentClusterWindow: UIWindow): void;

	instrumentClusterControllerDidZoomIn?(instrumentClusterController: CPInstrumentClusterController): void;

	instrumentClusterControllerDidZoomOut?(instrumentClusterController: CPInstrumentClusterController): void;
}
export var CPInstrumentClusterControllerDelegate: {

	prototype: CPInstrumentClusterControllerDelegate;
};

/**
 * @since 15.4
 */
export const enum CPInstrumentClusterSetting {

	Unspecified = 0,

	Enabled = 1,

	Disabled = 2,

	UserPreference = 3
}

/**
 * @since 12.0
 */
export class CPInterfaceController extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly carTraitCollection: UITraitCollection;

	delegate: CPInterfaceControllerDelegate | null;

	/**
	 * @since 13.0
	 */
	prefersDarkUserInterfaceStyle: boolean;

	readonly presentedTemplate: CPTemplate | null;

	readonly rootTemplate: CPTemplate;

	readonly templates: NSArray<CPTemplate>;

	readonly topTemplate: CPTemplate | null;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	dismissTemplateAnimated(animated: boolean): void;

	/**
	 * @since 14.0
	 */
	dismissTemplateAnimatedCompletion(animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 27.0
	 */
	hideOverlayTemplateAnimatedCompletion(animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	popTemplateAnimated(animated: boolean): void;

	/**
	 * @since 14.0
	 */
	popTemplateAnimatedCompletion(animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	popToRootTemplateAnimated(animated: boolean): void;

	/**
	 * @since 14.0
	 */
	popToRootTemplateAnimatedCompletion(animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	popToTemplateAnimated(targetTemplate: CPTemplate, animated: boolean): void;

	/**
	 * @since 14.0
	 */
	popToTemplateAnimatedCompletion(targetTemplate: CPTemplate, animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	presentTemplateAnimated(templateToPresent: CPTemplate, animated: boolean): void;

	/**
	 * @since 14.0
	 */
	presentTemplateAnimatedCompletion(templateToPresent: CPTemplate, animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	pushTemplateAnimated(templateToPush: CPTemplate, animated: boolean): void;

	/**
	 * @since 14.0
	 */
	pushTemplateAnimatedCompletion(templateToPush: CPTemplate, animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	setRootTemplateAnimated(rootTemplate: CPTemplate, animated: boolean): void;

	/**
	 * @since 14.0
	 */
	setRootTemplateAnimatedCompletion(rootTemplate: CPTemplate, animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 27.0
	 */
	showOverlayTemplateAnimatedCompletion(templateToShow: CPTemplate, animated: boolean, completion: (p1: boolean, p2: NSError | null) => void | null): void;
}

export namespace CPInterfaceController {
	/** The initializer token objects CPInterfaceController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export interface CPInterfaceControllerDelegate extends NSObjectProtocol {

	templateDidAppearAnimated?(aTemplate: CPTemplate, animated: boolean): void;

	templateDidDisappearAnimated?(aTemplate: CPTemplate, animated: boolean): void;

	templateWillAppearAnimated?(aTemplate: CPTemplate, animated: boolean): void;

	templateWillDisappearAnimated?(aTemplate: CPTemplate, animated: boolean): void;
}
export var CPInterfaceControllerDelegate: {

	prototype: CPInterfaceControllerDelegate;
};

/**
 * @since 17.4
 */
export const enum CPJunctionType {

	Intersection = 0,

	Roundabout = 1
}

/**
 * @since 17.4
 */
export class CPLane extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 18.0
	 */
	readonly angles: NSArray<NSMeasurement<NSUnitAngle>>;

	/**
	 * @since 18.0
	 */
	readonly highlightedAngle: NSMeasurement<NSUnitAngle> | null;

	/**
	 * @since 17.4
	 * @deprecated 18.0
	 */
	primaryAngle: NSMeasurement<NSUnitAngle>;

	/**
	 * @since 17.4
	 * @deprecated 18.0
	 */
	secondaryAngles: NSArray<NSMeasurement<NSUnitAngle>>;

	/**
	 * @since 17.4
	 */
	status: CPLaneStatus;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 18.0
	 */
	constructor(o: { angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[]; });

	/**
	 * @since 18.0
	 */
	constructor(o: { angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[]; highlightedAngle: NSMeasurement<NSUnitAngle>; isPreferred: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPLane.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 18.0
	 */
	initWithAngles(angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[]): this;

	/**
	 * @since 18.0
	 */
	initWithAnglesHighlightedAngleIsPreferred(angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[], highlightedAngle: NSMeasurement<NSUnitAngle>, preferred: boolean): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 17.4
	 * @deprecated 18.0
	 */
	setStatus(status: CPLaneStatus): void;
}

export namespace CPLane {
	/** The initializer token objects CPLane answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[]; } | { angles: NSArray<NSMeasurement<NSUnitAngle>> | NSMeasurement<NSUnitAngle>[]; highlightedAngle: NSMeasurement<NSUnitAngle>; isPreferred: boolean; } | { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class CPLaneGuidance extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.4
	 */
	instructionVariants: NSArray<string>;

	/**
	 * @since 17.4
	 */
	lanes: NSArray<CPLane>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPLaneGuidance.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPLaneGuidance {
	/** The initializer token objects CPLaneGuidance answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export const enum CPLaneStatus {

	NotGood = 0,

	Good = 1,

	Preferred = 2
}

/**
 * @since 12.0
 */
export const enum CPLimitableUserInterface {

	Keyboard = 1,

	Lists = 2
}

/**
 * @since 14.0
 */
export class CPListImageRowItem extends NSObject implements CPSelectableListItem {

	/**
	 * @since 26.0
	 */
	readonly allowsMultipleLines: boolean;

	/**
	 * @since 26.0
	 */
	elements: NSArray<CPListImageRowItemElement>;

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	readonly gridImages: NSArray<UIImage>;

	/**
	 * @since 17.4
	 * @deprecated 26.0
	 */
	readonly imageTitles: NSArray<string>;

	listImageRowHandler: (p1: CPListImageRowItem, p2: number, p3: () => void) => void | null;

	text: string | null;

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	static readonly maximumImageSize: CGSize;

	/**
	 * @since 15.0
	 */
	enabled: boolean; // inherited from CPListTemplateItem

	handler: (p1: CPSelectableListItem, p2: () => void) => void | null; // inherited from CPSelectableListItem

	userInfo: any | null; // inherited from CPListTemplateItem

	constructor(); // inherited from NSObject

	/**
	 * @since 26.0
	 */
	constructor(o: { text: string | null; cardElements: NSArray<CPListImageRowItemCardElement> | CPListImageRowItemCardElement[]; allowsMultipleLines: boolean; });

	/**
	 * @since 26.0
	 */
	constructor(o: { text: string | null; condensedElements: NSArray<CPListImageRowItemCondensedElement> | CPListImageRowItemCondensedElement[]; allowsMultipleLines: boolean; });

	/**
	 * @since 26.0
	 */
	constructor(o: { text: string | null; elements: NSArray<CPListImageRowItemRowElement> | CPListImageRowItemRowElement[]; allowsMultipleLines: boolean; });

	/**
	 * @since 26.0
	 */
	constructor(o: { text: string | null; gridElements: NSArray<CPListImageRowItemGridElement> | CPListImageRowItemGridElement[]; allowsMultipleLines: boolean; });

	/**
	 * @since 26.0
	 */
	constructor(o: { text: string | null; imageGridElements: NSArray<CPListImageRowItemImageGridElement> | CPListImageRowItemImageGridElement[]; allowsMultipleLines: boolean; });

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	constructor(o: { text: string; images: NSArray<UIImage> | UIImage[]; });

	/**
	 * @since 17.4
	 * @deprecated 26.0
	 */
	constructor(o: { text: string; images: NSArray<UIImage> | UIImage[]; imageTitles: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, CPListImageRowItem.Initializers>);

	/**
	 * @since 26.0
	 */
	initWithTextCardElementsAllowsMultipleLines(text: string | null, elements: NSArray<CPListImageRowItemCardElement> | CPListImageRowItemCardElement[], allowsMultipleLines: boolean): this;

	/**
	 * @since 26.0
	 */
	initWithTextCondensedElementsAllowsMultipleLines(text: string | null, elements: NSArray<CPListImageRowItemCondensedElement> | CPListImageRowItemCondensedElement[], allowsMultipleLines: boolean): this;

	/**
	 * @since 26.0
	 */
	initWithTextElementsAllowsMultipleLines(text: string | null, elements: NSArray<CPListImageRowItemRowElement> | CPListImageRowItemRowElement[], allowsMultipleLines: boolean): this;

	/**
	 * @since 26.0
	 */
	initWithTextGridElementsAllowsMultipleLines(text: string | null, elements: NSArray<CPListImageRowItemGridElement> | CPListImageRowItemGridElement[], allowsMultipleLines: boolean): this;

	/**
	 * @since 26.0
	 */
	initWithTextImageGridElementsAllowsMultipleLines(text: string | null, elements: NSArray<CPListImageRowItemImageGridElement> | CPListImageRowItemImageGridElement[], allowsMultipleLines: boolean): this;

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	initWithTextImages(text: string, images: NSArray<UIImage> | UIImage[]): this;

	/**
	 * @since 17.4
	 * @deprecated 26.0
	 */
	initWithTextImagesImageTitles(text: string, images: NSArray<UIImage> | UIImage[], imageTitles: NSArray<string> | string[]): this;

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	updateImages(gridImages: NSArray<UIImage> | UIImage[]): void;
}

export namespace CPListImageRowItem {
	/** The initializer token objects CPListImageRowItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { text: string | null; cardElements: NSArray<CPListImageRowItemCardElement> | CPListImageRowItemCardElement[]; allowsMultipleLines: boolean; } | { text: string | null; condensedElements: NSArray<CPListImageRowItemCondensedElement> | CPListImageRowItemCondensedElement[]; allowsMultipleLines: boolean; } | { text: string | null; elements: NSArray<CPListImageRowItemRowElement> | CPListImageRowItemRowElement[]; allowsMultipleLines: boolean; } | { text: string | null; gridElements: NSArray<CPListImageRowItemGridElement> | CPListImageRowItemGridElement[]; allowsMultipleLines: boolean; } | { text: string | null; imageGridElements: NSArray<CPListImageRowItemImageGridElement> | CPListImageRowItemImageGridElement[]; allowsMultipleLines: boolean; } | { text: string; images: NSArray<UIImage> | UIImage[]; } | { text: string; images: NSArray<UIImage> | UIImage[]; imageTitles: NSArray<string> | string[]; };
}

/**
 * @since 26.0
 */
export class CPListImageRowItemCardElement extends CPListImageRowItemElement implements NSSecureCoding {

	readonly showsImageFullHeight: boolean;

	subtitle: string | null;

	/**
	 * @since 26.4
	 */
	thumbnail: CPThumbnailImage | null;

	tintColor: UIColor | null;

	title: string;

	static readonly maximumFullHeightImageSize: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { image: UIImage; showsImageFullHeight: boolean; title: string | null; subtitle: string | null; tintColor: UIColor | null; });

	/**
	 * @since 26.4
	 */
	constructor(o: { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; tintColor: UIColor | null; });

	constructor(args: interop.Args<{}, CPListImageRowItemCardElement.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithImageShowsImageFullHeightTitleSubtitleTintColor(image: UIImage, showsImageFullHeight: boolean, title: string | null, subtitle: string | null, tintColor: UIColor | null): this;

	/**
	 * @since 26.4
	 */
	initWithThumbnailTitleSubtitleTintColor(thumbnail: CPThumbnailImage, title: string | null, subtitle: string | null, tintColor: UIColor | null): this;
}

export namespace CPListImageRowItemCardElement {
	/** The initializer token objects CPListImageRowItemCardElement answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { image: UIImage; showsImageFullHeight: boolean; title: string | null; subtitle: string | null; tintColor: UIColor | null; } | { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; tintColor: UIColor | null; };
}

/**
 * @since 26.0
 */
export class CPListImageRowItemCondensedElement extends CPListImageRowItemElement {

	accessorySymbolName: string | null;

	readonly imageShape: CPListImageRowItemCondensedElementShape;

	subtitle: string | null;

	title: string;

	constructor(o: { image: UIImage; imageShape: CPListImageRowItemCondensedElementShape; title: string; subtitle: string | null; accessorySymbolName: string | null; });

	constructor(args: interop.Args<{}, CPListImageRowItemCondensedElement.Initializers>);

	initWithImageImageShapeTitleSubtitleAccessorySymbolName(image: UIImage, imageShape: CPListImageRowItemCondensedElementShape, title: string, subtitle: string | null, accessorySymbolName: string | null): this;
}

export namespace CPListImageRowItemCondensedElement {
	/** The initializer token objects CPListImageRowItemCondensedElement answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; imageShape: CPListImageRowItemCondensedElementShape; title: string; subtitle: string | null; accessorySymbolName: string | null; };
}

export const enum CPListImageRowItemCondensedElementShape {

	Circular = 0,

	RoundedRectangle = 1
}

/**
 * @since 26.0
 */
export class CPListImageRowItemElement extends NSObject implements CPPlayableItem {

	enabled: boolean;

	image: UIImage;

	static readonly maximumImageSize: CGSize;

	/**
	 * @since 26.4
	 */
	playbackConfiguration: CPPlaybackConfiguration | null; // inherited from CPPlayableItem
}

export namespace CPListImageRowItemElement {
	/** The initializer token objects CPListImageRowItemElement answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class CPListImageRowItemGridElement extends CPListImageRowItemElement {

	constructor(o: { image: UIImage; });

	constructor(args: interop.Args<{}, CPListImageRowItemGridElement.Initializers>);

	initWithImage(image: UIImage): this;
}

export namespace CPListImageRowItemGridElement {
	/** The initializer token objects CPListImageRowItemGridElement answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; };
}

/**
 * @since 26.0
 */
export class CPListImageRowItemImageGridElement extends CPListImageRowItemElement {

	accessorySymbolName: string | null;

	readonly imageShape: CPListImageRowItemImageGridElementShape;

	title: string;

	constructor(o: { image: UIImage; imageShape: CPListImageRowItemImageGridElementShape; title: string; accessorySymbolName: string | null; });

	constructor(args: interop.Args<{}, CPListImageRowItemImageGridElement.Initializers>);

	initWithImageImageShapeTitleAccessorySymbolName(image: UIImage, imageShape: CPListImageRowItemImageGridElementShape, title: string, accessorySymbolName: string | null): this;
}

export namespace CPListImageRowItemImageGridElement {
	/** The initializer token objects CPListImageRowItemImageGridElement answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; imageShape: CPListImageRowItemImageGridElementShape; title: string; accessorySymbolName: string | null; };
}

export const enum CPListImageRowItemImageGridElementShape {

	Circular = 0,

	RoundedRectangle = 1
}

/**
 * @since 26.0
 */
export class CPListImageRowItemRowElement extends CPListImageRowItemElement {

	subtitle: string | null;

	title: string | null;

	constructor(o: { image: UIImage; title: string | null; subtitle: string | null; });

	constructor(args: interop.Args<{}, CPListImageRowItemRowElement.Initializers>);

	initWithImageTitleSubtitle(image: UIImage, title: string | null, subtitle: string | null): this;
}

export namespace CPListImageRowItemRowElement {
	/** The initializer token objects CPListImageRowItemRowElement answers to, for [interop.initializer.args]. */
	type Initializers = { image: UIImage; title: string | null; subtitle: string | null; };
}

/**
 * @since 12.0
 */
export class CPListItem extends NSObject implements CPPlayableItem, CPSelectableListItem {

	readonly accessoryImage: UIImage | null;

	/**
	 * @since 14.0
	 */
	accessoryType: CPListItemAccessoryType;

	readonly detailText: string | null;

	/**
	 * @since 14.0
	 */
	explicitContent: boolean;

	readonly image: UIImage | null;

	/**
	 * @since 14.0
	 */
	playbackProgress: number;

	/**
	 * @since 14.0
	 */
	playing: boolean;

	/**
	 * @since 14.0
	 */
	playingIndicatorLocation: CPListItemPlayingIndicatorLocation;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	readonly showsDisclosureIndicator: boolean;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	showsExplicitLabel: boolean;

	/**
	 * @since 14.0
	 */
	static readonly maximumImageSize: CGSize;

	/**
	 * @since 15.0
	 */
	enabled: boolean; // inherited from CPListTemplateItem

	handler: (p1: CPSelectableListItem, p2: () => void) => void | null; // inherited from CPSelectableListItem

	/**
	 * @since 26.4
	 */
	playbackConfiguration: CPPlaybackConfiguration | null; // inherited from CPPlayableItem

	readonly text: string | null; // inherited from CPListTemplateItem

	userInfo: any | null; // inherited from CPListTemplateItem

	constructor(); // inherited from NSObject

	constructor(o: { text: string | null; detailText: string | null; });

	constructor(o: { text: string | null; detailText: string | null; image: UIImage | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { text: string | null; detailText: string | null; image: UIImage | null; accessoryImage: UIImage | null; accessoryType: CPListItemAccessoryType; });

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	constructor(o: { text: string | null; detailText: string | null; image: UIImage | null; showsDisclosureIndicator: boolean; });

	constructor(args: interop.Args<{}, CPListItem.Initializers>);

	initWithTextDetailText(text: string | null, detailText: string | null): this;

	initWithTextDetailTextImage(text: string | null, detailText: string | null, image: UIImage | null): this;

	/**
	 * @since 14.0
	 */
	initWithTextDetailTextImageAccessoryImageAccessoryType(text: string | null, detailText: string | null, image: UIImage | null, accessoryImage: UIImage | null, accessoryType: CPListItemAccessoryType): this;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	initWithTextDetailTextImageShowsDisclosureIndicator(text: string | null, detailText: string | null, image: UIImage | null, showsDisclosureIndicator: boolean): this;

	/**
	 * @since 14.0
	 */
	setAccessoryImage(accessoryImage: UIImage | null): void;

	/**
	 * @since 14.0
	 */
	setDetailText(detailText: string | null): void;

	/**
	 * @since 14.0
	 */
	setImage(image: UIImage | null): void;

	/**
	 * @since 14.0
	 */
	setText(text: string): void;
}

export namespace CPListItem {
	/** The initializer token objects CPListItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { text: string | null; detailText: string | null; } | { text: string | null; detailText: string | null; image: UIImage | null; } | { text: string | null; detailText: string | null; image: UIImage | null; accessoryImage: UIImage | null; accessoryType: CPListItemAccessoryType; } | { text: string | null; detailText: string | null; image: UIImage | null; showsDisclosureIndicator: boolean; };
}

export const enum CPListItemAccessoryType {

	None = 0,

	DisclosureIndicator = 1,

	Cloud = 2
}

export const enum CPListItemPlayingIndicatorLocation {

	Leading = 0,

	Trailing = 1
}

/**
 * @since 12.0
 */
export class CPListSection extends NSObject implements NSSecureCoding {

	readonly header: string | null;

	/**
	 * @since 15.0
	 */
	readonly headerButton: CPButton | null;

	/**
	 * @since 15.0
	 */
	headerImage: UIImage | null;

	/**
	 * @since 15.0
	 */
	readonly headerSubtitle: string | null;

	readonly items: NSArray<CPListTemplateItem>;

	readonly sectionIndexTitle: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; });

	/**
	 * @since 15.0
	 */
	constructor(o: { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; header: string; headerSubtitle: string | null; headerImage: UIImage | null; headerButton: CPButton | null; sectionIndexTitle: string | null; });

	constructor(o: { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; header: string | null; sectionIndexTitle: string | null; });

	constructor(args: interop.Args<{}, CPListSection.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	indexOfItem(item: CPListTemplateItem): number;

	initWithCoder(coder: NSCoder): this;

	initWithItems(items: NSArray<CPListTemplateItem> | CPListTemplateItem[]): this;

	/**
	 * @since 15.0
	 */
	initWithItemsHeaderHeaderSubtitleHeaderImageHeaderButtonSectionIndexTitle(items: NSArray<CPListTemplateItem> | CPListTemplateItem[], header: string, headerSubtitle: string | null, headerImage: UIImage | null, headerButton: CPButton | null, sectionIndexTitle: string | null): this;

	initWithItemsHeaderSectionIndexTitle(items: NSArray<CPListTemplateItem> | CPListTemplateItem[], header: string | null, sectionIndexTitle: string | null): this;

	itemAtIndex(index: number): CPListTemplateItem;
}

export namespace CPListSection {
	/** The initializer token objects CPListSection answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; } | { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; header: string; headerSubtitle: string | null; headerImage: UIImage | null; headerButton: CPButton | null; sectionIndexTitle: string | null; } | { items: NSArray<CPListTemplateItem> | CPListTemplateItem[]; header: string | null; sectionIndexTitle: string | null; };
}

/**
 * @since 12.0
 */
export class CPListTemplate extends CPTemplate implements CPBarButtonProviding {

	/**
	 * @since 15.0
	 */
	assistantCellConfiguration: CPAssistantCellConfiguration | null;

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	delegate: CPListTemplateDelegate | null;

	/**
	 * @since 14.0
	 */
	emptyViewSubtitleVariants: NSArray<string>;

	/**
	 * @since 14.0
	 */
	emptyViewTitleVariants: NSArray<string>;

	/**
	 * @since 26.0
	 */
	headerGridButtons: NSArray<CPGridButton> | null;

	/**
	 * @since 14.0
	 */
	readonly itemCount: number;

	/**
	 * @since 26.4
	 */
	listHeader: CPListTemplateDetailsHeader | null;

	/**
	 * @since 14.0
	 */
	readonly sectionCount: number;

	readonly sections: NSArray<CPListSection>;

	/**
	 * @since 18.4
	 */
	showsSpinnerWhileEmpty: boolean;

	readonly title: string | null;

	/**
	 * @since 26.0
	 */
	static readonly maximumGridButtonImageSize: CGSize;

	/**
	 * @since 26.0
	 */
	static readonly maximumHeaderGridButtonCount: number;

	/**
	 * @since 14.0
	 */
	static readonly maximumItemCount: number;

	/**
	 * @since 14.0
	 */
	static readonly maximumSectionCount: number;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { title: string | null; listHeader: CPListTemplateDetailsHeader | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; });

	constructor(o: { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; });

	/**
	 * @since 15.0
	 */
	constructor(o: { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; });

	/**
	 * @since 26.0
	 */
	constructor(o: { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; headerGridButtons: NSArray<CPGridButton> | CPGridButton[] | null; });

	constructor(args: interop.Args<{}, CPListTemplate.Initializers>);

	/**
	 * @since 14.0
	 */
	indexPathForItem(item: CPListTemplateItem): NSIndexPath | null;

	/**
	 * @since 26.4
	 */
	initWithTitleListHeaderSectionsAssistantCellConfiguration(title: string | null, listHeader: CPListTemplateDetailsHeader | null, sections: NSArray<CPListSection> | CPListSection[], assistantCellConfiguration: CPAssistantCellConfiguration | null): this;

	initWithTitleSections(title: string | null, sections: NSArray<CPListSection> | CPListSection[]): this;

	/**
	 * @since 15.0
	 */
	initWithTitleSectionsAssistantCellConfiguration(title: string | null, sections: NSArray<CPListSection> | CPListSection[], assistantCellConfiguration: CPAssistantCellConfiguration | null): this;

	/**
	 * @since 26.0
	 */
	initWithTitleSectionsAssistantCellConfigurationHeaderGridButtons(title: string | null, sections: NSArray<CPListSection> | CPListSection[], assistantCellConfiguration: CPAssistantCellConfiguration | null, headerGridButtons: NSArray<CPGridButton> | CPGridButton[] | null): this;

	updateSections(sections: NSArray<CPListSection> | CPListSection[]): void;
}

export namespace CPListTemplate {
	/** The initializer token objects CPListTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; listHeader: CPListTemplateDetailsHeader | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; } | { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; } | { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; } | { title: string | null; sections: NSArray<CPListSection> | CPListSection[]; assistantCellConfiguration: CPAssistantCellConfiguration | null; headerGridButtons: NSArray<CPGridButton> | CPGridButton[] | null; };
}

/**
 * @since 12.0
 * @deprecated 14.0
 */
export interface CPListTemplateDelegate extends NSObjectProtocol {

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	listTemplateDidSelectListItemCompletionHandler(listTemplate: CPListTemplate, item: CPListItem, completionHandler: () => void): void;
}
export var CPListTemplateDelegate: {

	prototype: CPListTemplateDelegate;
};

/**
 * @since 26.4
 */
export class CPListTemplateDetailsHeader extends NSObject implements CPPlayableItem, NSSecureCoding {

	/**
	 * @since 26.4
	 */
	actionButtons: NSArray<CPButton>;

	/**
	 * @since 26.4
	 */
	adaptiveBackgroundStyle: boolean;

	/**
	 * @since 26.4
	 */
	bodyVariants: NSArray<NSAttributedString>;

	/**
	 * @since 26.4
	 */
	subtitle: string | null;

	/**
	 * @since 26.4
	 */
	thumbnail: CPThumbnailImage;

	/**
	 * @since 26.4
	 */
	title: string | null;

	/**
	 * @since 26.4
	 */
	static readonly maximumActionButtonCount: number;

	/**
	 * @since 26.4
	 */
	static readonly maximumActionButtonSize: CGSize;

	/**
	 * @since 26.4
	 */
	playbackConfiguration: CPPlaybackConfiguration | null; // inherited from CPPlayableItem

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; actionButtons: NSArray<CPButton> | CPButton[]; });

	/**
	 * @since 26.4
	 */
	constructor(o: { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; bodyVariants: NSArray<NSAttributedString> | NSAttributedString[]; actionButtons: NSArray<CPButton> | CPButton[]; });

	constructor(args: interop.Args<{}, CPListTemplateDetailsHeader.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.4
	 */
	initWithThumbnailTitleSubtitleActionButtons(thumbnail: CPThumbnailImage, title: string | null, subtitle: string | null, actionButton: NSArray<CPButton> | CPButton[]): this;

	/**
	 * @since 26.4
	 */
	initWithThumbnailTitleSubtitleBodyVariantsActionButtons(thumbnail: CPThumbnailImage, title: string | null, subtitle: string | null, bodyVariants: NSArray<NSAttributedString> | NSAttributedString[], actionButtons: NSArray<CPButton> | CPButton[]): this;
}

export namespace CPListTemplateDetailsHeader {
	/** The initializer token objects CPListTemplateDetailsHeader answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; actionButtons: NSArray<CPButton> | CPButton[]; } | { thumbnail: CPThumbnailImage; title: string | null; subtitle: string | null; bodyVariants: NSArray<NSAttributedString> | NSAttributedString[]; actionButtons: NSArray<CPButton> | CPButton[]; };
}

/**
 * @since 14.0
 */
export interface CPListTemplateItem extends NSObjectProtocol {

	/**
	 * @since 15.0
	 */
	enabled: boolean;

	text: string | null;

	userInfo: any | null;
}
export var CPListTemplateItem: {

	prototype: CPListTemplateItem;
};

export interface CPLocationCoordinate3D {
	latitude: number;
	longitude: number;
	altitude: number;
}
export var CPLocationCoordinate3D: interop.StructType<CPLocationCoordinate3D>;

/**
 * @since 12.0
 */
export class CPManeuver extends NSObject implements NSCopying, NSSecureCoding {

	attributedInstructionVariants: NSArray<NSAttributedString>;

	/**
	 * @since 15.4
	 */
	cardBackgroundColor: UIColor | null;

	/**
	 * @since 14.0
	 */
	dashboardAttributedInstructionVariants: NSArray<NSAttributedString>;

	/**
	 * @since 14.0
	 */
	dashboardInstructionVariants: NSArray<string>;

	/**
	 * @since 14.0
	 */
	dashboardJunctionImage: UIImage | null;

	/**
	 * @since 14.0
	 */
	dashboardSymbolImage: UIImage | null;

	/**
	 * @since 17.4
	 */
	highwayExitLabel: string;

	initialTravelEstimates: CPTravelEstimates | null;

	instructionVariants: NSArray<string>;

	/**
	 * @since 17.4
	 */
	junctionElementAngles: NSSet<NSMeasurement<NSUnitAngle>> | null;

	/**
	 * @since 17.4
	 */
	junctionExitAngle: NSMeasurement<NSUnitAngle> | null;

	junctionImage: UIImage | null;

	/**
	 * @since 17.4
	 */
	junctionType: CPJunctionType;

	/**
	 * @since 17.4
	 */
	linkedLaneGuidance: CPLaneGuidance;

	/**
	 * @since 17.4
	 */
	maneuverType: CPManeuverType;

	/**
	 * @since 14.0
	 */
	notificationAttributedInstructionVariants: NSArray<NSAttributedString>;

	/**
	 * @since 14.0
	 */
	notificationInstructionVariants: NSArray<string>;

	/**
	 * @since 14.0
	 */
	notificationSymbolImage: UIImage | null;

	/**
	 * @since 17.4
	 */
	roadFollowingManeuverVariants: NSArray<string> | null;

	symbolImage: UIImage | null;

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	symbolSet: CPImageSet | null;

	/**
	 * @since 17.4
	 */
	trafficSide: CPTrafficSide;

	userInfo: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPManeuver.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPManeuver {
	/** The initializer token objects CPManeuver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export const enum CPManeuverDisplayStyle {

	Default = 0,

	LeadingSymbol = 1,

	TrailingSymbol = 2,

	SymbolOnly = 3,

	InstructionOnly = 4
}

/**
 * @since 17.4
 */
export const enum CPManeuverState {

	Continue = 0,

	Initial = 1,

	Prepare = 2,

	Execute = 3
}

/**
 * @since 17.4
 */
export const enum CPManeuverType {

	NoTurn = 0,

	LeftTurn = 1,

	RightTurn = 2,

	StraightAhead = 3,

	UTurn = 4,

	FollowRoad = 5,

	EnterRoundabout = 6,

	ExitRoundabout = 7,

	OffRamp = 8,

	OnRamp = 9,

	ArriveEndOfNavigation = 10,

	StartRoute = 11,

	ArriveAtDestination = 12,

	KeepLeft = 13,

	KeepRight = 14,

	Enter_Ferry = 15,

	ExitFerry = 16,

	ChangeFerry = 17,

	StartRouteWithUTurn = 18,

	UTurnAtRoundabout = 19,

	LeftTurnAtEnd = 20,

	RightTurnAtEnd = 21,

	HighwayOffRampLeft = 22,

	HighwayOffRampRight = 23,

	ArriveAtDestinationLeft = 24,

	ArriveAtDestinationRight = 25,

	UTurnWhenPossible = 26,

	ArriveEndOfDirections = 27,

	RoundaboutExit1 = 28,

	RoundaboutExit2 = 29,

	RoundaboutExit3 = 30,

	RoundaboutExit4 = 31,

	RoundaboutExit5 = 32,

	RoundaboutExit6 = 33,

	RoundaboutExit7 = 34,

	RoundaboutExit8 = 35,

	RoundaboutExit9 = 36,

	RoundaboutExit10 = 37,

	RoundaboutExit11 = 38,

	RoundaboutExit12 = 39,

	RoundaboutExit13 = 40,

	RoundaboutExit14 = 41,

	RoundaboutExit15 = 42,

	RoundaboutExit16 = 43,

	RoundaboutExit17 = 44,

	RoundaboutExit18 = 45,

	RoundaboutExit19 = 46,

	SharpLeftTurn = 47,

	SharpRightTurn = 48,

	SlightLeftTurn = 49,

	SlightRightTurn = 50,

	ChangeHighway = 51,

	ChangeHighwayLeft = 52,

	ChangeHighwayRight = 53
}

/**
 * @since 12.0
 */
export class CPMapButton extends NSObject implements NSSecureCoding {

	enabled: boolean;

	focusedImage: UIImage | null;

	hidden: boolean;

	image: UIImage | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPMapButton) => void | null; });

	constructor(args: interop.Args<{}, CPMapButton.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHandler(handler: (p1: CPMapButton) => void | null): this;
}

export namespace CPMapButton {
	/** The initializer token objects CPMapButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { handler: (p1: CPMapButton) => void | null; };
}

/**
 * @since 27.0
 */
export class CPMapPanel extends CPPanel {

	readonly buttonConfiguration: CPMapPanelButtonConfiguration | null;

	delegate: CPMapPanelDelegate | null;

	sections: NSArray<CPMapPanelSection>;

	readonly title: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; sections: NSArray<CPMapPanelSection> | CPMapPanelSection[]; buttonConfiguration: CPMapPanelButtonConfiguration | null; });

	constructor(args: interop.Args<{}, CPMapPanel.Initializers>);

	initWithTitleSectionsButtonConfiguration(title: string | null, sections: NSArray<CPMapPanelSection> | CPMapPanelSection[], buttonConfiguration: CPMapPanelButtonConfiguration | null): this;
}

export namespace CPMapPanel {
	/** The initializer token objects CPMapPanel answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; sections: NSArray<CPMapPanelSection> | CPMapPanelSection[]; buttonConfiguration: CPMapPanelButtonConfiguration | null; };
}

/**
 * @since 27.0
 */
export class CPMapPanelButtonConfiguration extends CPPanelButtonConfiguration {

	readonly secondaryButton: CPButton | null;

	travelEstimates: CPTravelEstimates | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { primaryAction: CPTextButton; secondaryAction: CPTextButton | null; }); // inherited from CPPanelButtonConfiguration

	constructor(o: { primaryAction: CPTextButton; secondaryButton: CPButton | null; travelEstimates: CPTravelEstimates; });

	constructor(args: interop.Args<{}, CPMapPanelButtonConfiguration.Initializers>);

	initWithPrimaryActionSecondaryButtonTravelEstimates(primaryAction: CPTextButton, secondaryButton: CPButton | null, travelEstimates: CPTravelEstimates): this;
}

export namespace CPMapPanelButtonConfiguration {
	/** The initializer token objects CPMapPanelButtonConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { primaryAction: CPTextButton; secondaryAction: CPTextButton | null; } | { primaryAction: CPTextButton; secondaryButton: CPButton | null; travelEstimates: CPTravelEstimates; };
}

/**
 * @since 27.0
 */
export interface CPMapPanelDelegate extends NSObjectProtocol {

	panelDidHide?(panel: CPMapPanel): void;

	panelDidShow?(panel: CPMapPanel): void;
}
export var CPMapPanelDelegate: {

	prototype: CPMapPanelDelegate;
};

/**
 * @since 27.0
 */
export class CPMapPanelItem extends CPPanelItem {

	constructor(o: { chargingStationConnection: CPChargingStationConnection; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { gridButtons: NSArray<CPGridButton> | CPGridButton[]; }); // inherited from CPPanelItem

	constructor(o: { listItem: CPListItem; }); // inherited from CPPanelItem

	constructor(o: { mapTemplateWaypoint: CPMapTemplateWaypoint; image: UIImage | null; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(o: { routeChoice: CPRouteChoice; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(o: { routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[]; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(o: { travelEstimates: CPTravelEstimates; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(o: { trip: CPTrip; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; });

	constructor(args: interop.Args<{}, CPMapPanelItem.Initializers>);

	initWithChargingStationConnectionHandler(chargingStationConnection: CPChargingStationConnection, handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;

	initWithMapTemplateWaypointImageHandler(mapTemplateWaypoint: CPMapTemplateWaypoint, image: UIImage | null, handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;

	initWithRouteChoiceHandler(routeChoice: CPRouteChoice, handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;

	initWithRouteDetailsHandler(routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[], handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;

	initWithTravelEstimatesHandler(travelEstimates: CPTravelEstimates, handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;

	initWithTripHandler(trip: CPTrip, handler: (p1: CPMapPanelItem, p2: () => void) => void | null): this;
}

export namespace CPMapPanelItem {
	/** The initializer token objects CPMapPanelItem answers to, for [interop.initializer.args]. */
	type Initializers = { chargingStationConnection: CPChargingStationConnection; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; } | { coder: NSCoder; } | { gridButtons: NSArray<CPGridButton> | CPGridButton[]; } | { listItem: CPListItem; } | { mapTemplateWaypoint: CPMapTemplateWaypoint; image: UIImage | null; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; } | { routeChoice: CPRouteChoice; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; } | { routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[]; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; } | { travelEstimates: CPTravelEstimates; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; } | { trip: CPTrip; handler: (p1: CPMapPanelItem, p2: () => void) => void | null; };
}

/**
 * @since 27.0
 */
export class CPMapPanelSection extends NSObject implements NSSecureCoding {

	items: NSArray<CPMapPanelItem>;

	title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; items: NSArray<CPMapPanelItem> | CPMapPanelItem[]; });

	constructor(args: interop.Args<{}, CPMapPanelSection.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleItems(title: string | null, items: NSArray<CPMapPanelItem> | CPMapPanelItem[]): this;
}

export namespace CPMapPanelSection {
	/** The initializer token objects CPMapPanelSection answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string | null; items: NSArray<CPMapPanelItem> | CPMapPanelItem[]; };
}

/**
 * @since 12.0
 */
export class CPMapTemplate extends CPTemplate implements CPBarButtonProviding {

	automaticallyHidesNavigationBar: boolean;

	readonly currentNavigationAlert: CPNavigationAlert | null;

	guidanceBackgroundColor: UIColor;

	hidesButtonsWithNavigationBar: boolean;

	mapButtons: NSArray<CPMapButton>;

	mapDelegate: CPMapTemplateDelegate | null;

	readonly panningInterfaceVisible: boolean;

	tripEstimateStyle: CPTripEstimateStyle;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPMapTemplate.Initializers>);

	dismissNavigationAlertAnimatedCompletion(animated: boolean, completion: (p1: boolean) => void): void;

	dismissPanningInterfaceAnimated(animated: boolean): void;

	/**
	 * @since 27.0
	 */
	hidePanelWithCompletion(completion: (p1: boolean, p2: NSError | null) => void | null): void;

	hideTripPreviews(): void;

	/**
	 * @since 27.0
	 */
	popPanelWithCompletion(completion: (p1: boolean, p2: NSError | null) => void | null): void;

	presentNavigationAlertAnimated(navigationAlert: CPNavigationAlert, animated: boolean): void;

	/**
	 * @since 27.0
	 */
	pushPanelCompletion(panel: CPMapPanel, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 27.0
	 */
	showPanelCompletion(panel: CPMapPanel, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	showPanningInterfaceAnimated(animated: boolean): void;

	showRouteChoicesPreviewForTripTextConfiguration(tripPreview: CPTrip, textConfiguration: CPTripPreviewTextConfiguration | null): void;

	/**
	 * @since 14.0
	 */
	showTripPreviewsSelectedTripTextConfiguration(tripPreviews: NSArray<CPTrip> | CPTrip[], selectedTrip: CPTrip | null, textConfiguration: CPTripPreviewTextConfiguration | null): void;

	showTripPreviewsTextConfiguration(tripPreviews: NSArray<CPTrip> | CPTrip[], textConfiguration: CPTripPreviewTextConfiguration | null): void;

	startNavigationSessionForTrip(trip: CPTrip): CPNavigationSession;

	updateTravelEstimatesForTrip(estimates: CPTravelEstimates, trip: CPTrip): void;

	updateTravelEstimatesForTripWithTimeRemainingColor(estimates: CPTravelEstimates, trip: CPTrip, timeRemainingColor: CPTimeRemainingColor): void;
}

export namespace CPMapTemplate {
	/** The initializer token objects CPMapTemplate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export interface CPMapTemplateDelegate extends NSObjectProtocol {

	mapTemplateDidBeginPanGesture?(mapTemplate: CPMapTemplate): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidBeginPitchGesture?(mapTemplate: CPMapTemplate): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidBeginRotationGesture?(mapTemplate: CPMapTemplate): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidBeginZoomGesture?(mapTemplate: CPMapTemplate): void;

	mapTemplateDidCancelNavigation?(mapTemplate: CPMapTemplate): void;

	mapTemplateDidDismissNavigationAlertDismissalContext?(mapTemplate: CPMapTemplate, navigationAlert: CPNavigationAlert, dismissalContext: CPNavigationAlertDismissalContext): void;

	mapTemplateDidDismissPanningInterface?(mapTemplate: CPMapTemplate): void;

	mapTemplateDidEndPanGestureWithVelocity?(mapTemplate: CPMapTemplate, velocity: CGPoint): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidEndZoomGestureWithVelocity?(mapTemplate: CPMapTemplate, velocity: number): void;

	/**
	 * @since 26.4
	 */
	mapTemplateDidFailToShareDestinationForTripError?(mapTemplate: CPMapTemplate, trip: CPTrip, error: NSError): void;

	/**
	 * @since 26.4
	 */
	mapTemplateDidReceiveRequestForDestination?(mapTemplate: CPMapTemplate, waypoint: CPNavigationWaypoint): void;

	/**
	 * @since 26.4
	 */
	mapTemplateDidReceiveUpdatedRouteSource?(mapTemplate: CPMapTemplate, routeSource: CPRouteSource): void;

	/**
	 * @since 27.0
	 */
	mapTemplateDidRequestMultiStopCardConfigurationWithCompletion?(mapTemplate: CPMapTemplate, completion: (p1: CPMultiStopCardConfiguration) => void): void;

	/**
	 * @since 26.4
	 */
	mapTemplateDidRequestToInsertWaypointIntoSegmentCompletion?(mapTemplate: CPMapTemplate, waypoint: CPNavigationWaypoint, segment: CPRouteSegment, completion: (p1: CPTravelEstimates) => void): void;

	/**
	 * @since 27.0
	 */
	mapTemplateDidRequestToRemoveDestination?(mapTemplate: CPMapTemplate, waypoint: CPNavigationWaypoint): void;

	/**
	 * @since 27.0
	 */
	mapTemplateDidRequestToRemoveWaypoint?(mapTemplate: CPMapTemplate, waypoint: CPNavigationWaypoint): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidRotateWithCenterRotationVelocity?(mapTemplate: CPMapTemplate, center: CGPoint, rotation: number, velocity: number): void;

	/**
	 * @since 26.4
	 */
	mapTemplateDidShareDestinationForTrip?(mapTemplate: CPMapTemplate, trip: CPTrip): void;

	mapTemplateDidShowNavigationAlert?(mapTemplate: CPMapTemplate, navigationAlert: CPNavigationAlert): void;

	mapTemplateDidShowPanningInterface?(mapTemplate: CPMapTemplate): void;

	mapTemplateDidUpdatePanGestureWithTranslationVelocity?(mapTemplate: CPMapTemplate, translation: CGPoint, velocity: CGPoint): void;

	/**
	 * @since 27.0
	 */
	mapTemplateDidUpdateRouteSharingEnabled?(mapTemplate: CPMapTemplate, enabled: boolean): void;

	/**
	 * @since 26.0
	 */
	mapTemplateDidUpdateZoomGestureWithCenterScaleVelocity?(mapTemplate: CPMapTemplate, center: CGPoint, scale: number, velocity: number): void;

	mapTemplateDisplayStyleForManeuver?(mapTemplate: CPMapTemplate, maneuver: CPManeuver): CPManeuverDisplayStyle;

	/**
	 * @since 26.4
	 */
	mapTemplateMapTemplateWaypointAcceptedForSegment?(mapTemplate: CPMapTemplate, waypoint: CPNavigationWaypoint, accepted: boolean, segment: CPRouteSegment | null): void;

	mapTemplatePanBeganWithDirection?(mapTemplate: CPMapTemplate, direction: CPPanDirection): void;

	mapTemplatePanEndedWithDirection?(mapTemplate: CPMapTemplate, direction: CPPanDirection): void;

	mapTemplatePanWithDirection?(mapTemplate: CPMapTemplate, direction: CPPanDirection): void;

	/**
	 * @since 26.0
	 */
	mapTemplatePitchEndedWithCenter?(mapTemplate: CPMapTemplate, center: CGPoint): void;

	/**
	 * @since 26.0
	 */
	mapTemplatePitchWithCenter?(mapTemplate: CPMapTemplate, center: CGPoint): void;

	/**
	 * @since 26.0
	 */
	mapTemplateRotationDidEndWithVelocity?(mapTemplate: CPMapTemplate, velocity: number): void;

	mapTemplateSelectedPreviewForTripUsingRouteChoice?(mapTemplate: CPMapTemplate, trip: CPTrip, routeChoice: CPRouteChoice): void;

	/**
	 * @since 27.0
	 */
	mapTemplateShouldProvideMultiStopRouting?(mapTemplate: CPMapTemplate): boolean;

	/**
	 * @since 17.4
	 */
	mapTemplateShouldProvideNavigationMetadata?(mapTemplate: CPMapTemplate): boolean;

	/**
	 * @since 26.4
	 */
	mapTemplateShouldProvideRouteSharing?(mapTemplate: CPMapTemplate): boolean;

	mapTemplateShouldShowNotificationForManeuver?(mapTemplate: CPMapTemplate, maneuver: CPManeuver): boolean;

	mapTemplateShouldShowNotificationForNavigationAlert?(mapTemplate: CPMapTemplate, navigationAlert: CPNavigationAlert): boolean;

	mapTemplateShouldUpdateNotificationForManeuverWithTravelEstimates?(mapTemplate: CPMapTemplate, maneuver: CPManeuver, travelEstimates: CPTravelEstimates): boolean;

	mapTemplateStartedTripUsingRouteChoice?(mapTemplate: CPMapTemplate, trip: CPTrip, routeChoice: CPRouteChoice): void;

	mapTemplateWillDismissNavigationAlertDismissalContext?(mapTemplate: CPMapTemplate, navigationAlert: CPNavigationAlert, dismissalContext: CPNavigationAlertDismissalContext): void;

	mapTemplateWillDismissPanningInterface?(mapTemplate: CPMapTemplate): void;

	/**
	 * @since 26.4
	 */
	mapTemplateWillShareDestinationForTrip?(mapTemplate: CPMapTemplate, trip: CPTrip): void;

	mapTemplateWillShowNavigationAlert?(mapTemplate: CPMapTemplate, navigationAlert: CPNavigationAlert): void;
}
export var CPMapTemplateDelegate: {

	prototype: CPMapTemplateDelegate;
};

/**
 * @since 26.4
 */
export class CPMapTemplateWaypoint extends NSObject implements NSSecureCoding {

	travelEstimates: CPTravelEstimates;

	waypoint: CPNavigationWaypoint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { waypoint: CPNavigationWaypoint; travelEstimates: CPTravelEstimates; });

	constructor(args: interop.Args<{}, CPMapTemplateWaypoint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithWaypointTravelEstimates(waypoint: CPNavigationWaypoint, travelEstimates: CPTravelEstimates): this;
}

export namespace CPMapTemplateWaypoint {
	/** The initializer token objects CPMapTemplateWaypoint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { waypoint: CPNavigationWaypoint; travelEstimates: CPTravelEstimates; };
}

export var CPMaximumListSectionImageSize: CGSize;

export var CPMaximumMessageItemImageSize: CGSize;

export var CPMaximumMessageItemLeadingDetailTextImageSize: CGSize;

export var CPMaximumNumberOfGridImages: number;

/**
 * @since 14.0
 */
export class CPMessageComposeBarButton extends CPBarButton {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { image: UIImage; });

	/**
	 * @since 12.0
	 * @deprecated 14.0
	 */
	constructor(o: { type: CPBarButtonType; handler: (p1: CPBarButton) => void | null; }); // inherited from CPBarButton

	constructor(args: interop.Args<{}, CPMessageComposeBarButton.Initializers>);

	initWithImage(image: UIImage): this;
}

export namespace CPMessageComposeBarButton {
	/** The initializer token objects CPMessageComposeBarButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { image: UIImage; } | { type: CPBarButtonType; handler: (p1: CPBarButton) => void | null; };
}

/**
 * @since 26.0
 */
export class CPMessageGridItemConfiguration extends NSObject {

	readonly conversationIdentifier: string;

	unread: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { conversationIdentifier: string; unread: boolean; });

	constructor(args: interop.Args<{}, CPMessageGridItemConfiguration.Initializers>);

	initWithConversationIdentifierUnread(conversationIdentifier: string, unread: boolean): this;
}

export namespace CPMessageGridItemConfiguration {
	/** The initializer token objects CPMessageGridItemConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { conversationIdentifier: string; unread: boolean; };
}

export const enum CPMessageLeadingItem {

	None = 0,

	Pin = 1,

	Star = 2
}

/**
 * @since 14.0
 */
export class CPMessageListItem extends NSObject implements CPListTemplateItem {

	conversationIdentifier: string | null;

	detailText: string | null;

	leadingConfiguration: CPMessageListItemLeadingConfiguration;

	/**
	 * @since 26.0
	 */
	leadingDetailTextImage: UIImage | null;

	phoneOrEmailAddress: string | null;

	text: string | null;

	trailingConfiguration: CPMessageListItemTrailingConfiguration | null;

	trailingText: string | null;

	/**
	 * @since 15.0
	 */
	enabled: boolean; // inherited from CPListTemplateItem

	userInfo: any | null; // inherited from CPListTemplateItem

	constructor(); // inherited from NSObject

	constructor(o: { conversationIdentifier: string; text: string; leadingConfiguration: CPMessageListItemLeadingConfiguration; trailingConfiguration: CPMessageListItemTrailingConfiguration | null; detailText: string | null; trailingText: string | null; });

	constructor(o: { fullName: string; phoneOrEmailAddress: string; leadingConfiguration: CPMessageListItemLeadingConfiguration; trailingConfiguration: CPMessageListItemTrailingConfiguration | null; detailText: string | null; trailingText: string | null; });

	constructor(args: interop.Args<{}, CPMessageListItem.Initializers>);

	initWithConversationIdentifierTextLeadingConfigurationTrailingConfigurationDetailTextTrailingText(conversationIdentifier: string, text: string, leadingConfiguration: CPMessageListItemLeadingConfiguration, trailingConfiguration: CPMessageListItemTrailingConfiguration | null, detailText: string | null, trailingText: string | null): this;

	initWithFullNamePhoneOrEmailAddressLeadingConfigurationTrailingConfigurationDetailTextTrailingText(fullName: string, phoneOrEmailAddress: string, leadingConfiguration: CPMessageListItemLeadingConfiguration, trailingConfiguration: CPMessageListItemTrailingConfiguration | null, detailText: string | null, trailingText: string | null): this;
}

export namespace CPMessageListItem {
	/** The initializer token objects CPMessageListItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { conversationIdentifier: string; text: string; leadingConfiguration: CPMessageListItemLeadingConfiguration; trailingConfiguration: CPMessageListItemTrailingConfiguration | null; detailText: string | null; trailingText: string | null; } | { fullName: string; phoneOrEmailAddress: string; leadingConfiguration: CPMessageListItemLeadingConfiguration; trailingConfiguration: CPMessageListItemTrailingConfiguration | null; detailText: string | null; trailingText: string | null; };
}

/**
 * @since 14.0
 */
export class CPMessageListItemLeadingConfiguration extends NSObject {

	readonly leadingImage: UIImage | null;

	readonly leadingItem: CPMessageLeadingItem;

	readonly unread: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { leadingItem: CPMessageLeadingItem; leadingImage: UIImage | null; unread: boolean; });

	constructor(args: interop.Args<{}, CPMessageListItemLeadingConfiguration.Initializers>);

	initWithLeadingItemLeadingImageUnread(leadingItem: CPMessageLeadingItem, leadingImage: UIImage | null, unread: boolean): this;
}

export namespace CPMessageListItemLeadingConfiguration {
	/** The initializer token objects CPMessageListItemLeadingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { leadingItem: CPMessageLeadingItem; leadingImage: UIImage | null; unread: boolean; };
}

/**
 * @since 14.0
 */
export class CPMessageListItemTrailingConfiguration extends NSObject {

	readonly trailingImage: UIImage | null;

	readonly trailingItem: CPMessageTrailingItem;

	constructor(); // inherited from NSObject

	constructor(o: { trailingItem: CPMessageTrailingItem; trailingImage: UIImage | null; });

	constructor(args: interop.Args<{}, CPMessageListItemTrailingConfiguration.Initializers>);

	initWithTrailingItemTrailingImage(trailingItem: CPMessageTrailingItem, trailingImage: UIImage | null): this;
}

export namespace CPMessageListItemTrailingConfiguration {
	/** The initializer token objects CPMessageListItemTrailingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { trailingItem: CPMessageTrailingItem; trailingImage: UIImage | null; };
}

export const enum CPMessageTrailingItem {

	None = 0,

	Mute = 1
}

/**
 * @since 27.0
 */
export class CPMultiStopCardConfiguration extends NSObject implements NSSecureCoding {

	readonly buttons: NSArray<CPTextButton>;

	readonly image: UIImage | null;

	readonly title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; buttons: NSArray<CPTextButton> | CPTextButton[]; });

	constructor(o: { title: string | null; buttons: NSArray<CPTextButton> | CPTextButton[]; image: UIImage | null; });

	constructor(args: interop.Args<{}, CPMultiStopCardConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleButtons(title: string | null, buttons: NSArray<CPTextButton> | CPTextButton[]): this;

	initWithTitleButtonsImage(title: string | null, buttons: NSArray<CPTextButton> | CPTextButton[], image: UIImage | null): this;
}

export namespace CPMultiStopCardConfiguration {
	/** The initializer token objects CPMultiStopCardConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: string | null; buttons: NSArray<CPTextButton> | CPTextButton[]; } | { title: string | null; buttons: NSArray<CPTextButton> | CPTextButton[]; image: UIImage | null; };
}

/**
 * @since 12.0
 */
export class CPNavigationAlert extends NSObject implements NSSecureCoding {

	/**
	 * @since 27.0
	 */
	readonly actions: NSArray<CPAlertAction>;

	/**
	 * @since 27.0
	 */
	readonly alertImage: UIImage | null;

	/**
	 * @since 27.0
	 */
	readonly avatarImage: UIImage | null;

	readonly duration: number;

	readonly image: UIImage | null;

	readonly imageSet: CPImageSet | null;

	readonly primaryAction: CPAlertAction;

	readonly secondaryAction: CPAlertAction | null;

	/**
	 * @since 27.0
	 */
	showsCloseButton: boolean;

	readonly subtitleVariants: NSArray<string>;

	readonly titleVariants: NSArray<string>;

	/**
	 * @since 27.0
	 */
	static readonly maximumActionsCount: number;

	/**
	 * @since 27.0
	 */
	static readonly maximumAlertImageSize: CGSize;

	/**
	 * @since 27.0
	 */
	static readonly maximumAvatarImageSize: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 27.0
	 */
	constructor(o: { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[]; avatarImage: UIImage | null; alertImage: UIImage | null; actions: NSArray<CPAlertAction> | CPAlertAction[]; duration: number; });

	constructor(o: { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[] | null; image: UIImage | null; primaryAction: CPAlertAction; secondaryAction: CPAlertAction | null; duration: number; });

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	constructor(o: { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[] | null; imageSet: CPImageSet | null; primaryAction: CPAlertAction; secondaryAction: CPAlertAction | null; duration: number; });

	constructor(args: interop.Args<{}, CPNavigationAlert.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 27.0
	 */
	initWithTitleVariantsSubtitleVariantsAvatarImageAlertImageActionsDuration(titleVariants: NSArray<string> | string[], subtitleVariants: NSArray<string> | string[], avatarImage: UIImage | null, alertImage: UIImage | null, actions: NSArray<CPAlertAction> | CPAlertAction[], duration: number): this;

	initWithTitleVariantsSubtitleVariantsImagePrimaryActionSecondaryActionDuration(titleVariants: NSArray<string> | string[], subtitleVariants: NSArray<string> | string[] | null, image: UIImage | null, primaryAction: CPAlertAction, secondaryAction: CPAlertAction | null, duration: number): this;

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	initWithTitleVariantsSubtitleVariantsImageSetPrimaryActionSecondaryActionDuration(titleVariants: NSArray<string> | string[], subtitleVariants: NSArray<string> | string[] | null, imageSet: CPImageSet | null, primaryAction: CPAlertAction, secondaryAction: CPAlertAction | null, duration: number): this;

	updateTitleVariantsSubtitleVariants(newTitleVariants: NSArray<string> | string[], newSubtitleVariants: NSArray<string> | string[]): void;

	/**
	 * @since 27.0
	 */
	updateTitleVariantsSubtitleVariantsAvatarImageAlertImageActionsDuration(newTitleVariants: NSArray<string> | string[], newSubtitleVariants: NSArray<string> | string[], avatarImage: UIImage | null, alertImage: UIImage | null, actions: NSArray<CPAlertAction> | CPAlertAction[], duration: number): void;
}

export namespace CPNavigationAlert {
	/** The initializer token objects CPNavigationAlert answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[]; avatarImage: UIImage | null; alertImage: UIImage | null; actions: NSArray<CPAlertAction> | CPAlertAction[]; duration: number; } | { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[] | null; image: UIImage | null; primaryAction: CPAlertAction; secondaryAction: CPAlertAction | null; duration: number; } | { titleVariants: NSArray<string> | string[]; subtitleVariants: NSArray<string> | string[] | null; imageSet: CPImageSet | null; primaryAction: CPAlertAction; secondaryAction: CPAlertAction | null; duration: number; };
}

/**
 * @since 12.0
 */
export const enum CPNavigationAlertDismissalContext {

	Timeout = 0,

	UserDismissed = 1,

	SystemDismissed = 2
}

export var CPNavigationAlertMinimumDuration: number;

/**
 * @since 12.0
 */
export class CPNavigationSession extends NSObject {

	/**
	 * @since 17.4
	 */
	currentLaneGuidance: CPLaneGuidance | null;

	/**
	 * @since 17.4
	 */
	currentRoadNameVariants: NSArray<string>;

	/**
	 * @since 26.4
	 */
	currentSegment: CPRouteSegment;

	/**
	 * @since 17.4
	 */
	maneuverState: CPManeuverState;

	/**
	 * @since 27.0
	 */
	optionsPanel: CPMapPanel | null;

	/**
	 * @since 26.4
	 */
	readonly routeSegments: NSArray<CPRouteSegment>;

	/**
	 * @since 27.0
	 */
	readonly routeSharingEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly routeSharingSupported: boolean;

	readonly trip: CPTrip;

	upcomingManeuvers: NSArray<CPManeuver>;

	/**
	 * @since 17.4
	 */
	addLaneGuidances(laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[]): void;

	/**
	 * @since 17.4
	 */
	addManeuvers(maneuvers: NSArray<CPManeuver> | CPManeuver[]): void;

	/**
	 * @since 26.4
	 */
	addRouteSegments(routeSegments: NSArray<CPRouteSegment> | CPRouteSegment[]): void;

	cancelTrip(): void;

	finishTrip(): void;

	pauseTripForReasonDescription(reason: CPTripPauseReason, description: string | null): void;

	/**
	 * @since 15.4
	 */
	pauseTripForReasonDescriptionTurnCardColor(reason: CPTripPauseReason, description: string | null, turnCardColor: UIColor | null): void;

	/**
	 * @since 27.0
	 */
	resumeNavigationWithUpdatedTripRouteSegmentsCurrentSegmentRerouteReason(trip: CPTrip, routeSegments: NSArray<CPRouteSegment> | CPRouteSegment[], currentSegment: CPRouteSegment, rerouteReason: CPRerouteReason): void;

	/**
	 * @since 17.4
	 */
	resumeTripWithUpdatedRouteInformation(routeInformation: CPRouteInformation): void;

	/**
	 * @since 26.4
	 */
	resumeTripWithUpdatedRouteSegmentsCurrentSegmentRerouteReason(routeSegments: NSArray<CPRouteSegment> | CPRouteSegment[], currentSegment: CPRouteSegment, rerouteReason: CPRerouteReason): void;

	updateTravelEstimatesForManeuver(estimates: CPTravelEstimates, maneuver: CPManeuver): void;
}

export namespace CPNavigationSession {
	/** The initializer token objects CPNavigationSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.4
 */
export class CPNavigationWaypoint extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.4
	 * @deprecated 27.0
	 */
	readonly address: string | null;

	/**
	 * @since 27.0
	 */
	readonly addressVariants: NSArray<string>;

	readonly centerPoint: CPLocationCoordinate3D;

	readonly entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | null;

	readonly entryPointsCount: number;

	readonly locationThreshold: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 26.4
	 * @deprecated 27.0
	 */
	readonly name: string | null;

	/**
	 * @since 27.0
	 */
	readonly nameVariants: NSArray<string>;

	readonly timeZone: NSTimeZone | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	/**
	 * @since 26.4
	 * @deprecated 27.0
	 */
	constructor(o: { centerPoint: CPLocationCoordinate3D; locationThreshold: NSMeasurement<NSUnitLength> | null; name: string | null; address: string | null; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; timeZone: NSTimeZone | null; });

	constructor(o: { centerPoint: CPLocationCoordinate3D; locationThreshold: NSMeasurement<NSUnitLength> | null; nameVariants: NSArray<string> | string[]; addressVariants: NSArray<string> | string[]; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; timeZone: NSTimeZone | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mapItem: MKMapItem; locationThreshold: NSMeasurement<NSUnitLength> | null; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; });

	constructor(args: interop.Args<{}, CPNavigationWaypoint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 26.4
	 * @deprecated 27.0
	 */
	initWithCenterPointLocationThresholdNameAddressEntryPointsEntryPointsCountTimeZone(centerPoint: CPLocationCoordinate3D, locationThreshold: NSMeasurement<NSUnitLength> | null, name: string | null, address: string | null, entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView, entryPointsCount: number, timeZone: NSTimeZone | null): this;

	initWithCenterPointLocationThresholdNameVariantsAddressVariantsEntryPointsEntryPointsCountTimeZone(centerPoint: CPLocationCoordinate3D, locationThreshold: NSMeasurement<NSUnitLength> | null, nameVariants: NSArray<string> | string[], addressVariants: NSArray<string> | string[], entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView, entryPointsCount: number, timeZone: NSTimeZone | null): this;

	initWithCoder(coder: NSCoder): this;

	initWithMapItemLocationThresholdEntryPointsEntryPointsCount(mapItem: MKMapItem, locationThreshold: NSMeasurement<NSUnitLength> | null, entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView, entryPointsCount: number): this;
}

export namespace CPNavigationWaypoint {
	/** The initializer token objects CPNavigationWaypoint answers to, for [interop.initializer.args]. */
	type Initializers = { centerPoint: CPLocationCoordinate3D; locationThreshold: NSMeasurement<NSUnitLength> | null; name: string | null; address: string | null; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; timeZone: NSTimeZone | null; } | { centerPoint: CPLocationCoordinate3D; locationThreshold: NSMeasurement<NSUnitLength> | null; nameVariants: NSArray<string> | string[]; addressVariants: NSArray<string> | string[]; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; timeZone: NSTimeZone | null; } | { coder: NSCoder; } | { mapItem: MKMapItem; locationThreshold: NSMeasurement<NSUnitLength> | null; entryPoints: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; entryPointsCount: number; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingAddToLibraryButton extends CPNowPlayingButton {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(args: interop.Args<{}, CPNowPlayingAddToLibraryButton.Initializers>);
}

export namespace CPNowPlayingAddToLibraryButton {
	/** The initializer token objects CPNowPlayingAddToLibraryButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingButton extends NSObject implements NSSecureCoding {

	enabled: boolean;

	selected: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; });

	constructor(args: interop.Args<{}, CPNowPlayingButton.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHandler(handler: (p1: CPNowPlayingButton) => void | null): this;
}

export namespace CPNowPlayingButton {
	/** The initializer token objects CPNowPlayingButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

export var CPNowPlayingButtonMaximumImageSize: CGSize;

/**
 * @since 14.0
 */
export class CPNowPlayingImageButton extends CPNowPlayingButton {

	readonly image: UIImage | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(o: { image: UIImage; handler: (p1: CPNowPlayingButton) => void | null; });

	constructor(args: interop.Args<{}, CPNowPlayingImageButton.Initializers>);

	initWithImageHandler(image: UIImage, handler: (p1: CPNowPlayingButton) => void | null): this;
}

export namespace CPNowPlayingImageButton {
	/** The initializer token objects CPNowPlayingImageButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; } | { image: UIImage; handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingMode extends NSObject implements NSSecureCoding {

	static readonly defaultNowPlayingMode: CPNowPlayingMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPNowPlayingMode.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPNowPlayingMode {
	/** The initializer token objects CPNowPlayingMode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingModeSports extends CPNowPlayingMode implements NSSecureCoding {

	readonly backgroundArtwork: UIImage | null;

	readonly eventStatus: CPNowPlayingSportsEventStatus | null;

	readonly leftTeam: CPNowPlayingSportsTeam;

	readonly rightTeam: CPNowPlayingSportsTeam;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { leftTeam: CPNowPlayingSportsTeam; rightTeam: CPNowPlayingSportsTeam; eventStatus: CPNowPlayingSportsEventStatus | null; backgroundArtwork: UIImage | null; });

	constructor(args: interop.Args<{}, CPNowPlayingModeSports.Initializers>);

	initWithLeftTeamRightTeamEventStatusBackgroundArtwork(leftTeam: CPNowPlayingSportsTeam, rightTeam: CPNowPlayingSportsTeam, eventStatus: CPNowPlayingSportsEventStatus | null, backgroundArtwork: UIImage | null): this;
}

export namespace CPNowPlayingModeSports {
	/** The initializer token objects CPNowPlayingModeSports answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { leftTeam: CPNowPlayingSportsTeam; rightTeam: CPNowPlayingSportsTeam; eventStatus: CPNowPlayingSportsEventStatus | null; backgroundArtwork: UIImage | null; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingMoreButton extends CPNowPlayingButton {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(args: interop.Args<{}, CPNowPlayingMoreButton.Initializers>);
}

export namespace CPNowPlayingMoreButton {
	/** The initializer token objects CPNowPlayingMoreButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingPlaybackRateButton extends CPNowPlayingButton {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(args: interop.Args<{}, CPNowPlayingPlaybackRateButton.Initializers>);
}

export namespace CPNowPlayingPlaybackRateButton {
	/** The initializer token objects CPNowPlayingPlaybackRateButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingRepeatButton extends CPNowPlayingButton {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(args: interop.Args<{}, CPNowPlayingRepeatButton.Initializers>);
}

export namespace CPNowPlayingRepeatButton {
	/** The initializer token objects CPNowPlayingRepeatButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingShuffleButton extends CPNowPlayingButton {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handler: (p1: CPNowPlayingButton) => void | null; }); // inherited from CPNowPlayingButton

	constructor(args: interop.Args<{}, CPNowPlayingShuffleButton.Initializers>);
}

export namespace CPNowPlayingShuffleButton {
	/** The initializer token objects CPNowPlayingShuffleButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handler: (p1: CPNowPlayingButton) => void | null; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingSportsClock extends NSObject implements NSSecureCoding {

	readonly countsUp: boolean;

	readonly paused: boolean;

	readonly timeValue: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { elapsedTime: number; paused: boolean; });

	constructor(o: { timeRemaining: number; paused: boolean; });

	constructor(args: interop.Args<{}, CPNowPlayingSportsClock.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithElapsedTimePaused(elapsedTime: number, paused: boolean): this;

	initWithTimeRemainingPaused(timeRemaining: number, paused: boolean): this;
}

export namespace CPNowPlayingSportsClock {
	/** The initializer token objects CPNowPlayingSportsClock answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { elapsedTime: number; paused: boolean; } | { timeRemaining: number; paused: boolean; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingSportsEventStatus extends NSObject implements NSSecureCoding {

	readonly eventClock: CPNowPlayingSportsClock | null;

	readonly eventStatusImage: UIImage | null;

	readonly eventStatusText: NSArray<string> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { eventStatusText: NSArray<string> | string[] | null; eventStatusImage: UIImage | null; eventClock: CPNowPlayingSportsClock | null; });

	constructor(args: interop.Args<{}, CPNowPlayingSportsEventStatus.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithEventStatusTextEventStatusImageEventClock(eventStatusText: NSArray<string> | string[] | null, eventStatusImage: UIImage | null, eventClock: CPNowPlayingSportsClock | null): this;
}

export namespace CPNowPlayingSportsEventStatus {
	/** The initializer token objects CPNowPlayingSportsEventStatus answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { eventStatusText: NSArray<string> | string[] | null; eventStatusImage: UIImage | null; eventClock: CPNowPlayingSportsClock | null; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingSportsTeam extends NSObject implements NSSecureCoding {

	readonly eventScore: string;

	readonly favorite: boolean;

	readonly logo: CPNowPlayingSportsTeamLogo;

	readonly name: string;

	readonly possessionIndicator: UIImage | null;

	readonly teamStandings: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; logo: CPNowPlayingSportsTeamLogo; teamStandings: string | null; eventScore: string; possessionIndicator: UIImage | null; favorite: boolean; });

	constructor(args: interop.Args<{}, CPNowPlayingSportsTeam.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameLogoTeamStandingsEventScorePossessionIndicatorFavorite(name: string, logo: CPNowPlayingSportsTeamLogo, teamStandings: string | null, eventScore: string, possessionIndicator: UIImage | null, favorite: boolean): this;
}

export namespace CPNowPlayingSportsTeam {
	/** The initializer token objects CPNowPlayingSportsTeam answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string; logo: CPNowPlayingSportsTeamLogo; teamStandings: string | null; eventScore: string; possessionIndicator: UIImage | null; favorite: boolean; };
}

/**
 * @since 18.4
 */
export class CPNowPlayingSportsTeamLogo extends NSObject implements NSSecureCoding {

	readonly initials: string | null;

	readonly logo: UIImage | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { teamInitials: string; });

	constructor(o: { teamLogo: UIImage; });

	constructor(args: interop.Args<{}, CPNowPlayingSportsTeamLogo.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTeamInitials(teamInitials: string): this;

	initWithTeamLogo(teamLogo: UIImage): this;
}

export namespace CPNowPlayingSportsTeamLogo {
	/** The initializer token objects CPNowPlayingSportsTeamLogo answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { teamInitials: string; } | { teamLogo: UIImage; };
}

/**
 * @since 14.0
 */
export class CPNowPlayingTemplate extends CPTemplate {

	albumArtistButtonEnabled: boolean;

	/**
	 * @since 27.0
	 */
	allowsMiniPlayer: boolean;

	readonly nowPlayingButtons: NSArray<CPNowPlayingButton>;

	/**
	 * @since 18.4
	 */
	nowPlayingMode: CPNowPlayingMode | null;

	upNextButtonEnabled: boolean;

	upNextTitle: string;

	static readonly sharedTemplate: CPNowPlayingTemplate;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPNowPlayingTemplate.Initializers>);

	addObserver(observer: CPNowPlayingTemplateObserver): void;

	removeObserver(observer: CPNowPlayingTemplateObserver): void;

	updateNowPlayingButtons(nowPlayingButtons: NSArray<CPNowPlayingButton> | CPNowPlayingButton[]): void;
}

export namespace CPNowPlayingTemplate {
	/** The initializer token objects CPNowPlayingTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export interface CPNowPlayingTemplateObserver extends NSObjectProtocol {

	nowPlayingTemplateAlbumArtistButtonTapped?(nowPlayingTemplate: CPNowPlayingTemplate): void;

	nowPlayingTemplateUpNextButtonTapped?(nowPlayingTemplate: CPNowPlayingTemplate): void;
}
export var CPNowPlayingTemplateObserver: {

	prototype: CPNowPlayingTemplateObserver;
};

/**
 * @since 12.0
 */
export const enum CPPanDirection {

	None = 0,

	Left = 1,

	Right = 2,

	Up = 4,

	Down = 8
}

/**
 * @since 27.0
 */
export class CPPanel extends NSObject implements NSSecureCoding {

	showsCloseButton: boolean;

	static readonly maximumPanelItemsCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPPanel.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPPanel {
	/** The initializer token objects CPPanel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class CPPanelButtonConfiguration extends NSObject implements NSSecureCoding {

	readonly primaryAction: CPTextButton;

	readonly secondaryAction: CPTextButton | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { primaryAction: CPTextButton; secondaryAction: CPTextButton | null; });

	constructor(args: interop.Args<{}, CPPanelButtonConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPrimaryActionSecondaryAction(primaryAction: CPTextButton, secondaryAction: CPTextButton | null): this;
}

export namespace CPPanelButtonConfiguration {
	/** The initializer token objects CPPanelButtonConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { primaryAction: CPTextButton; secondaryAction: CPTextButton | null; };
}

/**
 * @since 27.0
 */
export class CPPanelItem extends NSObject implements NSSecureCoding {

	enabled: boolean;

	showsBottomSeparator: boolean;

	userInfo: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { gridButtons: NSArray<CPGridButton> | CPGridButton[]; });

	constructor(o: { listItem: CPListItem; });

	constructor(args: interop.Args<{}, CPPanelItem.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithGridButtons(gridButtons: NSArray<CPGridButton> | CPGridButton[]): this;

	initWithListItem(listItem: CPListItem): this;
}

export namespace CPPanelItem {
	/** The initializer token objects CPPanelItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { gridButtons: NSArray<CPGridButton> | CPGridButton[]; } | { listItem: CPListItem; };
}

/**
 * @since 26.4
 */
export interface CPPlayableItem extends NSObjectProtocol {

	/**
	 * @since 26.4
	 */
	playbackConfiguration: CPPlaybackConfiguration | null;
}
export var CPPlayableItem: {

	prototype: CPPlayableItem;
};

export const enum CPPlaybackAction {

	None = 0,

	Play = 1,

	Pause = 2,

	Replay = 3
}

/**
 * @since 26.4
 */
export class CPPlaybackConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 26.4
	 */
	readonly duration: CMTime;

	/**
	 * @since 26.4
	 */
	readonly elapsedTime: CMTime;

	/**
	 * @since 26.4
	 */
	readonly playbackAction: CPPlaybackAction;

	/**
	 * @since 26.4
	 */
	readonly preferredPresentation: CPPlaybackPresentation;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { preferredPresentation: CPPlaybackPresentation; playbackAction: CPPlaybackAction; elapsedTime: CMTime; duration: CMTime; });

	constructor(args: interop.Args<{}, CPPlaybackConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.4
	 */
	initWithPreferredPresentationPlaybackActionElapsedTimeDuration(preferredPresentation: CPPlaybackPresentation, playbackAction: CPPlaybackAction, elapsedTime: CMTime, duration: CMTime): this;
}

export namespace CPPlaybackConfiguration {
	/** The initializer token objects CPPlaybackConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { preferredPresentation: CPPlaybackPresentation; playbackAction: CPPlaybackAction; elapsedTime: CMTime; duration: CMTime; };
}

export const enum CPPlaybackPresentation {

	None = 0,

	Audio = 1,

	Video = 2
}

/**
 * @since 14.0
 */
export class CPPointOfInterest extends NSObject implements NSSecureCoding {

	detailSubtitle: string | null;

	detailSummary: string | null;

	detailTitle: string | null;

	location: MKMapItem;

	pinImage: UIImage | null;

	primaryButton: CPTextButton | null;

	secondaryButton: CPTextButton | null;

	/**
	 * @since 16.0
	 */
	selectedPinImage: UIImage | null;

	subtitle: string | null;

	summary: string | null;

	title: string;

	userInfo: any | null;

	/**
	 * @since 16.0
	 */
	static readonly pinImageSize: CGSize;

	/**
	 * @since 16.0
	 */
	static readonly selectedPinImageSize: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { location: MKMapItem; title: string; subtitle: string | null; summary: string | null; detailTitle: string | null; detailSubtitle: string | null; detailSummary: string | null; pinImage: UIImage | null; });

	/**
	 * @since 16.0
	 */
	constructor(o: { location: MKMapItem; title: string; subtitle: string | null; summary: string | null; detailTitle: string | null; detailSubtitle: string | null; detailSummary: string | null; pinImage: UIImage | null; selectedPinImage: UIImage | null; });

	constructor(args: interop.Args<{}, CPPointOfInterest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLocationTitleSubtitleSummaryDetailTitleDetailSubtitleDetailSummaryPinImage(location: MKMapItem, title: string, subtitle: string | null, summary: string | null, detailTitle: string | null, detailSubtitle: string | null, detailSummary: string | null, pinImage: UIImage | null): this;

	/**
	 * @since 16.0
	 */
	initWithLocationTitleSubtitleSummaryDetailTitleDetailSubtitleDetailSummaryPinImageSelectedPinImage(location: MKMapItem, title: string, subtitle: string | null, summary: string | null, detailTitle: string | null, detailSubtitle: string | null, detailSummary: string | null, pinImage: UIImage | null, selectedPinImage: UIImage | null): this;
}

export namespace CPPointOfInterest {
	/** The initializer token objects CPPointOfInterest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { location: MKMapItem; title: string; subtitle: string | null; summary: string | null; detailTitle: string | null; detailSubtitle: string | null; detailSummary: string | null; pinImage: UIImage | null; } | { location: MKMapItem; title: string; subtitle: string | null; summary: string | null; detailTitle: string | null; detailSubtitle: string | null; detailSummary: string | null; pinImage: UIImage | null; selectedPinImage: UIImage | null; };
}

/**
 * @since 14.0
 */
export class CPPointOfInterestTemplate extends CPTemplate implements CPBarButtonProviding {

	pointOfInterestDelegate: CPPointOfInterestTemplateDelegate | null;

	readonly pointsOfInterest: NSArray<CPPointOfInterest>;

	selectedIndex: number;

	title: string;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string; pointsOfInterest: NSArray<CPPointOfInterest> | CPPointOfInterest[]; selectedIndex: number; });

	constructor(args: interop.Args<{}, CPPointOfInterestTemplate.Initializers>);

	initWithTitlePointsOfInterestSelectedIndex(title: string, pointsOfInterest: NSArray<CPPointOfInterest> | CPPointOfInterest[], selectedIndex: number): this;

	setPointsOfInterestSelectedIndex(pointsOfInterest: NSArray<CPPointOfInterest> | CPPointOfInterest[], selectedIndex: number): void;
}

export namespace CPPointOfInterestTemplate {
	/** The initializer token objects CPPointOfInterestTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; pointsOfInterest: NSArray<CPPointOfInterest> | CPPointOfInterest[]; selectedIndex: number; };
}

/**
 * @since 14.0
 */
export interface CPPointOfInterestTemplateDelegate extends NSObjectProtocol {

	pointOfInterestTemplateDidChangeMapRegion(pointOfInterestTemplate: CPPointOfInterestTemplate, region: MKCoordinateRegion): void;

	pointOfInterestTemplateDidSelectPointOfInterest?(pointOfInterestTemplate: CPPointOfInterestTemplate, pointOfInterest: CPPointOfInterest): void;
}
export var CPPointOfInterestTemplateDelegate: {

	prototype: CPPointOfInterestTemplateDelegate;
};

export const enum CPRerouteReason {

	Unknown = 0,

	MissedTurn = 1,

	Offline = 2,

	AlternateRoute = 3,

	WaypointModified = 4,

	Mandated = 5
}

/**
 * @since 12.0
 */
export class CPRouteChoice extends NSObject implements NSCopying, NSSecureCoding {

	readonly additionalInformationVariants: NSArray<string> | null;

	readonly selectionSummaryVariants: NSArray<string> | null;

	readonly summaryVariants: NSArray<string>;

	/**
	 * @since 27.0
	 */
	readonly travelEstimates: CPTravelEstimates | null;

	userInfo: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { summaryVariants: NSArray<string> | string[]; additionalInformationVariants: NSArray<string> | string[]; selectionSummaryVariants: NSArray<string> | string[]; });

	/**
	 * @since 27.0
	 */
	constructor(o: { summaryVariants: NSArray<string> | string[]; additionalInformationVariants: NSArray<string> | string[]; selectionSummaryVariants: NSArray<string> | string[]; travelEstimates: CPTravelEstimates | null; });

	constructor(args: interop.Args<{}, CPRouteChoice.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSummaryVariantsAdditionalInformationVariantsSelectionSummaryVariants(summaryVariants: NSArray<string> | string[], additionalInformationVariants: NSArray<string> | string[], selectionSummaryVariants: NSArray<string> | string[]): this;

	/**
	 * @since 27.0
	 */
	initWithSummaryVariantsAdditionalInformationVariantsSelectionSummaryVariantsTravelEstimates(summaryVariants: NSArray<string> | string[], additionalInformationVariants: NSArray<string> | string[], selectionSummaryVariants: NSArray<string> | string[], travelEstimates: CPTravelEstimates | null): this;
}

export namespace CPRouteChoice {
	/** The initializer token objects CPRouteChoice answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { summaryVariants: NSArray<string> | string[]; additionalInformationVariants: NSArray<string> | string[]; selectionSummaryVariants: NSArray<string> | string[]; } | { summaryVariants: NSArray<string> | string[]; additionalInformationVariants: NSArray<string> | string[]; selectionSummaryVariants: NSArray<string> | string[]; travelEstimates: CPTravelEstimates | null; };
}

/**
 * @since 27.0
 */
export class CPRouteDetail extends NSObject implements NSCopying, NSSecureCoding {

	static routeDetailWithBatteryLevel(batteryLevel: number): CPRouteDetail;

	static routeDetailWithCarbonFootprint(carbonFootprint: NSMeasurement<NSUnitMass>): CPRouteDetail;

	static routeDetailWithEcoScore(value: number): CPRouteDetail;

	static routeDetailWithEmissions(emissions: NSMeasurement<NSUnitMass>): CPRouteDetail;

	static routeDetailWithFuelEnergy(fuelEnergy: NSMeasurement<NSUnitEnergy>): CPRouteDetail;

	static routeDetailWithFuelLevel(fuelLevel: NSMeasurement<NSUnitVolume>): CPRouteDetail;

	static routeDetailWithFuelMass(fuelMass: NSMeasurement<NSUnitMass>): CPRouteDetail;

	static routeDetailWithHOV(hovInfo: string): CPRouteDetail;

	static routeDetailWithInfo(info: string): CPRouteDetail;

	static routeDetailWithKilowattHours(kilowattHours: NSMeasurement<NSUnitEnergy>): CPRouteDetail;

	static routeDetailWithParking(parking: string): CPRouteDetail;

	static routeDetailWithRating(rating: number): CPRouteDetail;

	static routeDetailWithSymbolNameValue(symbolName: string, value: string): CPRouteDetail;

	static routeDetailWithTollAmountLocale(value: number, locale: NSLocale): CPRouteDetail;

	static routeDetailWithTrafficLights(trafficLights: number): CPRouteDetail;

	static routeDetailWithWarning(warning: string): CPRouteDetail;

	symbolTintColor: UIColor | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPRouteDetail.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPRouteDetail {
	/** The initializer token objects CPRouteDetail answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class CPRouteInformation extends NSObject {

	/**
	 * @since 17.4
	 */
	readonly currentLaneGuidance: CPLaneGuidance;

	/**
	 * @since 17.4
	 */
	readonly currentManeuvers: NSArray<CPManeuver>;

	/**
	 * @since 17.4
	 */
	readonly laneGuidances: NSArray<CPLaneGuidance>;

	/**
	 * @since 17.4
	 */
	readonly maneuverTravelEstimates: CPTravelEstimates;

	/**
	 * @since 17.4
	 */
	readonly maneuvers: NSArray<CPManeuver>;

	/**
	 * @since 17.4
	 */
	readonly tripTravelEstimates: CPTravelEstimates;

	constructor(o: { maneuvers: NSArray<CPManeuver> | CPManeuver[]; laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[]; currentManeuvers: NSArray<CPManeuver> | CPManeuver[]; currentLaneGuidance: CPLaneGuidance; tripTravelEstimates: CPTravelEstimates; maneuverTravelEstimates: CPTravelEstimates; });

	constructor(args: interop.Args<{}, CPRouteInformation.Initializers>);

	initWithManeuversLaneGuidancesCurrentManeuversCurrentLaneGuidanceTripTravelEstimatesManeuverTravelEstimates(maneuvers: NSArray<CPManeuver> | CPManeuver[], laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[], currentManeuvers: NSArray<CPManeuver> | CPManeuver[], currentLaneGuidance: CPLaneGuidance, tripTravelEstimates: CPTravelEstimates, maneuverTravelEstimates: CPTravelEstimates): this;
}

export namespace CPRouteInformation {
	/** The initializer token objects CPRouteInformation answers to, for [interop.initializer.args]. */
	type Initializers = { maneuvers: NSArray<CPManeuver> | CPManeuver[]; laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[]; currentManeuvers: NSArray<CPManeuver> | CPManeuver[]; currentLaneGuidance: CPLaneGuidance; tripTravelEstimates: CPTravelEstimates; maneuverTravelEstimates: CPTravelEstimates; };
}

/**
 * @since 26.4
 */
export class CPRouteSegment extends NSObject implements NSCopying {

	readonly coordinates: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | null;

	readonly coordinatesCount: number;

	readonly currentLaneGuidance: CPLaneGuidance;

	readonly currentManeuvers: NSArray<CPManeuver>;

	readonly destination: CPNavigationWaypoint;

	readonly identifier: NSUUID;

	readonly laneGuidances: NSArray<CPLaneGuidance>;

	readonly maneuverTravelEstimates: CPTravelEstimates;

	readonly maneuvers: NSArray<CPManeuver>;

	readonly origin: CPNavigationWaypoint;

	readonly tripTravelEstimates: CPTravelEstimates;

	constructor(o: { origin: CPNavigationWaypoint; destination: CPNavigationWaypoint; maneuvers: NSArray<CPManeuver> | CPManeuver[]; laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[]; currentManeuvers: NSArray<CPManeuver> | CPManeuver[]; currentLaneGuidance: CPLaneGuidance; tripTravelEstimates: CPTravelEstimates; maneuverTravelEstimates: CPTravelEstimates; coordinates: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; coordinatesCount: number; });

	constructor(args: interop.Args<{}, CPRouteSegment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithOriginDestinationManeuversLaneGuidancesCurrentManeuversCurrentLaneGuidanceTripTravelEstimatesManeuverTravelEstimatesCoordinatesCoordinatesCount(origin: CPNavigationWaypoint, destination: CPNavigationWaypoint, maneuvers: NSArray<CPManeuver> | CPManeuver[], laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[], currentManeuvers: NSArray<CPManeuver> | CPManeuver[], currentLaneGuidance: CPLaneGuidance, tripTravelEstimates: CPTravelEstimates, maneuverTravelEstimates: CPTravelEstimates, coordinates: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView, coordinatesCount: number): this;
}

export namespace CPRouteSegment {
	/** The initializer token objects CPRouteSegment answers to, for [interop.initializer.args]. */
	type Initializers = { origin: CPNavigationWaypoint; destination: CPNavigationWaypoint; maneuvers: NSArray<CPManeuver> | CPManeuver[]; laneGuidances: NSArray<CPLaneGuidance> | CPLaneGuidance[]; currentManeuvers: NSArray<CPManeuver> | CPManeuver[]; currentLaneGuidance: CPLaneGuidance; tripTravelEstimates: CPTravelEstimates; maneuverTravelEstimates: CPTravelEstimates; coordinates: interop.Pointer | interop.Reference<CPLocationCoordinate3D> | ArrayBufferLike | ArrayBufferView; coordinatesCount: number; };
}

export const enum CPRouteSource {

	Inactive = 0,

	iOSUnchanged = 1,

	iOSRouteModified = 2,

	iOSRouteDestinationsModified = 3,

	iOSDestinationsOnly = 4,

	Vehicle = 5
}

/**
 * @since 12.0
 */
export class CPSearchTemplate extends CPTemplate {

	delegate: CPSearchTemplateDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPSearchTemplate.Initializers>);
}

export namespace CPSearchTemplate {
	/** The initializer token objects CPSearchTemplate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export interface CPSearchTemplateDelegate extends NSObjectProtocol {

	searchTemplateSearchButtonPressed?(searchTemplate: CPSearchTemplate): void;

	searchTemplateSelectedResultCompletionHandler(searchTemplate: CPSearchTemplate, item: CPListItem, completionHandler: () => void): void;

	searchTemplateUpdatedSearchTextCompletionHandler(searchTemplate: CPSearchTemplate, searchText: string, completionHandler: (p1: NSArray<CPListItem>) => void): void;
}
export var CPSearchTemplateDelegate: {

	prototype: CPSearchTemplateDelegate;
};

/**
 * @since 14.0
 */
export interface CPSelectableListItem extends CPListTemplateItem {

	handler: (p1: CPSelectableListItem, p2: () => void) => void | null;
}
export var CPSelectableListItem: {

	prototype: CPSelectableListItem;
};

/**
 * @since 12.0
 */
export class CPSessionConfiguration extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly contentStyle: CPContentStyle;

	delegate: CPSessionConfigurationDelegate | null;

	readonly limitedUserInterfaces: CPLimitableUserInterface;

	/**
	 * @since 26.4
	 */
	readonly supportsVideoPlayback: boolean;

	constructor(o: { delegate: CPSessionConfigurationDelegate; });

	constructor(args: interop.Args<{}, CPSessionConfiguration.Initializers>);

	initWithDelegate(delegate: CPSessionConfigurationDelegate): this;
}

export namespace CPSessionConfiguration {
	/** The initializer token objects CPSessionConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { delegate: CPSessionConfigurationDelegate; };
}

/**
 * @since 12.0
 */
export interface CPSessionConfigurationDelegate extends NSObjectProtocol {

	/**
	 * @since 13.0
	 */
	sessionConfigurationContentStyleChanged?(sessionConfiguration: CPSessionConfiguration, contentStyle: CPContentStyle): void;

	sessionConfigurationLimitedUserInterfacesChanged?(sessionConfiguration: CPSessionConfiguration, limitedUserInterfaces: CPLimitableUserInterface): void;
}
export var CPSessionConfigurationDelegate: {

	prototype: CPSessionConfigurationDelegate;
};

/**
 * @since 26.4
 */
export class CPSportsOverlay extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.4
	 */
	readonly eventStatus: CPNowPlayingSportsEventStatus | null;

	/**
	 * @since 26.4
	 */
	readonly leftTeam: CPNowPlayingSportsTeam;

	/**
	 * @since 26.4
	 */
	readonly rightTeam: CPNowPlayingSportsTeam;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { leftTeam: CPNowPlayingSportsTeam; rightTeam: CPNowPlayingSportsTeam; eventStatus: CPNowPlayingSportsEventStatus | null; });

	constructor(args: interop.Args<{}, CPSportsOverlay.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.4
	 */
	initWithLeftTeamRightTeamEventStatus(leftTeam: CPNowPlayingSportsTeam, rightTeam: CPNowPlayingSportsTeam, eventStatus: CPNowPlayingSportsEventStatus | null): this;
}

export namespace CPSportsOverlay {
	/** The initializer token objects CPSportsOverlay answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { leftTeam: CPNowPlayingSportsTeam; rightTeam: CPNowPlayingSportsTeam; eventStatus: CPNowPlayingSportsEventStatus | null; };
}

/**
 * @since 14.0
 */
export class CPTabBarTemplate extends CPTemplate {

	delegate: CPTabBarTemplateDelegate | null;

	readonly selectedTemplate: CPTemplate | null;

	readonly templates: NSArray<CPTemplate>;

	static readonly maximumTabCount: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { templates: NSArray<CPTemplate> | CPTemplate[]; });

	constructor(args: interop.Args<{}, CPTabBarTemplate.Initializers>);

	initWithTemplates(templates: NSArray<CPTemplate> | CPTemplate[]): this;

	/**
	 * @since 17.0
	 */
	selectTemplate(newTemplate: CPTemplate): void;

	/**
	 * @since 17.0
	 */
	selectTemplateAtIndex(index: number): void;

	updateTemplates(newTemplates: NSArray<CPTemplate> | CPTemplate[]): void;
}

export namespace CPTabBarTemplate {
	/** The initializer token objects CPTabBarTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { templates: NSArray<CPTemplate> | CPTemplate[]; };
}

/**
 * @since 14.0
 */
export interface CPTabBarTemplateDelegate extends NSObjectProtocol {

	tabBarTemplateDidSelectTemplate(tabBarTemplate: CPTabBarTemplate, selectedTemplate: CPTemplate): void;
}
export var CPTabBarTemplateDelegate: {

	prototype: CPTabBarTemplateDelegate;
};

/**
 * @since 12.0
 */
export class CPTemplate extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	showsTabBadge: boolean;

	/**
	 * @since 14.0
	 */
	tabImage: UIImage | null;

	/**
	 * @since 14.0
	 */
	tabSystemItem: UITabBarSystemItem;

	/**
	 * @since 14.0
	 */
	tabTitle: string | null;

	userInfo: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CPTemplate.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CPTemplate {
	/** The initializer token objects CPTemplate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.4
 */
export class CPTemplateApplicationDashboardScene extends UIScene {

	readonly dashboardController: CPDashboardController;

	readonly dashboardWindow: UIWindow;

	delegate: CPTemplateApplicationDashboardSceneDelegate | null;

	constructor(o: { session: UISceneSession; connectionOptions: UISceneConnectionOptions; }); // inherited from UIScene

	constructor(args: interop.Args<{}, CPTemplateApplicationDashboardScene.Initializers>);
}

export namespace CPTemplateApplicationDashboardScene {
	/** The initializer token objects CPTemplateApplicationDashboardScene answers to, for [interop.initializer.args]. */
	type Initializers = { session: UISceneSession; connectionOptions: UISceneConnectionOptions; };
}

/**
 * @since 13.4
 */
export interface CPTemplateApplicationDashboardSceneDelegate extends UISceneDelegate {

	templateApplicationDashboardSceneDidConnectDashboardControllerToWindow?(templateApplicationDashboardScene: CPTemplateApplicationDashboardScene, dashboardController: CPDashboardController, window: UIWindow): void;

	templateApplicationDashboardSceneDidDisconnectDashboardControllerFromWindow?(templateApplicationDashboardScene: CPTemplateApplicationDashboardScene, dashboardController: CPDashboardController, window: UIWindow): void;
}
export var CPTemplateApplicationDashboardSceneDelegate: {

	prototype: CPTemplateApplicationDashboardSceneDelegate;
};

/**
 * @since 13.4
 */
export var CPTemplateApplicationDashboardSceneSessionRoleApplication: string;

/**
 * @since 15.4
 */
export class CPTemplateApplicationInstrumentClusterScene extends UIScene {

	readonly contentStyle: UIUserInterfaceStyle;

	delegate: CPTemplateApplicationInstrumentClusterSceneDelegate | null;

	readonly instrumentClusterController: CPInstrumentClusterController;

	constructor(o: { session: UISceneSession; connectionOptions: UISceneConnectionOptions; }); // inherited from UIScene

	constructor(args: interop.Args<{}, CPTemplateApplicationInstrumentClusterScene.Initializers>);
}

export namespace CPTemplateApplicationInstrumentClusterScene {
	/** The initializer token objects CPTemplateApplicationInstrumentClusterScene answers to, for [interop.initializer.args]. */
	type Initializers = { session: UISceneSession; connectionOptions: UISceneConnectionOptions; };
}

/**
 * @since 15.4
 */
export interface CPTemplateApplicationInstrumentClusterSceneDelegate extends UISceneDelegate {

	contentStyleDidChange?(contentStyle: UIUserInterfaceStyle): void;

	templateApplicationInstrumentClusterSceneDidConnectInstrumentClusterController?(templateApplicationInstrumentClusterScene: CPTemplateApplicationInstrumentClusterScene, instrumentClusterController: CPInstrumentClusterController): void;

	templateApplicationInstrumentClusterSceneDidDisconnectInstrumentClusterController?(templateApplicationInstrumentClusterScene: CPTemplateApplicationInstrumentClusterScene, instrumentClusterController: CPInstrumentClusterController): void;
}
export var CPTemplateApplicationInstrumentClusterSceneDelegate: {

	prototype: CPTemplateApplicationInstrumentClusterSceneDelegate;
};

/**
 * @since 15.4
 */
export var CPTemplateApplicationInstrumentClusterSceneSessionRoleApplication: string;

/**
 * @since 13.0
 */
export class CPTemplateApplicationScene extends UIScene {

	readonly carWindow: CPWindow;

	/**
	 * @since 15.4
	 */
	readonly contentStyle: UIUserInterfaceStyle;

	delegate: CPTemplateApplicationSceneDelegate | null;

	readonly interfaceController: CPInterfaceController;

	constructor(o: { session: UISceneSession; connectionOptions: UISceneConnectionOptions; }); // inherited from UIScene

	constructor(args: interop.Args<{}, CPTemplateApplicationScene.Initializers>);
}

export namespace CPTemplateApplicationScene {
	/** The initializer token objects CPTemplateApplicationScene answers to, for [interop.initializer.args]. */
	type Initializers = { session: UISceneSession; connectionOptions: UISceneConnectionOptions; };
}

/**
 * @since 13.0
 */
export interface CPTemplateApplicationSceneDelegate extends UISceneDelegate {

	/**
	 * @since 15.4
	 */
	contentStyleDidChange?(contentStyle: UIUserInterfaceStyle): void;

	/**
	 * @since 14.0
	 */
	templateApplicationSceneDidConnectInterfaceController?(templateApplicationScene: CPTemplateApplicationScene, interfaceController: CPInterfaceController): void;

	templateApplicationSceneDidConnectInterfaceControllerToWindow?(templateApplicationScene: CPTemplateApplicationScene, interfaceController: CPInterfaceController, window: CPWindow): void;

	/**
	 * @since 14.0
	 */
	templateApplicationSceneDidDisconnectInterfaceController?(templateApplicationScene: CPTemplateApplicationScene, interfaceController: CPInterfaceController): void;

	templateApplicationSceneDidDisconnectInterfaceControllerFromWindow?(templateApplicationScene: CPTemplateApplicationScene, interfaceController: CPInterfaceController, window: CPWindow): void;

	templateApplicationSceneDidSelectManeuver?(templateApplicationScene: CPTemplateApplicationScene, maneuver: CPManeuver): void;

	templateApplicationSceneDidSelectNavigationAlert?(templateApplicationScene: CPTemplateApplicationScene, navigationAlert: CPNavigationAlert): void;
}
export var CPTemplateApplicationSceneDelegate: {

	prototype: CPTemplateApplicationSceneDelegate;
};

/**
 * @since 13.0
 */
export var CPTemplateApplicationSceneSessionRoleApplication: string;

/**
 * @since 14.0
 */
export class CPTextButton extends NSObject {

	textStyle: CPTextButtonStyle;

	title: string;

	constructor(o: { title: string; textStyle: CPTextButtonStyle; handler: (p1: CPTextButton) => void | null; });

	constructor(args: interop.Args<{}, CPTextButton.Initializers>);

	initWithTitleTextStyleHandler(title: string, textStyle: CPTextButtonStyle, handler: (p1: CPTextButton) => void | null): this;
}

export namespace CPTextButton {
	/** The initializer token objects CPTextButton answers to, for [interop.initializer.args]. */
	type Initializers = { title: string; textStyle: CPTextButtonStyle; handler: (p1: CPTextButton) => void | null; };
}

/**
 * @since 14.0
 */
export const enum CPTextButtonStyle {

	Normal = 0,

	Cancel = 1,

	Confirm = 2
}

/**
 * @since 26.4
 */
export class CPThumbnailImage extends NSObject implements NSSecureCoding {

	/**
	 * @since 27.0
	 */
	static maximumImageSizeForAspectRatio(aspectRatio: number): CGSize;

	/**
	 * @since 26.4
	 */
	image: UIImage;

	/**
	 * @since 26.4
	 */
	imageOverlay: CPImageOverlay | null;

	/**
	 * @since 26.4
	 */
	sportsOverlay: CPSportsOverlay | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.4
	 */
	constructor(o: { image: UIImage; });

	/**
	 * @since 26.4
	 */
	constructor(o: { image: UIImage; imageOverlay: CPImageOverlay | null; sportsOverlay: CPSportsOverlay | null; });

	constructor(args: interop.Args<{}, CPThumbnailImage.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.4
	 */
	initWithImage(image: UIImage): this;

	/**
	 * @since 26.4
	 */
	initWithImageImageOverlaySportsOverlay(image: UIImage, imageOverlay: CPImageOverlay | null, sportsOverlay: CPSportsOverlay | null): this;
}

export namespace CPThumbnailImage {
	/** The initializer token objects CPThumbnailImage answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { image: UIImage; } | { image: UIImage; imageOverlay: CPImageOverlay | null; sportsOverlay: CPSportsOverlay | null; };
}

/**
 * @since 12.0
 */
export const enum CPTimeRemainingColor {

	Default = 0,

	Green = 1,

	Orange = 2,

	Red = 3
}

/**
 * @since 17.4
 */
export const enum CPTrafficSide {

	Right = 0,

	Left = 1
}

/**
 * @since 12.0
 */
export class CPTravelEstimates extends NSObject implements NSSecureCoding {

	readonly distanceRemaining: NSMeasurement<NSUnitLength>;

	/**
	 * @since 17.4
	 */
	readonly distanceRemainingToDisplay: NSMeasurement<NSUnitLength>;

	/**
	 * @since 27.0
	 */
	readonly routeDetails: NSArray<CPRouteDetail>;

	readonly timeRemaining: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 17.4
	 */
	constructor(o: { distanceRemaining: NSMeasurement<NSUnitLength>; distanceRemainingToDisplay: NSMeasurement<NSUnitLength>; timeRemaining: number; });

	/**
	 * @since 27.0
	 */
	constructor(o: { distanceRemaining: NSMeasurement<NSUnitLength>; distanceRemainingToDisplay: NSMeasurement<NSUnitLength>; timeRemaining: number; routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[]; });

	constructor(o: { distanceRemaining: NSMeasurement<NSUnitLength>; timeRemaining: number; });

	constructor(args: interop.Args<{}, CPTravelEstimates.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 17.4
	 */
	initWithDistanceRemainingDistanceRemainingToDisplayTimeRemaining(distanceRemaining: NSMeasurement<NSUnitLength>, distanceRemainingToDisplay: NSMeasurement<NSUnitLength>, time: number): this;

	/**
	 * @since 27.0
	 */
	initWithDistanceRemainingDistanceRemainingToDisplayTimeRemainingRouteDetails(distanceRemaining: NSMeasurement<NSUnitLength>, distanceRemainingToDisplay: NSMeasurement<NSUnitLength>, time: number, routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[]): this;

	initWithDistanceRemainingTimeRemaining(distance: NSMeasurement<NSUnitLength>, time: number): this;
}

export namespace CPTravelEstimates {
	/** The initializer token objects CPTravelEstimates answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { distanceRemaining: NSMeasurement<NSUnitLength>; distanceRemainingToDisplay: NSMeasurement<NSUnitLength>; timeRemaining: number; } | { distanceRemaining: NSMeasurement<NSUnitLength>; distanceRemainingToDisplay: NSMeasurement<NSUnitLength>; timeRemaining: number; routeDetails: NSArray<CPRouteDetail> | CPRouteDetail[]; } | { distanceRemaining: NSMeasurement<NSUnitLength>; timeRemaining: number; };
}

/**
 * @since 12.0
 */
export class CPTrip extends NSObject implements NSSecureCoding {

	/**
	 * @since 12.0
	 * @deprecated 26.4
	 */
	readonly destination: MKMapItem;

	/**
	 * @since 17.4
	 * @deprecated 27.0
	 */
	destinationNameVariants: NSArray<string> | null;

	/**
	 * @since 26.4
	 */
	readonly destinationWaypoint: CPNavigationWaypoint;

	/**
	 * @since 26.1
	 */
	hasShareableDestination: boolean;

	/**
	 * @since 12.0
	 * @deprecated 26.4
	 */
	readonly origin: MKMapItem;

	/**
	 * @since 26.4
	 */
	readonly originWaypoint: CPNavigationWaypoint;

	readonly routeChoices: NSArray<CPRouteChoice>;

	/**
	 * @since 26.4
	 */
	routeSegmentsAvailableForRegion: boolean;

	userInfo: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 12.0
	 * @deprecated 26.4
	 */
	constructor(o: { origin: MKMapItem; destination: MKMapItem; routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]; });

	/**
	 * @since 26.4
	 */
	constructor(o: { originWaypoint: CPNavigationWaypoint; destinationWaypoint: CPNavigationWaypoint; routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]; });

	constructor(args: interop.Args<{}, CPTrip.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 12.0
	 * @deprecated 26.4
	 */
	initWithOriginDestinationRouteChoices(origin: MKMapItem, destination: MKMapItem, routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]): this;

	/**
	 * @since 26.4
	 */
	initWithOriginWaypointDestinationWaypointRouteChoices(origin: CPNavigationWaypoint, destination: CPNavigationWaypoint, routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]): this;
}

export namespace CPTrip {
	/** The initializer token objects CPTrip answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { origin: MKMapItem; destination: MKMapItem; routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]; } | { originWaypoint: CPNavigationWaypoint; destinationWaypoint: CPNavigationWaypoint; routeChoices: NSArray<CPRouteChoice> | CPRouteChoice[]; };
}

/**
 * @since 12.0
 */
export const enum CPTripEstimateStyle {

	Light = 0,

	Dark = 1
}

/**
 * @since 12.0
 */
export const enum CPTripPauseReason {

	Arrived = 1,

	Loading = 2,

	Locating = 3,

	Rerouting = 4,

	ProceedToRoute = 5
}

/**
 * @since 12.0
 */
export class CPTripPreviewTextConfiguration extends NSObject implements NSSecureCoding {

	readonly additionalRoutesButtonTitle: string | null;

	readonly overviewButtonTitle: string | null;

	readonly startButtonTitle: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { startButtonTitle: string | null; additionalRoutesButtonTitle: string | null; overviewButtonTitle: string | null; });

	constructor(args: interop.Args<{}, CPTripPreviewTextConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithStartButtonTitleAdditionalRoutesButtonTitleOverviewButtonTitle(startButtonTitle: string | null, additionalRoutesButtonTitle: string | null, overviewButtonTitle: string | null): this;
}

export namespace CPTripPreviewTextConfiguration {
	/** The initializer token objects CPTripPreviewTextConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { startButtonTitle: string | null; additionalRoutesButtonTitle: string | null; overviewButtonTitle: string | null; };
}

/**
 * @since 12.0
 */
export class CPVoiceControlState extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.4
	 */
	actionButtons: NSArray<CPButton>;

	/**
	 * @since 27.0
	 */
	readonly backgroundImage: UIImage | null;

	readonly identifier: string;

	readonly image: UIImage | null;

	readonly repeats: boolean;

	readonly titleVariants: NSArray<string> | null;

	/**
	 * @since 26.4
	 */
	static readonly maximumActionButtonCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 27.0
	 */
	constructor(o: { identifier: string; titleVariants: NSArray<string> | string[] | null; image: UIImage | null; backgroundImage: UIImage | null; repeats: boolean; });

	constructor(o: { identifier: string; titleVariants: NSArray<string> | string[] | null; image: UIImage | null; repeats: boolean; });

	constructor(args: interop.Args<{}, CPVoiceControlState.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 27.0
	 */
	initWithIdentifierTitleVariantsImageBackgroundImageRepeats(identifier: string, titleVariants: NSArray<string> | string[] | null, image: UIImage | null, backgroundImage: UIImage | null, repeats: boolean): this;

	initWithIdentifierTitleVariantsImageRepeats(identifier: string, titleVariants: NSArray<string> | string[] | null, image: UIImage | null, repeats: boolean): this;
}

export namespace CPVoiceControlState {
	/** The initializer token objects CPVoiceControlState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identifier: string; titleVariants: NSArray<string> | string[] | null; image: UIImage | null; backgroundImage: UIImage | null; repeats: boolean; } | { identifier: string; titleVariants: NSArray<string> | string[] | null; image: UIImage | null; repeats: boolean; };
}

/**
 * @since 12.0
 */
export class CPVoiceControlTemplate extends CPTemplate implements CPBarButtonProviding {

	readonly activeStateIdentifier: string | null;

	readonly voiceControlStates: NSArray<CPVoiceControlState>;

	backButton: CPBarButton | null; // inherited from CPBarButtonProviding

	leadingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	trailingNavigationBarButtons: NSArray<CPBarButton>; // inherited from CPBarButtonProviding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { voiceControlStates: NSArray<CPVoiceControlState> | CPVoiceControlState[]; });

	constructor(args: interop.Args<{}, CPVoiceControlTemplate.Initializers>);

	activateVoiceControlStateWithIdentifier(identifier: string): void;

	initWithVoiceControlStates(voiceControlStates: NSArray<CPVoiceControlState> | CPVoiceControlState[]): this;
}

export namespace CPVoiceControlTemplate {
	/** The initializer token objects CPVoiceControlTemplate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { voiceControlStates: NSArray<CPVoiceControlState> | CPVoiceControlState[]; };
}

/**
 * @since 12.0
 */
export class CPWindow extends UIWindow {

	static appearance(): CPWindow; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): CPWindow; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): CPWindow; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CPWindow; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): CPWindow; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CPWindow; // inherited from UIAppearance

	readonly mapButtonSafeAreaLayoutGuide: UILayoutGuide;

	templateApplicationScene: CPTemplateApplicationScene | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 13.0
	 */
	constructor(o: { windowScene: UIWindowScene; }); // inherited from UIWindow

	constructor(args: interop.Args<{}, CPWindow.Initializers>);
}

export namespace CPWindow {
	/** The initializer token objects CPWindow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { windowScene: UIWindowScene; };
}

export var CarPlayErrorDomain: string;

/**
 * @since 17.4
 */
export function NSStringFromCPJunctionType(junctionType: CPJunctionType): string;

/**
 * @since 17.4
 */
export function NSStringFromCPLaneStatus(laneStatus: CPLaneStatus): string;

/**
 * @since 17.4
 */
export function NSStringFromCPManeuverType(maneuverType: CPManeuverType): string;

/**
 * @since 26.4
 */
export function NSStringFromCPRerouteReason(reason: CPRerouteReason): string;

/**
 * @since 17.4
 */
export function NSStringFromCPTrafficSide(trafficSide: CPTrafficSide): string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CarPlay": typeof import("ns:native/ios/CarPlay");
	}
}

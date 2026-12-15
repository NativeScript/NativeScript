/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!EventKit.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/EventKitUI" {
import type * as interop from "ns:interop";
import { EKCalendar, EKEntityType, EKEvent, EKEventStore } from "ns:native/ios/EventKit";
import { NSBundle, NSCoder, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UINavigationController, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/EventKit";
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

export class EKCalendarChooser extends UIViewController {

	delegate: EKCalendarChooserDelegate | null;

	selectedCalendars: NSSet<EKCalendar>;

	readonly selectionStyle: EKCalendarChooserSelectionStyle;

	showsCancelButton: boolean;

	showsDoneButton: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { selectionStyle: EKCalendarChooserSelectionStyle; displayStyle: EKCalendarChooserDisplayStyle; entityType: EKEntityType; eventStore: EKEventStore; });

	constructor(o: { selectionStyle: EKCalendarChooserSelectionStyle; displayStyle: EKCalendarChooserDisplayStyle; eventStore: EKEventStore; });

	constructor(args: interop.Args<{}, EKCalendarChooser.Initializers>);

	initWithSelectionStyleDisplayStyleEntityTypeEventStore(style: EKCalendarChooserSelectionStyle, displayStyle: EKCalendarChooserDisplayStyle, entityType: EKEntityType, eventStore: EKEventStore): this;

	initWithSelectionStyleDisplayStyleEventStore(selectionStyle: EKCalendarChooserSelectionStyle, displayStyle: EKCalendarChooserDisplayStyle, eventStore: EKEventStore): this;
}

export namespace EKCalendarChooser {
	/** The initializer token objects EKCalendarChooser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { selectionStyle: EKCalendarChooserSelectionStyle; displayStyle: EKCalendarChooserDisplayStyle; entityType: EKEntityType; eventStore: EKEventStore; } | { selectionStyle: EKCalendarChooserSelectionStyle; displayStyle: EKCalendarChooserDisplayStyle; eventStore: EKEventStore; };
}

export interface EKCalendarChooserDelegate extends NSObjectProtocol {

	calendarChooserDidCancel?(calendarChooser: EKCalendarChooser): void;

	calendarChooserDidFinish?(calendarChooser: EKCalendarChooser): void;

	calendarChooserSelectionDidChange?(calendarChooser: EKCalendarChooser): void;
}
export var EKCalendarChooserDelegate: {

	prototype: EKCalendarChooserDelegate;
};

export const enum EKCalendarChooserDisplayStyle {

	AllCalendars = 0,

	WritableCalendarsOnly = 1
}

export const enum EKCalendarChooserSelectionStyle {

	Single = 0,

	Multiple = 1
}

export const enum EKEventEditViewAction {

	Canceled = 0,

	Saved = 1,

	Deleted = 2,

	Cancelled = 0
}

/**
 * @since 4.0
 */
export class EKEventEditViewController extends UINavigationController {

	editViewDelegate: EKEventEditViewDelegate | null;

	event: EKEvent | null;

	eventStore: EKEventStore;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, EKEventEditViewController.Initializers>);

	cancelEditing(): void;
}

export namespace EKEventEditViewController {
	/** The initializer token objects EKEventEditViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

export interface EKEventEditViewDelegate extends NSObjectProtocol {

	eventEditViewControllerDefaultCalendarForNewEvents?(controller: EKEventEditViewController): EKCalendar;

	eventEditViewControllerDidCompleteWithAction(controller: EKEventEditViewController, action: EKEventEditViewAction): void;
}
export var EKEventEditViewDelegate: {

	prototype: EKEventEditViewDelegate;
};

export const enum EKEventViewAction {

	Done = 0,

	Responded = 1,

	Deleted = 2
}

/**
 * @since 4.0
 */
export class EKEventViewController extends UIViewController {

	allowsCalendarPreview: boolean;

	allowsEditing: boolean;

	/**
	 * @since 4.2
	 */
	delegate: EKEventViewDelegate | null;

	event: EKEvent;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, EKEventViewController.Initializers>);
}

export namespace EKEventViewController {
	/** The initializer token objects EKEventViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface EKEventViewDelegate extends NSObjectProtocol {

	/**
	 * @since 4.2
	 */
	eventViewControllerDidCompleteWithAction(controller: EKEventViewController, action: EKEventViewAction): void;
}
export var EKEventViewDelegate: {

	prototype: EKEventViewDelegate;
};

export function EventKitUIBundle(): NSBundle;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/EventKitUI": typeof import("ns:native/ios/EventKitUI");
	}
}

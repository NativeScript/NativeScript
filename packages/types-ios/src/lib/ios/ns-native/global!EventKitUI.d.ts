/// <reference path="./ns!EventKitUI.d.ts" />
/// <reference path="./global!EventKit.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var EKCalendarChooser: typeof import("ns:native/ios/EventKitUI").EKCalendarChooser;
type EKCalendarChooser = import("ns:native/ios/EventKitUI").EKCalendarChooser;
declare namespace EKCalendarChooser { type Initializers = import("ns:native/ios/EventKitUI").EKCalendarChooser.Initializers; }
declare var EKCalendarChooserDelegate: typeof import("ns:native/ios/EventKitUI").EKCalendarChooserDelegate;
type EKCalendarChooserDelegate = import("ns:native/ios/EventKitUI").EKCalendarChooserDelegate;
declare var EKCalendarChooserDisplayStyle: typeof import("ns:native/ios/EventKitUI").EKCalendarChooserDisplayStyle;
type EKCalendarChooserDisplayStyle = import("ns:native/ios/EventKitUI").EKCalendarChooserDisplayStyle;
declare namespace EKCalendarChooserDisplayStyle { type AllCalendars = import("ns:native/ios/EventKitUI").EKCalendarChooserDisplayStyle.AllCalendars; type WritableCalendarsOnly = import("ns:native/ios/EventKitUI").EKCalendarChooserDisplayStyle.WritableCalendarsOnly; }
declare var EKCalendarChooserSelectionStyle: typeof import("ns:native/ios/EventKitUI").EKCalendarChooserSelectionStyle;
type EKCalendarChooserSelectionStyle = import("ns:native/ios/EventKitUI").EKCalendarChooserSelectionStyle;
declare namespace EKCalendarChooserSelectionStyle { type Single = import("ns:native/ios/EventKitUI").EKCalendarChooserSelectionStyle.Single; type Multiple = import("ns:native/ios/EventKitUI").EKCalendarChooserSelectionStyle.Multiple; }
declare var EKEventEditViewAction: typeof import("ns:native/ios/EventKitUI").EKEventEditViewAction;
type EKEventEditViewAction = import("ns:native/ios/EventKitUI").EKEventEditViewAction;
declare namespace EKEventEditViewAction { type Canceled = import("ns:native/ios/EventKitUI").EKEventEditViewAction.Canceled; type Saved = import("ns:native/ios/EventKitUI").EKEventEditViewAction.Saved; type Deleted = import("ns:native/ios/EventKitUI").EKEventEditViewAction.Deleted; type Cancelled = import("ns:native/ios/EventKitUI").EKEventEditViewAction.Cancelled; }
declare var EKEventEditViewController: typeof import("ns:native/ios/EventKitUI").EKEventEditViewController;
type EKEventEditViewController = import("ns:native/ios/EventKitUI").EKEventEditViewController;
declare namespace EKEventEditViewController { type Initializers = import("ns:native/ios/EventKitUI").EKEventEditViewController.Initializers; }
declare var EKEventEditViewDelegate: typeof import("ns:native/ios/EventKitUI").EKEventEditViewDelegate;
type EKEventEditViewDelegate = import("ns:native/ios/EventKitUI").EKEventEditViewDelegate;
declare var EKEventViewAction: typeof import("ns:native/ios/EventKitUI").EKEventViewAction;
type EKEventViewAction = import("ns:native/ios/EventKitUI").EKEventViewAction;
declare namespace EKEventViewAction { type Done = import("ns:native/ios/EventKitUI").EKEventViewAction.Done; type Responded = import("ns:native/ios/EventKitUI").EKEventViewAction.Responded; type Deleted = import("ns:native/ios/EventKitUI").EKEventViewAction.Deleted; }
declare var EKEventViewController: typeof import("ns:native/ios/EventKitUI").EKEventViewController;
type EKEventViewController = import("ns:native/ios/EventKitUI").EKEventViewController;
declare namespace EKEventViewController { type Initializers = import("ns:native/ios/EventKitUI").EKEventViewController.Initializers; }
declare var EKEventViewDelegate: typeof import("ns:native/ios/EventKitUI").EKEventViewDelegate;
type EKEventViewDelegate = import("ns:native/ios/EventKitUI").EKEventViewDelegate;
declare function EventKitUIBundle(...args: Parameters<typeof import("ns:native/ios/EventKitUI").EventKitUIBundle>): ReturnType<typeof import("ns:native/ios/EventKitUI").EventKitUIBundle>;

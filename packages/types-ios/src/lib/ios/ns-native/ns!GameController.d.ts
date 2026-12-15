/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreHaptics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/GameController" {
import type * as interop from "ns:interop";
import { CGPoint } from "ns:native/ios/CoreFoundation";
import { CHHapticEngine } from "ns:native/ios/CoreHaptics";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSEnumerator, NSError, NSFastEnumeration, NSRange, NSSecureCoding, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIBezierPath, UIInteraction, UIScene, UIView, UIViewController } from "ns:native/ios/UIKit";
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

export interface GCAcceleration {
	x: number;
	y: number;
	z: number;
}
export var GCAcceleration: interop.StructType<GCAcceleration>;

/**
 * @since 17.4
 */
export interface GCAxis2DInput extends NSObjectProtocol {

	analog: boolean;

	canWrap: boolean;

	lastValueLatency: number;

	lastValueTimestamp: number;

	sources: NSSet<GCPhysicalInputSource>;

	value: GCPoint2;

	valueDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCAxis2DInput, p3: GCPoint2) => void | null;
}
export var GCAxis2DInput: {

	prototype: GCAxis2DInput;
};

/**
 * @since 16.0
 */
export interface GCAxisElement extends GCPhysicalInputElement {

	absoluteInput: GCAxisInput | null;

	relativeInput: GCRelativeInput;
}
export var GCAxisElement: {

	prototype: GCAxisElement;
};

/**
 * @since 14.0
 */
export interface GCAxisElementName extends GCPhysicalInputElementName {
}
export var GCAxisElementName: {

	prototype: GCAxisElementName;
};

/**
 * @since 16.0
 */
export interface GCAxisInput extends NSObjectProtocol {

	analog: boolean;

	canWrap: boolean;

	lastValueLatency: number;

	lastValueTimestamp: number;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;

	value: number;

	valueDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCAxisInput, p3: number) => void | null;
}
export var GCAxisInput: {

	prototype: GCAxisInput;
};

/**
 * @since 16.0
 */
export interface GCButtonElement extends GCPhysicalInputElement {

	/**
	 * @since 26.0
	 */
	forceInput: GCLinearInput | null;

	pressedInput: any;

	touchedInput: GCTouchedStateInput | null;
}
export var GCButtonElement: {

	prototype: GCButtonElement;
};

/**
 * @since 14.0
 */
export interface GCButtonElementName extends GCPhysicalInputElementName {
}
export var GCButtonElementName: {

	prototype: GCButtonElementName;
};

/**
 * @since 14.0
 */
export class GCColor extends NSObject implements NSCopying, NSSecureCoding {

	readonly blue: number;

	readonly green: number;

	readonly red: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { red: number; green: number; blue: number; });

	constructor(args: interop.Args<{}, GCColor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRedGreenBlue(red: number, green: number, blue: number): this;
}

export namespace GCColor {
	/** The initializer token objects GCColor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { red: number; green: number; blue: number; };
}

/**
 * @since 7.0
 */
export class GCController extends NSObject implements GCDevice {

	/**
	 * @since 13.0
	 */
	static controllerWithExtendedGamepad(): GCController;

	/**
	 * @since 13.0
	 */
	static controllerWithMicroGamepad(): GCController;

	/**
	 * @since 7.0
	 */
	static controllers(): NSArray<GCController>;

	/**
	 * @since 7.0
	 */
	static startWirelessControllerDiscoveryWithCompletionHandler(completionHandler: () => void | null): void;

	/**
	 * @since 7.0
	 */
	static stopWirelessControllerDiscovery(): void;

	/**
	 * @since 7.0
	 */
	readonly attachedToDevice: boolean;

	/**
	 * @since 14.0
	 */
	readonly battery: GCDeviceBattery | null;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	controllerPausedHandler: (p1: GCController) => void | null;

	/**
	 * @since 7.0
	 */
	readonly extendedGamepad: GCExtendedGamepad | null;

	/**
	 * @since 7.0
	 * @deprecated 10.0
	 */
	readonly gamepad: GCGamepad | null;

	/**
	 * @since 14.0
	 */
	readonly haptics: GCDeviceHaptics | null;

	/**
	 * @since 17.0
	 */
	readonly input: GCControllerLiveInput;

	/**
	 * @since 14.0
	 */
	readonly light: GCDeviceLight | null;

	/**
	 * @since 10.0
	 */
	readonly microGamepad: GCMicroGamepad | null;

	/**
	 * @since 8.0
	 */
	readonly motion: GCMotion | null;

	/**
	 * @since 7.0
	 */
	playerIndex: GCControllerPlayerIndex;

	/**
	 * @since 13.0
	 */
	readonly snapshot: boolean;

	/**
	 * @since 14.0
	 */
	static readonly current: GCController | null;

	/**
	 * @since 14.5
	 */
	static shouldMonitorBackgroundEvents: boolean;

	/**
	 * @since 9.0
	 */
	handlerQueue: NSObject & OS_dispatch_queue; // inherited from GCDevice

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly physicalInputProfile: GCPhysicalInputProfile; // inherited from GCDevice

	/**
	 * @since 13.0
	 */
	readonly productCategory: string; // inherited from GCDevice

	/**
	 * @since 7.0
	 */
	readonly vendorName: string | null; // inherited from GCDevice

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCController.Initializers>);

	/**
	 * @since 13.0
	 */
	capture(): GCController;
}

export namespace GCController {
	/** The initializer token objects GCController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class GCControllerAxisInput extends GCControllerElement {

	readonly value: number;

	valueChangedHandler: (p1: GCControllerAxisInput, p2: number) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerAxisInput.Initializers>);

	/**
	 * @since 13.0
	 */
	setValue(value: number): void;
}

export namespace GCControllerAxisInput {
	/** The initializer token objects GCControllerAxisInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class GCControllerButtonInput extends GCControllerElement {

	readonly pressed: boolean;

	/**
	 * @since 8.0
	 */
	pressedChangedHandler: (p1: GCControllerButtonInput, p2: number, p3: boolean) => void | null;

	readonly touched: boolean;

	/**
	 * @since 14.0
	 */
	touchedChangedHandler: (p1: GCControllerButtonInput, p2: number, p3: boolean, p4: boolean) => void | null;

	readonly value: number;

	valueChangedHandler: (p1: GCControllerButtonInput, p2: number, p3: boolean) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerButtonInput.Initializers>);

	/**
	 * @since 13.0
	 */
	setValue(value: number): void;
}

export namespace GCControllerButtonInput {
	/** The initializer token objects GCControllerButtonInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var GCControllerDidBecomeCurrentNotification: string;

/**
 * @since 7.0
 */
export var GCControllerDidConnectNotification: string;

/**
 * @since 7.0
 */
export var GCControllerDidDisconnectNotification: string;

/**
 * @since 14.0
 */
export var GCControllerDidStopBeingCurrentNotification: string;

/**
 * @since 7.0
 */
export class GCControllerDirectionPad extends GCControllerElement {

	readonly down: GCControllerButtonInput;

	readonly left: GCControllerButtonInput;

	readonly right: GCControllerButtonInput;

	readonly up: GCControllerButtonInput;

	valueChangedHandler: (p1: GCControllerDirectionPad, p2: number, p3: number) => void | null;

	readonly xAxis: GCControllerAxisInput;

	readonly yAxis: GCControllerAxisInput;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerDirectionPad.Initializers>);

	/**
	 * @since 13.0
	 */
	setValueForXAxisYAxis(xAxis: number, yAxis: number): void;
}

export namespace GCControllerDirectionPad {
	/** The initializer token objects GCControllerDirectionPad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class GCControllerElement extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly aliases: NSSet<string>;

	readonly analog: boolean;

	/**
	 * @since 14.0
	 */
	readonly boundToSystemGesture: boolean;

	readonly collection: GCControllerElement | null;

	/**
	 * @since 14.0
	 */
	localizedName: string | null;

	/**
	 * @since 14.0
	 */
	preferredSystemGestureState: GCSystemGestureState;

	/**
	 * @since 14.0
	 */
	sfSymbolsName: string | null;

	/**
	 * @since 14.0
	 */
	unmappedLocalizedName: string | null;

	/**
	 * @since 14.0
	 */
	unmappedSfSymbolsName: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerElement.Initializers>);
}

export namespace GCControllerElement {
	/** The initializer token objects GCControllerElement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export const enum GCControllerHomeButtonSettingCustomizationStatus {

	Default = 0,

	User = 1
}

/**
 * @since 27.0
 */
export const enum GCControllerHomeButtonSettingInAppAction {

	Unavailable = -1,

	Default = 0,

	Defer = 1,

	Disabled = 9223372036854775807
}

/**
 * @since 27.0
 */
export const enum GCControllerHomeButtonSettingSystemAction {

	Unavailable = -1,

	Other = 0,

	OpenCurrentApplication = 1,

	Disabled = 9223372036854775807
}

/**
 * @since 27.0
 */
export const enum GCControllerHomeButtonSettingsCustomizationActivity {

	CustomizeSystemActionActivity = 1,

	CustomizeInAppActionActivity = 2
}

/**
 * @since 27.0
 */
export class GCControllerHomeButtonSettingsManager extends NSObject {

	settingsDidChangeHandler: (p1: GCControllerHomeButtonSettingsManager) => void | null;

	constructor(); // inherited from NSObject

	constructor(o: { queue: NSObject & OS_dispatch_queue | null; });

	constructor(args: interop.Args<{}, GCControllerHomeButtonSettingsManager.Initializers>);

	initWithQueue(queue: NSObject & OS_dispatch_queue | null): this;

	openControllerHomeButtonSettingsForActivityError(activity: GCControllerHomeButtonSettingsCustomizationActivity, error?: interop.Reference<NSError>): boolean;

	readControllerHomeButtonInAppActionWithError(customization: interop.Pointer | interop.Reference<GCControllerHomeButtonSettingCustomizationStatus> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): GCControllerHomeButtonSettingInAppAction;

	readControllerHomeButtonSystemActionWithError(customization: interop.Pointer | interop.Reference<GCControllerHomeButtonSettingCustomizationStatus> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): GCControllerHomeButtonSettingSystemAction;
}

export namespace GCControllerHomeButtonSettingsManager {
	/** The initializer token objects GCControllerHomeButtonSettingsManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { queue: NSObject & OS_dispatch_queue | null; };
}

/**
 * @since 17.0
 */
export class GCControllerInputState extends NSObject implements GCDevicePhysicalInputState {

	readonly axes: GCPhysicalInputElementCollection<string, GCAxisElement>; // inherited from GCDevicePhysicalInputState

	readonly buttons: GCPhysicalInputElementCollection<string, GCButtonElement>; // inherited from GCDevicePhysicalInputState

	readonly device: GCDevice | null; // inherited from GCDevicePhysicalInputState

	readonly dpads: GCPhysicalInputElementCollection<string, GCDirectionPadElement>; // inherited from GCDevicePhysicalInputState

	readonly elements: GCPhysicalInputElementCollection<string, GCPhysicalInputElement>; // inherited from GCDevicePhysicalInputState

	readonly lastEventLatency: number; // inherited from GCDevicePhysicalInputState

	readonly lastEventTimestamp: number; // inherited from GCDevicePhysicalInputState

	readonly switches: GCPhysicalInputElementCollection<string, GCSwitchElement>; // inherited from GCDevicePhysicalInputState

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerInputState.Initializers>);

	objectForKeyedSubscript(key: string): GCPhysicalInputElement | null;
}

export namespace GCControllerInputState {
	/** The initializer token objects GCControllerInputState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class GCControllerLiveInput extends GCControllerInputState implements GCDevicePhysicalInput {

	readonly unmappedInput: GCControllerLiveInput | null;

	elementValueDidChangeHandler: (p1: GCDevicePhysicalInput, p2: GCPhysicalInputElement) => void | null; // inherited from GCDevicePhysicalInput

	inputStateAvailableHandler: (p1: GCDevicePhysicalInput) => void | null; // inherited from GCDevicePhysicalInput

	inputStateQueueDepth: number; // inherited from GCDevicePhysicalInput

	/**
	 * @since 17.0
	 */
	queue: NSObject & OS_dispatch_queue | null; // inherited from GCDevicePhysicalInput

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerLiveInput.Initializers>);

	capture(): GCControllerInputState;

	nextInputState(): GCControllerInputState & GCDevicePhysicalInputStateDiff | null;
}

export namespace GCControllerLiveInput {
	/** The initializer token objects GCControllerLiveInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export const enum GCControllerPlayerIndex {

	IndexUnset = -1,

	Index1 = 0,

	Index2 = 1,

	Index3 = 2,

	Index4 = 3
}

/**
 * @since 13.0
 */
export class GCControllerTouchpad extends GCControllerElement {

	readonly button: GCControllerButtonInput;

	reportsAbsoluteTouchSurfaceValues: boolean;

	touchDown: (p1: GCControllerTouchpad, p2: number, p3: number, p4: number, p5: boolean) => void | null;

	touchMoved: (p1: GCControllerTouchpad, p2: number, p3: number, p4: number, p5: boolean) => void | null;

	readonly touchState: GCTouchState;

	readonly touchSurface: GCControllerDirectionPad;

	touchUp: (p1: GCControllerTouchpad, p2: number, p3: number, p4: number, p5: boolean) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCControllerTouchpad.Initializers>);

	setValueForXAxisYAxisTouchDownButtonValue(xAxis: number, yAxis: number, touchDown: boolean, buttonValue: number): void;
}

export namespace GCControllerTouchpad {
	/** The initializer token objects GCControllerTouchpad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export var GCControllerUserCustomizationsDidChangeNotification: string;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export var GCCurrentExtendedGamepadSnapshotDataVersion: GCExtendedGamepadSnapshotDataVersion;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export var GCCurrentMicroGamepadSnapshotDataVersion: GCMicroGamepadSnapshotDataVersion;

/**
 * @since 14.0
 */
export interface GCDevice extends NSObjectProtocol {

	/**
	 * @since 9.0
	 */
	handlerQueue: NSObject & OS_dispatch_queue;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	physicalInputProfile: GCPhysicalInputProfile;

	/**
	 * @since 13.0
	 */
	productCategory: string;

	/**
	 * @since 7.0
	 */
	vendorName: string | null;
}
export var GCDevice: {

	prototype: GCDevice;
};

/**
 * @since 14.0
 */
export class GCDeviceBattery extends NSObject {

	readonly batteryLevel: number;

	readonly batteryState: GCDeviceBatteryState;
}

export namespace GCDeviceBattery {
	/** The initializer token objects GCDeviceBattery answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export const enum GCDeviceBatteryState {

	Unknown = -1,

	Discharging = 0,

	Charging = 1,

	Full = 2
}

/**
 * @since 14.0
 */
export class GCDeviceCursor extends GCControllerDirectionPad {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDeviceCursor.Initializers>);
}

export namespace GCDeviceCursor {
	/** The initializer token objects GCDeviceCursor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class GCDeviceHaptics extends NSObject {

	readonly supportedLocalities: NSSet<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDeviceHaptics.Initializers>);

	createEngineWithLocality(locality: string): CHHapticEngine | null;
}

export namespace GCDeviceHaptics {
	/** The initializer token objects GCDeviceHaptics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class GCDeviceLight extends NSObject {

	color: GCColor;
}

export namespace GCDeviceLight {
	/** The initializer token objects GCDeviceLight answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export interface GCDevicePhysicalInput extends GCDevicePhysicalInputState {

	elementValueDidChangeHandler: (p1: GCDevicePhysicalInput, p2: GCPhysicalInputElement) => void | null;

	inputStateAvailableHandler: (p1: GCDevicePhysicalInput) => void | null;

	inputStateQueueDepth: number;

	/**
	 * @since 17.0
	 */
	queue: NSObject & OS_dispatch_queue | null;

	capture(): GCDevicePhysicalInputState;

	nextInputState(): any | null;
}
export var GCDevicePhysicalInput: {

	prototype: GCDevicePhysicalInput;
};

/**
 * @since 16.0
 */
export const enum GCDevicePhysicalInputElementChange {

	UnknownChange = -1,

	NoChange = 0,

	Changed = 1
}

/**
 * @since 16.0
 */
export interface GCDevicePhysicalInputState extends NSObjectProtocol {

	axes: GCPhysicalInputElementCollection<string, GCAxisElement>;

	buttons: GCPhysicalInputElementCollection<string, GCButtonElement>;

	device: GCDevice | null;

	dpads: GCPhysicalInputElementCollection<string, GCDirectionPadElement>;

	elements: GCPhysicalInputElementCollection<string, GCPhysicalInputElement>;

	lastEventLatency: number;

	lastEventTimestamp: number;

	switches: GCPhysicalInputElementCollection<string, GCSwitchElement>;

	objectForKeyedSubscript(key: string): GCPhysicalInputElement | null;
}
export var GCDevicePhysicalInputState: {

	prototype: GCDevicePhysicalInputState;
};

/**
 * @since 16.0
 */
export interface GCDevicePhysicalInputStateDiff extends NSObjectProtocol {

	changeForElement(element: GCPhysicalInputElement): GCDevicePhysicalInputElementChange;

	changedElements(): NSEnumerator<GCPhysicalInputElement> | null;
}
export var GCDevicePhysicalInputStateDiff: {

	prototype: GCDevicePhysicalInputStateDiff;
};

/**
 * @since 16.0
 */
export interface GCDirectionPadElement extends GCPhysicalInputElement {

	down: any;

	left: any;

	right: any;

	up: any;

	xAxis: GCAxisInput;

	/**
	 * @since 17.4
	 */
	xyAxes: GCAxis2DInput;

	yAxis: GCAxisInput;
}
export var GCDirectionPadElement: {

	prototype: GCDirectionPadElement;
};

/**
 * @since 14.0
 */
export interface GCDirectionPadElementName extends GCPhysicalInputElementName {
}
export var GCDirectionPadElementName: {

	prototype: GCDirectionPadElementName;
};

/**
 * @since 14.3
 */
export class GCDirectionalGamepad extends GCMicroGamepad {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDirectionalGamepad.Initializers>);
}

export namespace GCDirectionalGamepad {
	/** The initializer token objects GCDirectionalGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.5
 */
export class GCDualSenseAdaptiveTrigger extends GCControllerButtonInput {

	readonly armPosition: number;

	readonly mode: GCDualSenseAdaptiveTriggerMode;

	readonly status: GCDualSenseAdaptiveTriggerStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDualSenseAdaptiveTrigger.Initializers>);

	/**
	 * @since 15.4
	 */
	setModeFeedbackWithResistiveStrengths(positionalResistiveStrengths: GCDualSenseAdaptiveTriggerPositionalResistiveStrengths): void;

	setModeFeedbackWithStartPositionResistiveStrength(startPosition: number, resistiveStrength: number): void;

	setModeOff(): void;

	/**
	 * @since 15.4
	 */
	setModeSlopeFeedbackWithStartPositionEndPositionStartStrengthEndStrength(startPosition: number, endPosition: number, startStrength: number, endStrength: number): void;

	/**
	 * @since 15.4
	 */
	setModeVibrationWithAmplitudesFrequency(positionalAmplitudes: GCDualSenseAdaptiveTriggerPositionalAmplitudes, frequency: number): void;

	setModeVibrationWithStartPositionAmplitudeFrequency(startPosition: number, amplitude: number, frequency: number): void;

	setModeWeaponWithStartPositionEndPositionResistiveStrength(startPosition: number, endPosition: number, resistiveStrength: number): void;
}

export namespace GCDualSenseAdaptiveTrigger {
	/** The initializer token objects GCDualSenseAdaptiveTrigger answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const GCDualSenseAdaptiveTriggerDiscretePositionCount: number;

/**
 * @since 14.5
 */
export const enum GCDualSenseAdaptiveTriggerMode {

	Off = 0,

	Feedback = 1,

	Weapon = 2,

	Vibration = 3,

	SlopeFeedback = 4
}

export interface GCDualSenseAdaptiveTriggerPositionalAmplitudes {
	values: interop.Reference<number>;
}
export var GCDualSenseAdaptiveTriggerPositionalAmplitudes: interop.StructType<GCDualSenseAdaptiveTriggerPositionalAmplitudes>;

export interface GCDualSenseAdaptiveTriggerPositionalResistiveStrengths {
	values: interop.Reference<number>;
}
export var GCDualSenseAdaptiveTriggerPositionalResistiveStrengths: interop.StructType<GCDualSenseAdaptiveTriggerPositionalResistiveStrengths>;

/**
 * @since 14.5
 */
export const enum GCDualSenseAdaptiveTriggerStatus {

	Unknown = -1,

	FeedbackNoLoad = 0,

	FeedbackLoadApplied = 1,

	WeaponReady = 2,

	WeaponFiring = 3,

	WeaponFired = 4,

	VibrationNotVibrating = 5,

	VibrationIsVibrating = 6,

	SlopeFeedbackReady = 7,

	SlopeFeedbackApplyingLoad = 8,

	SlopeFeedbackFinished = 9
}

/**
 * @since 14.5
 */
export class GCDualSenseGamepad extends GCExtendedGamepad {

	readonly leftTrigger: GCDualSenseAdaptiveTrigger;

	readonly rightTrigger: GCDualSenseAdaptiveTrigger;

	readonly touchpadButton: GCControllerButtonInput;

	readonly touchpadPrimary: GCControllerDirectionPad;

	readonly touchpadSecondary: GCControllerDirectionPad;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDualSenseGamepad.Initializers>);
}

export namespace GCDualSenseGamepad {
	/** The initializer token objects GCDualSenseGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class GCDualShockGamepad extends GCExtendedGamepad {

	readonly touchpadButton: GCControllerButtonInput;

	readonly touchpadPrimary: GCControllerDirectionPad;

	readonly touchpadSecondary: GCControllerDirectionPad;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCDualShockGamepad.Initializers>);
}

export namespace GCDualShockGamepad {
	/** The initializer token objects GCDualShockGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface GCEulerAngles {
	pitch: number;
	yaw: number;
	roll: number;
}
export var GCEulerAngles: interop.StructType<GCEulerAngles>;

/**
 * @since 18.0
 */
export class GCEventInteraction extends NSObject implements UIInteraction {

	handledEventTypes: GCUIEventTypes;

	/**
	 * @since 26.0
	 */
	receivesEventsInView: boolean;

	readonly view: UIView | null; // inherited from UIInteraction

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCEventInteraction.Initializers>);

	didMoveToView(view: UIView | null): void;

	willMoveToView(view: UIView | null): void;
}

export namespace GCEventInteraction {
	/** The initializer token objects GCEventInteraction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GCEventViewController extends UIViewController {

	controllerUserInteractionEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, GCEventViewController.Initializers>);
}

export namespace GCEventViewController {
	/** The initializer token objects GCEventViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 7.0
 */
export class GCExtendedGamepad extends GCPhysicalInputProfile {

	readonly buttonA: GCControllerButtonInput;

	readonly buttonB: GCControllerButtonInput;

	/**
	 * @since 14.0
	 */
	readonly buttonHome: GCControllerButtonInput | null;

	/**
	 * @since 13.0
	 */
	readonly buttonMenu: GCControllerButtonInput;

	/**
	 * @since 13.0
	 */
	readonly buttonOptions: GCControllerButtonInput | null;

	readonly buttonX: GCControllerButtonInput;

	readonly buttonY: GCControllerButtonInput;

	readonly controller: GCController | null;

	readonly dpad: GCControllerDirectionPad;

	readonly leftShoulder: GCControllerButtonInput;

	readonly leftThumbstick: GCControllerDirectionPad;

	/**
	 * @since 12.1
	 */
	readonly leftThumbstickButton: GCControllerButtonInput | null;

	readonly leftTrigger: GCControllerButtonInput;

	readonly rightShoulder: GCControllerButtonInput;

	readonly rightThumbstick: GCControllerDirectionPad;

	/**
	 * @since 12.1
	 */
	readonly rightThumbstickButton: GCControllerButtonInput | null;

	readonly rightTrigger: GCControllerButtonInput;

	valueChangedHandler: (p1: GCExtendedGamepad, p2: GCControllerElement) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCExtendedGamepad.Initializers>);

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	saveSnapshot(): GCExtendedGamepadSnapshot;

	/**
	 * @since 13.0
	 */
	setStateFromExtendedGamepad(extendedGamepad: GCExtendedGamepad): void;
}

export namespace GCExtendedGamepad {
	/** The initializer token objects GCExtendedGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface GCExtendedGamepadSnapShotDataV100 {
	version: number;
	size: number;
	dpadX: number;
	dpadY: number;
	buttonA: number;
	buttonB: number;
	buttonX: number;
	buttonY: number;
	leftShoulder: number;
	rightShoulder: number;
	leftThumbstickX: number;
	leftThumbstickY: number;
	rightThumbstickX: number;
	rightThumbstickY: number;
	leftTrigger: number;
	rightTrigger: number;
}
export var GCExtendedGamepadSnapShotDataV100: interop.StructType<GCExtendedGamepadSnapShotDataV100>;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function GCExtendedGamepadSnapShotDataV100FromNSData(snapshotData: interop.Pointer | interop.Reference<GCExtendedGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null, data: NSData | null): boolean;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export class GCExtendedGamepadSnapshot extends GCExtendedGamepad {

	snapshotData: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { controller: GCController; snapshotData: NSData; });

	constructor(o: { snapshotData: NSData; });

	constructor(args: interop.Args<{}, GCExtendedGamepadSnapshot.Initializers>);

	initWithControllerSnapshotData(controller: GCController, data: NSData): this;

	initWithSnapshotData(data: NSData): this;
}

export namespace GCExtendedGamepadSnapshot {
	/** The initializer token objects GCExtendedGamepadSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { controller: GCController; snapshotData: NSData; } | { snapshotData: NSData; };
}

export interface GCExtendedGamepadSnapshotData {
	version: number;
	size: number;
	dpadX: number;
	dpadY: number;
	buttonA: number;
	buttonB: number;
	buttonX: number;
	buttonY: number;
	leftShoulder: number;
	rightShoulder: number;
	leftThumbstickX: number;
	leftThumbstickY: number;
	rightThumbstickX: number;
	rightThumbstickY: number;
	leftTrigger: number;
	rightTrigger: number;
	supportsClickableThumbsticks: boolean;
	leftThumbstickButton: boolean;
	rightThumbstickButton: boolean;
}
export var GCExtendedGamepadSnapshotData: interop.StructType<GCExtendedGamepadSnapshotData>;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export function GCExtendedGamepadSnapshotDataFromNSData(snapshotData: interop.Pointer | interop.Reference<GCExtendedGamepadSnapshotData> | ArrayBufferLike | ArrayBufferView | null, data: NSData | null): boolean;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export const enum GCExtendedGamepadSnapshotDataVersion {

	Version1 = 256,

	Version2 = 257
}

/**
 * @since 18.0
 */
export class GCGameControllerActivationContext extends NSObject {

	readonly previousApplicationBundleID: string | null;
}

export namespace GCGameControllerActivationContext {
	/** The initializer token objects GCGameControllerActivationContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export interface GCGameControllerSceneDelegate extends NSObjectProtocol {

	sceneDidActivateGameControllerWithContext(scene: UIScene, context: GCGameControllerActivationContext): void;
}
export var GCGameControllerSceneDelegate: {

	prototype: GCGameControllerSceneDelegate;
};

/**
 * @since 7.0
 * @deprecated 10.0
 */
export class GCGamepad extends GCPhysicalInputProfile {

	readonly buttonA: GCControllerButtonInput;

	readonly buttonB: GCControllerButtonInput;

	readonly buttonX: GCControllerButtonInput;

	readonly buttonY: GCControllerButtonInput;

	readonly controller: GCController | null;

	readonly dpad: GCControllerDirectionPad;

	readonly leftShoulder: GCControllerButtonInput;

	readonly rightShoulder: GCControllerButtonInput;

	valueChangedHandler: (p1: GCGamepad, p2: GCControllerElement) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCGamepad.Initializers>);

	saveSnapshot(): GCGamepadSnapshot;
}

export namespace GCGamepad {
	/** The initializer token objects GCGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface GCGamepadSnapShotDataV100 {
	version: number;
	size: number;
	dpadX: number;
	dpadY: number;
	buttonA: number;
	buttonB: number;
	buttonX: number;
	buttonY: number;
	leftShoulder: number;
	rightShoulder: number;
}
export var GCGamepadSnapShotDataV100: interop.StructType<GCGamepadSnapShotDataV100>;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function GCGamepadSnapShotDataV100FromNSData(snapshotData: interop.Pointer | interop.Reference<GCGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null, data: NSData | null): boolean;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export class GCGamepadSnapshot extends GCGamepad {

	snapshotData: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { controller: GCController; snapshotData: NSData; });

	constructor(o: { snapshotData: NSData; });

	constructor(args: interop.Args<{}, GCGamepadSnapshot.Initializers>);

	initWithControllerSnapshotData(controller: GCController, data: NSData): this;

	initWithSnapshotData(data: NSData): this;
}

export namespace GCGamepadSnapshot {
	/** The initializer token objects GCGamepadSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { controller: GCController; snapshotData: NSData; } | { snapshotData: NSData; };
}

/**
 * @since 14.0
 */
export var GCHapticDurationInfinite: number;

/**
 * @since 14.0
 */
export var GCHapticsLocalityAll: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityDefault: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityHandles: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityLeftHandle: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityLeftTrigger: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityRightHandle: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityRightTrigger: string;

/**
 * @since 14.0
 */
export var GCHapticsLocalityTriggers: string;

/**
 * @since 16.0
 */
export function GCInputArcadeButtonName(row: number, column: number): string;

/**
 * @since 17.4
 */
export function GCInputBackLeftButton(position: number): string;

/**
 * @since 17.4
 */
export function GCInputBackRightButton(position: number): string;

/**
 * @since 14.0
 */
export var GCInputButtonA: string;

/**
 * @since 14.0
 */
export var GCInputButtonB: string;

/**
 * @since 14.0
 */
export var GCInputButtonHome: string;

/**
 * @since 14.0
 */
export var GCInputButtonMenu: string;

/**
 * @since 14.0
 */
export var GCInputButtonOptions: string;

/**
 * @since 15.0
 */
export var GCInputButtonShare: string;

/**
 * @since 14.0
 */
export var GCInputButtonX: string;

/**
 * @since 14.0
 */
export var GCInputButtonY: string;

/**
 * @since 14.0
 */
export var GCInputDirectionPad: string;

/**
 * @since 14.5
 */
export var GCInputDirectionalCardinalDpad: string;

/**
 * @since 15.0
 */
export var GCInputDirectionalCenterButton: string;

/**
 * @since 14.5
 */
export var GCInputDirectionalDpad: string;

/**
 * @since 15.0
 */
export var GCInputDirectionalTouchSurfaceButton: string;

/**
 * @since 14.0
 */
export var GCInputDualShockTouchpadButton: string;

/**
 * @since 14.0
 */
export var GCInputDualShockTouchpadOne: string;

/**
 * @since 14.0
 */
export var GCInputDualShockTouchpadTwo: string;

/**
 * @since 26.0
 */
export var GCInputGripButton: string;

/**
 * @since 17.4
 */
export var GCInputLeftBumper: string;

/**
 * @since 14.0
 */
export var GCInputLeftShoulder: string;

/**
 * @since 26.4
 */
export var GCInputLeftSideButton: string;

/**
 * @since 14.0
 */
export var GCInputLeftThumbstick: string;

/**
 * @since 14.0
 */
export var GCInputLeftThumbstickButton: string;

/**
 * @since 14.0
 */
export var GCInputLeftTrigger: string;

/**
 * @since 15.0
 */
export var GCInputMicroGamepadButtonA: string;

/**
 * @since 15.0
 */
export var GCInputMicroGamepadButtonMenu: string;

/**
 * @since 15.0
 */
export var GCInputMicroGamepadButtonX: string;

/**
 * @since 15.0
 */
export var GCInputMicroGamepadDpad: string;

/**
 * @since 17.4
 */
export var GCInputRightBumper: string;

/**
 * @since 14.0
 */
export var GCInputRightShoulder: string;

/**
 * @since 26.4
 */
export var GCInputRightSideButton: string;

/**
 * @since 14.0
 */
export var GCInputRightThumbstick: string;

/**
 * @since 14.0
 */
export var GCInputRightThumbstickButton: string;

/**
 * @since 14.0
 */
export var GCInputRightTrigger: string;

/**
 * @since 26.0
 */
export var GCInputThumbstick: string;

/**
 * @since 26.0
 */
export var GCInputThumbstickButton: string;

/**
 * @since 26.0
 */
export var GCInputTrigger: string;

/**
 * @since 14.0
 */
export var GCInputXboxPaddleFour: string;

/**
 * @since 14.0
 */
export var GCInputXboxPaddleOne: string;

/**
 * @since 14.0
 */
export var GCInputXboxPaddleThree: string;

/**
 * @since 14.0
 */
export var GCInputXboxPaddleTwo: string;

/**
 * @since 14.0
 */
export var GCKeyA: string;

/**
 * @since 14.0
 */
export var GCKeyApplication: string;

/**
 * @since 14.0
 */
export var GCKeyB: string;

/**
 * @since 14.0
 */
export var GCKeyBackslash: string;

/**
 * @since 14.0
 */
export var GCKeyC: string;

/**
 * @since 14.0
 */
export var GCKeyCapsLock: string;

/**
 * @since 14.0
 */
export var GCKeyCloseBracket: string;

/**
 * @since 14.0
 */
export var GCKeyCodeApplication: number;

/**
 * @since 14.0
 */
export var GCKeyCodeBackslash: number;

/**
 * @since 14.0
 */
export var GCKeyCodeCapsLock: number;

/**
 * @since 14.0
 */
export var GCKeyCodeCloseBracket: number;

/**
 * @since 14.0
 */
export var GCKeyCodeComma: number;

/**
 * @since 14.0
 */
export var GCKeyCodeDeleteForward: number;

/**
 * @since 14.0
 */
export var GCKeyCodeDeleteOrBackspace: number;

/**
 * @since 14.0
 */
export var GCKeyCodeDownArrow: number;

/**
 * @since 14.0
 */
export var GCKeyCodeEight: number;

/**
 * @since 14.0
 */
export var GCKeyCodeEnd: number;

/**
 * @since 14.0
 */
export var GCKeyCodeEqualSign: number;

/**
 * @since 14.0
 */
export var GCKeyCodeEscape: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF1: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF10: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF11: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF12: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF13: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF14: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF15: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF16: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF17: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF18: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF19: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF2: number;

/**
 * @since 15.0
 */
export var GCKeyCodeF20: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF3: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF4: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF5: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF6: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF7: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF8: number;

/**
 * @since 14.0
 */
export var GCKeyCodeF9: number;

/**
 * @since 14.0
 */
export var GCKeyCodeFive: number;

/**
 * @since 14.0
 */
export var GCKeyCodeFour: number;

/**
 * @since 14.0
 */
export var GCKeyCodeGraveAccentAndTilde: number;

/**
 * @since 14.0
 */
export var GCKeyCodeHome: number;

/**
 * @since 14.0
 */
export var GCKeyCodeHyphen: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInsert: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational1: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational2: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational3: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational4: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational5: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational6: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational7: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational8: number;

/**
 * @since 14.0
 */
export var GCKeyCodeInternational9: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyA: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyB: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyC: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyD: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyE: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyF: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyG: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyH: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyI: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyJ: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyK: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyL: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyM: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyN: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyO: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyP: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyQ: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyR: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyS: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyT: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyU: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyV: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyW: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyX: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyY: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeyZ: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad0: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad1: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad2: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad3: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad4: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad5: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad6: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad7: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad8: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypad9: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadAsterisk: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadEnter: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadEqualSign: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadHyphen: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadNumLock: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadPeriod: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadPlus: number;

/**
 * @since 14.0
 */
export var GCKeyCodeKeypadSlash: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG1: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG2: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG3: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG4: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG5: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG6: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG7: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG8: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLANG9: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLeftAlt: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLeftArrow: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLeftControl: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLeftGUI: number;

/**
 * @since 14.0
 */
export var GCKeyCodeLeftShift: number;

/**
 * @since 14.0
 */
export var GCKeyCodeNine: number;

/**
 * @since 14.0
 */
export var GCKeyCodeNonUSBackslash: number;

/**
 * @since 14.0
 */
export var GCKeyCodeNonUSPound: number;

/**
 * @since 14.0
 */
export var GCKeyCodeOne: number;

/**
 * @since 14.0
 */
export var GCKeyCodeOpenBracket: number;

/**
 * @since 14.0
 */
export var GCKeyCodePageDown: number;

/**
 * @since 14.0
 */
export var GCKeyCodePageUp: number;

/**
 * @since 14.0
 */
export var GCKeyCodePause: number;

/**
 * @since 14.0
 */
export var GCKeyCodePeriod: number;

/**
 * @since 14.0
 */
export var GCKeyCodePower: number;

/**
 * @since 14.0
 */
export var GCKeyCodePrintScreen: number;

/**
 * @since 14.0
 */
export var GCKeyCodeQuote: number;

/**
 * @since 14.0
 */
export var GCKeyCodeReturnOrEnter: number;

/**
 * @since 14.0
 */
export var GCKeyCodeRightAlt: number;

/**
 * @since 14.0
 */
export var GCKeyCodeRightArrow: number;

/**
 * @since 14.0
 */
export var GCKeyCodeRightControl: number;

/**
 * @since 14.0
 */
export var GCKeyCodeRightGUI: number;

/**
 * @since 14.0
 */
export var GCKeyCodeRightShift: number;

/**
 * @since 14.0
 */
export var GCKeyCodeScrollLock: number;

/**
 * @since 14.0
 */
export var GCKeyCodeSemicolon: number;

/**
 * @since 14.0
 */
export var GCKeyCodeSeven: number;

/**
 * @since 14.0
 */
export var GCKeyCodeSix: number;

/**
 * @since 14.0
 */
export var GCKeyCodeSlash: number;

/**
 * @since 14.0
 */
export var GCKeyCodeSpacebar: number;

/**
 * @since 14.0
 */
export var GCKeyCodeTab: number;

/**
 * @since 14.0
 */
export var GCKeyCodeThree: number;

/**
 * @since 14.0
 */
export var GCKeyCodeTwo: number;

/**
 * @since 14.0
 */
export var GCKeyCodeUpArrow: number;

/**
 * @since 14.0
 */
export var GCKeyCodeZero: number;

/**
 * @since 14.0
 */
export var GCKeyComma: string;

/**
 * @since 14.0
 */
export var GCKeyD: string;

/**
 * @since 14.0
 */
export var GCKeyDeleteForward: string;

/**
 * @since 14.0
 */
export var GCKeyDeleteOrBackspace: string;

/**
 * @since 14.0
 */
export var GCKeyDownArrow: string;

/**
 * @since 14.0
 */
export var GCKeyE: string;

/**
 * @since 14.0
 */
export var GCKeyEight: string;

/**
 * @since 14.0
 */
export var GCKeyEnd: string;

/**
 * @since 14.0
 */
export var GCKeyEqualSign: string;

/**
 * @since 14.0
 */
export var GCKeyEscape: string;

/**
 * @since 14.0
 */
export var GCKeyF: string;

/**
 * @since 14.0
 */
export var GCKeyF1: string;

/**
 * @since 14.0
 */
export var GCKeyF10: string;

/**
 * @since 14.0
 */
export var GCKeyF11: string;

/**
 * @since 14.0
 */
export var GCKeyF12: string;

/**
 * @since 15.0
 */
export var GCKeyF13: string;

/**
 * @since 15.0
 */
export var GCKeyF14: string;

/**
 * @since 15.0
 */
export var GCKeyF15: string;

/**
 * @since 15.0
 */
export var GCKeyF16: string;

/**
 * @since 15.0
 */
export var GCKeyF17: string;

/**
 * @since 15.0
 */
export var GCKeyF18: string;

/**
 * @since 15.0
 */
export var GCKeyF19: string;

/**
 * @since 14.0
 */
export var GCKeyF2: string;

/**
 * @since 15.0
 */
export var GCKeyF20: string;

/**
 * @since 14.0
 */
export var GCKeyF3: string;

/**
 * @since 14.0
 */
export var GCKeyF4: string;

/**
 * @since 14.0
 */
export var GCKeyF5: string;

/**
 * @since 14.0
 */
export var GCKeyF6: string;

/**
 * @since 14.0
 */
export var GCKeyF7: string;

/**
 * @since 14.0
 */
export var GCKeyF8: string;

/**
 * @since 14.0
 */
export var GCKeyF9: string;

/**
 * @since 14.0
 */
export var GCKeyFive: string;

/**
 * @since 14.0
 */
export var GCKeyFour: string;

/**
 * @since 14.0
 */
export var GCKeyG: string;

/**
 * @since 14.0
 */
export var GCKeyGraveAccentAndTilde: string;

/**
 * @since 14.0
 */
export var GCKeyH: string;

/**
 * @since 14.0
 */
export var GCKeyHome: string;

/**
 * @since 14.0
 */
export var GCKeyHyphen: string;

/**
 * @since 14.0
 */
export var GCKeyI: string;

/**
 * @since 14.0
 */
export var GCKeyInsert: string;

/**
 * @since 14.0
 */
export var GCKeyInternational1: string;

/**
 * @since 14.0
 */
export var GCKeyInternational2: string;

/**
 * @since 14.0
 */
export var GCKeyInternational3: string;

/**
 * @since 14.0
 */
export var GCKeyInternational4: string;

/**
 * @since 14.0
 */
export var GCKeyInternational5: string;

/**
 * @since 14.0
 */
export var GCKeyInternational6: string;

/**
 * @since 14.0
 */
export var GCKeyInternational7: string;

/**
 * @since 14.0
 */
export var GCKeyInternational8: string;

/**
 * @since 14.0
 */
export var GCKeyInternational9: string;

/**
 * @since 14.0
 */
export var GCKeyJ: string;

/**
 * @since 14.0
 */
export var GCKeyK: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad0: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad1: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad2: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad3: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad4: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad5: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad6: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad7: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad8: string;

/**
 * @since 14.0
 */
export var GCKeyKeypad9: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadAsterisk: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadEnter: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadEqualSign: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadHyphen: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadNumLock: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadPeriod: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadPlus: string;

/**
 * @since 14.0
 */
export var GCKeyKeypadSlash: string;

/**
 * @since 14.0
 */
export var GCKeyL: string;

/**
 * @since 14.0
 */
export var GCKeyLANG1: string;

/**
 * @since 14.0
 */
export var GCKeyLANG2: string;

/**
 * @since 14.0
 */
export var GCKeyLANG3: string;

/**
 * @since 14.0
 */
export var GCKeyLANG4: string;

/**
 * @since 14.0
 */
export var GCKeyLANG5: string;

/**
 * @since 14.0
 */
export var GCKeyLANG6: string;

/**
 * @since 14.0
 */
export var GCKeyLANG7: string;

/**
 * @since 14.0
 */
export var GCKeyLANG8: string;

/**
 * @since 14.0
 */
export var GCKeyLANG9: string;

/**
 * @since 14.0
 */
export var GCKeyLeftAlt: string;

/**
 * @since 14.0
 */
export var GCKeyLeftArrow: string;

/**
 * @since 14.0
 */
export var GCKeyLeftControl: string;

/**
 * @since 14.0
 */
export var GCKeyLeftGUI: string;

/**
 * @since 14.0
 */
export var GCKeyLeftShift: string;

/**
 * @since 14.0
 */
export var GCKeyM: string;

/**
 * @since 14.0
 */
export var GCKeyN: string;

/**
 * @since 14.0
 */
export var GCKeyNine: string;

/**
 * @since 14.0
 */
export var GCKeyNonUSBackslash: string;

/**
 * @since 14.0
 */
export var GCKeyNonUSPound: string;

/**
 * @since 14.0
 */
export var GCKeyO: string;

/**
 * @since 14.0
 */
export var GCKeyOne: string;

/**
 * @since 14.0
 */
export var GCKeyOpenBracket: string;

/**
 * @since 14.0
 */
export var GCKeyP: string;

/**
 * @since 14.0
 */
export var GCKeyPageDown: string;

/**
 * @since 14.0
 */
export var GCKeyPageUp: string;

/**
 * @since 14.0
 */
export var GCKeyPause: string;

/**
 * @since 14.0
 */
export var GCKeyPeriod: string;

/**
 * @since 14.0
 */
export var GCKeyPower: string;

/**
 * @since 14.0
 */
export var GCKeyPrintScreen: string;

/**
 * @since 14.0
 */
export var GCKeyQ: string;

/**
 * @since 14.0
 */
export var GCKeyQuote: string;

/**
 * @since 14.0
 */
export var GCKeyR: string;

/**
 * @since 14.0
 */
export var GCKeyReturnOrEnter: string;

/**
 * @since 14.0
 */
export var GCKeyRightAlt: string;

/**
 * @since 14.0
 */
export var GCKeyRightArrow: string;

/**
 * @since 14.0
 */
export var GCKeyRightControl: string;

/**
 * @since 14.0
 */
export var GCKeyRightGUI: string;

/**
 * @since 14.0
 */
export var GCKeyRightShift: string;

/**
 * @since 14.0
 */
export var GCKeyS: string;

/**
 * @since 14.0
 */
export var GCKeyScrollLock: string;

/**
 * @since 14.0
 */
export var GCKeySemicolon: string;

/**
 * @since 14.0
 */
export var GCKeySeven: string;

/**
 * @since 14.0
 */
export var GCKeySix: string;

/**
 * @since 14.0
 */
export var GCKeySlash: string;

/**
 * @since 14.0
 */
export var GCKeySpacebar: string;

/**
 * @since 14.0
 */
export var GCKeyT: string;

/**
 * @since 14.0
 */
export var GCKeyTab: string;

/**
 * @since 14.0
 */
export var GCKeyThree: string;

/**
 * @since 14.0
 */
export var GCKeyTwo: string;

/**
 * @since 14.0
 */
export var GCKeyU: string;

/**
 * @since 14.0
 */
export var GCKeyUpArrow: string;

/**
 * @since 14.0
 */
export var GCKeyV: string;

/**
 * @since 14.0
 */
export var GCKeyW: string;

/**
 * @since 14.0
 */
export var GCKeyX: string;

/**
 * @since 14.0
 */
export var GCKeyY: string;

/**
 * @since 14.0
 */
export var GCKeyZ: string;

/**
 * @since 14.0
 */
export var GCKeyZero: string;

/**
 * @since 14.0
 */
export class GCKeyboard extends NSObject implements GCDevice {

	/**
	 * @since 14.0
	 */
	readonly keyboardInput: GCKeyboardInput | null;

	/**
	 * @since 14.0
	 */
	static readonly coalescedKeyboard: GCKeyboard | null;

	/**
	 * @since 9.0
	 */
	handlerQueue: NSObject & OS_dispatch_queue; // inherited from GCDevice

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly physicalInputProfile: GCPhysicalInputProfile; // inherited from GCDevice

	/**
	 * @since 13.0
	 */
	readonly productCategory: string; // inherited from GCDevice

	/**
	 * @since 7.0
	 */
	readonly vendorName: string | null; // inherited from GCDevice

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCKeyboard.Initializers>);
}

export namespace GCKeyboard {
	/** The initializer token objects GCKeyboard answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var GCKeyboardDidConnectNotification: string;

/**
 * @since 14.0
 */
export var GCKeyboardDidDisconnectNotification: string;

/**
 * @since 14.0
 */
export class GCKeyboardInput extends GCPhysicalInputProfile {

	readonly anyKeyPressed: boolean;

	keyChangedHandler: (p1: GCKeyboardInput, p2: GCControllerButtonInput, p3: number, p4: boolean) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCKeyboardInput.Initializers>);

	buttonForKeyCode(code: number): GCControllerButtonInput | null;
}

export namespace GCKeyboardInput {
	/** The initializer token objects GCKeyboardInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export interface GCLinearInput extends NSObjectProtocol {

	analog: boolean;

	canWrap: boolean;

	lastValueLatency: number;

	lastValueTimestamp: number;

	/**
	 * @since 26.2
	 */
	physicalExtents: GCPhysicalInputExtents | null;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;

	value: number;

	valueDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCLinearInput, p3: number) => void | null;
}
export var GCLinearInput: {

	prototype: GCLinearInput;
};

/**
 * @since 9.0
 */
export class GCMicroGamepad extends GCPhysicalInputProfile {

	allowsRotation: boolean;

	readonly buttonA: GCControllerButtonInput;

	/**
	 * @since 13.0
	 */
	readonly buttonMenu: GCControllerButtonInput;

	readonly buttonX: GCControllerButtonInput;

	readonly controller: GCController | null;

	readonly dpad: GCControllerDirectionPad;

	reportsAbsoluteDpadValues: boolean;

	valueChangedHandler: (p1: GCMicroGamepad, p2: GCControllerElement) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCMicroGamepad.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 13.0
	 */
	saveSnapshot(): GCMicroGamepadSnapshot;

	/**
	 * @since 13.0
	 */
	setStateFromMicroGamepad(microGamepad: GCMicroGamepad): void;
}

export namespace GCMicroGamepad {
	/** The initializer token objects GCMicroGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface GCMicroGamepadSnapShotDataV100 {
	version: number;
	size: number;
	dpadX: number;
	dpadY: number;
	buttonA: number;
	buttonX: number;
}
export var GCMicroGamepadSnapShotDataV100: interop.StructType<GCMicroGamepadSnapShotDataV100>;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export function GCMicroGamepadSnapShotDataV100FromNSData(snapshotData: interop.Pointer | interop.Reference<GCMicroGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null, data: NSData | null): boolean;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export class GCMicroGamepadSnapshot extends GCMicroGamepad {

	snapshotData: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { controller: GCController; snapshotData: NSData; });

	constructor(o: { snapshotData: NSData; });

	constructor(args: interop.Args<{}, GCMicroGamepadSnapshot.Initializers>);

	initWithControllerSnapshotData(controller: GCController, data: NSData): this;

	initWithSnapshotData(data: NSData): this;
}

export namespace GCMicroGamepadSnapshot {
	/** The initializer token objects GCMicroGamepadSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { controller: GCController; snapshotData: NSData; } | { snapshotData: NSData; };
}

export interface GCMicroGamepadSnapshotData {
	version: number;
	size: number;
	dpadX: number;
	dpadY: number;
	buttonA: number;
	buttonX: number;
}
export var GCMicroGamepadSnapshotData: interop.StructType<GCMicroGamepadSnapshotData>;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export function GCMicroGamepadSnapshotDataFromNSData(snapshotData: interop.Pointer | interop.Reference<GCMicroGamepadSnapshotData> | ArrayBufferLike | ArrayBufferView | null, data: NSData | null): boolean;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export const enum GCMicroGamepadSnapshotDataVersion {

	Version1 = 256
}

/**
 * @since 8.0
 */
export class GCMotion extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly acceleration: GCAcceleration;

	readonly attitude: GCQuaternion;

	readonly controller: GCController | null;

	readonly gravity: GCAcceleration;

	/**
	 * @since 14.0
	 */
	readonly hasAttitude: boolean;

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	readonly hasAttitudeAndRotationRate: boolean;

	/**
	 * @since 14.0
	 */
	readonly hasGravityAndUserAcceleration: boolean;

	/**
	 * @since 14.0
	 */
	readonly hasRotationRate: boolean;

	readonly rotationRate: GCRotationRate;

	/**
	 * @since 14.0
	 */
	sensorsActive: boolean;

	/**
	 * @since 14.0
	 */
	readonly sensorsRequireManualActivation: boolean;

	readonly userAcceleration: GCAcceleration;

	valueChangedHandler: (p1: GCMotion) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCMotion.Initializers>);

	/**
	 * @since 14.0
	 */
	setAcceleration(acceleration: GCAcceleration): void;

	/**
	 * @since 13.0
	 */
	setAttitude(attitude: GCQuaternion): void;

	/**
	 * @since 13.0
	 */
	setGravity(gravity: GCAcceleration): void;

	/**
	 * @since 13.0
	 */
	setRotationRate(rotationRate: GCRotationRate): void;

	/**
	 * @since 13.0
	 */
	setStateFromMotion(motion: GCMotion): void;

	/**
	 * @since 13.0
	 */
	setUserAcceleration(userAcceleration: GCAcceleration): void;
}

export namespace GCMotion {
	/** The initializer token objects GCMotion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class GCMouse extends NSObject implements GCDevice {

	static mice(): NSArray<GCMouse>;

	readonly mouseInput: GCMouseInput | null;

	static readonly current: GCMouse | null;

	/**
	 * @since 9.0
	 */
	handlerQueue: NSObject & OS_dispatch_queue; // inherited from GCDevice

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly physicalInputProfile: GCPhysicalInputProfile; // inherited from GCDevice

	/**
	 * @since 13.0
	 */
	readonly productCategory: string; // inherited from GCDevice

	/**
	 * @since 7.0
	 */
	readonly vendorName: string | null; // inherited from GCDevice

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCMouse.Initializers>);
}

export namespace GCMouse {
	/** The initializer token objects GCMouse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var GCMouseDidBecomeCurrentNotification: string;

/**
 * @since 14.0
 */
export var GCMouseDidConnectNotification: string;

/**
 * @since 14.0
 */
export var GCMouseDidDisconnectNotification: string;

/**
 * @since 14.0
 */
export var GCMouseDidStopBeingCurrentNotification: string;

/**
 * @since 14.0
 */
export class GCMouseInput extends GCPhysicalInputProfile {

	readonly auxiliaryButtons: NSArray<GCControllerButtonInput> | null;

	readonly leftButton: GCControllerButtonInput;

	readonly middleButton: GCControllerButtonInput | null;

	mouseMovedHandler: (p1: GCMouseInput, p2: number, p3: number) => void | null;

	readonly rightButton: GCControllerButtonInput | null;

	readonly scroll: GCDeviceCursor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCMouseInput.Initializers>);
}

export namespace GCMouseInput {
	/** The initializer token objects GCMouseInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export interface GCPhysicalInputElement extends NSObjectProtocol {

	aliases: NSSet<string>;

	localizedName: string | null;

	sfSymbolsName: string | null;
}
export var GCPhysicalInputElement: {

	prototype: GCPhysicalInputElement;
};

/**
 * @since 16.0
 */
export class GCPhysicalInputElementCollection<Key, Element> extends NSObject implements NSFastEnumeration {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<Key, Element>(): GCPhysicalInputElementCollection<Key, Element>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<Key, Element>(): GCPhysicalInputElementCollection<Key, Element>; // inherited from NSObject

	readonly count: number;
	[Symbol.iterator](): Iterator<any>;

	elementEnumerator(): NSEnumerator<GCPhysicalInputElement>;

	elementForAlias(alias: string): GCPhysicalInputElement | null;

	objectForKeyedSubscript(key: string): GCPhysicalInputElement | null;
}

export namespace GCPhysicalInputElementCollection {
	/** The initializer token objects GCPhysicalInputElementCollection answers to, for [interop.initializer.args]. */
	type Initializers<Key, Element> = never;
}

/**
 * @since 14.0
 */
export interface GCPhysicalInputElementName {
}
export var GCPhysicalInputElementName: {

	prototype: GCPhysicalInputElementName;
};

/**
 * @since 26.2
 */
export interface GCPhysicalInputExtents extends NSObjectProtocol {

	maximumValue: number;

	minimumValue: number;

	scaledValue: number;
}
export var GCPhysicalInputExtents: {

	prototype: GCPhysicalInputExtents;
};

/**
 * @since 14.0
 */
export class GCPhysicalInputProfile extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly allAxes: NSSet<GCControllerAxisInput>;

	/**
	 * @since 14.0
	 */
	readonly allButtons: NSSet<GCControllerButtonInput>;

	/**
	 * @since 14.0
	 */
	readonly allDpads: NSSet<GCControllerDirectionPad>;

	/**
	 * @since 14.0
	 */
	readonly allElements: NSSet<GCControllerElement>;

	/**
	 * @since 14.0
	 */
	readonly allTouchpads: NSSet<GCControllerTouchpad>;

	/**
	 * @since 14.0
	 */
	readonly axes: NSDictionary<string, GCControllerAxisInput>;

	/**
	 * @since 14.0
	 */
	readonly buttons: NSDictionary<string, GCControllerButtonInput>;

	/**
	 * @since 14.0
	 */
	readonly device: GCDevice | null;

	/**
	 * @since 14.0
	 */
	readonly dpads: NSDictionary<string, GCControllerDirectionPad>;

	/**
	 * @since 14.0
	 */
	readonly elements: NSDictionary<string, GCControllerElement>;

	/**
	 * @since 15.0
	 */
	readonly hasRemappedElements: boolean;

	/**
	 * @since 14.0
	 */
	readonly lastEventTimestamp: number;

	/**
	 * @since 14.0
	 */
	readonly touchpads: NSDictionary<string, GCControllerTouchpad>;

	/**
	 * @since 16.0
	 */
	valueDidChangeHandler: (p1: GCPhysicalInputProfile, p2: GCControllerElement) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCPhysicalInputProfile.Initializers>);

	/**
	 * @since 14.0
	 */
	capture(): this;

	/**
	 * @since 15.0
	 */
	mappedElementAliasForPhysicalInputName(inputName: string): string;

	/**
	 * @since 15.0
	 */
	mappedPhysicalInputNamesForElementAlias(elementAlias: string): NSSet<string>;

	/**
	 * @since 14.0
	 */
	objectForKeyedSubscript(key: string): GCControllerElement | null;

	/**
	 * @since 14.0
	 */
	setStateFromPhysicalInput(physicalInput: GCPhysicalInputProfile): void;
}

export namespace GCPhysicalInputProfile {
	/** The initializer token objects GCPhysicalInputProfile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export interface GCPhysicalInputSource extends NSObjectProtocol {

	direction: GCPhysicalInputSourceDirection;

	elementAliases: NSSet<string>;

	elementLocalizedName: string | null;

	sfSymbolsName: string | null;
}
export var GCPhysicalInputSource: {

	prototype: GCPhysicalInputSource;
};

/**
 * @since 17.0
 */
export const enum GCPhysicalInputSourceDirection {

	NotApplicable = 0,

	Up = 1,

	Right = 2,

	Down = 4,

	Left = 8
}

/**
 * @since 17.4
 */
export interface GCPoint2 {
	x: number;
	y: number;
}
export var GCPoint2: interop.StructType<GCPoint2>;

/**
 * @since 17.4
 */
export var GCPoint2Zero: GCPoint2;

/**
 * @since 16.0
 */
export interface GCPressedStateInput extends NSObjectProtocol {

	lastPressedStateLatency: number;

	lastPressedStateTimestamp: number;

	pressed: boolean;

	pressedDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCPressedStateInput, p3: boolean) => void | null;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;
}
export var GCPressedStateInput: {

	prototype: GCPressedStateInput;
};

/**
 * @since 17.0
 */
export var GCProductCategoryArcadeStick: string;

/**
 * @since 15.0
 */
export var GCProductCategoryCoalescedRemote: string;

/**
 * @since 15.0
 */
export var GCProductCategoryControlCenterRemote: string;

/**
 * @since 15.0
 */
export var GCProductCategoryDualSense: string;

/**
 * @since 15.0
 */
export var GCProductCategoryDualShock4: string;

/**
 * @since 16.0
 */
export var GCProductCategoryHID: string;

/**
 * @since 15.0
 */
export var GCProductCategoryKeyboard: string;

/**
 * @since 15.0
 */
export var GCProductCategoryMFi: string;

/**
 * @since 15.0
 */
export var GCProductCategoryMouse: string;

/**
 * @since 15.0
 */
export var GCProductCategorySiriRemote1stGen: string;

/**
 * @since 15.0
 */
export var GCProductCategorySiriRemote2ndGen: string;

/**
 * @since 26.0
 */
export var GCProductCategorySpatialController: string;

/**
 * @since 15.0
 */
export var GCProductCategoryUniversalElectronicsRemote: string;

/**
 * @since 15.0
 */
export var GCProductCategoryXboxOne: string;

export interface GCQuaternion {
	x: number;
	y: number;
	z: number;
	w: number;
}
export var GCQuaternion: interop.StructType<GCQuaternion>;

/**
 * @since 16.0
 */
export interface GCRelativeInput extends NSObjectProtocol {

	analog: boolean;

	delta: number;

	deltaDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCRelativeInput, p3: number) => void | null;

	lastDeltaLatency: number;

	lastDeltaTimestamp: number;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;
}
export var GCRelativeInput: {

	prototype: GCRelativeInput;
};

export interface GCRotationRate {
	x: number;
	y: number;
	z: number;
}
export var GCRotationRate: interop.StructType<GCRotationRate>;

/**
 * @since 16.0
 */
export interface GCSwitchElement extends GCPhysicalInputElement {

	positionInput: GCSwitchPositionInput;
}
export var GCSwitchElement: {

	prototype: GCSwitchElement;
};

/**
 * @since 14.0
 */
export interface GCSwitchElementName extends GCPhysicalInputElementName {
}
export var GCSwitchElementName: {

	prototype: GCSwitchElementName;
};

/**
 * @since 16.0
 */
export interface GCSwitchPositionInput extends NSObjectProtocol {

	canWrap: boolean;

	lastPositionLatency: number;

	lastPositionTimestamp: number;

	position: number;

	positionDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCSwitchPositionInput, p3: number) => void | null;

	positionRange: NSRange;

	sequential: boolean;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;
}
export var GCSwitchPositionInput: {

	prototype: GCSwitchPositionInput;
};

/**
 * @since 14.0
 */
export const enum GCSystemGestureState {

	Enabled = 0,

	Disabled = 2,

	AlwaysReceive = 1
}

/**
 * @since 13.0
 */
export const enum GCTouchState {

	Up = 0,

	Down = 1,

	Moving = 2
}

/**
 * @since 16.0
 */
export interface GCTouchedStateInput extends NSObjectProtocol {

	lastTouchedStateLatency: number;

	lastTouchedStateTimestamp: number;

	/**
	 * @since 17.0
	 */
	sources: NSSet<GCPhysicalInputSource>;

	touched: boolean;

	touchedDidChangeHandler: (p1: GCPhysicalInputElement, p2: GCTouchedStateInput, p3: boolean) => void | null;
}
export var GCTouchedStateInput: {

	prototype: GCTouchedStateInput;
};

/**
 * @since 18.0
 */
export const enum GCUIEventTypes {

	None = 0,

	Gamepad = 1,

	Stylus = 2
}

/**
 * @since 15.0
 */
export class GCVirtualController extends NSObject {

	static virtualControllerWithConfiguration(configuration: GCVirtualControllerConfiguration): GCVirtualController;

	readonly controller: GCController | null;

	constructor(o: { configuration: GCVirtualControllerConfiguration; });

	constructor(args: interop.Args<{}, GCVirtualController.Initializers>);

	connectWithReplyHandler(reply: (p1: NSError | null) => void | null): void;

	disconnect(): void;

	initWithConfiguration(configuration: GCVirtualControllerConfiguration): this;

	/**
	 * @since 17.0
	 */
	setPositionForDirectionPadElement(position: CGPoint, element: string): void;

	/**
	 * @since 17.0
	 */
	setValueForButtonElement(value: number, element: string): void;

	updateConfigurationForElementConfiguration(element: string, config: (p1: GCVirtualControllerElementConfiguration) => GCVirtualControllerElementConfiguration): void;
}

export namespace GCVirtualController {
	/** The initializer token objects GCVirtualController answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: GCVirtualControllerConfiguration; };
}

/**
 * @since 15.0
 */
export class GCVirtualControllerConfiguration extends NSObject {

	elements: NSSet<string>;

	/**
	 * @since 17.0
	 */
	hidden: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCVirtualControllerConfiguration.Initializers>);
}

export namespace GCVirtualControllerConfiguration {
	/** The initializer token objects GCVirtualControllerConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class GCVirtualControllerElementConfiguration extends NSObject {

	actsAsTouchpad: boolean;

	hidden: boolean;

	path: UIBezierPath | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCVirtualControllerElementConfiguration.Initializers>);
}

export namespace GCVirtualControllerElementConfiguration {
	/** The initializer token objects GCVirtualControllerElementConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class GCXboxGamepad extends GCExtendedGamepad {

	/**
	 * @since 15.0
	 */
	readonly buttonShare: GCControllerButtonInput | null;

	readonly paddleButton1: GCControllerButtonInput | null;

	readonly paddleButton2: GCControllerButtonInput | null;

	readonly paddleButton3: GCControllerButtonInput | null;

	readonly paddleButton4: GCControllerButtonInput | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GCXboxGamepad.Initializers>);
}

export namespace GCXboxGamepad {
	/** The initializer token objects GCXboxGamepad answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function NSDataFromGCExtendedGamepadSnapShotDataV100(snapshotData: interop.Pointer | interop.Reference<GCExtendedGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export function NSDataFromGCExtendedGamepadSnapshotData(snapshotData: interop.Pointer | interop.Reference<GCExtendedGamepadSnapshotData> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function NSDataFromGCGamepadSnapShotDataV100(snapshotData: interop.Pointer | interop.Reference<GCGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export function NSDataFromGCMicroGamepadSnapShotDataV100(snapshotData: interop.Pointer | interop.Reference<GCMicroGamepadSnapShotDataV100> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 13.0
 * @deprecated 13.0
 */
export function NSDataFromGCMicroGamepadSnapshotData(snapshotData: interop.Pointer | interop.Reference<GCMicroGamepadSnapshotData> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 17.4
 */
export function NSStringFromGCPoint2(point: GCPoint2): string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { GCPoint2 } from "ns:native/ios/GameController";

export namespace NSDecimalNumber {

	/**
	 * @since 17.4
	 */
	function valueWithGCPoint2(point: GCPoint2): NSDecimalNumber; // inherited from NSValue
}

export namespace NSNumber {

	/**
	 * @since 17.4
	 */
	function valueWithGCPoint2(point: GCPoint2): NSNumber; // inherited from NSValue
}

export interface NSValue {

	/**
	 * @since 17.4
	 */
	readonly GCPoint2Value: GCPoint2;
}

export namespace NSValue {

	/**
	 * @since 17.4
	 */
	function valueWithGCPoint2(point: GCPoint2): NSValue;
}
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { GCGameControllerActivationContext } from "ns:native/ios/GameController";

export interface UISceneConnectionOptions {

	readonly gameControllerActivationContext: GCGameControllerActivationContext | null;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/GameController": typeof import("ns:native/ios/GameController");
	}
}

/// <reference path="./ns!CoreBluetooth.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AccessorySetupKit" {
import type * as interop from "ns:interop";
import { CBUUID } from "ns:native/ios/CoreBluetooth";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSData, NSDictionary, NSError, NSStringCompareOptions, NSUUID } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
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
export class ASAccessory extends NSObject {

	readonly SSID: string | null;

	readonly bluetoothIdentifier: NSUUID | null;

	readonly bluetoothTransportBridgingIdentifier: NSData | null;

	readonly descriptor: ASDiscoveryDescriptor;

	readonly displayName: string;

	readonly state: ASAccessoryState;

	/**
	 * @since 26.0
	 */
	readonly wifiAwarePairedDeviceID: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccessory.Initializers>);
}

export namespace ASAccessory {
	/** The initializer token objects ASAccessory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class ASAccessoryEvent extends NSObject {

	readonly accessory: ASAccessory | null;

	readonly error: NSError | null;

	readonly eventType: ASAccessoryEventType;
}

export namespace ASAccessoryEvent {
	/** The initializer token objects ASAccessoryEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ASAccessoryEventType {

	Unknown = 0,

	Activated = 10,

	Invalidated = 11,

	MigrationComplete = 20,

	AccessoryAdded = 30,

	AccessoryRemoved = 31,

	AccessoryChanged = 32,

	AccessoryDiscovered = 33,

	PickerDidPresent = 40,

	PickerDidDismiss = 50,

	PickerSetupBridging = 60,

	PickerSetupFailed = 70,

	PickerSetupPairing = 80,

	PickerSetupRename = 90
}

export const enum ASAccessoryRenameOptions {

	SSID = 1
}

/**
 * @since 18.0
 */
export class ASAccessorySession extends NSObject {

	readonly accessories: NSArray<ASAccessory>;

	/**
	 * @since 26.0
	 */
	pickerDisplaySettings: ASPickerDisplaySettings | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccessorySession.Initializers>);

	activateWithQueueEventHandler(queue: NSObject & OS_dispatch_queue, eventHandler: (p1: ASAccessoryEvent) => void): void;

	failAuthorizationCompletionHandler(accessory: ASAccessory, completionHandler: (p1: NSError | null) => void): void;

	finishAuthorizationSettingsCompletionHandler(accessory: ASAccessory, settings: ASAccessorySettings, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 26.1
	 */
	finishPickerDiscovery(completionHandler: (p1: NSError | null) => void): void;

	invalidate(): void;

	removeAccessoryCompletionHandler(accessory: ASAccessory, completionHandler: (p1: NSError | null) => void): void;

	renameAccessoryOptionsCompletionHandler(accessory: ASAccessory, renameOptions: ASAccessoryRenameOptions, completionHandler: (p1: NSError | null) => void): void;

	showPickerForDisplayItemsCompletionHandler(displayItems: NSArray<ASPickerDisplayItem> | ASPickerDisplayItem[], completionHandler: (p1: NSError | null) => void): void;

	showPickerWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	updateAuthorizationDescriptorCompletionHandler(accessory: ASAccessory, descriptor: ASDiscoveryDescriptor, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 26.1
	 */
	updatePickerShowingDiscoveredDisplayItemsCompletionHandler(displayItems: NSArray<ASDiscoveredDisplayItem> | ASDiscoveredDisplayItem[], completionHandler: (p1: NSError | null) => void): void;
}

export namespace ASAccessorySession {
	/** The initializer token objects ASAccessorySession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class ASAccessorySettings extends NSObject {

	SSID: string | null;

	bluetoothTransportBridgingIdentifier: NSData | null;

	static readonly defaultSettings: ASAccessorySettings;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccessorySettings.Initializers>);
}

export namespace ASAccessorySettings {
	/** The initializer token objects ASAccessorySettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum ASAccessoryState {

	Unauthorized = 0,

	AwaitingAuthorization = 10,

	Authorized = 20
}

export const enum ASAccessorySupportOptions {

	BluetoothPairingLE = 2,

	BluetoothTransportBridging = 4,

	BluetoothHID = 8
}

/**
 * @since 26.1
 */
export class ASDiscoveredAccessory extends ASAccessory {

	readonly bluetoothAdvertisementData: NSDictionary<any, any> | null;

	readonly bluetoothRSSI: number | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASDiscoveredAccessory.Initializers>);
}

export namespace ASDiscoveredAccessory {
	/** The initializer token objects ASDiscoveredAccessory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.1
 */
export class ASDiscoveredDisplayItem extends ASPickerDisplayItem {

	constructor(o: { name: string; productImage: UIImage; accessory: ASDiscoveredAccessory; });

	constructor(args: interop.Args<{}, ASDiscoveredDisplayItem.Initializers>);

	initWithNameProductImageAccessory(name: string, productImage: UIImage, accessory: ASDiscoveredAccessory): this;
}

export namespace ASDiscoveredDisplayItem {
	/** The initializer token objects ASDiscoveredDisplayItem answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; productImage: UIImage; accessory: ASDiscoveredAccessory; };
}

/**
 * @since 18.0
 */
export class ASDiscoveryDescriptor extends NSObject {

	SSID: string | null;

	SSIDPrefix: string | null;

	bluetoothCompanyIdentifier: number;

	bluetoothManufacturerDataBlob: NSData | null;

	bluetoothManufacturerDataMask: NSData | null;

	bluetoothNameSubstring: string | null;

	/**
	 * @since 18.2
	 */
	bluetoothNameSubstringCompareOptions: NSStringCompareOptions;

	bluetoothRange: ASDiscoveryDescriptorRange;

	bluetoothServiceDataBlob: NSData | null;

	bluetoothServiceDataMask: NSData | null;

	bluetoothServiceUUID: CBUUID | null;

	supportedOptions: ASAccessorySupportOptions;

	/**
	 * @since 26.0
	 */
	wifiAwareModelNameMatch: ASPropertyCompareString | null;

	/**
	 * @since 26.0
	 */
	wifiAwareServiceName: string | null;

	/**
	 * @since 26.0
	 */
	wifiAwareServiceRole: ASDiscoveryDescriptorWiFiAwareServiceRole;

	/**
	 * @since 26.0
	 */
	wifiAwareVendorNameMatch: ASPropertyCompareString | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASDiscoveryDescriptor.Initializers>);
}

export namespace ASDiscoveryDescriptor {
	/** The initializer token objects ASDiscoveryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum ASDiscoveryDescriptorRange {

	Default = 0,

	Immediate = 10
}

export const enum ASDiscoveryDescriptorWiFiAwareServiceRole {

	Subscriber = 10,

	Publisher = 20
}

/**
 * @since 18.0
 */
export const enum ASErrorCode {

	Success = 0,

	Unknown = 1,

	ActivationFailed = 100,

	ConnectionFailed = 150,

	DiscoveryTimeout = 200,

	ExtensionNotFound = 300,

	Invalidated = 400,

	InvalidRequest = 450,

	PickerAlreadyActive = 500,

	PickerRestricted = 550,

	UserCancelled = 700,

	UserRestricted = 750
}

export var ASErrorDomain: string;

/**
 * @since 18.0
 */
export class ASMigrationDisplayItem extends ASPickerDisplayItem {

	hotspotSSID: string | null;

	peripheralIdentifier: NSUUID | null;

	/**
	 * @since 26.1
	 */
	wifiAwarePairedDeviceID: number;

	constructor(o: { name: string; productImage: UIImage; descriptor: ASDiscoveryDescriptor; }); // inherited from ASPickerDisplayItem

	constructor(args: interop.Args<{}, ASMigrationDisplayItem.Initializers>);
}

export namespace ASMigrationDisplayItem {
	/** The initializer token objects ASMigrationDisplayItem answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; productImage: UIImage; descriptor: ASDiscoveryDescriptor; };
}

/**
 * @since 18.0
 */
export class ASPickerDisplayItem extends NSObject {

	readonly descriptor: ASDiscoveryDescriptor;

	readonly name: string;

	readonly productImage: UIImage;

	renameOptions: ASAccessoryRenameOptions;

	setupOptions: ASPickerDisplayItemSetupOptions;

	constructor(o: { name: string; productImage: UIImage; descriptor: ASDiscoveryDescriptor; });

	constructor(args: interop.Args<{}, ASPickerDisplayItem.Initializers>);

	initWithNameProductImageDescriptor(name: string, productImage: UIImage, descriptor: ASDiscoveryDescriptor): this;
}

export namespace ASPickerDisplayItem {
	/** The initializer token objects ASPickerDisplayItem answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; productImage: UIImage; descriptor: ASDiscoveryDescriptor; };
}

export const enum ASPickerDisplayItemSetupOptions {

	Rename = 1,

	ConfirmAuthorization = 2,

	FinishInApp = 4
}

/**
 * @since 26.0
 */
export class ASPickerDisplaySettings extends NSObject {

	discoveryTimeout: number;

	/**
	 * @since 26.1
	 */
	options: ASPickerDisplaySettingsOptions;

	static readonly defaultSettings: ASPickerDisplaySettings;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASPickerDisplaySettings.Initializers>);
}

export namespace ASPickerDisplaySettings {
	/** The initializer token objects ASPickerDisplaySettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export var ASPickerDisplaySettingsDiscoveryTimeoutLong: number;

/**
 * @since 26.0
 */
export var ASPickerDisplaySettingsDiscoveryTimeoutMedium: number;

/**
 * @since 26.0
 */
export var ASPickerDisplaySettingsDiscoveryTimeoutShort: number;

/**
 * @since 26.1
 */
export var ASPickerDisplaySettingsDiscoveryTimeoutUnbounded: number;

export const enum ASPickerDisplaySettingsOptions {

	FilterDiscoveryResults = 1
}

/**
 * @since 26.0
 */
export class ASPropertyCompareString extends NSObject {

	readonly compareOptions: NSStringCompareOptions;

	readonly string: string;

	constructor(o: { string: string; compareOptions: NSStringCompareOptions; });

	constructor(args: interop.Args<{}, ASPropertyCompareString.Initializers>);

	initWithStringCompareOptions(string: string, compareOptions: NSStringCompareOptions): this;
}

export namespace ASPropertyCompareString {
	/** The initializer token objects ASPropertyCompareString answers to, for [interop.initializer.args]. */
	type Initializers = { string: string; compareOptions: NSStringCompareOptions; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AccessorySetupKit": typeof import("ns:native/ios/AccessorySetupKit");
	}
}

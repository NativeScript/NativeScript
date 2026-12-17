/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Network.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/DeviceDiscoveryExtension" {
import type * as interop from "ns:interop";
import { NSData, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { OS_nw_endpoint } from "ns:native/ios/Network";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/Network";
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
export class DDDevice extends NSObject {

	/**
	 * @since 18.0
	 */
	SSID: string | null;

	bluetoothIdentifier: NSUUID | null;

	category: DDDeviceCategory;

	/**
	 * @since 18.0
	 */
	deviceSupports: DDDeviceSupports;

	/**
	 * @since 18.0
	 */
	displayImageName: string | null;

	displayName: string;

	identifier: string;

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	mediaContentSubtitle: string | null;

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	mediaContentTitle: string | null;

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	mediaPlaybackState: DDDeviceMediaPlaybackState;

	networkEndpoint: NSObject & OS_nw_endpoint | null;

	protocol: DDDeviceProtocol;

	protocolType: UTType;

	state: DDDeviceState;

	/**
	 * @since 17.0
	 */
	supportsGrouping: boolean;

	txtRecordData: NSData | null;

	url: NSURL;

	/**
	 * @since 26.0
	 */
	wifiAwareModelName: string | null;

	/**
	 * @since 26.0
	 */
	wifiAwareServiceName: string | null;

	/**
	 * @since 26.0
	 */
	wifiAwareServiceRole: DDDeviceWiFiAwareServiceRole;

	/**
	 * @since 26.0
	 */
	wifiAwareVendorName: string | null;

	constructor(o: { displayName: string; category: DDDeviceCategory; protocolType: UTType; identifier: string; });

	constructor(args: interop.Args<{}, DDDevice.Initializers>);

	initWithDisplayNameCategoryProtocolTypeIdentifier(displayName: string, category: DDDeviceCategory, protocolType: UTType, identifier: string): this;
}

export namespace DDDevice {
	/** The initializer token objects DDDevice answers to, for [interop.initializer.args]. */
	type Initializers = { displayName: string; category: DDDeviceCategory; protocolType: UTType; identifier: string; };
}

export const enum DDDeviceCategory {

	HiFiSpeaker = 0,

	HiFiSpeakerMultiple = 1,

	TVWithMediaBox = 2,

	TV = 3,

	LaptopComputer = 4,

	DesktopComputer = 5,

	AccessorySetup = 6
}

/**
 * @since 16.0
 */
export function DDDeviceCategoryToString(inValue: DDDeviceCategory): string;

/**
 * @since 16.0
 */
export class DDDeviceEvent extends NSObject {

	readonly device: DDDevice;

	readonly eventType: DDEventType;

	constructor(); // inherited from NSObject

	constructor(o: { eventType: DDEventType; device: DDDevice; });

	constructor(args: interop.Args<{}, DDDeviceEvent.Initializers>);

	initWithEventTypeDevice(type: DDEventType, device: DDDevice): this;
}

export namespace DDDeviceEvent {
	/** The initializer token objects DDDeviceEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { eventType: DDEventType; device: DDDevice; };
}

export const enum DDDeviceMediaPlaybackState {

	NoContent = 0,

	Paused = 1,

	Playing = 2
}

/**
 * @since 16.0
 */
export function DDDeviceMediaPlaybackStateToString(inValue: DDDeviceMediaPlaybackState): string;

export const enum DDDeviceProtocol {

	Invalid = 0,

	DIAL = 1
}

/**
 * @since 16.0
 */
export var DDDeviceProtocolStringDIAL: string;

/**
 * @since 16.0
 */
export var DDDeviceProtocolStringInvalid: string;

/**
 * @since 16.0
 */
export function DDDeviceProtocolToString(inValue: DDDeviceProtocol): string;

export const enum DDDeviceState {

	Invalid = 0,

	Activating = 10,

	Activated = 20,

	Authorized = 25,

	Invalidating = 30
}

/**
 * @since 16.0
 */
export function DDDeviceStateToString(inValue: DDDeviceState): string;

export const enum DDDeviceSupports {

	BluetoothPairingLE = 2,

	BluetoothTransportBridging = 4,

	BluetoothHID = 8
}

export const enum DDDeviceWiFiAwareServiceRole {

	Subscriber = 10,

	Publisher = 20
}

export class DDDiscoverySession extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, DDDiscoverySession.Initializers>);

	reportEvent(inEvent: DDDeviceEvent): void;
}

export namespace DDDiscoverySession {
	/** The initializer token objects DDDiscoverySession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum DDErrorCode {

	Success = 0,

	Unknown = 350000,

	BadParameter = 350001,

	Unsupported = 350002,

	Timeout = 350003,

	Internal = 350004,

	MissingEntitlement = 350005,

	Permission = 350006,

	Next = 350007
}

/**
 * @since 16.0
 */
export var DDErrorDomain: string;

export const enum DDEventType {

	Unknown = 0,

	DeviceFound = 40,

	DeviceLost = 41,

	DeviceChanged = 42
}

/**
 * @since 16.0
 */
export function DDEventTypeToString(inValue: DDEventType): string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/DeviceDiscoveryExtension": typeof import("ns:native/ios/DeviceDiscoveryExtension");
	}
}

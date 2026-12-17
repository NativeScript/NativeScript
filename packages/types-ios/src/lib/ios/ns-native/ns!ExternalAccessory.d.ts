/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ExternalAccessory" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSError, NSInputStream, NSOutputStream, NSPredicate, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Foundation";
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
 * @since 3.0
 */
export class EAAccessory extends NSObject {

	/**
	 * @since 3.0
	 */
	readonly connected: boolean;

	/**
	 * @since 3.0
	 */
	readonly connectionID: number;

	/**
	 * @since 3.0
	 */
	delegate: EAAccessoryDelegate | null;

	/**
	 * @since 9.3
	 * @deprecated 13.0
	 */
	readonly dockType: string;

	/**
	 * @since 3.0
	 */
	readonly firmwareRevision: string;

	/**
	 * @since 3.0
	 */
	readonly hardwareRevision: string;

	/**
	 * @since 3.0
	 */
	readonly manufacturer: string;

	/**
	 * @since 3.0
	 */
	readonly modelNumber: string;

	/**
	 * @since 3.0
	 */
	readonly name: string;

	/**
	 * @since 3.0
	 */
	readonly protocolStrings: NSArray<string>;

	/**
	 * @since 3.0
	 */
	readonly serialNumber: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EAAccessory.Initializers>);
}

export namespace EAAccessory {
	/** The initializer token objects EAAccessory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface EAAccessoryDelegate extends NSObjectProtocol {

	/**
	 * @since 3.0
	 */
	accessoryDidDisconnect?(accessory: EAAccessory): void;
}
export var EAAccessoryDelegate: {

	prototype: EAAccessoryDelegate;
};

/**
 * @since 3.0
 */
export var EAAccessoryDidConnectNotification: string;

/**
 * @since 3.0
 */
export var EAAccessoryDidDisconnectNotification: string;

/**
 * @since 3.0
 */
export var EAAccessoryKey: string;

/**
 * @since 3.0
 */
export class EAAccessoryManager extends NSObject {

	/**
	 * @since 3.0
	 */
	static sharedAccessoryManager(): EAAccessoryManager;

	/**
	 * @since 3.0
	 */
	readonly connectedAccessories: NSArray<EAAccessory>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EAAccessoryManager.Initializers>);

	/**
	 * @since 3.0
	 */
	registerForLocalNotifications(): void;

	/**
	 * @since 6
	 */
	showBluetoothAccessoryPickerWithNameFilterCompletion(predicate: NSPredicate | null, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 3.0
	 */
	unregisterForLocalNotifications(): void;
}

export namespace EAAccessoryManager {
	/** The initializer token objects EAAccessoryManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export var EAAccessorySelectedKey: string;

export const enum EABluetoothAccessoryPickerErrorCode {

	AlreadyConnected = 0,

	ResultNotFound = 1,

	ResultCancelled = 2,

	ResultFailed = 3
}

export var EABluetoothAccessoryPickerErrorDomain: string;

export const EAConnectionIDNone: number;

/**
 * @since 3.0
 */
export class EASession extends NSObject {

	/**
	 * @since 3.0
	 */
	readonly accessory: EAAccessory | null;

	/**
	 * @since 3.0
	 */
	readonly inputStream: NSInputStream | null;

	/**
	 * @since 3.0
	 */
	readonly outputStream: NSOutputStream | null;

	/**
	 * @since 3.0
	 */
	readonly protocolString: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 3.0
	 */
	constructor(o: { accessory: EAAccessory; forProtocol: string; });

	constructor(args: interop.Args<{}, EASession.Initializers>);

	/**
	 * @since 3.0
	 */
	initWithAccessoryForProtocol(accessory: EAAccessory, protocolString: string): this;
}

export namespace EASession {
	/** The initializer token objects EASession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { accessory: EAAccessory; forProtocol: string; };
}

/**
 * @since 8.0
 */
export class EAWiFiUnconfiguredAccessory extends NSObject {

	readonly macAddress: string;

	readonly manufacturer: string;

	readonly model: string;

	readonly name: string;

	readonly properties: EAWiFiUnconfiguredAccessoryProperties;

	readonly ssid: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EAWiFiUnconfiguredAccessory.Initializers>);
}

export namespace EAWiFiUnconfiguredAccessory {
	/** The initializer token objects EAWiFiUnconfiguredAccessory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class EAWiFiUnconfiguredAccessoryBrowser extends NSObject {

	delegate: EAWiFiUnconfiguredAccessoryBrowserDelegate | null;

	readonly unconfiguredAccessories: NSSet<EAWiFiUnconfiguredAccessory>;

	constructor(); // inherited from NSObject

	/**
	 * @since 8.0
	 */
	constructor(o: { delegate: EAWiFiUnconfiguredAccessoryBrowserDelegate | null; queue: NSObject & OS_dispatch_queue | null; });

	constructor(args: interop.Args<{}, EAWiFiUnconfiguredAccessoryBrowser.Initializers>);

	/**
	 * @since 8.0
	 */
	configureAccessoryWithConfigurationUIOnViewController(accessory: EAWiFiUnconfiguredAccessory, viewController: UIViewController): void;

	/**
	 * @since 8.0
	 */
	initWithDelegateQueue(delegate: EAWiFiUnconfiguredAccessoryBrowserDelegate | null, queue: NSObject & OS_dispatch_queue | null): this;

	/**
	 * @since 8.0
	 */
	startSearchingForUnconfiguredAccessoriesMatchingPredicate(predicate: NSPredicate | null): void;

	/**
	 * @since 8.0
	 */
	stopSearchingForUnconfiguredAccessories(): void;
}

export namespace EAWiFiUnconfiguredAccessoryBrowser {
	/** The initializer token objects EAWiFiUnconfiguredAccessoryBrowser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { delegate: EAWiFiUnconfiguredAccessoryBrowserDelegate | null; queue: NSObject & OS_dispatch_queue | null; };
}

export interface EAWiFiUnconfiguredAccessoryBrowserDelegate extends NSObjectProtocol {

	/**
	 * @since 8.0
	 */
	accessoryBrowserDidFindUnconfiguredAccessories(browser: EAWiFiUnconfiguredAccessoryBrowser, accessories: NSSet<EAWiFiUnconfiguredAccessory>): void;

	/**
	 * @since 8.0
	 */
	accessoryBrowserDidFinishConfiguringAccessoryWithStatus(browser: EAWiFiUnconfiguredAccessoryBrowser, accessory: EAWiFiUnconfiguredAccessory, status: EAWiFiUnconfiguredAccessoryConfigurationStatus): void;

	/**
	 * @since 8.0
	 */
	accessoryBrowserDidRemoveUnconfiguredAccessories(browser: EAWiFiUnconfiguredAccessoryBrowser, accessories: NSSet<EAWiFiUnconfiguredAccessory>): void;

	/**
	 * @since 8.0
	 */
	accessoryBrowserDidUpdateState(browser: EAWiFiUnconfiguredAccessoryBrowser, state: EAWiFiUnconfiguredAccessoryBrowserState): void;
}
export var EAWiFiUnconfiguredAccessoryBrowserDelegate: {

	prototype: EAWiFiUnconfiguredAccessoryBrowserDelegate;
};

export const enum EAWiFiUnconfiguredAccessoryBrowserState {

	WiFiUnavailable = 0,

	Stopped = 1,

	Searching = 2,

	Configuring = 3
}

export const enum EAWiFiUnconfiguredAccessoryConfigurationStatus {

	Success = 0,

	UserCancelledConfiguration = 1,

	Failed = 2
}

export const enum EAWiFiUnconfiguredAccessoryProperties {

	PropertySupportsAirPlay = 1,

	PropertySupportsAirPrint = 2,

	PropertySupportsHomeKit = 4
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ExternalAccessory": typeof import("ns:native/ios/ExternalAccessory");
	}
}

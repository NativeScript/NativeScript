/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Network.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AVRouting" {
import type * as interop from "ns:interop";
import { NSArray, NSData, NSUUID } from "ns:native/ios/Foundation";
import { OS_nw_endpoint } from "ns:native/ios/Network";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/Network";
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
export class AVCustomDeviceRoute extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly bluetoothIdentifier: NSUUID | null;

	/**
	 * @since 16.0
	 */
	readonly networkEndpoint: NSObject & OS_nw_endpoint | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCustomDeviceRoute.Initializers>);
}

export namespace AVCustomDeviceRoute {
	/** The initializer token objects AVCustomDeviceRoute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class AVCustomRoutingActionItem extends NSObject {

	/**
	 * @since 16.0
	 */
	overrideTitle: string | null;

	/**
	 * @since 16.0
	 */
	type: UTType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCustomRoutingActionItem.Initializers>);
}

export namespace AVCustomRoutingActionItem {
	/** The initializer token objects AVCustomRoutingActionItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class AVCustomRoutingController extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly authorizedRoutes: NSArray<AVCustomDeviceRoute>;

	/**
	 * @since 16.0
	 */
	customActionItems: NSArray<AVCustomRoutingActionItem>;

	/**
	 * @since 16.0
	 */
	delegate: AVCustomRoutingControllerDelegate | null;

	/**
	 * @since 16.1
	 */
	knownRouteIPs: NSArray<AVCustomRoutingPartialIP>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCustomRoutingController.Initializers>);

	invalidateAuthorizationForRoute(route: AVCustomDeviceRoute): void;

	isRouteActive(route: AVCustomDeviceRoute): boolean;

	setActiveForRoute(active: boolean, route: AVCustomDeviceRoute): void;
}

export namespace AVCustomRoutingController {
	/** The initializer token objects AVCustomRoutingController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export var AVCustomRoutingControllerAuthorizedRoutesDidChangeNotification: string;

/**
 * @since 16.0
 */
export interface AVCustomRoutingControllerDelegate extends NSObjectProtocol {

	customRoutingControllerDidSelectItem?(controller: AVCustomRoutingController, customActionItem: AVCustomRoutingActionItem): void;

	customRoutingControllerEventDidTimeOut?(controller: AVCustomRoutingController, event: AVCustomRoutingEvent): void;

	customRoutingControllerHandleEventCompletionHandler(controller: AVCustomRoutingController, event: AVCustomRoutingEvent, completionHandler: (p1: boolean) => void): void;
}
export var AVCustomRoutingControllerDelegate: {

	prototype: AVCustomRoutingControllerDelegate;
};

/**
 * @since 16.0
 */
export class AVCustomRoutingEvent extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly reason: AVCustomRoutingEventReason;

	/**
	 * @since 16.0
	 */
	readonly route: AVCustomDeviceRoute;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCustomRoutingEvent.Initializers>);
}

export namespace AVCustomRoutingEvent {
	/** The initializer token objects AVCustomRoutingEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVCustomRoutingEventReason {

	Activate = 0,

	Deactivate = 1,

	Reactivate = 2
}

/**
 * @since 16.1
 */
export class AVCustomRoutingPartialIP extends NSObject {

	/**
	 * @since 16.1
	 */
	readonly address: NSData;

	/**
	 * @since 16.1
	 */
	readonly mask: NSData;

	/**
	 * @since 16.1
	 */
	constructor(o: { address: NSData; mask: NSData; });

	constructor(args: interop.Args<{}, AVCustomRoutingPartialIP.Initializers>);

	/**
	 * @since 16.1
	 */
	initWithAddressMask(address: NSData, mask: NSData): this;
}

export namespace AVCustomRoutingPartialIP {
	/** The initializer token objects AVCustomRoutingPartialIP answers to, for [interop.initializer.args]. */
	type Initializers = { address: NSData; mask: NSData; };
}

/**
 * @since 26.0
 */
export class AVRoutingPlaybackArbiter extends NSObject {

	/**
	 * @since 26.0
	 */
	static sharedRoutingPlaybackArbiter(): AVRoutingPlaybackArbiter;

	/**
	 * @since 26.0
	 */
	preferredParticipantForExternalPlayback: AVRoutingPlaybackParticipant | null;

	/**
	 * @since 27.0
	 */
	preferredParticipantForNonMixableAudioRoutes: AVRoutingPlaybackParticipant | null;
}

export namespace AVRoutingPlaybackArbiter {
	/** The initializer token objects AVRoutingPlaybackArbiter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export interface AVRoutingPlaybackParticipant {
}
export var AVRoutingPlaybackParticipant: {

	prototype: AVRoutingPlaybackParticipant;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AVRouting": typeof import("ns:native/ios/AVRouting");
	}
}

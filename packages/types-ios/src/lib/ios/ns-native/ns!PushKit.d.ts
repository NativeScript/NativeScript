/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PushKit" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSData, NSDictionary, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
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
 * @since 8.0
 */
export class PKPushCredentials extends NSObject {

	readonly token: NSData;

	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPushCredentials.Initializers>);
}

export namespace PKPushCredentials {
	/** The initializer token objects PKPushCredentials answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class PKPushPayload extends NSObject {

	readonly dictionaryPayload: NSDictionary<any, any>;

	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPushPayload.Initializers>);
}

export namespace PKPushPayload {
	/** The initializer token objects PKPushPayload answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class PKPushRegistry extends NSObject {

	delegate: PKPushRegistryDelegate | null;

	desiredPushTypes: NSSet<string> | null;

	constructor(o: { queue: NSObject & OS_dispatch_queue | null; });

	constructor(args: interop.Args<{}, PKPushRegistry.Initializers>);

	initWithQueue(queue: NSObject & OS_dispatch_queue | null): this;

	pushTokenForType(type: string): NSData | null;
}

export namespace PKPushRegistry {
	/** The initializer token objects PKPushRegistry answers to, for [interop.initializer.args]. */
	type Initializers = { queue: NSObject & OS_dispatch_queue | null; };
}

export interface PKPushRegistryDelegate extends NSObjectProtocol {

	pushRegistryDidInvalidatePushTokenForType?(registry: PKPushRegistry, type: string): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pushRegistryDidReceiveIncomingPushWithPayloadForType?(registry: PKPushRegistry, payload: PKPushPayload, type: string): void;

	/**
	 * @since 11.0
	 */
	pushRegistryDidReceiveIncomingPushWithPayloadForTypeWithCompletionHandler?(registry: PKPushRegistry, payload: PKPushPayload, type: string, completion: () => void): void;

	/**
	 * @since 26.4
	 */
	pushRegistryDidReceiveIncomingVoIPPushWithPayloadMetadataWithCompletionHandler?(registry: PKPushRegistry, payload: PKPushPayload, metadata: PKVoIPPushMetadata, completion: () => void): void;

	pushRegistryDidUpdatePushCredentialsForType(registry: PKPushRegistry, pushCredentials: PKPushCredentials, type: string): void;
}
export var PKPushRegistryDelegate: {

	prototype: PKPushRegistryDelegate;
};

/**
 * @since 9.0
 * @deprecated 13.0
 */
export var PKPushTypeComplication: string;

/**
 * @since 11.0
 */
export var PKPushTypeFileProvider: string;

/**
 * @since 9.0
 */
export var PKPushTypeVoIP: string;

/**
 * @since 26.4
 */
export class PKVoIPPushMetadata extends NSObject {

	readonly mustReport: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKVoIPPushMetadata.Initializers>);
}

export namespace PKVoIPPushMetadata {
	/** The initializer token objects PKVoIPPushMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PushKit": typeof import("ns:native/ios/PushKit");
	}
}

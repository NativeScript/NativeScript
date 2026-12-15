/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/os_object" {
import type * as interop from "ns:interop";
import { NSObject } from "ns:native/ios/ObjectiveC";

export class OS_object extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OS_object.Initializers>);
}

export namespace OS_object {
	/** The initializer token objects OS_object answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export function os_release(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 8.0
 */
export function os_retain(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/os_object": typeof import("ns:native/ios/os_object");
	}
}

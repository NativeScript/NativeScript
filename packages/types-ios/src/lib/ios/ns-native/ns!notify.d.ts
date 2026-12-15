/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/notify" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSObject } from "ns:native/ios/ObjectiveC";

export function notify_cancel(token: number): number;

export function notify_check(token: number, check: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function notify_get_state(token: number, state64: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function notify_is_valid_token(val: number): boolean;

export function notify_post(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function notify_register_check(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, out_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function notify_register_dispatch(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, out_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, queue: NSObject & OS_dispatch_queue, handler: (p1: number) => void): number;

export function notify_register_file_descriptor(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, notify_fd: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, flags: number, out_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function notify_register_mach_port(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, notify_port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, flags: number, out_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function notify_register_signal(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sig: number, out_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function notify_resume(token: number): number;

/**
 * @since 2.0
 */
export function notify_set_state(token: number, state64: number): number;

/**
 * @since 4.0
 */
export function notify_suspend(token: number): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/notify": typeof import("ns:native/ios/notify");
	}
}

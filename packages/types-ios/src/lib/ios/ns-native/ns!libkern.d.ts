declare module "ns:native/ios/libkern" {
import type * as interop from "ns:interop";

/**
 * @since 2.0
 */
export function sys_cache_control(_function: number, start: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 */
export function sys_dcache_flush(start: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

/**
 * @since 2.0
 */
export function sys_icache_invalidate(start: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/libkern": typeof import("ns:native/ios/libkern");
	}
}

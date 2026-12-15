declare module "ns:native/ios/_Builtin_stdatomic" {
import type * as interop from "ns:interop";

export function atomic_signal_fence(p1: memory_order): void;

export function atomic_thread_fence(p1: memory_order): void;

export const enum memory_order {

	relaxed = 0,

	consume = 1,

	acquire = 2,

	release = 3,

	acq_rel = 4,

	seq_cst = 5
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/_Builtin_stdatomic": typeof import("ns:native/ios/_Builtin_stdatomic");
	}
}

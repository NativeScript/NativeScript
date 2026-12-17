/// <reference path="./ns!os_object.d.ts" />
declare module "ns:native/ios/os_workgroup" {
import type * as interop from "ns:interop";
import { OS_object } from "ns:native/ios/os_object";

export class OS_os_workgroup extends OS_object {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OS_os_workgroup.Initializers>);
}

export namespace OS_os_workgroup {
	/** The initializer token objects OS_os_workgroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export class OS_os_workgroup_interval extends OS_os_workgroup implements OS_os_workgroup_intervalProtocol {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OS_os_workgroup_interval.Initializers>);
}

export namespace OS_os_workgroup_interval {
	/** The initializer token objects OS_os_workgroup_interval answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface OS_os_workgroup_intervalProtocol {
}
export var OS_os_workgroup_intervalProtocol: {

	prototype: OS_os_workgroup_intervalProtocol;
};

export class OS_os_workgroup_parallel extends OS_os_workgroup implements OS_os_workgroup_parallelProtocol {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OS_os_workgroup_parallel.Initializers>);
}

export namespace OS_os_workgroup_parallel {
	/** The initializer token objects OS_os_workgroup_parallel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface OS_os_workgroup_parallelProtocol {
}
export var OS_os_workgroup_parallelProtocol: {

	prototype: OS_os_workgroup_parallelProtocol;
};

export interface os_workgroup_attr_opaque_s {
	sig: number;
	opaque: interop.Reference<number>;
}
export var os_workgroup_attr_opaque_s: interop.StructType<os_workgroup_attr_opaque_s>;

/**
 * @since 14.0
 */
export function os_workgroup_cancel(wg: OS_os_workgroup): void;

/**
 * @since 14.0
 */
export function os_workgroup_create_with_workgroup(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, wg: OS_os_workgroup): OS_os_workgroup | null;

/**
 * @since 14.0
 */
export function os_workgroup_get_working_arena(wg: OS_os_workgroup, index_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface os_workgroup_interval_data_opaque_s {
	sig: number;
	opaque: interop.Reference<number>;
}
export var os_workgroup_interval_data_opaque_s: interop.StructType<os_workgroup_interval_data_opaque_s>;

/**
 * @since 14.0
 */
export function os_workgroup_interval_finish(wg: OS_os_workgroup & OS_os_workgroup_intervalProtocol, data: interop.Pointer | interop.Reference<os_workgroup_interval_data_opaque_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function os_workgroup_interval_start(wg: OS_os_workgroup & OS_os_workgroup_intervalProtocol, start: number, deadline: number, data: interop.Pointer | interop.Reference<os_workgroup_interval_data_opaque_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function os_workgroup_interval_update(wg: OS_os_workgroup & OS_os_workgroup_intervalProtocol, deadline: number, data: interop.Pointer | interop.Reference<os_workgroup_interval_data_opaque_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function os_workgroup_join(wg: OS_os_workgroup, token_out: interop.Pointer | interop.Reference<os_workgroup_join_token_opaque_s> | ArrayBufferLike | ArrayBufferView): number;

export interface os_workgroup_join_token_opaque_s {
	sig: number;
	opaque: interop.Reference<number>;
}
export var os_workgroup_join_token_opaque_s: interop.StructType<os_workgroup_join_token_opaque_s>;

/**
 * @since 14.0
 */
export function os_workgroup_leave(wg: OS_os_workgroup, token: interop.Pointer | interop.Reference<os_workgroup_join_token_opaque_s> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 14.0
 */
export function os_workgroup_max_parallel_threads(wg: OS_os_workgroup, attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function os_workgroup_parallel_create(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, attr: interop.Pointer | interop.Reference<os_workgroup_attr_opaque_s> | ArrayBufferLike | ArrayBufferView | null): OS_os_workgroup & OS_os_workgroup_parallelProtocol | null;

/**
 * @since 14.0
 */
export function os_workgroup_set_working_arena(wg: OS_os_workgroup, arena: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, max_workers: number, destructor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

/**
 * @since 14.0
 */
export function os_workgroup_testcancel(wg: OS_os_workgroup): boolean;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/os_workgroup": typeof import("ns:native/ios/os_workgroup");
	}
}

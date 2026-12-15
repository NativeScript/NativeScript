/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/DispatchIntrospection" {
import type * as interop from "ns:interop";
import { OS_dispatch_object, OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSObject } from "ns:native/ios/ObjectiveC";

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_callout_begin(queue: NSObject & OS_dispatch_queue, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, _function: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_callout_end(queue: NSObject & OS_dispatch_queue, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, _function: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_create(queue: NSObject & OS_dispatch_queue): void;

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_destroy(queue: NSObject & OS_dispatch_queue): void;

/**
 * @since 7.1
 */
export function dispatch_introspection_hook_queue_item_complete(item: NSObject & OS_dispatch_object): void;

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_item_dequeue(queue: NSObject & OS_dispatch_queue, item: NSObject & OS_dispatch_object): void;

/**
 * @since 7.0
 */
export function dispatch_introspection_hook_queue_item_enqueue(queue: NSObject & OS_dispatch_queue, item: NSObject & OS_dispatch_object): void;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/DispatchIntrospection": typeof import("ns:native/ios/DispatchIntrospection");
	}
}

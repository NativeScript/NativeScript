/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/networkext" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation1";

export const enum ne_socket_attribution_t {

	NE_SOCKET_ATTRIBUTION_DEVELOPER = 1,

	NE_SOCKET_ATTRIBUTION_USER = 2
}

/**
 * @since 15.0
 */
export function ne_socket_set_attribution(socket: number, attribution: ne_socket_attribution_t): number;

/**
 * @since 15.0
 */
export function ne_socket_set_domains(socket: number, domain_names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, domain_count: number): number;

/**
 * @since 15.0
 */
export function ne_socket_set_website_attribution(socket: number, hostname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/networkext": typeof import("ns:native/ios/networkext");
	}
}

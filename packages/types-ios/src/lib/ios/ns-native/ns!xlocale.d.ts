/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/xlocale" {
import type * as interop from "ns:interop";
import { lconv } from "ns:native/ios/_DarwinFoundation2";

export var _c_locale: interop.Pointer | interop.Reference<any> | null;

export function localeconv_l(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<lconv> | null;

export function querylocale(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/xlocale": typeof import("ns:native/ios/xlocale");
	}
}

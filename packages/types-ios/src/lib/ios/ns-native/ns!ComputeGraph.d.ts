/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/ComputeGraph" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation2";
export * from "ns:native/ios/simd";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";

export interface MouseParams {
	position: interop.Reference<number>;
	direction: interop.Reference<number>;
	has_value: boolean;
}
export var MouseParams: interop.StructType<MouseParams>;

export interface Viewpoint {
	position: interop.Reference<number>;
	direction: interop.Reference<number>;
	has_position: boolean;
	has_direction: boolean;
}
export var Viewpoint: interop.StructType<Viewpoint>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ComputeGraph": typeof import("ns:native/ios/ComputeGraph");
	}
}

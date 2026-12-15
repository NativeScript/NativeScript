/// <reference path="./ns!Metal.d.ts" />
declare module "ns:native/ios/MetalPerformanceShaders" {
import type * as interop from "ns:interop";
import { MTLCommandBuffer, MTLDevice } from "ns:native/ios/Metal";

export const enum MPSDeviceOptions {

	Default = 0,

	LowPower = 1,

	SkipRemovable = 2
}

/**
 * @since 12.2
 */
export function MPSGetPreferredDevice(options: MPSDeviceOptions): MTLDevice | null;

export function MPSHintTemporaryMemoryHighWaterMark(cmdBuf: MTLCommandBuffer, bytes: number): void;

export function MPSSetHeapCacheDuration(cmdBuf: MTLCommandBuffer, seconds: number): void;

/**
 * @since 9.0
 */
export function MPSSupportsMTLDevice(device: MTLDevice | null): boolean;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MetalPerformanceShaders": typeof import("ns:native/ios/MetalPerformanceShaders");
	}
}

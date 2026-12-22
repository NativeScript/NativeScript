/// <reference path="./ns!AudioToolbox.d.ts" />
/// <reference path="./ns!CoreAudioTypes.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MediaToolbox" {
import type * as interop from "ns:interop";
import { AudioBufferList, AudioStreamBasicDescription } from "ns:native/ios/CoreAudioTypes";
import { CMTimeRange } from "ns:native/ios/CoreMedia";
export * from "ns:native/ios/AudioToolbox";
export * from "ns:native/ios/CoreMedia";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export interface MTAudioProcessingTapCallbacks {
	version: number;
	clientInfo: interop.Pointer | interop.Reference<any> | null;
	init: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void> | null;
	finalize: interop.FunctionReference<(p1: any) => void> | null;
	prepare: interop.FunctionReference<(p1: any, p2: number, p3: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | null) => void> | null;
	unprepare: interop.FunctionReference<(p1: any) => void> | null;
	process: interop.FunctionReference<(p1: any, p2: number, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null, p5: interop.Pointer | interop.Reference<number> | null, p6: interop.Pointer | interop.Reference<number> | null) => void>;
}
export var MTAudioProcessingTapCallbacks: interop.StructType<MTAudioProcessingTapCallbacks>;

/**
 * @since 6.0
 */
export function MTAudioProcessingTapCreate(allocator: any | null, callbacks: interop.Pointer | interop.Reference<MTAudioProcessingTapCallbacks> | ArrayBufferLike | ArrayBufferView, flags: number, tapOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 27.0
 */
export function MTAudioProcessingTapCreateWithPreferredFormat(allocator: any | null, callbacks: interop.Pointer | interop.Reference<MTAudioProcessingTapCallbacks> | ArrayBufferLike | ArrayBufferView, flags: number, preferredFormat: any | null, tapOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function MTAudioProcessingTapGetSourceAudio(tap: any, numberFrames: number, bufferListInOut: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, flagsOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, timeRangeOut: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView | null, numberFramesOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 */
export function MTAudioProcessingTapGetStorage(tap: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 6.0
 */
export function MTAudioProcessingTapGetTypeID(): number;

/**
 * @since 6.0
 */
export function MTCopyLocalizedNameForMediaSubType(mediaType: number, mediaSubType: number): string | null;

/**
 * @since 6.0
 */
export function MTCopyLocalizedNameForMediaType(mediaType: number): string | null;

export const kMTAudioProcessingTapCallbacksVersion_0: number;

export const kMTAudioProcessingTapCreationFlag_PostEffects: number;

export const kMTAudioProcessingTapCreationFlag_PreEffects: number;

export const kMTAudioProcessingTapFlag_EndOfStream: number;

export const kMTAudioProcessingTapFlag_StartOfStream: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MediaToolbox": typeof import("ns:native/ios/MediaToolbox");
	}
}

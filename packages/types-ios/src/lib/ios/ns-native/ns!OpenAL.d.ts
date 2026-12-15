/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/OpenAL" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation1";

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBuffer3f(bid: number, param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBuffer3i(bid: number, param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBufferData(bid: number, format: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, freq: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBufferf(bid: number, param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBufferfv(bid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBufferi(bid: number, param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alBufferiv(bid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDeleteBuffers(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDeleteSources(n: number, sources: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDisable(capability: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDistanceModel(distanceModel: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDopplerFactor(value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alDopplerVelocity(value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alEnable(capability: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGenBuffers(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGenSources(n: number, sources: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBoolean(param: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBooleanv(param: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBuffer3f(bid: number, param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBuffer3i(bid: number, param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBufferf(bid: number, param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBufferfv(bid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetBufferi(bid: number, param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function alGetBufferiv(bid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetDouble(param: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetDoublev(param: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetEnumValue(ename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetError(): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetFloat(param: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetFloatv(param: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetInteger(param: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetIntegerv(param: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListener3f(param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListener3i(param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListenerf(param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListenerfv(param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListeneri(param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetListeneriv(param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetProcAddress(fname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSource3f(sid: number, param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSource3i(sid: number, param: number, value1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSourcef(sid: number, param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSourcefv(sid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSourcei(sid: number, param: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetSourceiv(sid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alGetString(param: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alIsBuffer(bid: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alIsEnabled(capability: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alIsExtensionPresent(extname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alIsSource(sid: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListener3f(param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListener3i(param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListenerf(param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListenerfv(param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListeneri(param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alListeneriv(param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSource3f(sid: number, param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSource3i(sid: number, param: number, value1: number, value2: number, value3: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcePause(sid: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcePausev(ns: number, sids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcePlay(sid: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcePlayv(ns: number, sids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceQueueBuffers(sid: number, numEntries: number, bids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceRewind(sid: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceRewindv(ns: number, sids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceStop(sid: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceStopv(ns: number, sids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceUnqueueBuffers(sid: number, numEntries: number, bids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcef(sid: number, param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcefv(sid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourcei(sid: number, param: number, value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSourceiv(sid: number, param: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alSpeedOfSound(value: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCaptureCloseDevice(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCaptureOpenDevice(devicename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, frequency: number, format: number, buffersize: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCaptureSamples(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, samples: number): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCaptureStart(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCaptureStop(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCloseDevice(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcCreateContext(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attrlist: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcDestroyContext(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetContextsDevice(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetCurrentContext(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetEnumValue(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enumname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetError(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetIntegerv(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, param: number, size: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetProcAddress(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, funcname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcGetString(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, param: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcIsExtensionPresent(device: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, extname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcMakeContextCurrent(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcOpenDevice(devicename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcProcessContext(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function alcSuspendContext(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/OpenAL": typeof import("ns:native/ios/OpenAL");
	}
}

/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/BrowserEngineCore" {
import type * as interop from "ns:interop";
import { AVAudioSession, AVAudioSessionPortDescription } from "ns:native/ios/AVFAudio";
import { kevent64_s, keventStruct } from "ns:native/ios/Darwin";
import { NSArray, NSError } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 26.0
 */
export class BEAudioSession extends NSObject {

	readonly availableOutputs: NSArray<AVAudioSessionPortDescription> | null;

	readonly preferredOutput: AVAudioSessionPortDescription | null;

	constructor(); // inherited from NSObject

	constructor(o: { audioSession: AVAudioSession; });

	constructor(args: interop.Args<{}, BEAudioSession.Initializers>);

	initWithAudioSession(audioSession: AVAudioSession): this;

	setPreferredOutputError(outPort: AVAudioSessionPortDescription | null, error?: interop.Reference<NSError>): boolean;
}

export namespace BEAudioSession {
	/** The initializer token objects BEAudioSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioSession: AVAudioSession; };
}

/**
 * @since 18.4
 */
export function be_kevent(kq: number, changelist: interop.Pointer | interop.Reference<keventStruct> | ArrayBufferLike | ArrayBufferView | null, nchanges: number, eventlist: interop.Pointer | interop.Reference<keventStruct> | ArrayBufferLike | ArrayBufferView | null, nevents: number, be_flags: number): number;

/**
 * @since 18.4
 */
export function be_kevent64(kq: number, changelist: interop.Pointer | interop.Reference<kevent64_s> | ArrayBufferLike | ArrayBufferView | null, nchanges: number, eventlist: interop.Pointer | interop.Reference<kevent64_s> | ArrayBufferLike | ArrayBufferView | null, nevents: number, flags: number): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/BrowserEngineCore": typeof import("ns:native/ios/BrowserEngineCore");
	}
}

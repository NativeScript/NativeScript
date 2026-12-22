/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!CoreAudioTypes.d.ts" />
/// <reference path="./ns!CoreMIDI.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!os_workgroup.d.ts" />
declare module "ns:native/ios/AudioToolbox" {
import type * as interop from "ns:interop";
import { AVAudioFormat } from "ns:native/ios/AVFAudio";
import { AudioBufferList, AudioChannelLayout, AudioClassDescription, AudioStreamBasicDescription, AudioStreamPacketDependencyDescription, AudioStreamPacketDescription, AudioTimeStamp } from "ns:native/ios/CoreAudioTypes";
import { MIDICIProfile, MIDICIProfileState, MIDIEventList, MIDIPacketList, MIDIProtocolID } from "ns:native/ios/CoreMIDI";
import { os_clockid_t } from "ns:native/ios/Darwin";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSExtensionRequestHandling, NSFastEnumeration, NSKeyValueObservingOptions, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
import { FILE } from "ns:native/ios/_DarwinFoundation2";
import { OS_os_workgroup, OS_os_workgroup_intervalProtocol, os_workgroup_attr_opaque_s } from "ns:native/ios/os_workgroup";
export * from "ns:native/ios/CoreAudioTypes";
export * from "ns:native/ios/CoreMIDI";
export * from "ns:native/ios/os_workgroup";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum AU3DMixerAttenuationCurve {

	k3DMixerAttenuationCurve_Power = 0,

	k3DMixerAttenuationCurve_Exponential = 1,

	k3DMixerAttenuationCurve_Inverse = 2,

	k3DMixerAttenuationCurve_Linear = 3
}

export const enum AU3DMixerRenderingFlags {

	k3DMixerRenderingFlags_InterAuralDelay = 1,

	k3DMixerRenderingFlags_DopplerShift = 2,

	k3DMixerRenderingFlags_DistanceAttenuation = 4,

	k3DMixerRenderingFlags_DistanceFilter = 8,

	k3DMixerRenderingFlags_DistanceDiffusion = 16,

	k3DMixerRenderingFlags_LinearDistanceAttenuation = 32,

	k3DMixerRenderingFlags_ConstantReverbBlend = 64
}

export const enum AUAudioMixRenderingStyle {

	kAudioMixRenderingStyle_Cinematic = 0,

	kAudioMixRenderingStyle_Studio = 1,

	kAudioMixRenderingStyle_InFrame = 2,

	kAudioMixRenderingStyle_CinematicBackgroundStem = 3,

	kAudioMixRenderingStyle_CinematicForegroundStem = 4,

	kAudioMixRenderingStyle_StudioForegroundStem = 5,

	kAudioMixRenderingStyle_InFrameForegroundStem = 6,

	kAudioMixRenderingStyle_Standard = 7,

	kAudioMixRenderingStyle_StudioBackgroundStem = 8,

	kAudioMixRenderingStyle_InFrameBackgroundStem = 9
}

/**
 * @since 9.0
 */
export class AUAudioUnit extends NSObject {

	static instantiateWithComponentDescriptionOptionsCompletionHandler(componentDescription: AudioComponentDescription, options: AudioComponentInstantiationOptions, completionHandler: (p1: AUAudioUnit | null, p2: NSError | null) => void): void;

	static registerSubclassAsComponentDescriptionNameVersion(cls: typeof NSObject, componentDescription: AudioComponentDescription, name: string, version: number): void;

	/**
	 * @since 15.0
	 */
	readonly AudioUnitMIDIProtocol: MIDIProtocolID;

	/**
	 * @since 11.0
	 */
	MIDIOutputBufferSizeHint: number;

	/**
	 * @since 11.0
	 */
	MIDIOutputEventBlock: (p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => number | null;

	/**
	 * @since 15.0
	 */
	MIDIOutputEventListBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null;

	/**
	 * @since 11.0
	 */
	readonly MIDIOutputNames: NSArray<string>;

	readonly allParameterValues: boolean;

	readonly audioUnitName: string | null;

	/**
	 * @since 11.0
	 */
	readonly audioUnitShortName: string | null;

	readonly canPerformInput: boolean;

	readonly canPerformOutput: boolean;

	readonly canProcessInPlace: boolean;

	readonly channelCapabilities: NSArray<number> | null;

	/**
	 * @since 10.0
	 */
	channelMap: NSArray<number> | null;

	readonly component: interop.Pointer | interop.Reference<any> | null;

	readonly componentDescription: AudioComponentDescription;

	readonly componentName: string | null;

	readonly componentVersion: number;

	contextName: string | null;

	currentPreset: AUAudioUnitPreset | null;

	readonly factoryPresets: NSArray<AUAudioUnitPreset> | null;

	fullState: NSDictionary<string, any> | null;

	fullStateForDocument: NSDictionary<string, any> | null;

	/**
	 * @since 15.0
	 */
	hostMIDIProtocol: MIDIProtocolID;

	readonly inputBusses: AUAudioUnitBusArray;

	inputEnabled: boolean;

	inputHandler: (p1: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number) => void | null;

	readonly latency: number;

	readonly manufacturerName: string | null;

	maximumFramesToRender: number;

	/**
	 * @since 16.0
	 */
	readonly migrateFromPlugin: NSArray<any>;

	readonly musicDeviceOrEffect: boolean;

	musicalContextBlock: (p1: interop.Pointer | interop.Reference<number> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null, p4: interop.Pointer | interop.Reference<number> | null, p5: interop.Pointer | interop.Reference<number> | null, p6: interop.Pointer | interop.Reference<number> | null) => boolean | null;

	/**
	 * @since 14.0
	 */
	readonly osWorkgroup: OS_os_workgroup;

	readonly outputBusses: AUAudioUnitBusArray;

	outputEnabled: boolean;

	outputProvider: (p1: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<AudioBufferList> | null) => number | null;

	parameterTree: AUParameterTree | null;

	/**
	 * @since 12.0
	 */
	profileChangedBlock: (p1: number, p2: number, p3: MIDICIProfile, p4: boolean) => void | null;

	/**
	 * @since 11.0
	 */
	readonly providesUserInterface: boolean;

	readonly renderBlock: (p1: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<AudioBufferList> | null, p6: (p1: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<AudioBufferList> | null) => number | null) => number;

	/**
	 * @since 14.0
	 */
	readonly renderContextObserver: (p1: interop.Pointer | interop.Reference<AudioUnitRenderContext> | null) => void;

	renderQuality: number;

	readonly renderResourcesAllocated: boolean;

	renderingOffline: boolean;

	/**
	 * @since 11.0
	 */
	readonly running: boolean;

	readonly scheduleMIDIEventBlock: (p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void | null;

	/**
	 * @since 15.0
	 */
	readonly scheduleMIDIEventListBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null;

	readonly scheduleParameterBlock: (p1: number, p2: number, p3: number, p4: number) => void;

	shouldBypassEffect: boolean;

	/**
	 * @since 10.0
	 */
	readonly supportsMPE: boolean;

	/**
	 * @since 13.0
	 */
	readonly supportsUserPresets: boolean;

	readonly tailTime: number;

	transportStateBlock: (p1: interop.Pointer | interop.Reference<AUHostTransportStateFlags> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null, p4: interop.Pointer | interop.Reference<number> | null) => boolean | null;

	/**
	 * @since 13.0
	 */
	readonly userPresets: NSArray<AUAudioUnitPreset>;

	readonly virtualMIDICableCount: number;

	constructor(o: { componentDescription: AudioComponentDescription; });

	constructor(o: { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; });

	constructor(args: interop.Args<{}, AUAudioUnit.Initializers>);

	allocateRenderResourcesAndReturnError(error?: interop.Reference<NSError>): boolean;

	deallocateRenderResources(): void;

	/**
	 * @since 13.0
	 */
	deleteUserPresetError(userPreset: AUAudioUnitPreset, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 12.0
	 */
	disableProfileCableOnChannelError(profile: MIDICIProfile, cable: number, channel: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 12.0
	 */
	enableProfileCableOnChannelError(profile: MIDICIProfile, cable: number, channel: number, error?: interop.Reference<NSError>): boolean;

	initWithComponentDescriptionError(componentDescription: AudioComponentDescription, error?: interop.Reference<NSError>): this;

	initWithComponentDescriptionOptionsError(componentDescription: AudioComponentDescription, options: AudioComponentInstantiationOptions, error?: interop.Reference<NSError>): this;

	/**
	 * @since 16.0
	 */
	messageChannelFor(channelName: string): AUMessageChannel;

	parametersForOverviewWithCount(count: number): NSArray<number>;

	/**
	 * @since 13.0
	 */
	presetStateForError(userPreset: AUAudioUnitPreset, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 12.0
	 */
	profileStateForCableChannel(cable: number, channel: number): MIDICIProfileState;

	removeRenderObserver(token: number): void;

	reset(): void;

	/**
	 * @since 13.0
	 */
	saveUserPresetError(userPreset: AUAudioUnitPreset, error?: interop.Reference<NSError>): boolean;

	setRenderResourcesAllocated(flag: boolean): void;

	shouldChangeToFormatForBus(format: AVAudioFormat, bus: AUAudioUnitBus): boolean;

	startHardwareAndReturnError(error?: interop.Reference<NSError>): boolean;

	stopHardware(): void;

	tokenByAddingRenderObserver(observer: (p1: AudioUnitRenderActionFlags, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number) => void): number;
}

export namespace AUAudioUnit {
	/** The initializer token objects AUAudioUnit answers to, for [interop.initializer.args]. */
	type Initializers = { componentDescription: AudioComponentDescription; } | { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; };
}

/**
 * @since 9.0
 */
export class AUAudioUnitBus extends NSObject {

	readonly busType: AUAudioUnitBusType;

	contextPresentationLatency: number;

	enabled: boolean;

	readonly format: AVAudioFormat;

	readonly index: number;

	maximumChannelCount: number;

	name: string | null;

	readonly ownerAudioUnit: AUAudioUnit;

	/**
	 * @since 11.0
	 */
	shouldAllocateBuffer: boolean;

	supportedChannelCounts: NSArray<number> | null;

	readonly supportedChannelLayoutTags: NSArray<number> | null;

	constructor(); // inherited from NSObject

	constructor(o: { format: AVAudioFormat; });

	constructor(args: interop.Args<{}, AUAudioUnitBus.Initializers>);

	initWithFormatError(format: AVAudioFormat, error?: interop.Reference<NSError>): this;

	setFormatError(format: AVAudioFormat, error?: interop.Reference<NSError>): boolean;
}

export namespace AUAudioUnitBus {
	/** The initializer token objects AUAudioUnitBus answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { format: AVAudioFormat; };
}

/**
 * @since 9.0
 */
export class AUAudioUnitBusArray extends NSObject implements NSFastEnumeration {

	readonly busType: AUAudioUnitBusType;

	readonly count: number;

	readonly countChangeable: boolean;

	readonly ownerAudioUnit: AUAudioUnit;
	[index: number]: AUAudioUnitBus;
	[Symbol.iterator](): Iterator<any>;

	constructor(o: { audioUnit: AUAudioUnit; busType: AUAudioUnitBusType; });

	constructor(o: { audioUnit: AUAudioUnit; busType: AUAudioUnitBusType; busses: NSArray<AUAudioUnitBus> | AUAudioUnitBus[]; });

	constructor(args: interop.Args<{}, AUAudioUnitBusArray.Initializers>);

	addObserverToAllBussesForKeyPathOptionsContext(observer: NSObject, keyPath: string, options: NSKeyValueObservingOptions, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	initWithAudioUnitBusType(owner: AUAudioUnit, busType: AUAudioUnitBusType): this;

	initWithAudioUnitBusTypeBusses(owner: AUAudioUnit, busType: AUAudioUnitBusType, busArray: NSArray<AUAudioUnitBus> | AUAudioUnitBus[]): this;

	objectAtIndexedSubscript(index: number): AUAudioUnitBus;

	removeObserverFromAllBussesForKeyPathContext(observer: NSObject, keyPath: string, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	replaceBusses(busArray: NSArray<AUAudioUnitBus> | AUAudioUnitBus[]): void;

	setBusCountError(count: number, error?: interop.Reference<NSError>): boolean;
}

export namespace AUAudioUnitBusArray {
	/** The initializer token objects AUAudioUnitBusArray answers to, for [interop.initializer.args]. */
	type Initializers = { audioUnit: AUAudioUnit; busType: AUAudioUnitBusType; } | { audioUnit: AUAudioUnit; busType: AUAudioUnitBusType; busses: NSArray<AUAudioUnitBus> | AUAudioUnitBus[]; };
}

export const enum AUAudioUnitBusType {

	Input = 1,

	Output = 2
}

export interface AUAudioUnitFactory extends NSExtensionRequestHandling {

	createAudioUnitWithComponentDescriptionError(desc: AudioComponentDescription, error?: interop.Reference<NSError>): AUAudioUnit | null;
}
export var AUAudioUnitFactory: {

	prototype: AUAudioUnitFactory;
};

/**
 * @since 9.0
 */
export class AUAudioUnitPreset extends NSObject implements NSSecureCoding {

	name: string;

	number: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AUAudioUnitPreset.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AUAudioUnitPreset {
	/** The initializer token objects AUAudioUnitPreset answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class AUAudioUnitV2Bridge extends AUAudioUnit {

	/**
	 * @since 14.0
	 */
	readonly audioUnit: interop.Pointer | interop.Reference<any> | null;

	constructor(o: { componentDescription: AudioComponentDescription; }); // inherited from AUAudioUnit

	constructor(o: { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; }); // inherited from AUAudioUnit

	constructor(args: interop.Args<{}, AUAudioUnitV2Bridge.Initializers>);
}

export namespace AUAudioUnitV2Bridge {
	/** The initializer token objects AUAudioUnitV2Bridge answers to, for [interop.initializer.args]. */
	type Initializers = { componentDescription: AudioComponentDescription; } | { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; };
}

export interface AUChannelInfo {
	inChannels: number;
	outChannels: number;
}
export var AUChannelInfo: interop.StructType<AUChannelInfo>;

export interface AUDependentParameter {
	mScope: number;
	mParameterID: number;
}
export var AUDependentParameter: interop.StructType<AUDependentParameter>;

export const AUEventSampleTimeImmediate: number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphAddNode(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDescription: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView, outNode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphAddRenderNotify(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<AudioBufferList> | null) => number>, inRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphClearConnections(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphClose(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphConnectNodeInput(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSourceNode: number, inSourceOutputNumber: number, inDestNode: number, inDestInputNumber: number): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphCountNodeInteractions(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNode: number, outNumInteractions: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphDisconnectNodeInput(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDestNode: number, inDestInputNumber: number): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphGetCPULoad(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outAverageCPULoad: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphGetIndNode(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inIndex: number, outNode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphGetMaxCPULoad(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outMaxLoad: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphGetNodeCount(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outNumberOfNodes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphGetNumberOfInteractions(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outNumInteractions: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphInitialize(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphIsInitialized(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIsInitialized: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphIsOpen(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIsOpen: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphIsRunning(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIsRunning: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphNodeInfo(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNode: number, outDescription: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView | null, outAudioUnit: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphOpen(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphRemoveNode(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNode: number): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphRemoveRenderNotify(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<AudioBufferList> | null) => number>, inRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphSetNodeInputCallback(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDestNode: number, inDestInputNumber: number, inInputCallback: interop.Pointer | interop.Reference<AURenderCallbackStruct> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphStart(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphStop(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphUninitialize(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function AUGraphUpdate(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIsUpdated: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 27.0
 */
export class AUHeadTrackingBinauralRenderer extends AUAudioUnit {

	readonly deviceUID: string | null;

	readonly disabled: boolean;

	readonly headTracking: boolean;

	constructor(o: { componentDescription: AudioComponentDescription; }); // inherited from AUAudioUnit

	constructor(o: { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; }); // inherited from AUAudioUnit

	constructor(args: interop.Args<{}, AUHeadTrackingBinauralRenderer.Initializers>);
}

export namespace AUHeadTrackingBinauralRenderer {
	/** The initializer token objects AUHeadTrackingBinauralRenderer answers to, for [interop.initializer.args]. */
	type Initializers = { componentDescription: AudioComponentDescription; } | { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; };
}

export const enum AUHostTransportStateFlags {

	Changed = 1,

	Moving = 2,

	Recording = 4,

	Cycling = 8
}

export interface AUInputSamplesInOutputCallbackStruct {
	inputToOutputCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: number) => void>;
	userData: interop.Pointer | interop.Reference<any> | null;
}
export var AUInputSamplesInOutputCallbackStruct: interop.StructType<AUInputSamplesInOutputCallbackStruct>;

/**
 * @since 6.0
 */
export function AUListenerAddParameter(inListener: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AUListenerCreate(inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<AudioUnitParameter> | null, p4: number) => void>, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inRunLoop: any | null, inRunLoopMode: string | null, inNotificationInterval: number, outListener: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AUListenerCreateWithDispatchQueue(outListener: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, inNotificationInterval: number, inDispatchQueue: NSObject & OS_dispatch_queue, inBlock: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitParameter> | null, p3: number) => void): number;

/**
 * @since 6.0
 */
export function AUListenerDispose(inListener: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AUListenerRemoveParameter(inListener: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView): number;

export interface AUMIDIOutputCallbackStruct {
	midiOutputCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<MIDIPacketList> | null) => number>;
	userData: interop.Pointer | interop.Reference<any> | null;
}
export var AUMIDIOutputCallbackStruct: interop.StructType<AUMIDIOutputCallbackStruct>;

/**
 * @since 16.0
 */
export interface AUMessageChannel {

	callHostBlock?: (p1: NSDictionary<any, any>) => NSDictionary<any, any> | null;

	callAudioUnit?(message: NSDictionary<any, any>): NSDictionary<any, any>;
}
export var AUMessageChannel: {

	prototype: AUMessageChannel;
};

export interface AUNodeRenderCallback {
	destNode: number;
	destInputNumber: number;
	cback: AURenderCallbackStruct;
}
export var AUNodeRenderCallback: interop.StructType<AUNodeRenderCallback>;

/**
 * @since 9.0
 */
export class AUParameter extends AUParameterNode implements NSSecureCoding {

	readonly address: number;

	readonly dependentParameters: NSArray<number> | null;

	readonly flags: AudioUnitParameterOptions;

	readonly maxValue: number;

	readonly minValue: number;

	readonly unit: AudioUnitParameterUnit;

	readonly unitName: string | null;

	value: number;

	readonly valueStrings: NSArray<string> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AUParameter.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	setValueOriginator(value: number, originator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	setValueOriginatorAtHostTime(value: number, originator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, hostTime: number): void;

	/**
	 * @since 10.0
	 */
	setValueOriginatorAtHostTimeEventType(value: number, originator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, hostTime: number, eventType: AUParameterAutomationEventType): void;

	stringFromValue(value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): string;

	valueFromString(string: string): number;
}

export namespace AUParameter {
	/** The initializer token objects AUParameter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface AUParameterAutomationEvent {
	hostTime: number;
	address: number;
	value: number;
	eventType: AUParameterAutomationEventType;
	reserved: number;
}
export var AUParameterAutomationEvent: interop.StructType<AUParameterAutomationEvent>;

export const enum AUParameterAutomationEventType {

	Value = 0,

	Touch = 1,

	Release = 2
}

export const enum AUParameterEventType {

	kParameterEvent_Immediate = 1,

	kParameterEvent_Ramped = 2
}

/**
 * @since 6.0
 */
export function AUParameterFormatValue(inParameterValue: number, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView, inTextBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inDigits: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 9.0
 */
export class AUParameterGroup extends AUParameterNode implements NSSecureCoding {

	readonly allParameters: NSArray<AUParameter>;

	readonly children: NSArray<AUParameterNode>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AUParameterGroup.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AUParameterGroup {
	/** The initializer token objects AUParameterGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 6.0
 */
export function AUParameterListenerNotify(inSendingListener: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inSendingObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 */
export class AUParameterNode extends NSObject {

	readonly displayName: string;

	readonly identifier: string;

	implementorDisplayNameWithLengthCallback: (p1: AUParameterNode, p2: number) => string;

	implementorStringFromValueCallback: (p1: AUParameter, p2: interop.Pointer | interop.Reference<number> | null) => string;

	implementorValueFromStringCallback: (p1: AUParameter, p2: string) => number;

	implementorValueObserver: (p1: AUParameter, p2: number) => void;

	implementorValueProvider: (p1: AUParameter) => number;

	readonly keyPath: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AUParameterNode.Initializers>);

	displayNameWithLength(maximumLength: number): string;

	removeParameterObserver(token: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 10.0
	 */
	tokenByAddingParameterAutomationObserver(observer: (p1: number, p2: interop.Pointer | interop.Reference<AUParameterAutomationEvent> | null) => void): interop.Pointer | interop.Reference<any> | null;

	tokenByAddingParameterObserver(observer: (p1: number, p2: number) => void): interop.Pointer | interop.Reference<any> | null;

	tokenByAddingParameterRecordingObserver(observer: (p1: number, p2: interop.Pointer | interop.Reference<AURecordedParameterEvent> | null) => void): interop.Pointer | interop.Reference<any> | null;
}

export namespace AUParameterNode {
	/** The initializer token objects AUParameterNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export function AUParameterSet(inSendingListener: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inSendingObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView, inValue: number, inBufferOffsetInFrames: number): number;

/**
 * @since 9.0
 */
export class AUParameterTree extends AUParameterGroup implements NSSecureCoding {

	static createGroupFromTemplateIdentifierNameAddressOffset(templateGroup: AUParameterGroup, identifier: string, name: string, addressOffset: number): AUParameterGroup;

	static createGroupTemplate(children: NSArray<AUParameterNode> | AUParameterNode[]): AUParameterGroup;

	static createGroupWithIdentifierNameChildren(identifier: string, name: string, children: NSArray<AUParameterNode> | AUParameterNode[]): AUParameterGroup;

	static createParameterWithIdentifierNameAddressMinMaxUnitUnitNameFlagsValueStringsDependentParameters(identifier: string, name: string, address: number, min: number, max: number, unit: AudioUnitParameterUnit, unitName: string | null, flags: AudioUnitParameterOptions, valueStrings: NSArray<string> | string[] | null, dependentParameters: NSArray<number> | number[] | null): AUParameter;

	static createTreeWithChildren(children: NSArray<AUParameterNode> | AUParameterNode[]): AUParameterTree;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AUParameterTree.Initializers>);

	parameterWithAddress(address: number): AUParameter | null;

	parameterWithIDScopeElement(paramID: number, scope: number, element: number): AUParameter | null;
}

export namespace AUParameterTree {
	/** The initializer token objects AUParameterTree answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 6.0
 */
export function AUParameterValueFromLinear(inLinearValue: number, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AUParameterValueToLinear(inParameterValue: number, inParameter: interop.Pointer | interop.Reference<AudioUnitParameter> | ArrayBufferLike | ArrayBufferView): number;

export interface AUPreset {
	presetNumber: number;
	presetName: string | null;
}
export var AUPreset: interop.StructType<AUPreset>;

export interface AUPresetEvent {
	scope: number;
	element: number;
	preset: any;
}
export var AUPresetEvent: interop.StructType<AUPresetEvent>;

export interface AURecordedParameterEvent {
	hostTime: number;
	address: number;
	value: number;
}
export var AURecordedParameterEvent: interop.StructType<AURecordedParameterEvent>;

export interface AURenderCallbackStruct {
	inputProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<AudioBufferList> | null) => number> | null;
	inputProcRefCon: interop.Pointer | interop.Reference<any> | null;
}
export var AURenderCallbackStruct: interop.StructType<AURenderCallbackStruct>;

export const enum AURenderEventType {

	Parameter = 1,

	ParameterRamp = 2,

	MIDI = 8,

	MIDISysEx = 9,

	MIDIEventList = 10
}

export const enum AUReverbRoomType {

	kReverbRoomType_SmallRoom = 0,

	kReverbRoomType_MediumRoom = 1,

	kReverbRoomType_LargeRoom = 2,

	kReverbRoomType_MediumHall = 3,

	kReverbRoomType_LargeHall = 4,

	kReverbRoomType_Plate = 5,

	kReverbRoomType_MediumChamber = 6,

	kReverbRoomType_LargeChamber = 7,

	kReverbRoomType_Cathedral = 8,

	kReverbRoomType_LargeRoom2 = 9,

	kReverbRoomType_MediumHall2 = 10,

	kReverbRoomType_MediumHall3 = 11,

	kReverbRoomType_LargeHall2 = 12,

	kReverbRoomType_OutdoorGeneral = 24
}

export interface AUSamplerBankPresetData {
	bankURL: NSURL;
	bankMSB: number;
	bankLSB: number;
	presetID: number;
	reserved: number;
}
export var AUSamplerBankPresetData: interop.StructType<AUSamplerBankPresetData>;

export interface AUSamplerInstrumentData {
	fileURL: NSURL;
	instrumentType: number;
	bankMSB: number;
	bankLSB: number;
	presetID: number;
}
export var AUSamplerInstrumentData: interop.StructType<AUSamplerInstrumentData>;

export const enum AUScheduledAudioSliceFlags {

	kScheduledAudioSliceFlag_Complete = 1,

	kScheduledAudioSliceFlag_BeganToRender = 2,

	kScheduledAudioSliceFlag_BeganToRenderLate = 4,

	kScheduledAudioSliceFlag_Loop = 8,

	kScheduledAudioSliceFlag_Interrupt = 16,

	kScheduledAudioSliceFlag_InterruptAtLoop = 32
}

export const enum AUSpatialMixerAttenuationCurve {

	kSpatialMixerAttenuationCurve_Power = 0,

	kSpatialMixerAttenuationCurve_Exponential = 1,

	kSpatialMixerAttenuationCurve_Inverse = 2,

	kSpatialMixerAttenuationCurve_Linear = 3
}

export const enum AUSpatialMixerOutputType {

	kSpatialMixerOutputType_Headphones = 1,

	kSpatialMixerOutputType_BuiltInSpeakers = 2,

	kSpatialMixerOutputType_ExternalSpeakers = 3
}

export const enum AUSpatialMixerPersonalizedHRTFMode {

	kSpatialMixerPersonalizedHRTFMode_Off = 0,

	kSpatialMixerPersonalizedHRTFMode_On = 1,

	kSpatialMixerPersonalizedHRTFMode_Auto = 2
}

export const enum AUSpatialMixerPointSourceInHeadMode {

	kSpatialMixerPointSourceInHeadMode_Mono = 0,

	kSpatialMixerPointSourceInHeadMode_Bypass = 1
}

export const enum AUSpatialMixerRenderingFlags {

	kSpatialMixerRenderingFlags_InterAuralDelay = 1,

	kSpatialMixerRenderingFlags_DistanceAttenuation = 4
}

export const enum AUSpatialMixerSourceMode {

	kSpatialMixerSourceMode_SpatializeIfMono = 0,

	kSpatialMixerSourceMode_Bypass = 1,

	kSpatialMixerSourceMode_PointSource = 2,

	kSpatialMixerSourceMode_AmbienceBed = 3
}

export const enum AUSpatializationAlgorithm {

	kSpatializationAlgorithm_EqualPowerPanning = 0,

	kSpatializationAlgorithm_SphericalHead = 1,

	kSpatializationAlgorithm_HRTF = 2,

	kSpatializationAlgorithm_SoundField = 3,

	kSpatializationAlgorithm_VectorBasedPanning = 4,

	kSpatializationAlgorithm_StereoPassThrough = 5,

	kSpatializationAlgorithm_HRTFHQ = 6,

	kSpatializationAlgorithm_UseOutputType = 7
}

export interface AUVoiceIOOtherAudioDuckingConfiguration {
	mEnableAdvancedDucking: boolean;
	mDuckingLevel: AUVoiceIOOtherAudioDuckingLevel;
}
export var AUVoiceIOOtherAudioDuckingConfiguration: interop.StructType<AUVoiceIOOtherAudioDuckingConfiguration>;

export const enum AUVoiceIOOtherAudioDuckingLevel {

	kAUVoiceIOOtherAudioDuckingLevelDefault = 0,

	kAUVoiceIOOtherAudioDuckingLevelMin = 10,

	kAUVoiceIOOtherAudioDuckingLevelMid = 20,

	kAUVoiceIOOtherAudioDuckingLevelMax = 30
}

export const enum AUVoiceIOSpeechActivityEvent {

	kAUVoiceIOSpeechActivityHasStarted = 0,

	kAUVoiceIOSpeechActivityHasEnded = 1
}

export interface AudioBalanceFade {
	mLeftRightBalance: number;
	mBackFrontFade: number;
	mType: AudioBalanceFadeType;
	mChannelLayout: interop.Pointer | interop.Reference<AudioChannelLayout> | null;
}
export var AudioBalanceFade: interop.StructType<AudioBalanceFade>;

export const enum AudioBalanceFadeType {

	kAudioBalanceFadeType_MaxUnityGain = 0,

	kAudioBalanceFadeType_EqualPower = 1
}

export interface AudioBytePacketTranslation {
	mByte: number;
	mPacket: number;
	mByteOffsetInPacket: number;
	mFlags: AudioBytePacketTranslationFlags;
}
export var AudioBytePacketTranslation: interop.StructType<AudioBytePacketTranslation>;

export const enum AudioBytePacketTranslationFlags {

	kBytePacketTranslationFlag_IsEstimate = 1
}

/**
 * @since 4.0
 */
export function AudioCodecAppendInputBufferList(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBufferList: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, ioNumberPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, outBytesConsumed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecAppendInputData(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioInputDataByteSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, ioNumberPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioCodecGetProperty(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecGetPropertyInfo(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioCodecInitialize(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView | null, inOutputFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView | null, inMagicCookie: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inMagicCookieByteSize: number): number;

export interface AudioCodecMagicCookieInfo {
	mMagicCookieSize: number;
	mMagicCookie: interop.Pointer | interop.Reference<any> | null;
}
export var AudioCodecMagicCookieInfo: interop.StructType<AudioCodecMagicCookieInfo>;

export interface AudioCodecPrimeInfo {
	leadingFrames: number;
	trailingFrames: number;
}
export var AudioCodecPrimeInfo: interop.StructType<AudioCodecPrimeInfo>;

/**
 * @since 4.0
 */
export function AudioCodecProduceOutputBufferList(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioBufferList: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, ioNumberPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, outStatus: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecProduceOutputPackets(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioOutputDataByteSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, ioNumberPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, outStatus: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecReset(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecSetProperty(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inPropertyDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioCodecUninitialize(inCodec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 16.0
 */
export function AudioComponentCopyConfigurationInfo(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outConfigurationInfo: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AudioComponentCopyIcon(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): UIImage | null;

/**
 * @since 2.0
 */
export function AudioComponentCopyName(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outName: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioComponentCount(inDesc: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioComponentDescription {
	componentType: number;
	componentSubType: number;
	componentManufacturer: number;
	componentFlags: number;
	componentFlagsMask: number;
}
export var AudioComponentDescription: interop.StructType<AudioComponentDescription>;

/**
 * @since 2.0
 */
export function AudioComponentFindNext(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inDesc: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

export const enum AudioComponentFlags {

	kAudioComponentFlag_Unsearchable = 1,

	kAudioComponentFlag_SandboxSafe = 2,

	kAudioComponentFlag_IsV3AudioUnit = 4,

	kAudioComponentFlag_RequiresAsyncInstantiation = 8,

	kAudioComponentFlag_CanLoadInProcess = 16
}

/**
 * @since 2.0
 */
export function AudioComponentGetDescription(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outDesc: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 7.0
 * @deprecated 14.0
 */
export function AudioComponentGetIcon(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, desiredPointSize: number): UIImage | null;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function AudioComponentGetLastActiveTime(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioComponentGetVersion(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outVersion: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 3.0
 */
export function AudioComponentInstanceCanDo(inInstance: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSelectorID: number): boolean;

/**
 * @since 2.0
 */
export function AudioComponentInstanceDispose(inInstance: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioComponentInstanceGetComponent(inInstance: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function AudioComponentInstanceNew(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outInstance: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 */
export function AudioComponentInstantiate(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inOptions: AudioComponentInstantiationOptions, inCompletionHandler: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void): void;

export const enum AudioComponentInstantiationOptions {

	kAudioComponentInstantiation_LoadOutOfProcess = 1,

	kAudioComponentInstantiation_LoadInProcess = 2,

	kAudioComponentInstantiation_LoadedRemotely = 2147483648
}

export interface AudioComponentPlugInInterface {
	Open: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>;
	Close: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	Lookup: interop.FunctionReference<(p1: number) => interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null>;
	reserved: interop.Pointer | interop.Reference<any> | null;
}
export var AudioComponentPlugInInterface: interop.StructType<AudioComponentPlugInInterface>;

/**
 * @since 5.0
 */
export function AudioComponentRegister(inDesc: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView, inName: string, inVersion: number, inFactory: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<AudioComponentDescription> | null) => interop.Pointer | interop.Reference<AudioComponentPlugInInterface> | null>): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.0
 */
export function AudioComponentValidate(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inValidationParameters: NSDictionary<any, any> | null, outValidationResult: interop.Pointer | interop.Reference<AudioComponentValidationResult> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 16.0
 */
export function AudioComponentValidateWithResults(inComponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inValidationParameters: NSDictionary<any, any> | null, inCompletionHandler: (p1: AudioComponentValidationResult, p2: NSDictionary<any, any>) => void): number;

export const enum AudioComponentValidationResult {

	kAudioComponentValidationResult_Unknown = 0,

	kAudioComponentValidationResult_Passed = 1,

	kAudioComponentValidationResult_Failed = 2,

	kAudioComponentValidationResult_TimedOut = 3,

	kAudioComponentValidationResult_UnauthorizedError_Open = 4,

	kAudioComponentValidationResult_UnauthorizedError_Init = 5
}

/**
 * @since 2.0
 */
export function AudioConverterConvertBuffer(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputDataSize: number, inInputData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioOutputDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function AudioConverterConvertComplexBuffer(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNumberPCMFrames: number, inInputData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterDispose(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterFillComplexBuffer(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputDataProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<AudioBufferList> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null> | null, p5: interop.Pointer | interop.Reference<any> | null) => number>, inInputDataProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioOutputDataPacketSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, outPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 26.0
 */
export function AudioConverterFillComplexBufferRealtimeSafe(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputDataProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<AudioBufferList> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null> | null, p5: interop.Pointer | interop.Reference<any> | null) => number>, inInputDataProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioOutputDataPacketSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, outPacketDescription: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 26.0
 */
export function AudioConverterFillComplexBufferWithPacketDependencies(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInputDataProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<AudioBufferList> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null> | null, p5: interop.Pointer | interop.Reference<any> | null) => number>, inInputDataProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioOutputDataPacketSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outOutputData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, outPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, outPacketDependencies: interop.Pointer | interop.Reference<AudioStreamPacketDependencyDescription> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterGetProperty(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterGetPropertyInfo(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioConverterNew(inSourceFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inDestinationFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, outAudioConverter: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterNewSpecific(inSourceFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inDestinationFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inNumberClassDescriptions: number, inClassDescriptions: interop.Pointer | interop.Reference<AudioClassDescription> | ArrayBufferLike | ArrayBufferView, outAudioConverter: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 18.0
 */
export function AudioConverterNewWithOptions(inSourceFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inDestinationFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inOptions: AudioConverterOptions, outAudioConverter: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

export const enum AudioConverterOptions {

	kAudioConverterOption_Unbuffered = 65536
}

/**
 * @since 18.0
 */
export function AudioConverterPrepare(inFlags: number, ioReserved: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inCompletionBlock: (p1: number) => void | null): void;

export interface AudioConverterPrimeInfo {
	leadingFrames: number;
	trailingFrames: number;
}
export var AudioConverterPrimeInfo: interop.StructType<AudioConverterPrimeInfo>;

/**
 * @since 2.0
 */
export function AudioConverterReset(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioConverterSetProperty(inAudioConverter: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inPropertyDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileClose(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileCountUserData(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, outNumberItems: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileCreateWithURL(inFileRef: NSURL, inFileType: number, inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inFlags: AudioFileFlags, outAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

export const enum AudioFileFlags {

	kAudioFileFlags_EraseFile = 1,

	kAudioFileFlags_DontPageAlignAudioData = 2
}

/**
 * @since 2.0
 */
export function AudioFileGetGlobalInfo(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileGetGlobalInfoSize(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileGetProperty(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, ioDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileGetPropertyInfo(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, isWritable: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioFileGetUserData(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number, ioUserDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function AudioFileGetUserDataAtOffset(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number, inOffset: number, ioUserDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileGetUserDataSize(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number, outUserDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function AudioFileGetUserDataSize64(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number, outUserDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileInitializeWithCallbacks(inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inReadFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<number> | null) => number>, inWriteFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<number> | null) => number>, inGetSizeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, inSetSizeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => number>, inFileType: number, inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inFlags: AudioFileFlags, outAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioFileMarker {
	mFramePosition: number;
	mName: string | null;
	mMarkerID: number;
	mSMPTETime: AudioFile_SMPTE_Time;
	mType: number;
	mReserved: number;
	mChannel: number;
}
export var AudioFileMarker: interop.StructType<AudioFileMarker>;

export interface AudioFileMarkerList {
	mSMPTE_TimeType: number;
	mNumberMarkers: number;
	mMarkers: interop.Reference<AudioFileMarker>;
}
export var AudioFileMarkerList: interop.StructType<AudioFileMarkerList>;

/**
 * @since 2.0
 */
export function AudioFileOpenURL(inFileRef: NSURL, inPermissions: AudioFilePermissions, inFileTypeHint: number, outAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileOpenWithCallbacks(inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inReadFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<number> | null) => number>, inWriteFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<number> | null) => number> | null, inGetSizeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, inSetSizeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => number> | null, inFileTypeHint: number, outAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileOptimize(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioFilePacketTableInfo {
	mNumberValidFrames: number;
	mPrimingFrames: number;
	mRemainderFrames: number;
}
export var AudioFilePacketTableInfo: interop.StructType<AudioFilePacketTableInfo>;

export const enum AudioFilePermissions {

	kAudioFileReadPermission = 1,

	kAudioFileWritePermission = 2,

	kAudioFileReadWritePermission = 3
}

/**
 * @since 2.0
 */
export function AudioFileReadBytes(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, inStartingByte: number, ioNumBytes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.2
 */
export function AudioFileReadPacketData(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, ioNumBytes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, inStartingPacket: number, ioNumPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function AudioFileReadPackets(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, outNumBytes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, inStartingPacket: number, ioNumPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface AudioFileRegion {
	mRegionID: number;
	mName: string;
	mFlags: AudioFileRegionFlags;
	mNumberMarkers: number;
	mMarkers: interop.Reference<AudioFileMarker>;
}
export var AudioFileRegion: interop.StructType<AudioFileRegion>;

export const enum AudioFileRegionFlags {

	kAudioFileRegionFlag_LoopEnable = 1,

	kAudioFileRegionFlag_PlayForward = 2,

	kAudioFileRegionFlag_PlayBackward = 4
}

export interface AudioFileRegionList {
	mSMPTE_TimeType: number;
	mNumberRegions: number;
	mRegions: interop.Reference<AudioFileRegion>;
}
export var AudioFileRegionList: interop.StructType<AudioFileRegionList>;

/**
 * @since 2.0
 */
export function AudioFileRemoveUserData(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number): number;

/**
 * @since 2.0
 */
export function AudioFileSetProperty(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileSetUserData(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUserDataID: number, inIndex: number, inUserDataSize: number, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileStreamClose(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileStreamGetProperty(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileStreamGetPropertyInfo(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioFileStreamOpen(inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inPropertyListenerProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioFileStreamPropertyFlags> | null) => void>, inPacketsProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null) => void>, inFileTypeHint: number, outAudioFileStream: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileStreamParseBytes(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDataByteSize: number, inData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inFlags: AudioFileStreamParseFlags): number;

export const enum AudioFileStreamParseFlags {

	kAudioFileStreamParseFlag_Discontinuity = 1
}

export const enum AudioFileStreamPropertyFlags {

	kAudioFileStreamPropertyFlag_PropertyIsCached = 1,

	kAudioFileStreamPropertyFlag_CacheProperty = 2
}

/**
 * @since 2.0
 */
export function AudioFileStreamSeek(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPacketOffset: number, outDataByteOffset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, ioFlags: interop.Pointer | interop.Reference<AudioFileStreamSeekFlags> | ArrayBufferLike | ArrayBufferView): number;

export const enum AudioFileStreamSeekFlags {

	kAudioFileStreamSeekFlag_OffsetIsEstimated = 1
}

/**
 * @since 2.0
 */
export function AudioFileStreamSetProperty(inAudioFileStream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inPropertyDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioFileTypeAndFormatID {
	mFileType: number;
	mFormatID: number;
}
export var AudioFileTypeAndFormatID: interop.StructType<AudioFileTypeAndFormatID>;

/**
 * @since 2.0
 */
export function AudioFileWriteBytes(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, inStartingByte: number, ioNumBytes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioFileWritePackets(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, inNumBytes: number, inPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, inStartingPacket: number, ioNumPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 26.0
 */
export function AudioFileWritePacketsWithDependencies(inAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inUseCache: boolean, inNumBytes: number, inPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, inPacketDependencies: interop.Pointer | interop.Reference<AudioStreamPacketDependencyDescription> | ArrayBufferLike | ArrayBufferView, inStartingPacket: number, ioNumPackets: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioFile_SMPTE_Time {
	mHours: number;
	mMinutes: number;
	mSeconds: number;
	mFrames: number;
	mSubFrameSampleOffset: number;
}
export var AudioFile_SMPTE_Time: interop.StructType<AudioFile_SMPTE_Time>;

/**
 * @since 2.0
 */
export function AudioFormatGetProperty(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioFormatGetPropertyInfo(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioFormatInfo {
	mASBD: AudioStreamBasicDescription;
	mMagicCookie: interop.Pointer | interop.Reference<any> | null;
	mMagicCookieSize: number;
}
export var AudioFormatInfo: interop.StructType<AudioFormatInfo>;

export interface AudioFramePacketTranslation {
	mFrame: number;
	mPacket: number;
	mFrameOffsetInPacket: number;
}
export var AudioFramePacketTranslation: interop.StructType<AudioFramePacketTranslation>;

export interface AudioIndependentPacketTranslation {
	mPacket: number;
	mIndependentlyDecodablePacket: number;
}
export var AudioIndependentPacketTranslation: interop.StructType<AudioIndependentPacketTranslation>;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function AudioOutputUnitGetHostIcon(au: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, desiredPointSize: number): UIImage | null;

export interface AudioOutputUnitMIDICallbacks {
	userData: interop.Pointer | interop.Reference<any> | null;
	MIDIEventProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: number) => void>;
	MIDISysExProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
}
export var AudioOutputUnitMIDICallbacks: interop.StructType<AudioOutputUnitMIDICallbacks>;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function AudioOutputUnitPublish(inDesc: interop.Pointer | interop.Reference<AudioComponentDescription> | ArrayBufferLike | ArrayBufferView, inName: string, inVersion: number, inOutputUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioOutputUnitStart(ci: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioOutputUnitStartAtTimeParams {
	mTimestamp: AudioTimeStamp;
	mFlags: number;
}
export var AudioOutputUnitStartAtTimeParams: interop.StructType<AudioOutputUnitStartAtTimeParams>;

/**
 * @since 2.0
 */
export function AudioOutputUnitStop(ci: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioPacketDependencyInfoTranslation {
	mPacket: number;
	mIsIndependentlyDecodable: number;
	mNumberPrerollPackets: number;
}
export var AudioPacketDependencyInfoTranslation: interop.StructType<AudioPacketDependencyInfoTranslation>;

export interface AudioPacketRangeByteCountTranslation {
	mPacket: number;
	mPacketCount: number;
	mByteCountUpperBound: number;
}
export var AudioPacketRangeByteCountTranslation: interop.StructType<AudioPacketRangeByteCountTranslation>;

export interface AudioPacketRollDistanceTranslation {
	mPacket: number;
	mRollDistance: number;
}
export var AudioPacketRollDistanceTranslation: interop.StructType<AudioPacketRollDistanceTranslation>;

export interface AudioPanningInfo {
	mPanningMode: AudioPanningMode;
	mCoordinateFlags: number;
	mCoordinates: interop.Reference<number>;
	mGainScale: number;
	mOutputChannelMap: interop.Pointer | interop.Reference<AudioChannelLayout> | null;
}
export var AudioPanningInfo: interop.StructType<AudioPanningInfo>;

export const enum AudioPanningMode {

	kPanningMode_SoundField = 3,

	kPanningMode_VectorBasedPanning = 4
}

/**
 * @since 2.0
 */
export function AudioQueueAddPropertyListener(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueAllocateBuffer(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBufferByteSize: number, outBuffer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioQueueBuffer> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueAllocateBufferWithPacketDescriptions(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBufferByteSize: number, inNumberPacketDescriptions: number, outBuffer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioQueueBuffer> | null> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioQueueBuffer {
	mAudioDataBytesCapacity: number;
	mAudioData: interop.Pointer | interop.Reference<any> | null;
	mAudioDataByteSize: number;
	mUserData: interop.Pointer | interop.Reference<any> | null;
	mPacketDescriptionCapacity: number;
	mPacketDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null;
	mPacketDescriptionCount: number;
}
export var AudioQueueBuffer: interop.StructType<AudioQueueBuffer>;

export interface AudioQueueChannelAssignment {
	mDeviceUID: string;
	mChannelNumber: number;
}
export var AudioQueueChannelAssignment: interop.StructType<AudioQueueChannelAssignment>;

/**
 * @since 2.0
 */
export function AudioQueueCreateTimeline(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTimeline: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueDeviceGetCurrentTime(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueDeviceGetNearestStartTime(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioRequestedStartTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, inFlags: number): number;

/**
 * @since 2.0
 */
export function AudioQueueDeviceTranslateTime(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, outTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueDispose(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inImmediate: boolean): number;

/**
 * @since 2.0
 */
export function AudioQueueDisposeTimeline(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeline: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueEnqueueBuffer(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<AudioQueueBuffer> | ArrayBufferLike | ArrayBufferView, inNumPacketDescs: number, inPacketDescs: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueEnqueueBufferWithParameters(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<AudioQueueBuffer> | ArrayBufferLike | ArrayBufferView, inNumPacketDescs: number, inPacketDescs: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, inTrimFramesAtStart: number, inTrimFramesAtEnd: number, inNumParamValues: number, inParamValues: interop.Pointer | interop.Reference<AudioQueueParameterEvent> | ArrayBufferLike | ArrayBufferView | null, inStartTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView | null, outActualStartTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueFlush(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueFreeBuffer(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBuffer: interop.Pointer | interop.Reference<AudioQueueBuffer> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueGetCurrentTime(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeline: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView | null, outTimelineDiscontinuity: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioQueueGetParameter(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inParamID: number, outValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueGetProperty(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, outData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueGetPropertySize(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioQueueLevelMeterState {
	mAveragePower: number;
	mPeakPower: number;
}
export var AudioQueueLevelMeterState: interop.StructType<AudioQueueLevelMeterState>;

/**
 * @since 2.0
 */
export function AudioQueueNewInput(inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inCallbackProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<AudioQueueBuffer> | null, p4: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p5: number, p6: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null) => void>, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inCallbackRunLoop: any | null, inCallbackRunLoopMode: string | null, inFlags: number, outAQ: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 10.0
 */
export function AudioQueueNewInputWithDispatchQueue(outAQ: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inFlags: number, inCallbackDispatchQueue: NSObject & OS_dispatch_queue, inCallbackBlock: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioQueueBuffer> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null) => void): number;

/**
 * @since 2.0
 */
export function AudioQueueNewOutput(inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inCallbackProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<AudioQueueBuffer> | null) => void>, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inCallbackRunLoop: any | null, inCallbackRunLoopMode: string | null, inFlags: number, outAQ: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 10.0
 */
export function AudioQueueNewOutputWithDispatchQueue(outAQ: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inFlags: number, inCallbackDispatchQueue: NSObject & OS_dispatch_queue, inCallbackBlock: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioQueueBuffer> | null) => void): number;

/**
 * @since 2.0
 */
export function AudioQueueOfflineRender(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimestamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, ioBuffer: interop.Pointer | interop.Reference<AudioQueueBuffer> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number): number;

export interface AudioQueueParameterEvent {
	mID: number;
	mValue: number;
}
export var AudioQueueParameterEvent: interop.StructType<AudioQueueParameterEvent>;

/**
 * @since 2.0
 */
export function AudioQueuePause(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueuePrime(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNumberOfFramesToPrepare: number, outNumberOfFramesPrepared: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 */
export function AudioQueueProcessingTapDispose(inAQTap: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export const enum AudioQueueProcessingTapFlags {

	kAudioQueueProcessingTap_PreEffects = 1,

	kAudioQueueProcessingTap_PostEffects = 2,

	kAudioQueueProcessingTap_Siphon = 4,

	kAudioQueueProcessingTap_StartOfStream = 256,

	kAudioQueueProcessingTap_EndOfStream = 512
}

/**
 * @since 6.0
 */
export function AudioQueueProcessingTapGetQueueTime(inAQTap: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outQueueSampleTime: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outQueueFrameCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AudioQueueProcessingTapGetSourceAudio(inAQTap: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number, ioTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, outFlags: interop.Pointer | interop.Reference<AudioQueueProcessingTapFlags> | ArrayBufferLike | ArrayBufferView, outNumberFrames: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AudioQueueProcessingTapNew(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p5: interop.Pointer | interop.Reference<AudioQueueProcessingTapFlags> | null, p6: interop.Pointer | interop.Reference<number> | null, p7: interop.Pointer | interop.Reference<AudioBufferList> | null) => void>, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inFlags: AudioQueueProcessingTapFlags, outMaxFrames: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outProcessingFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, outAQTap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueRemovePropertyListener(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>, inUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueReset(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioQueueSetOfflineRenderFormat(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFormat: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView | null, inLayout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueSetParameter(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inParamID: number, inValue: number): number;

/**
 * @since 2.0
 */
export function AudioQueueSetProperty(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDataSize: number): number;

/**
 * @since 2.0
 */
export function AudioQueueStart(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inStartTime: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioQueueStop(inAQ: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inImmediate: boolean): number;

/**
 * @since 2.0
 */
export function AudioServicesAddSystemSoundCompletion(inSystemSoundID: number, inRunLoop: any | null, inRunLoopMode: string | null, inCompletionRoutine: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => void>, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioServicesCreateSystemSoundID(inFileURL: NSURL, outSystemSoundID: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioServicesDisposeSystemSoundID(inSystemSoundID: number): number;

/**
 * @since 2.0
 */
export function AudioServicesGetProperty(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioServicesGetPropertyInfo(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioServicesPlayAlertSound(inSystemSoundID: number): void;

/**
 * @since 9.0
 */
export function AudioServicesPlayAlertSoundWithCompletion(inSystemSoundID: number, inCompletionBlock: () => void | null): void;

/**
 * @since 2.0
 */
export function AudioServicesPlaySystemSound(inSystemSoundID: number): void;

/**
 * @since 9.0
 */
export function AudioServicesPlaySystemSoundWithCompletion(inSystemSoundID: number, inCompletionBlock: () => void | null): void;

/**
 * @since 2.0
 */
export function AudioServicesRemoveSystemSoundCompletion(inSystemSoundID: number): void;

/**
 * @since 2.0
 */
export function AudioServicesSetProperty(inPropertyID: number, inSpecifierSize: number, inSpecifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inPropertyDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionAddPropertyListener(inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void>, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionGetProperty(inID: number, ioDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionGetPropertySize(inID: number, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionInitialize(inRunLoop: any, inRunLoopMode: string, inInterruptionListener: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void>, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 2.0
 */
export function AudioSessionRemovePropertyListener(inID: number): number;

/**
 * @since 2.1
 * @deprecated 7.0
 */
export function AudioSessionRemovePropertyListenerWithUserData(inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void>, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionSetActive(active: boolean): number;

/**
 * @since 4.0
 * @deprecated 7.0
 */
export function AudioSessionSetActiveWithFlags(active: boolean, inFlags: number): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function AudioSessionSetProperty(inID: number, inDataSize: number, inData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum AudioSettingsFlags {

	kAudioSettingsFlags_ExpertParameter = 1,

	kAudioSettingsFlags_InvisibleParameter = 2,

	kAudioSettingsFlags_MetaParameter = 4,

	kAudioSettingsFlags_UserInterfaceParameter = 8
}

/**
 * @since 2.0
 */
export function AudioUnitAddPropertyListener(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: number) => void>, inProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioUnitAddRenderNotify(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<AudioBufferList> | null) => number>, inProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface AudioUnitConnection {
	sourceAudioUnit: interop.Pointer | interop.Reference<any> | null;
	sourceOutputNumber: number;
	destInputNumber: number;
}
export var AudioUnitConnection: interop.StructType<AudioUnitConnection>;

export const enum AudioUnitEventType {

	kAudioUnitEvent_ParameterValueChange = 0,

	kAudioUnitEvent_BeginParameterChangeGesture = 1,

	kAudioUnitEvent_EndParameterChangeGesture = 2,

	kAudioUnitEvent_PropertyChange = 3
}

/**
 * @since 11.0
 */
export function AudioUnitExtensionCopyComponentList(extensionIdentifier: string): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 11.0
 */
export function AudioUnitExtensionSetComponentList(extensionIdentifier: string, audioComponentInfo: NSArray<any> | any[] | null): number;

export interface AudioUnitExternalBuffer {
	buffer: interop.Pointer | interop.Reference<any> | null;
	size: number;
}
export var AudioUnitExternalBuffer: interop.StructType<AudioUnitExternalBuffer>;

export interface AudioUnitFrequencyResponseBin {
	mFrequency: number;
	mMagnitude: number;
}
export var AudioUnitFrequencyResponseBin: interop.StructType<AudioUnitFrequencyResponseBin>;

/**
 * @since 2.0
 */
export function AudioUnitGetParameter(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inScope: number, inElement: number, outValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioUnitGetProperty(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inScope: number, inElement: number, outData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function AudioUnitGetPropertyInfo(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inScope: number, inElement: number, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.0
 */
export function AudioUnitInitialize(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioUnitMeterClipping {
	peakValueSinceLastCall: number;
	sawInfinity: boolean;
	sawNotANumber: boolean;
}
export var AudioUnitMeterClipping: interop.StructType<AudioUnitMeterClipping>;

export interface AudioUnitNodeConnection {
	sourceNode: number;
	sourceOutputNumber: number;
	destNode: number;
	destInputNumber: number;
}
export var AudioUnitNodeConnection: interop.StructType<AudioUnitNodeConnection>;

export interface AudioUnitParameter {
	mAudioUnit: interop.Pointer | interop.Reference<any> | null;
	mParameterID: number;
	mScope: number;
	mElement: number;
}
export var AudioUnitParameter: interop.StructType<AudioUnitParameter>;

export interface AudioUnitParameterHistoryInfo {
	updatesPerSecond: number;
	historyDurationInSeconds: number;
}
export var AudioUnitParameterHistoryInfo: interop.StructType<AudioUnitParameterHistoryInfo>;

export interface AudioUnitParameterInfo {
	name: interop.Reference<number>;
	unitName: string | null;
	clumpID: number;
	cfNameString: string | null;
	unit: AudioUnitParameterUnit;
	minValue: number;
	maxValue: number;
	defaultValue: number;
	flags: AudioUnitParameterOptions;
}
export var AudioUnitParameterInfo: interop.StructType<AudioUnitParameterInfo>;

export interface AudioUnitParameterNameInfo {
	inID: number;
	inDesiredLength: number;
	outName: string | null;
}
export var AudioUnitParameterNameInfo: interop.StructType<AudioUnitParameterNameInfo>;

export const enum AudioUnitParameterOptions {

	kAudioUnitParameterFlag_CFNameRelease = 16,

	kAudioUnitParameterFlag_OmitFromPresets = 8192,

	kAudioUnitParameterFlag_PlotHistory = 16384,

	kAudioUnitParameterFlag_MeterReadOnly = 32768,

	kAudioUnitParameterFlag_DisplayMask = 4653056,

	kAudioUnitParameterFlag_DisplaySquareRoot = 65536,

	kAudioUnitParameterFlag_DisplaySquared = 131072,

	kAudioUnitParameterFlag_DisplayCubed = 196608,

	kAudioUnitParameterFlag_DisplayCubeRoot = 262144,

	kAudioUnitParameterFlag_DisplayExponential = 327680,

	kAudioUnitParameterFlag_HasClump = 1048576,

	kAudioUnitParameterFlag_ValuesHaveStrings = 2097152,

	kAudioUnitParameterFlag_DisplayLogarithmic = 4194304,

	kAudioUnitParameterFlag_IsHighResolution = 8388608,

	kAudioUnitParameterFlag_NonRealTime = 16777216,

	kAudioUnitParameterFlag_CanRamp = 33554432,

	kAudioUnitParameterFlag_ExpertMode = 67108864,

	kAudioUnitParameterFlag_HasCFNameString = 134217728,

	kAudioUnitParameterFlag_IsGlobalMeta = 268435456,

	kAudioUnitParameterFlag_IsElementMeta = 536870912,

	kAudioUnitParameterFlag_IsReadable = 1073741824,

	kAudioUnitParameterFlag_IsWritable = 2147483648
}

export interface AudioUnitParameterStringFromValue {
	inParamID: number;
	inValue: interop.Pointer | interop.Reference<number> | null;
	outString: string | null;
}
export var AudioUnitParameterStringFromValue: interop.StructType<AudioUnitParameterStringFromValue>;

export const enum AudioUnitParameterUnit {

	kAudioUnitParameterUnit_Generic = 0,

	kAudioUnitParameterUnit_Indexed = 1,

	kAudioUnitParameterUnit_Boolean = 2,

	kAudioUnitParameterUnit_Percent = 3,

	kAudioUnitParameterUnit_Seconds = 4,

	kAudioUnitParameterUnit_SampleFrames = 5,

	kAudioUnitParameterUnit_Phase = 6,

	kAudioUnitParameterUnit_Rate = 7,

	kAudioUnitParameterUnit_Hertz = 8,

	kAudioUnitParameterUnit_Cents = 9,

	kAudioUnitParameterUnit_RelativeSemiTones = 10,

	kAudioUnitParameterUnit_MIDINoteNumber = 11,

	kAudioUnitParameterUnit_MIDIController = 12,

	kAudioUnitParameterUnit_Decibels = 13,

	kAudioUnitParameterUnit_LinearGain = 14,

	kAudioUnitParameterUnit_Degrees = 15,

	kAudioUnitParameterUnit_EqualPowerCrossfade = 16,

	kAudioUnitParameterUnit_MixerFaderCurve1 = 17,

	kAudioUnitParameterUnit_Pan = 18,

	kAudioUnitParameterUnit_Meters = 19,

	kAudioUnitParameterUnit_AbsoluteCents = 20,

	kAudioUnitParameterUnit_Octaves = 21,

	kAudioUnitParameterUnit_BPM = 22,

	kAudioUnitParameterUnit_Beats = 23,

	kAudioUnitParameterUnit_Milliseconds = 24,

	kAudioUnitParameterUnit_Ratio = 25,

	kAudioUnitParameterUnit_CustomUnit = 26,

	kAudioUnitParameterUnit_MIDI2Controller = 27
}

export interface AudioUnitParameterValueFromString {
	inParamID: number;
	inString: string;
	outValue: number;
}
export var AudioUnitParameterValueFromString: interop.StructType<AudioUnitParameterValueFromString>;

/**
 * @since 6.0
 */
export function AudioUnitProcess(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioActionFlags: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | ArrayBufferLike | ArrayBufferView | null, inTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function AudioUnitProcessMultiple(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioActionFlags: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | ArrayBufferLike | ArrayBufferView | null, inTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number, inNumberInputBufferLists: number, inInputBufferLists: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioBufferList> | null> | ArrayBufferLike | ArrayBufferView, inNumberOutputBufferLists: number, ioOutputBufferLists: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioBufferList> | null> | ArrayBufferLike | ArrayBufferView): number;

export interface AudioUnitProperty {
	mAudioUnit: interop.Pointer | interop.Reference<any> | null;
	mPropertyID: number;
	mScope: number;
	mElement: number;
}
export var AudioUnitProperty: interop.StructType<AudioUnitProperty>;

export const enum AudioUnitRemoteControlEvent {

	kAudioUnitRemoteControlEvent_TogglePlayPause = 1,

	kAudioUnitRemoteControlEvent_ToggleRecord = 2,

	kAudioUnitRemoteControlEvent_Rewind = 3
}

/**
 * @since 2.0
 */
export function AudioUnitRemovePropertyListenerWithUserData(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: number) => void>, inProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioUnitRemoveRenderNotify(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | null, p3: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<AudioBufferList> | null) => number>, inProcUserData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function AudioUnitRender(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioActionFlags: interop.Pointer | interop.Reference<AudioUnitRenderActionFlags> | ArrayBufferLike | ArrayBufferView | null, inTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, inOutputBusNumber: number, inNumberFrames: number, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

export const enum AudioUnitRenderActionFlags {

	kAudioUnitRenderAction_PreRender = 4,

	kAudioUnitRenderAction_PostRender = 8,

	kAudioUnitRenderAction_OutputIsSilence = 16,

	kAudioOfflineUnitRenderAction_Preflight = 32,

	kAudioOfflineUnitRenderAction_Render = 64,

	kAudioOfflineUnitRenderAction_Complete = 128,

	kAudioUnitRenderAction_PostRenderError = 256,

	kAudioUnitRenderAction_DoNotCheckRenderArgs = 512
}

export interface AudioUnitRenderContext {
	workgroup: OS_os_workgroup | null;
	reserved: interop.Reference<number>;
}
export var AudioUnitRenderContext: interop.StructType<AudioUnitRenderContext>;

/**
 * @since 2.0
 */
export function AudioUnitReset(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inScope: number, inElement: number): number;

/**
 * @since 2.0
 */
export function AudioUnitSetParameter(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inScope: number, inElement: number, inValue: number, inBufferOffsetInFrames: number): number;

/**
 * @since 2.0
 */
export function AudioUnitSetProperty(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inID: number, inScope: number, inElement: number, inData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inDataSize: number): number;

/**
 * @since 2.0
 */
export function AudioUnitUninitialize(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AudioWorkIntervalCreate(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, clock: os_clockid_t, attr: interop.Pointer | interop.Reference<os_workgroup_attr_opaque_s> | ArrayBufferLike | ArrayBufferView | null): OS_os_workgroup & OS_os_workgroup_intervalProtocol;

export interface CABarBeatTime {
	bar: number;
	beat: number;
	subbeat: number;
	subbeatDivisor: number;
	reserved: number;
}
export var CABarBeatTime: interop.StructType<CABarBeatTime>;

export interface CAFAudioDescription {
	mSampleRate: number;
	mFormatID: number;
	mFormatFlags: CAFFormatFlags;
	mBytesPerPacket: number;
	mFramesPerPacket: number;
	mChannelsPerFrame: number;
	mBitsPerChannel: number;
}
export var CAFAudioDescription: interop.StructType<CAFAudioDescription>;

export interface CAFAudioFormatListItem {
	mFormat: CAFAudioDescription;
	mChannelLayoutTag: number;
}
export var CAFAudioFormatListItem: interop.StructType<CAFAudioFormatListItem>;

export interface CAFChunkHeader {
	mChunkType: number;
	mChunkSize: number;
}
export var CAFChunkHeader: interop.StructType<CAFChunkHeader>;

export interface CAFDataChunk {
	mEditCount: number;
	mData: interop.Reference<number>;
}
export var CAFDataChunk: interop.StructType<CAFDataChunk>;

export interface CAFFileHeader {
	mFileType: number;
	mFileVersion: number;
	mFileFlags: number;
}
export var CAFFileHeader: interop.StructType<CAFFileHeader>;

export const enum CAFFormatFlags {

	kCAFLinearPCMFormatFlagIsFloat = 1,

	kCAFLinearPCMFormatFlagIsLittleEndian = 2
}

export interface CAFInfoStrings {
	mNumEntries: number;
}
export var CAFInfoStrings: interop.StructType<CAFInfoStrings>;

export interface CAFInstrumentChunk {
	mBaseNote: number;
	mMIDILowNote: number;
	mMIDIHighNote: number;
	mMIDILowVelocity: number;
	mMIDIHighVelocity: number;
	mdBGain: number;
	mStartRegionID: number;
	mSustainRegionID: number;
	mReleaseRegionID: number;
	mInstrumentID: number;
}
export var CAFInstrumentChunk: interop.StructType<CAFInstrumentChunk>;

export interface CAFMarker {
	mType: number;
	mFramePosition: number;
	mMarkerID: number;
	mSMPTETime: CAF_SMPTE_Time;
	mChannel: number;
}
export var CAFMarker: interop.StructType<CAFMarker>;

export interface CAFMarkerChunk {
	mSMPTE_TimeType: number;
	mNumberMarkers: number;
	mMarkers: interop.Reference<CAFMarker>;
}
export var CAFMarkerChunk: interop.StructType<CAFMarkerChunk>;

export interface CAFOverviewChunk {
	mEditCount: number;
	mNumFramesPerOVWSample: number;
	mData: interop.Reference<CAFOverviewSample>;
}
export var CAFOverviewChunk: interop.StructType<CAFOverviewChunk>;

export interface CAFOverviewSample {
	mMinValue: number;
	mMaxValue: number;
}
export var CAFOverviewSample: interop.StructType<CAFOverviewSample>;

export interface CAFPacketTableHeader {
	mNumberPackets: number;
	mNumberValidFrames: number;
	mPrimingFrames: number;
	mRemainderFrames: number;
	mPacketDescriptions: interop.Reference<number>;
}
export var CAFPacketTableHeader: interop.StructType<CAFPacketTableHeader>;

export interface CAFPeakChunk {
	mEditCount: number;
	mPeaks: interop.Reference<CAFPositionPeak>;
}
export var CAFPeakChunk: interop.StructType<CAFPeakChunk>;

export interface CAFPositionPeak {
	mValue: number;
	mFrameNumber: number;
}
export var CAFPositionPeak: interop.StructType<CAFPositionPeak>;

export interface CAFRegion {
	mRegionID: number;
	mFlags: CAFRegionFlags;
	mNumberMarkers: number;
	mMarkers: interop.Reference<CAFMarker>;
}
export var CAFRegion: interop.StructType<CAFRegion>;

export interface CAFRegionChunk {
	mSMPTE_TimeType: number;
	mNumberRegions: number;
	mRegions: interop.Reference<CAFRegion>;
}
export var CAFRegionChunk: interop.StructType<CAFRegionChunk>;

export const enum CAFRegionFlags {

	kCAFRegionFlag_LoopEnable = 1,

	kCAFRegionFlag_PlayForward = 2,

	kCAFRegionFlag_PlayBackward = 4
}

export interface CAFStringID {
	mStringID: number;
	mStringStartByteOffset: number;
}
export var CAFStringID: interop.StructType<CAFStringID>;

export interface CAFStrings {
	mNumEntries: number;
	mStringsIDs: interop.Reference<CAFStringID>;
}
export var CAFStrings: interop.StructType<CAFStrings>;

export interface CAFUMIDChunk {
	mBytes: interop.Reference<number>;
}
export var CAFUMIDChunk: interop.StructType<CAFUMIDChunk>;

export interface CAF_SMPTE_Time {
	mHours: number;
	mMinutes: number;
	mSeconds: number;
	mFrames: number;
	mSubFrameSampleOffset: number;
}
export var CAF_SMPTE_Time: interop.StructType<CAF_SMPTE_Time>;

export interface CAF_UUID_ChunkHeader {
	mHeader: CAFChunkHeader;
	mUUID: interop.Reference<number>;
}
export var CAF_UUID_ChunkHeader: interop.StructType<CAF_UUID_ChunkHeader>;

/**
 * @since 2.0
 */
export function CAShow(inObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function CAShowFile(inObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFile: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView): void;

export const enum CASoundStageSize {

	Automatic = 0,

	Small = 1,

	Medium = 2,

	Large = 3
}

/**
 * @since 7.0
 */
export function CopyInstrumentInfoFromSoundBank(inURL: NSURL, outInstrumentInfo: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 7.0
 */
export function CopyNameFromSoundBank(inURL: NSURL, outName: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function DisposeAUGraph(inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function DisposeMusicEventIterator(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function DisposeMusicPlayer(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function DisposeMusicSequence(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileCreateWithURL(inURL: NSURL, inFileType: number, inStreamDesc: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, inChannelLayout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView | null, inFlags: number, outExtAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileDispose(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileGetProperty(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, ioPropertyDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileGetPropertyInfo(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outWritable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 2.1
 */
export function ExtAudioFileOpenURL(inURL: NSURL, outExtAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileRead(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioNumberFrames: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileSeek(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFrameOffset: number): number;

/**
 * @since 2.1
 */
export function ExtAudioFileSetProperty(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inPropertyDataSize: number, inPropertyData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileTell(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outFrameOffset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileWrapAudioFileID(inFileID: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inForWriting: boolean, outExtAudioFile: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileWrite(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.1
 */
export function ExtAudioFileWriteAsync(inExtAudioFile: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNumberFrames: number, ioData: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView | null): number;

export interface ExtendedAudioFormatInfo {
	mASBD: AudioStreamBasicDescription;
	mMagicCookie: interop.Pointer | interop.Reference<any> | null;
	mMagicCookieSize: number;
	mClassDescription: AudioClassDescription;
}
export var ExtendedAudioFormatInfo: interop.StructType<ExtendedAudioFormatInfo>;

export interface ExtendedNoteOnEvent {
	instrumentID: number;
	groupID: number;
	duration: number;
	extendedParams: MusicDeviceNoteParams;
}
export var ExtendedNoteOnEvent: interop.StructType<ExtendedNoteOnEvent>;

export interface ExtendedTempoEvent {
	bpm: number;
}
export var ExtendedTempoEvent: interop.StructType<ExtendedTempoEvent>;

export interface HostCallbackInfo {
	hostUserData: interop.Pointer | interop.Reference<any> | null;
	beatAndTempoProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null) => number> | null;
	musicalTimeLocationProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null, p4: interop.Pointer | interop.Reference<number> | null, p5: interop.Pointer | interop.Reference<number> | null) => number> | null;
	transportStateProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null | null, p3: interop.Pointer | interop.Reference<any> | null | null, p4: interop.Pointer | interop.Reference<number> | null, p5: interop.Pointer | interop.Reference<any> | null | null, p6: interop.Pointer | interop.Reference<number> | null, p7: interop.Pointer | interop.Reference<number> | null) => number> | null;
	transportStateProc2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null | null, p3: interop.Pointer | interop.Reference<any> | null | null, p4: interop.Pointer | interop.Reference<any> | null | null, p5: interop.Pointer | interop.Reference<number> | null, p6: interop.Pointer | interop.Reference<any> | null | null, p7: interop.Pointer | interop.Reference<number> | null, p8: interop.Pointer | interop.Reference<number> | null) => number> | null;
}
export var HostCallbackInfo: interop.StructType<HostCallbackInfo>;

export interface MIDIChannelMessage {
	status: number;
	data1: number;
	data2: number;
	reserved: number;
}
export var MIDIChannelMessage: interop.StructType<MIDIChannelMessage>;

export interface MIDIMetaEvent {
	metaEventType: number;
	unused1: number;
	unused2: number;
	unused3: number;
	dataLength: number;
	data: interop.Reference<number>;
}
export var MIDIMetaEvent: interop.StructType<MIDIMetaEvent>;

export interface MIDINoteMessage {
	channel: number;
	note: number;
	velocity: number;
	releaseVelocity: number;
	duration: number;
}
export var MIDINoteMessage: interop.StructType<MIDINoteMessage>;

export interface MIDIRawData {
	length: number;
	data: interop.Reference<number>;
}
export var MIDIRawData: interop.StructType<MIDIRawData>;

export interface MixerDistanceParams {
	mReferenceDistance: number;
	mMaxDistance: number;
	mMaxAttenuation: number;
}
export var MixerDistanceParams: interop.StructType<MixerDistanceParams>;

/**
 * @since 5.0
 */
export function MusicDeviceMIDIEvent(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inStatus: number, inData1: number, inData2: number, inOffsetSampleFrame: number): number;

/**
 * @since 15.0
 */
export function MusicDeviceMIDIEventList(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inOffsetSampleFrame: number, evtList: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView): number;

export interface MusicDeviceNoteParams {
	argCount: number;
	mPitch: number;
	mVelocity: number;
	mControls: interop.Reference<NoteParamsControlValue>;
}
export var MusicDeviceNoteParams: interop.StructType<MusicDeviceNoteParams>;

/**
 * @since 5.0
 */
export function MusicDeviceStartNote(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inInstrument: number, inGroupID: number, outNoteInstanceID: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, inOffsetSampleFrame: number, inParams: interop.Pointer | interop.Reference<MusicDeviceNoteParams> | ArrayBufferLike | ArrayBufferView): number;

export interface MusicDeviceStdNoteParams {
	argCount: number;
	mPitch: number;
	mVelocity: number;
}
export var MusicDeviceStdNoteParams: interop.StructType<MusicDeviceStdNoteParams>;

/**
 * @since 5.0
 */
export function MusicDeviceStopNote(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inGroupID: number, inNoteInstanceID: number, inOffsetSampleFrame: number): number;

/**
 * @since 5.0
 */
export function MusicDeviceSysEx(inUnit: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inLength: number): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorDeleteEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorGetEventInfo(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTimeStamp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outEventType: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, outEventData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, outEventDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorHasCurrentEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outHasCurEvent: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorHasNextEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outHasNextEvent: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorHasPreviousEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outHasPrevEvent: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorNextEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorPreviousEvent(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorSeek(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorSetEventInfo(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inEventType: number, inEventData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicEventIteratorSetEventTime(inIterator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number): number;

export interface MusicEventUserData {
	length: number;
	data: interop.Reference<number>;
}
export var MusicEventUserData: interop.StructType<MusicEventUserData>;

/**
 * @since 5.0
 */
export function MusicPlayerGetBeatsForHostTime(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inHostTime: number, outBeats: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerGetHostTimeForBeats(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBeats: number, outHostTime: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerGetPlayRateScalar(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outScaleRate: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerGetSequence(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outSequence: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerGetTime(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTime: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerIsPlaying(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIsPlaying: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicPlayerPreroll(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerSetPlayRateScalar(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inScaleRate: number): number;

/**
 * @since 5.0
 */
export function MusicPlayerSetSequence(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicPlayerSetTime(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTime: number): number;

/**
 * @since 5.0
 */
export function MusicPlayerStart(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicPlayerStop(inPlayer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceBarBeatTimeToBeats(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBarBeatTime: interop.Pointer | interop.Reference<CABarBeatTime> | ArrayBufferLike | ArrayBufferView, outBeats: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceBeatsToBarBeatTime(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBeats: number, inSubbeatDivisor: number, outBarBeatTime: interop.Pointer | interop.Reference<CABarBeatTime> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceDisposeTrack(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceFileCreate(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFileRef: NSURL, inFileType: MusicSequenceFileTypeID, inFlags: MusicSequenceFileFlags, inResolution: number): number;

/**
 * @since 5.0
 */
export function MusicSequenceFileCreateData(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFileType: MusicSequenceFileTypeID, inFlags: MusicSequenceFileFlags, inResolution: number, outData: interop.Pointer | interop.Reference<NSData | null> | ArrayBufferLike | ArrayBufferView): number;

export const enum MusicSequenceFileFlags {

	kMusicSequenceFileFlags_Default = 0,

	kMusicSequenceFileFlags_EraseFile = 1
}

/**
 * @since 5.0
 */
export function MusicSequenceFileLoad(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inFileRef: NSURL, inFileTypeHint: MusicSequenceFileTypeID, inFlags: MusicSequenceLoadFlags): number;

/**
 * @since 5.0
 */
export function MusicSequenceFileLoadData(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inData: NSData, inFileTypeHint: MusicSequenceFileTypeID, inFlags: MusicSequenceLoadFlags): number;

export const enum MusicSequenceFileTypeID {

	kMusicSequenceFile_AnyType = 0,

	kMusicSequenceFile_MIDIType = 1835623529,

	kMusicSequenceFile_iMelodyType = 1768777068
}

/**
 * @since 5.0
 */
export function MusicSequenceGetAUGraph(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outGraph: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetBeatsForSeconds(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSeconds: number, outBeats: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetIndTrack(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTrackIndex: number, outTrack: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetInfoDictionary(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): NSDictionary<any, any>;

/**
 * @since 5.0
 */
export function MusicSequenceGetSecondsForBeats(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inBeats: number, outSeconds: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetSequenceType(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outType: interop.Pointer | interop.Reference<MusicSequenceType> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetTempoTrack(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTrack: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetTrackCount(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outNumberOfTracks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceGetTrackIndex(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTrackIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export const enum MusicSequenceLoadFlags {

	kMusicSequenceLoadSMF_PreserveTracks = 0,

	kMusicSequenceLoadSMF_ChannelsToTracks = 1
}

/**
 * @since 5.0
 */
export function MusicSequenceNewTrack(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outTrack: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceReverse(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicSequenceSetAUGraph(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inGraph: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function MusicSequenceSetMIDIEndpoint(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inEndpoint: number): number;

/**
 * @since 5.0
 */
export function MusicSequenceSetSequenceType(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inType: MusicSequenceType): number;

/**
 * @since 5.0
 */
export function MusicSequenceSetUserCallback(inSequence: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: interop.Pointer | interop.Reference<MusicEventUserData> | null, p6: number, p7: number) => void> | null, inClientData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum MusicSequenceType {

	kMusicSequenceType_Beats = 1650811252,

	kMusicSequenceType_Seconds = 1936024435,

	kMusicSequenceType_Samples = 1935764848
}

/**
 * @since 5.0
 */
export function MusicTrackClear(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inStartTime: number, inEndTime: number): number;

/**
 * @since 5.0
 */
export function MusicTrackCopyInsert(inSourceTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSourceStartTime: number, inSourceEndTime: number, inDestTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDestInsertTime: number): number;

/**
 * @since 5.0
 */
export function MusicTrackCut(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inStartTime: number, inEndTime: number): number;

/**
 * @since 5.0
 */
export function MusicTrackGetDestMIDIEndpoint(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outEndpoint: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackGetDestNode(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outNode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackGetProperty(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, outData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ioLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackGetSequence(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outSequence: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

export interface MusicTrackLoopInfo {
	loopDuration: number;
	numberOfLoops: number;
}
export var MusicTrackLoopInfo: interop.StructType<MusicTrackLoopInfo>;

/**
 * @since 5.0
 */
export function MusicTrackMerge(inSourceTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inSourceStartTime: number, inSourceEndTime: number, inDestTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inDestInsertTime: number): number;

/**
 * @since 5.0
 */
export function MusicTrackMoveEvents(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inStartTime: number, inEndTime: number, inMoveTime: number): number;

/**
 * @since 5.0
 */
export function MusicTrackNewAUPresetEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inPresetEvent: interop.Pointer | interop.Reference<AUPresetEvent> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewExtendedNoteEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inInfo: interop.Pointer | interop.Reference<ExtendedNoteOnEvent> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewExtendedTempoEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inBPM: number): number;

/**
 * @since 5.0
 */
export function MusicTrackNewMIDIChannelEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inMessage: interop.Pointer | interop.Reference<MIDIChannelMessage> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewMIDINoteEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inMessage: interop.Pointer | interop.Reference<MIDINoteMessage> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewMIDIRawDataEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inRawData: interop.Pointer | interop.Reference<MIDIRawData> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewMetaEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inMetaEvent: interop.Pointer | interop.Reference<MIDIMetaEvent> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewParameterEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inInfo: interop.Pointer | interop.Reference<ParameterEvent> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackNewUserEvent(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inTimeStamp: number, inUserData: interop.Pointer | interop.Reference<MusicEventUserData> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function MusicTrackSetDestMIDIEndpoint(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inEndpoint: number): number;

/**
 * @since 5.0
 */
export function MusicTrackSetDestNode(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inNode: number): number;

/**
 * @since 5.0
 */
export function MusicTrackSetProperty(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inPropertyID: number, inData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, inLength: number): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function NewAUGraph(outGraph: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function NewMusicEventIterator(inTrack: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outIterator: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function NewMusicPlayer(outPlayer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function NewMusicSequence(outSequence: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

export interface NoteParamsControlValue {
	mID: number;
	mValue: number;
}
export var NoteParamsControlValue: interop.StructType<NoteParamsControlValue>;

export interface ParameterEvent {
	parameterID: number;
	scope: number;
	element: number;
	value: number;
}
export var ParameterEvent: interop.StructType<ParameterEvent>;

export interface ScheduledAudioFileRegion {
	mTimeStamp: AudioTimeStamp;
	mCompletionProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<ScheduledAudioFileRegion> | null, p3: number) => void> | null;
	mCompletionProcUserData: interop.Pointer | interop.Reference<any> | null;
	mAudioFile: interop.Pointer | interop.Reference<any> | null;
	mLoopCount: number;
	mStartFrame: number;
	mFramesToPlay: number;
}
export var ScheduledAudioFileRegion: interop.StructType<ScheduledAudioFileRegion>;

export interface ScheduledAudioSlice {
	mTimeStamp: AudioTimeStamp;
	mCompletionProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<ScheduledAudioSlice> | null) => void> | null;
	mCompletionProcUserData: interop.Pointer | interop.Reference<any> | null;
	mFlags: AUScheduledAudioSliceFlags;
	mReserved: number;
	mReserved2: interop.Pointer | interop.Reference<any> | null;
	mNumberFrames: number;
	mBufferList: interop.Pointer | interop.Reference<AudioBufferList> | null;
}
export var ScheduledAudioSlice: interop.StructType<ScheduledAudioSlice>;

export const k3DMixerParam_Azimuth: number;

export const k3DMixerParam_BusEnable: number;

export const k3DMixerParam_Distance: number;

export const k3DMixerParam_DryWetReverbBlend: number;

export const k3DMixerParam_Elevation: number;

export const k3DMixerParam_Enable: number;

export const k3DMixerParam_Gain: number;

export const k3DMixerParam_GlobalReverbGain: number;

export const k3DMixerParam_GlobalReverbGainInDecibels: number;

export const k3DMixerParam_MaxGain: number;

export const k3DMixerParam_MaxGainInDecibels: number;

export const k3DMixerParam_MinGain: number;

export const k3DMixerParam_MinGainInDecibels: number;

export const k3DMixerParam_ObstructionAttenuation: number;

export const k3DMixerParam_ObstructionAttenuationInDecibels: number;

export const k3DMixerParam_OcclusionAttenuation: number;

export const k3DMixerParam_OcclusionAttenuationInDecibels: number;

export const k3DMixerParam_PlaybackRate: number;

export const k3DMixerParam_PostAveragePower: number;

export const k3DMixerParam_PostPeakHoldLevel: number;

export const k3DMixerParam_PreAveragePower: number;

export const k3DMixerParam_PrePeakHoldLevel: number;

export const k3DMixerParam_ReverbBlend: number;

export const kAUAudioMixParameter_RemixAmount: number;

export const kAUAudioMixParameter_Style: number;

export const kAUAudioMixProperty_EnableSpatialization: number;

export const kAUAudioMixProperty_SpatialAudioMixMetadata: number;

export const kAUGraphErr_CannotDoInCurrentContext: number;

export const kAUGraphErr_InvalidAudioUnit: number;

export const kAUGraphErr_InvalidConnection: number;

export const kAUGraphErr_NodeNotFound: number;

export const kAUGraphErr_OutputNodeErr: number;

export const kAUGroupParameterID_AllNotesOff: number;

export const kAUGroupParameterID_AllSoundOff: number;

export const kAUGroupParameterID_ChannelPressure: number;

export const kAUGroupParameterID_DataEntry: number;

export const kAUGroupParameterID_DataEntry_LSB: number;

export const kAUGroupParameterID_Expression: number;

export const kAUGroupParameterID_Expression_LSB: number;

export const kAUGroupParameterID_Foot: number;

export const kAUGroupParameterID_Foot_LSB: number;

export const kAUGroupParameterID_KeyPressure: number;

export const kAUGroupParameterID_KeyPressure_FirstKey: number;

export const kAUGroupParameterID_KeyPressure_LastKey: number;

export const kAUGroupParameterID_ModWheel: number;

export const kAUGroupParameterID_ModWheel_LSB: number;

export const kAUGroupParameterID_Pan: number;

export const kAUGroupParameterID_Pan_LSB: number;

export const kAUGroupParameterID_PitchBend: number;

export const kAUGroupParameterID_ResetAllControllers: number;

export const kAUGroupParameterID_Sostenuto: number;

export const kAUGroupParameterID_Sustain: number;

export const kAUGroupParameterID_Volume: number;

export const kAUGroupParameterID_Volume_LSB: number;

export const kAULowShelfParam_CutoffFrequency: number;

export const kAULowShelfParam_Gain: number;

export const kAUMIDISynthProperty_EnablePreload: number;

export const kAUNBandEQFilterType_2ndOrderButterworthHighPass: number;

export const kAUNBandEQFilterType_2ndOrderButterworthLowPass: number;

export const kAUNBandEQFilterType_BandPass: number;

export const kAUNBandEQFilterType_BandStop: number;

export const kAUNBandEQFilterType_HighShelf: number;

export const kAUNBandEQFilterType_LowShelf: number;

export const kAUNBandEQFilterType_Parametric: number;

export const kAUNBandEQFilterType_ResonantHighPass: number;

export const kAUNBandEQFilterType_ResonantHighShelf: number;

export const kAUNBandEQFilterType_ResonantLowPass: number;

export const kAUNBandEQFilterType_ResonantLowShelf: number;

export const kAUNBandEQParam_Bandwidth: number;

export const kAUNBandEQParam_BypassBand: number;

export const kAUNBandEQParam_FilterType: number;

export const kAUNBandEQParam_Frequency: number;

export const kAUNBandEQParam_Gain: number;

export const kAUNBandEQParam_GlobalGain: number;

export const kAUNBandEQProperty_BiquadCoefficients: number;

export const kAUNBandEQProperty_MaxNumberOfBands: number;

export const kAUNBandEQProperty_NumberOfBands: number;

export const kAUNodeInteraction_Connection: number;

export const kAUNodeInteraction_InputCallback: number;

export const kAUParameterListener_AnyParameter: number;

export const kAUSamplerParam_CoarseTuning: number;

export const kAUSamplerParam_FineTuning: number;

export const kAUSamplerParam_Gain: number;

export const kAUSamplerParam_Pan: number;

export const kAUSamplerProperty_BankAndPreset: number;

export const kAUSamplerProperty_LoadAudioFiles: number;

export const kAUSamplerProperty_LoadInstrument: number;

export const kAUSamplerProperty_LoadPresetFromBank: number;

export const kAUSampler_DefaultBankLSB: number;

export const kAUSampler_DefaultMelodicBankMSB: number;

export const kAUSampler_DefaultPercussionBankMSB: number;

export const kAUSoundIsolationParam_SoundToIsolate: number;

export const kAUSoundIsolationParam_WetDryMixPercent: number;

export const kAUSoundIsolationSoundType_HighQualityVoice: number;

export const kAUSoundIsolationSoundType_Voice: number;

export const kAUVoiceIOProperty_BypassVoiceProcessing: number;

export const kAUVoiceIOProperty_DuckNonVoiceAudio: number;

export const kAUVoiceIOProperty_MuteOutput: number;

export const kAUVoiceIOProperty_MutedSpeechActivityEventListener: number;

export const kAUVoiceIOProperty_OtherAudioDuckingConfiguration: number;

export const kAUVoiceIOProperty_VoiceProcessingEnableAGC: number;

export const kAUVoiceIOProperty_VoiceProcessingQuality: number;

export const kAppleHardwareAudioCodecManufacturer: number;

export const kAppleSoftwareAudioCodecManufacturer: number;

export const kAudioCodecAppendInputBufferListSelect: number;

export const kAudioCodecAppendInputDataSelect: number;

export const kAudioCodecBadDataError: number;

export const kAudioCodecBadPropertySizeError: number;

export const kAudioCodecBitRateControlMode_Constant: number;

export const kAudioCodecBitRateControlMode_LongTermAverage: number;

export const kAudioCodecBitRateControlMode_Variable: number;

export const kAudioCodecBitRateControlMode_VariableConstrained: number;

export const kAudioCodecBitRateFormat: number;

export const kAudioCodecBitRateFormat_ABR: number;

export const kAudioCodecBitRateFormat_CBR: number;

export const kAudioCodecBitRateFormat_VBR: number;

export const kAudioCodecContentSource_AV_Spatial_Live: number;

export const kAudioCodecContentSource_AV_Spatial_Offline: number;

export const kAudioCodecContentSource_AV_Traditional_Live: number;

export const kAudioCodecContentSource_AV_Traditional_Offline: number;

export const kAudioCodecContentSource_AppleAV_Spatial_Live: number;

export const kAudioCodecContentSource_AppleAV_Spatial_Offline: number;

export const kAudioCodecContentSource_AppleAV_Traditional_Live: number;

export const kAudioCodecContentSource_AppleAV_Traditional_Offline: number;

export const kAudioCodecContentSource_AppleCapture_Spatial: number;

export const kAudioCodecContentSource_AppleCapture_Spatial_Enhanced: number;

export const kAudioCodecContentSource_AppleCapture_Traditional: number;

export const kAudioCodecContentSource_AppleMusic_Spatial: number;

export const kAudioCodecContentSource_AppleMusic_Traditional: number;

export const kAudioCodecContentSource_ApplePassthrough: number;

export const kAudioCodecContentSource_Capture_Spatial: number;

export const kAudioCodecContentSource_Capture_Spatial_Enhanced: number;

export const kAudioCodecContentSource_Capture_Traditional: number;

export const kAudioCodecContentSource_Music_Spatial: number;

export const kAudioCodecContentSource_Music_Traditional: number;

export const kAudioCodecContentSource_Passthrough: number;

export const kAudioCodecContentSource_Reserved: number;

export const kAudioCodecContentSource_Unspecified: number;

export const kAudioCodecDelayMode_Compatibility: number;

export const kAudioCodecDelayMode_Minimum: number;

export const kAudioCodecDelayMode_Optimal: number;

export const kAudioCodecDoesSampleRateConversion: number;

export const kAudioCodecDynamicRangeControlConfiguration_Capture: number;

export const kAudioCodecDynamicRangeControlConfiguration_Movie: number;

export const kAudioCodecDynamicRangeControlConfiguration_Music: number;

export const kAudioCodecDynamicRangeControlConfiguration_None: number;

export const kAudioCodecDynamicRangeControlConfiguration_Speech: number;

export const kAudioCodecExtendFrequencies: number;

export const kAudioCodecGetPropertyInfoSelect: number;

export const kAudioCodecGetPropertySelect: number;

export const kAudioCodecIllegalOperationError: number;

export const kAudioCodecInitializeSelect: number;

export const kAudioCodecInputFormatsForOutputFormat: number;

export const kAudioCodecNoError: number;

export const kAudioCodecNotEnoughBufferSpaceError: number;

export const kAudioCodecOutputFormatsForInputFormat: number;

export const kAudioCodecOutputPrecedence: number;

export const kAudioCodecOutputPrecedenceBitRate: number;

export const kAudioCodecOutputPrecedenceNone: number;

export const kAudioCodecOutputPrecedenceSampleRate: number;

export const kAudioCodecPrimeMethod_None: number;

export const kAudioCodecPrimeMethod_Normal: number;

export const kAudioCodecPrimeMethod_Pre: number;

export const kAudioCodecProduceOutputBufferListSelect: number;

export const kAudioCodecProduceOutputDataSelect: number;

export const kAudioCodecProduceOutputPacketAtEOF: number;

export const kAudioCodecProduceOutputPacketFailure: number;

export const kAudioCodecProduceOutputPacketNeedsMoreInputData: number;

export const kAudioCodecProduceOutputPacketSuccess: number;

export const kAudioCodecProduceOutputPacketSuccessConcealed: number;

export const kAudioCodecProduceOutputPacketSuccessHasMore: number;

export const kAudioCodecPropertyASPFrequency: number;

export const kAudioCodecPropertyAdjustCompressionProfile: number;

export const kAudioCodecPropertyAdjustLocalQuality: number;

export const kAudioCodecPropertyAdjustTargetLevel: number;

export const kAudioCodecPropertyAdjustTargetLevelConstant: number;

export const kAudioCodecPropertyApplicableBitRateRange: number;

export const kAudioCodecPropertyApplicableInputSampleRates: number;

export const kAudioCodecPropertyApplicableOutputSampleRates: number;

export const kAudioCodecPropertyAvailableBitRateRange: number;

export const kAudioCodecPropertyAvailableBitRates: number;

export const kAudioCodecPropertyAvailableInputChannelLayoutTags: number;

export const kAudioCodecPropertyAvailableInputChannelLayouts: number;

export const kAudioCodecPropertyAvailableInputSampleRates: number;

export const kAudioCodecPropertyAvailableNumberChannels: number;

export const kAudioCodecPropertyAvailableOutputChannelLayoutTags: number;

export const kAudioCodecPropertyAvailableOutputChannelLayouts: number;

export const kAudioCodecPropertyAvailableOutputSampleRates: number;

export const kAudioCodecPropertyBitRateControlMode: number;

export const kAudioCodecPropertyBitRateForVBR: number;

export const kAudioCodecPropertyContentSource: number;

export const kAudioCodecPropertyCurrentInputChannelLayout: number;

export const kAudioCodecPropertyCurrentInputFormat: number;

export const kAudioCodecPropertyCurrentInputSampleRate: number;

export const kAudioCodecPropertyCurrentOutputChannelLayout: number;

export const kAudioCodecPropertyCurrentOutputFormat: number;

export const kAudioCodecPropertyCurrentOutputSampleRate: number;

export const kAudioCodecPropertyCurrentTargetBitRate: number;

export const kAudioCodecPropertyDelayMode: number;

export const kAudioCodecPropertyDoesSampleRateConversion: number;

export const kAudioCodecPropertyDynamicRangeControlConfiguration: number;

export const kAudioCodecPropertyDynamicRangeControlMode: number;

export const kAudioCodecPropertyEmploysDependentPackets: number;

export const kAudioCodecPropertyFormatCFString: number;

export const kAudioCodecPropertyFormatInfo: number;

export const kAudioCodecPropertyFormatList: number;

export const kAudioCodecPropertyHasVariablePacketByteSizes: number;

export const kAudioCodecPropertyInputBufferSize: number;

export const kAudioCodecPropertyInputChannelLayout: number;

export const kAudioCodecPropertyInputFormatsForOutputFormat: number;

export const kAudioCodecPropertyIsInitialized: number;

export const kAudioCodecPropertyMagicCookie: number;

export const kAudioCodecPropertyManufacturerCFString: number;

export const kAudioCodecPropertyMaximumPacketByteSize: number;

export const kAudioCodecPropertyMinimumDelayMode: number;

export const kAudioCodecPropertyMinimumNumberInputPackets: number;

export const kAudioCodecPropertyMinimumNumberOutputPackets: number;

export const kAudioCodecPropertyNameCFString: number;

export const kAudioCodecPropertyOutputChannelLayout: number;

export const kAudioCodecPropertyOutputFormatsForInputFormat: number;

export const kAudioCodecPropertyPacketFrameSize: number;

export const kAudioCodecPropertyPacketSizeLimitForVBR: number;

export const kAudioCodecPropertyPaddedZeros: number;

export const kAudioCodecPropertyPrimeInfo: number;

export const kAudioCodecPropertyPrimeMethod: number;

export const kAudioCodecPropertyProgramTargetLevel: number;

export const kAudioCodecPropertyProgramTargetLevelConstant: number;

export const kAudioCodecPropertyQualitySetting: number;

export const kAudioCodecPropertyRecommendedBitRateRange: number;

export const kAudioCodecPropertyRequiresPacketDescription: number;

export const kAudioCodecPropertySettings: number;

export const kAudioCodecPropertySoundQualityForVBR: number;

export const kAudioCodecPropertySupportedInputFormats: number;

export const kAudioCodecPropertySupportedOutputFormats: number;

export const kAudioCodecPropertyUsedInputBufferSize: number;

export const kAudioCodecPropertyZeroFramesPadded: number;

export const kAudioCodecQuality_High: number;

export const kAudioCodecQuality_Low: number;

export const kAudioCodecQuality_Max: number;

export const kAudioCodecQuality_Medium: number;

export const kAudioCodecQuality_Min: number;

export const kAudioCodecResetSelect: number;

export const kAudioCodecSetPropertySelect: number;

export const kAudioCodecStateError: number;

export const kAudioCodecUninitializeSelect: number;

export const kAudioCodecUnknownPropertyError: number;

export const kAudioCodecUnspecifiedError: number;

export const kAudioCodecUnsupportedFormatError: number;

export const kAudioCodecUseRecommendedSampleRate: number;

export const kAudioComponentErr_DuplicateDescription: number;

export const kAudioComponentErr_InitializationTimedOut: number;

export const kAudioComponentErr_InstanceInvalidated: number;

export const kAudioComponentErr_InstanceTimedOut: number;

export const kAudioComponentErr_InvalidFormat: number;

export const kAudioComponentErr_NotPermitted: number;

export const kAudioComponentErr_TooManyInstances: number;

export const kAudioComponentErr_UnsupportedType: number;

/**
 * @since 9.0
 */
export var kAudioComponentInstanceInvalidationNotification: string;

/**
 * @since 7.0
 */
export var kAudioComponentRegistrationsChangedNotification: string;

export const kAudioConverterApplicableEncodeBitRates: number;

export const kAudioConverterApplicableEncodeSampleRates: number;

export const kAudioConverterAvailableEncodeBitRates: number;

export const kAudioConverterAvailableEncodeChannelLayoutTags: number;

export const kAudioConverterAvailableEncodeSampleRates: number;

export const kAudioConverterChannelMap: number;

export const kAudioConverterCodecQuality: number;

export const kAudioConverterCompressionMagicCookie: number;

export const kAudioConverterCurrentInputStreamDescription: number;

export const kAudioConverterCurrentOutputStreamDescription: number;

export const kAudioConverterDecompressionMagicCookie: number;

export const kAudioConverterEncodeAdjustableSampleRate: number;

export const kAudioConverterEncodeBitRate: number;

export const kAudioConverterErr_BadPropertySizeError: number;

export const kAudioConverterErr_FormatNotSupported: number;

export const kAudioConverterErr_HardwareInUse: number;

export const kAudioConverterErr_InputSampleRateOutOfRange: number;

export const kAudioConverterErr_InvalidInputSize: number;

export const kAudioConverterErr_InvalidOutputSize: number;

export const kAudioConverterErr_NoHardwarePermission: number;

export const kAudioConverterErr_OperationNotSupported: number;

export const kAudioConverterErr_OutputSampleRateOutOfRange: number;

export const kAudioConverterErr_PropertyNotSupported: number;

export const kAudioConverterErr_RequiresPacketDescriptionsError: number;

export const kAudioConverterErr_UnspecifiedError: number;

export const kAudioConverterInputChannelLayout: number;

export const kAudioConverterOutputChannelLayout: number;

export const kAudioConverterPrimeInfo: number;

export const kAudioConverterPrimeMethod: number;

export const kAudioConverterPropertyBitDepthHint: number;

export const kAudioConverterPropertyCalculateInputBufferSize: number;

export const kAudioConverterPropertyCalculateOutputBufferSize: number;

export const kAudioConverterPropertyCanResumeFromInterruption: number;

export const kAudioConverterPropertyChannelMixMap: number;

export const kAudioConverterPropertyFormatList: number;

export const kAudioConverterPropertyInputCodecParameters: number;

export const kAudioConverterPropertyMaximumInputBufferSize: number;

export const kAudioConverterPropertyMaximumInputPacketSize: number;

export const kAudioConverterPropertyMaximumOutputPacketSize: number;

export const kAudioConverterPropertyMinimumInputBufferSize: number;

export const kAudioConverterPropertyMinimumOutputBufferSize: number;

export const kAudioConverterPropertyOutputCodecParameters: number;

export const kAudioConverterPropertyPerformDownmix: number;

export const kAudioConverterPropertySettings: number;

export const kAudioConverterQuality_High: number;

export const kAudioConverterQuality_Low: number;

export const kAudioConverterQuality_Max: number;

export const kAudioConverterQuality_Medium: number;

export const kAudioConverterQuality_Min: number;

export const kAudioConverterSampleRateConverterAlgorithm: number;

export const kAudioConverterSampleRateConverterComplexity: number;

export const kAudioConverterSampleRateConverterComplexity_Linear: number;

export const kAudioConverterSampleRateConverterComplexity_Mastering: number;

export const kAudioConverterSampleRateConverterComplexity_MinimumPhase: number;

export const kAudioConverterSampleRateConverterComplexity_Normal: number;

export const kAudioConverterSampleRateConverterInitialPhase: number;

export const kAudioConverterSampleRateConverterQuality: number;

export const kAudioDecoderComponentType: number;

export const kAudioEncoderComponentType: number;

export const kAudioFile3GP2Type: number;

export const kAudioFile3GPType: number;

export const kAudioFileAAC_ADTSType: number;

export const kAudioFileAC3Type: number;

export const kAudioFileAIFCType: number;

export const kAudioFileAIFFType: number;

export const kAudioFileAMRType: number;

export const kAudioFileBW64Type: number;

export const kAudioFileBadPropertySizeError: number;

export const kAudioFileCAFType: number;

export const kAudioFileDoesNotAllow64BitDataSizeError: number;

export const kAudioFileEndOfFileError: number;

export const kAudioFileFLACType: number;

export const kAudioFileFileNotFoundError: number;

export const kAudioFileGlobalInfo_AllExtensions: number;

export const kAudioFileGlobalInfo_AllHFSTypeCodes: number;

export const kAudioFileGlobalInfo_AllMIMETypes: number;

export const kAudioFileGlobalInfo_AllUTIs: number;

export const kAudioFileGlobalInfo_AvailableFormatIDs: number;

export const kAudioFileGlobalInfo_AvailableStreamDescriptionsForFormat: number;

export const kAudioFileGlobalInfo_ExtensionsForType: number;

export const kAudioFileGlobalInfo_FileTypeName: number;

export const kAudioFileGlobalInfo_HFSTypeCodesForType: number;

export const kAudioFileGlobalInfo_MIMETypesForType: number;

export const kAudioFileGlobalInfo_ReadableTypes: number;

export const kAudioFileGlobalInfo_TypesForExtension: number;

export const kAudioFileGlobalInfo_TypesForHFSTypeCode: number;

export const kAudioFileGlobalInfo_TypesForMIMEType: number;

export const kAudioFileGlobalInfo_TypesForUTI: number;

export const kAudioFileGlobalInfo_UTIsForType: number;

export const kAudioFileGlobalInfo_WritableTypes: number;

export const kAudioFileInvalidChunkError: number;

export const kAudioFileInvalidFileError: number;

export const kAudioFileInvalidPacketDependencyError: number;

export const kAudioFileInvalidPacketOffsetError: number;

export const kAudioFileLATMInLOASType: number;

export const kAudioFileLoopDirection_Backward: number;

export const kAudioFileLoopDirection_Forward: number;

export const kAudioFileLoopDirection_ForwardAndBackward: number;

export const kAudioFileLoopDirection_NoLooping: number;

export const kAudioFileM4AType: number;

export const kAudioFileM4BType: number;

export const kAudioFileMP1Type: number;

export const kAudioFileMP2Type: number;

export const kAudioFileMP3Type: number;

export const kAudioFileMPEG4Type: number;

export const kAudioFileMarkerType_Generic: number;

export const kAudioFileNextType: number;

export const kAudioFileNotOpenError: number;

export const kAudioFileNotOptimizedError: number;

export const kAudioFileOperationNotSupportedError: number;

export const kAudioFilePermissionsError: number;

export const kAudioFilePositionError: number;

export const kAudioFilePropertyAlbumArtwork: number;

export const kAudioFilePropertyAudioDataByteCount: number;

export const kAudioFilePropertyAudioDataPacketCount: number;

export const kAudioFilePropertyAudioTrackCount: number;

export const kAudioFilePropertyBitRate: number;

export const kAudioFilePropertyByteToPacket: number;

export const kAudioFilePropertyChannelLayout: number;

export const kAudioFilePropertyChunkIDs: number;

export const kAudioFilePropertyDataFormat: number;

export const kAudioFilePropertyDataFormatName: number;

export const kAudioFilePropertyDataOffset: number;

export const kAudioFilePropertyDeferSizeUpdates: number;

export const kAudioFilePropertyEstimatedDuration: number;

export const kAudioFilePropertyFileFormat: number;

export const kAudioFilePropertyFormatList: number;

export const kAudioFilePropertyFrameToPacket: number;

export const kAudioFilePropertyID3Tag: number;

export const kAudioFilePropertyID3TagOffset: number;

export const kAudioFilePropertyInfoDictionary: number;

export const kAudioFilePropertyIsOptimized: number;

export const kAudioFilePropertyMagicCookieData: number;

export const kAudioFilePropertyMarkerList: number;

export const kAudioFilePropertyMaximumPacketSize: number;

export const kAudioFilePropertyNextIndependentPacket: number;

export const kAudioFilePropertyPacketRangeByteCountUpperBound: number;

export const kAudioFilePropertyPacketSizeUpperBound: number;

export const kAudioFilePropertyPacketTableInfo: number;

export const kAudioFilePropertyPacketToByte: number;

export const kAudioFilePropertyPacketToDependencyInfo: number;

export const kAudioFilePropertyPacketToFrame: number;

export const kAudioFilePropertyPacketToRollDistance: number;

export const kAudioFilePropertyPreviousIndependentPacket: number;

export const kAudioFilePropertyRegionList: number;

export const kAudioFilePropertyReserveDuration: number;

export const kAudioFilePropertyRestrictsRandomAccess: number;

export const kAudioFilePropertySourceBitDepth: number;

export const kAudioFilePropertyUseAudioTrack: number;

export const kAudioFileRF64Type: number;

export const kAudioFileSoundDesigner2Type: number;

export const kAudioFileStreamError_BadPropertySize: number;

export const kAudioFileStreamError_DataUnavailable: number;

export const kAudioFileStreamError_DiscontinuityCantRecover: number;

export const kAudioFileStreamError_IllegalOperation: number;

export const kAudioFileStreamError_InvalidFile: number;

export const kAudioFileStreamError_InvalidPacketOffset: number;

export const kAudioFileStreamError_NotOptimized: number;

export const kAudioFileStreamError_UnspecifiedError: number;

export const kAudioFileStreamError_UnsupportedDataFormat: number;

export const kAudioFileStreamError_UnsupportedFileType: number;

export const kAudioFileStreamError_UnsupportedProperty: number;

export const kAudioFileStreamError_ValueUnknown: number;

export const kAudioFileStreamProperty_AudioDataByteCount: number;

export const kAudioFileStreamProperty_AudioDataPacketCount: number;

export const kAudioFileStreamProperty_AverageBytesPerPacket: number;

export const kAudioFileStreamProperty_BitRate: number;

export const kAudioFileStreamProperty_ByteToPacket: number;

export const kAudioFileStreamProperty_ChannelLayout: number;

export const kAudioFileStreamProperty_DataFormat: number;

export const kAudioFileStreamProperty_DataOffset: number;

export const kAudioFileStreamProperty_FileFormat: number;

export const kAudioFileStreamProperty_FormatList: number;

export const kAudioFileStreamProperty_FrameToPacket: number;

export const kAudioFileStreamProperty_InfoDictionary: number;

export const kAudioFileStreamProperty_MagicCookieData: number;

export const kAudioFileStreamProperty_MaximumPacketSize: number;

export const kAudioFileStreamProperty_NextIndependentPacket: number;

export const kAudioFileStreamProperty_PacketSizeUpperBound: number;

export const kAudioFileStreamProperty_PacketTableInfo: number;

export const kAudioFileStreamProperty_PacketToByte: number;

export const kAudioFileStreamProperty_PacketToDependencyInfo: number;

export const kAudioFileStreamProperty_PacketToFrame: number;

export const kAudioFileStreamProperty_PacketToRollDistance: number;

export const kAudioFileStreamProperty_PreviousIndependentPacket: number;

export const kAudioFileStreamProperty_ReadyToProducePackets: number;

export const kAudioFileStreamProperty_RestrictsRandomAccess: number;

export const kAudioFileUnspecifiedError: number;

export const kAudioFileUnsupportedDataFormatError: number;

export const kAudioFileUnsupportedFileTypeError: number;

export const kAudioFileUnsupportedPropertyError: number;

export const kAudioFileWAVEType: number;

export const kAudioFileWave64Type: number;

export const kAudioFormatBadPropertySizeError: number;

export const kAudioFormatBadSpecifierSizeError: number;

export const kAudioFormatProperty_ASBDFromESDS: number;

export const kAudioFormatProperty_ASBDFromMPEGPacket: number;

export const kAudioFormatProperty_AreChannelLayoutsEquivalent: number;

export const kAudioFormatProperty_AvailableDecodeNumberChannels: number;

export const kAudioFormatProperty_AvailableEncodeBitRates: number;

export const kAudioFormatProperty_AvailableEncodeChannelLayoutTags: number;

export const kAudioFormatProperty_AvailableEncodeNumberChannels: number;

export const kAudioFormatProperty_AvailableEncodeSampleRates: number;

export const kAudioFormatProperty_BalanceFade: number;

export const kAudioFormatProperty_BitmapForLayoutTag: number;

export const kAudioFormatProperty_ChannelLayoutForBitmap: number;

export const kAudioFormatProperty_ChannelLayoutForTag: number;

export const kAudioFormatProperty_ChannelLayoutFromESDS: number;

export const kAudioFormatProperty_ChannelLayoutHash: number;

export const kAudioFormatProperty_ChannelLayoutName: number;

export const kAudioFormatProperty_ChannelLayoutSimpleName: number;

export const kAudioFormatProperty_ChannelMap: number;

export const kAudioFormatProperty_ChannelName: number;

export const kAudioFormatProperty_ChannelShortName: number;

export const kAudioFormatProperty_DecodeFormatIDs: number;

export const kAudioFormatProperty_Decoders: number;

export const kAudioFormatProperty_EncodeFormatIDs: number;

export const kAudioFormatProperty_Encoders: number;

export const kAudioFormatProperty_FirstPlayableFormatFromList: number;

export const kAudioFormatProperty_FormatEmploysDependentPackets: number;

export const kAudioFormatProperty_FormatInfo: number;

export const kAudioFormatProperty_FormatIsEncrypted: number;

export const kAudioFormatProperty_FormatIsExternallyFramed: number;

export const kAudioFormatProperty_FormatIsVBR: number;

export const kAudioFormatProperty_FormatList: number;

export const kAudioFormatProperty_FormatName: number;

export const kAudioFormatProperty_HardwareCodecCapabilities: number;

export const kAudioFormatProperty_ID3TagSize: number;

export const kAudioFormatProperty_ID3TagToDictionary: number;

export const kAudioFormatProperty_MatrixMixMap: number;

export const kAudioFormatProperty_NumberOfChannelsForLayout: number;

export const kAudioFormatProperty_OutputFormatList: number;

export const kAudioFormatProperty_PanningMatrix: number;

export const kAudioFormatProperty_TagForChannelLayout: number;

export const kAudioFormatProperty_TagsForNumberOfChannels: number;

export const kAudioFormatProperty_ValidateChannelLayout: number;

export const kAudioFormatUnknownFormatError: number;

export const kAudioFormatUnspecifiedError: number;

export const kAudioFormatUnsupportedDataFormatError: number;

export const kAudioFormatUnsupportedPropertyError: number;

export const kAudioOutputUnitProperty_ChannelMap: number;

export const kAudioOutputUnitProperty_CurrentDevice: number;

export const kAudioOutputUnitProperty_EnableIO: number;

export const kAudioOutputUnitProperty_HasIO: number;

export const kAudioOutputUnitProperty_HostReceivesRemoteControlEvents: number;

export const kAudioOutputUnitProperty_HostTransportState: number;

export const kAudioOutputUnitProperty_IsRunning: number;

export const kAudioOutputUnitProperty_MIDICallbacks: number;

export const kAudioOutputUnitProperty_NodeComponentDescription: number;

export const kAudioOutputUnitProperty_OSWorkgroup: number;

export const kAudioOutputUnitProperty_RemoteControlToHost: number;

export const kAudioOutputUnitProperty_SetInputCallback: number;

export const kAudioOutputUnitProperty_StartTime: number;

export const kAudioOutputUnitProperty_StartTimestampsAtZero: number;

export const kAudioOutputUnitRange: number;

export const kAudioOutputUnitStartSelect: number;

export const kAudioOutputUnitStopSelect: number;

export const kAudioQueueDeviceProperty_NumberChannels: number;

export const kAudioQueueDeviceProperty_SampleRate: number;

export const kAudioQueueErr_BufferEmpty: number;

export const kAudioQueueErr_BufferEnqueuedTwice: number;

export const kAudioQueueErr_BufferInQueue: number;

export const kAudioQueueErr_CannotStart: number;

export const kAudioQueueErr_CannotStartYet: number;

export const kAudioQueueErr_CodecNotFound: number;

export const kAudioQueueErr_DisposalPending: number;

export const kAudioQueueErr_EnqueueDuringReset: number;

export const kAudioQueueErr_InvalidBuffer: number;

export const kAudioQueueErr_InvalidCodecAccess: number;

export const kAudioQueueErr_InvalidDevice: number;

export const kAudioQueueErr_InvalidOfflineMode: number;

export const kAudioQueueErr_InvalidParameter: number;

export const kAudioQueueErr_InvalidProperty: number;

export const kAudioQueueErr_InvalidPropertySize: number;

export const kAudioQueueErr_InvalidPropertyValue: number;

export const kAudioQueueErr_InvalidQueueType: number;

export const kAudioQueueErr_InvalidRunState: number;

export const kAudioQueueErr_InvalidTapContext: number;

export const kAudioQueueErr_InvalidTapType: number;

export const kAudioQueueErr_Permissions: number;

export const kAudioQueueErr_PrimeTimedOut: number;

export const kAudioQueueErr_QueueInvalidated: number;

export const kAudioQueueErr_RecordUnderrun: number;

export const kAudioQueueErr_TooManyTaps: number;

export const kAudioQueueHardwareCodecPolicy_Default: number;

export const kAudioQueueHardwareCodecPolicy_PreferHardware: number;

export const kAudioQueueHardwareCodecPolicy_PreferSoftware: number;

export const kAudioQueueHardwareCodecPolicy_UseHardwareOnly: number;

export const kAudioQueueHardwareCodecPolicy_UseSoftwareOnly: number;

export const kAudioQueueParam_Pan: number;

export const kAudioQueueParam_Pitch: number;

export const kAudioQueueParam_PlayRate: number;

export const kAudioQueueParam_Volume: number;

export const kAudioQueueParam_VolumeRampTime: number;

export const kAudioQueueProperty_ChannelAssignments: number;

export const kAudioQueueProperty_ChannelLayout: number;

export const kAudioQueueProperty_ConverterError: number;

export const kAudioQueueProperty_CurrentDevice: number;

export const kAudioQueueProperty_CurrentLevelMeter: number;

export const kAudioQueueProperty_CurrentLevelMeterDB: number;

export const kAudioQueueProperty_DecodeBufferSizeFrames: number;

export const kAudioQueueProperty_EnableLevelMetering: number;

export const kAudioQueueProperty_EnableTimePitch: number;

export const kAudioQueueProperty_HardwareCodecPolicy: number;

export const kAudioQueueProperty_IsRunning: number;

export const kAudioQueueProperty_MagicCookie: number;

export const kAudioQueueProperty_MaximumOutputPacketSize: number;

export const kAudioQueueProperty_StreamDescription: number;

export const kAudioQueueProperty_TimePitchAlgorithm: number;

export const kAudioQueueProperty_TimePitchBypass: number;

export const kAudioQueueTimePitchAlgorithm_LowQualityZeroLatency: number;

export const kAudioQueueTimePitchAlgorithm_Spectral: number;

export const kAudioQueueTimePitchAlgorithm_TimeDomain: number;

export const kAudioQueueTimePitchAlgorithm_Varispeed: number;

export const kAudioServicesBadPropertySizeError: number;

export const kAudioServicesBadSpecifierSizeError: number;

export const kAudioServicesNoError: number;

export const kAudioServicesNoHardwareError: number;

export const kAudioServicesPropertyCompletePlaybackIfAppDies: number;

export const kAudioServicesPropertyIsUISound: number;

export const kAudioServicesSystemSoundClientTimedOutError: number;

export const kAudioServicesSystemSoundExceededMaximumDurationError: number;

export const kAudioServicesSystemSoundUnspecifiedError: number;

export const kAudioServicesUnsupportedPropertyError: number;

export const kAudioSessionAlreadyInitialized: number;

export const kAudioSessionBadPropertySizeError: number;

export const kAudioSessionBeginInterruption: number;

export const kAudioSessionCategory_AmbientSound: number;

export const kAudioSessionCategory_AudioProcessing: number;

export const kAudioSessionCategory_LiveAudio: number;

export const kAudioSessionCategory_MediaPlayback: number;

export const kAudioSessionCategory_PlayAndRecord: number;

export const kAudioSessionCategory_RecordAudio: number;

export const kAudioSessionCategory_SoloAmbientSound: number;

export const kAudioSessionCategory_UserInterfaceSoundEffects: number;

export const kAudioSessionEndInterruption: number;

export const kAudioSessionIncompatibleCategory: number;

export const kAudioSessionInitializationError: number;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionInputRoute_BluetoothHFP: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionInputRoute_BuiltInMic: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionInputRoute_HeadsetMic: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionInputRoute_LineIn: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionInputRoute_USBAudio: string;

export const kAudioSessionInterruptionType_ShouldNotResume: number;

export const kAudioSessionInterruptionType_ShouldResume: number;

export const kAudioSessionMode_Default: number;

export const kAudioSessionMode_GameChat: number;

export const kAudioSessionMode_Measurement: number;

export const kAudioSessionMode_VideoRecording: number;

export const kAudioSessionMode_VoiceChat: number;

export const kAudioSessionNoCategorySet: number;

export const kAudioSessionNoError: number;

export const kAudioSessionNotActiveError: number;

export const kAudioSessionNotInitialized: number;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_AirPlay: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_BluetoothA2DP: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_BluetoothHFP: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_BuiltInReceiver: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_BuiltInSpeaker: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_HDMI: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_Headphones: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_LineOut: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSessionOutputRoute_USBAudio: string;

export const kAudioSessionOverrideAudioRoute_None: number;

export const kAudioSessionOverrideAudioRoute_Speaker: number;

export const kAudioSessionProperty_AudioCategory: number;

export const kAudioSessionProperty_AudioInputAvailable: number;

export const kAudioSessionProperty_AudioRoute: number;

export const kAudioSessionProperty_AudioRouteChange: number;

export const kAudioSessionProperty_AudioRouteDescription: number;

export const kAudioSessionProperty_CurrentHardwareIOBufferDuration: number;

export const kAudioSessionProperty_CurrentHardwareInputLatency: number;

export const kAudioSessionProperty_CurrentHardwareInputNumberChannels: number;

export const kAudioSessionProperty_CurrentHardwareOutputLatency: number;

export const kAudioSessionProperty_CurrentHardwareOutputNumberChannels: number;

export const kAudioSessionProperty_CurrentHardwareOutputVolume: number;

export const kAudioSessionProperty_CurrentHardwareSampleRate: number;

export const kAudioSessionProperty_InputGainAvailable: number;

export const kAudioSessionProperty_InputGainScalar: number;

export const kAudioSessionProperty_InputSource: number;

export const kAudioSessionProperty_InputSources: number;

export const kAudioSessionProperty_InterruptionType: number;

export const kAudioSessionProperty_Mode: number;

export const kAudioSessionProperty_OtherAudioIsPlaying: number;

export const kAudioSessionProperty_OtherMixableAudioShouldDuck: number;

export const kAudioSessionProperty_OutputDestination: number;

export const kAudioSessionProperty_OutputDestinations: number;

export const kAudioSessionProperty_OverrideAudioRoute: number;

export const kAudioSessionProperty_OverrideCategoryDefaultToSpeaker: number;

export const kAudioSessionProperty_OverrideCategoryEnableBluetoothInput: number;

export const kAudioSessionProperty_OverrideCategoryMixWithOthers: number;

export const kAudioSessionProperty_PreferredHardwareIOBufferDuration: number;

export const kAudioSessionProperty_PreferredHardwareSampleRate: number;

export const kAudioSessionProperty_ServerDied: number;

export const kAudioSessionRouteChangeReason_CategoryChange: number;

export const kAudioSessionRouteChangeReason_NewDeviceAvailable: number;

export const kAudioSessionRouteChangeReason_NoSuitableRouteForCategory: number;

export const kAudioSessionRouteChangeReason_OldDeviceUnavailable: number;

export const kAudioSessionRouteChangeReason_Override: number;

export const kAudioSessionRouteChangeReason_RouteConfigurationChange: number;

export const kAudioSessionRouteChangeReason_Unknown: number;

export const kAudioSessionRouteChangeReason_WakeFromSleep: number;

export const kAudioSessionSetActiveFlag_NotifyOthersOnDeactivation: number;

export const kAudioSessionUnspecifiedError: number;

export const kAudioSessionUnsupportedPropertyError: number;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_AudioRouteChangeKey_CurrentRouteDescription: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_AudioRouteChangeKey_PreviousRouteDescription: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_AudioRouteKey_Inputs: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_AudioRouteKey_Outputs: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_AudioRouteKey_Type: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_InputSourceKey_Description: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_InputSourceKey_ID: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_OutputDestinationKey_Description: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_OutputDestinationKey_ID: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kAudioSession_RouteChangeKey_Reason: string;

export const kAudioToolboxErr_CannotDoInCurrentContext: number;

export const kAudioToolboxErr_EndOfTrack: number;

export const kAudioToolboxErr_IllegalTrackDestination: number;

export const kAudioToolboxErr_InvalidEventType: number;

export const kAudioToolboxErr_InvalidPlayerState: number;

export const kAudioToolboxErr_InvalidSequenceType: number;

export const kAudioToolboxErr_NoSequence: number;

export const kAudioToolboxErr_StartOfTrack: number;

export const kAudioToolboxErr_TrackIndexError: number;

export const kAudioToolboxErr_TrackNotFound: number;

export const kAudioToolboxError_NoTrackDestination: number;

export const kAudioUnitAddPropertyListenerSelect: number;

export const kAudioUnitAddRenderNotifySelect: number;

export const kAudioUnitClumpID_System: number;

export const kAudioUnitComplexRenderSelect: number;

export const kAudioUnitErr_CannotDoInCurrentContext: number;

export const kAudioUnitErr_ComponentManagerNotSupported: number;

export const kAudioUnitErr_ExtensionNotFound: number;

export const kAudioUnitErr_FailedInitialization: number;

export const kAudioUnitErr_FileNotSpecified: number;

export const kAudioUnitErr_FormatNotSupported: number;

export const kAudioUnitErr_IllegalInstrument: number;

export const kAudioUnitErr_Initialized: number;

export const kAudioUnitErr_InstrumentTypeNotFound: number;

export const kAudioUnitErr_InvalidElement: number;

export const kAudioUnitErr_InvalidFile: number;

export const kAudioUnitErr_InvalidFilePath: number;

export const kAudioUnitErr_InvalidOfflineRender: number;

export const kAudioUnitErr_InvalidParameter: number;

export const kAudioUnitErr_InvalidParameterValue: number;

export const kAudioUnitErr_InvalidProperty: number;

export const kAudioUnitErr_InvalidPropertyValue: number;

export const kAudioUnitErr_InvalidScope: number;

export const kAudioUnitErr_MIDIOutputBufferFull: number;

export const kAudioUnitErr_MissingKey: number;

export const kAudioUnitErr_MultipleVoiceProcessors: number;

export const kAudioUnitErr_NoConnection: number;

export const kAudioUnitErr_PropertyNotInUse: number;

export const kAudioUnitErr_PropertyNotWritable: number;

export const kAudioUnitErr_RenderTimeout: number;

export const kAudioUnitErr_TooManyFramesToProcess: number;

export const kAudioUnitErr_Unauthorized: number;

export const kAudioUnitErr_Uninitialized: number;

export const kAudioUnitErr_UnknownFileType: number;

export const kAudioUnitGetParameterSelect: number;

export const kAudioUnitGetPropertyInfoSelect: number;

export const kAudioUnitGetPropertySelect: number;

export const kAudioUnitInitializeSelect: number;

export const kAudioUnitManufacturer_Apple: number;

export const kAudioUnitParameterName_Full: number;

export const kAudioUnitProcessMultipleSelect: number;

export const kAudioUnitProcessSelect: number;

export const kAudioUnitProperty_3DMixerAttenuationCurve: number;

export const kAudioUnitProperty_3DMixerDistanceAtten: number;

export const kAudioUnitProperty_3DMixerDistanceParams: number;

export const kAudioUnitProperty_3DMixerRenderingFlags: number;

export const kAudioUnitProperty_AudioChannelLayout: number;

export const kAudioUnitProperty_AudioUnitMIDIProtocol: number;

export const kAudioUnitProperty_BypassEffect: number;

export const kAudioUnitProperty_CPULoad: number;

export const kAudioUnitProperty_ClassInfo: number;

export const kAudioUnitProperty_ClassInfoFromDocument: number;

export const kAudioUnitProperty_ContextName: number;

export const kAudioUnitProperty_CurrentPlayTime: number;

export const kAudioUnitProperty_DeferredRendererExtraLatency: number;

export const kAudioUnitProperty_DeferredRendererPullSize: number;

export const kAudioUnitProperty_DeferredRendererWaitFrames: number;

export const kAudioUnitProperty_DependentParameters: number;

export const kAudioUnitProperty_DopplerShift: number;

export const kAudioUnitProperty_ElementCount: number;

export const kAudioUnitProperty_ElementName: number;

export const kAudioUnitProperty_FactoryPresets: number;

export const kAudioUnitProperty_FrequencyResponse: number;

export const kAudioUnitProperty_HostCallbacks: number;

export const kAudioUnitProperty_HostMIDIProtocol: number;

export const kAudioUnitProperty_InPlaceProcessing: number;

export const kAudioUnitProperty_InputAnchorTimeStamp: number;

export const kAudioUnitProperty_InputSamplesInOutput: number;

export const kAudioUnitProperty_IsInterAppConnected: number;

export const kAudioUnitProperty_LastRenderError: number;

export const kAudioUnitProperty_LastRenderSampleTime: number;

export const kAudioUnitProperty_Latency: number;

export const kAudioUnitProperty_LoadedOutOfProcess: number;

export const kAudioUnitProperty_MIDIOutputBufferSizeHint: number;

export const kAudioUnitProperty_MIDIOutputCallback: number;

export const kAudioUnitProperty_MIDIOutputCallbackInfo: number;

export const kAudioUnitProperty_MIDIOutputEventListCallback: number;

export const kAudioUnitProperty_MakeConnection: number;

export const kAudioUnitProperty_MatrixDimensions: number;

export const kAudioUnitProperty_MatrixLevels: number;

export const kAudioUnitProperty_MaximumFramesPerSlice: number;

export const kAudioUnitProperty_MeterClipping: number;

export const kAudioUnitProperty_MeteringMode: number;

export const kAudioUnitProperty_NickName: number;

export const kAudioUnitProperty_OfflineRender: number;

export const kAudioUnitProperty_ParameterClumpName: number;

export const kAudioUnitProperty_ParameterHistoryInfo: number;

export const kAudioUnitProperty_ParameterIDName: number;

export const kAudioUnitProperty_ParameterInfo: number;

export const kAudioUnitProperty_ParameterList: number;

export const kAudioUnitProperty_ParameterStringFromValue: number;

export const kAudioUnitProperty_ParameterValueFromString: number;

export const kAudioUnitProperty_ParameterValueStrings: number;

export const kAudioUnitProperty_ParametersForOverview: number;

export const kAudioUnitProperty_PeerURL: number;

export const kAudioUnitProperty_PresentPreset: number;

export const kAudioUnitProperty_PresentationLatency: number;

export const kAudioUnitProperty_RemoteControlEventListener: number;

export const kAudioUnitProperty_RenderContextObserver: number;

export const kAudioUnitProperty_RenderQuality: number;

export const kAudioUnitProperty_RequestViewController: number;

export const kAudioUnitProperty_ReverbPreset: number;

export const kAudioUnitProperty_ReverbRoomType: number;

export const kAudioUnitProperty_SampleRate: number;

export const kAudioUnitProperty_SampleRateConverterComplexity: number;

export const kAudioUnitProperty_ScheduleAudioSlice: number;

export const kAudioUnitProperty_ScheduleStartTimeStamp: number;

export const kAudioUnitProperty_ScheduledFileBufferSizeFrames: number;

export const kAudioUnitProperty_ScheduledFileIDs: number;

export const kAudioUnitProperty_ScheduledFileNumberBuffers: number;

export const kAudioUnitProperty_ScheduledFilePrime: number;

export const kAudioUnitProperty_ScheduledFileRegion: number;

export const kAudioUnitProperty_SetRenderCallback: number;

export const kAudioUnitProperty_ShouldAllocateBuffer: number;

export const kAudioUnitProperty_SpatialMixerAnyInputIsUsingPersonalizedHRTF: number;

export const kAudioUnitProperty_SpatialMixerAttenuationCurve: number;

export const kAudioUnitProperty_SpatialMixerDistanceParams: number;

export const kAudioUnitProperty_SpatialMixerEnableHeadTracking: number;

export const kAudioUnitProperty_SpatialMixerOutputType: number;

export const kAudioUnitProperty_SpatialMixerPersonalizedHRTFMode: number;

export const kAudioUnitProperty_SpatialMixerPointSourceInHeadMode: number;

export const kAudioUnitProperty_SpatialMixerRenderingFlags: number;

export const kAudioUnitProperty_SpatialMixerSourceMode: number;

export const kAudioUnitProperty_SpatializationAlgorithm: number;

export const kAudioUnitProperty_StreamFormat: number;

export const kAudioUnitProperty_SupportedChannelLayoutTags: number;

export const kAudioUnitProperty_SupportedNumChannels: number;

export const kAudioUnitProperty_SupportsMPE: number;

export const kAudioUnitProperty_TailTime: number;

export const kAudioUnitProperty_UsesInternalReverb: number;

export const kAudioUnitRange: number;

export const kAudioUnitRemovePropertyListenerSelect: number;

export const kAudioUnitRemovePropertyListenerWithUserDataSelect: number;

export const kAudioUnitRemoveRenderNotifySelect: number;

export const kAudioUnitRenderSelect: number;

export const kAudioUnitResetSelect: number;

export const kAudioUnitSampleRateConverterComplexity_Linear: number;

export const kAudioUnitSampleRateConverterComplexity_Mastering: number;

export const kAudioUnitSampleRateConverterComplexity_Normal: number;

export const kAudioUnitScheduleParametersSelect: number;

export const kAudioUnitScope_Global: number;

export const kAudioUnitScope_Group: number;

export const kAudioUnitScope_Input: number;

export const kAudioUnitScope_Layer: number;

export const kAudioUnitScope_LayerItem: number;

export const kAudioUnitScope_Note: number;

export const kAudioUnitScope_Output: number;

export const kAudioUnitScope_Part: number;

export const kAudioUnitSetParameterSelect: number;

export const kAudioUnitSetPropertySelect: number;

export const kAudioUnitSubType_AU3DMixerEmbedded: number;

export const kAudioUnitSubType_AUAudioMix: number;

export const kAudioUnitSubType_AUConverter: number;

export const kAudioUnitSubType_AUSoundIsolation: number;

export const kAudioUnitSubType_AUiPodEQ: number;

export const kAudioUnitSubType_AUiPodTime: number;

export const kAudioUnitSubType_AUiPodTimeOther: number;

export const kAudioUnitSubType_AudioFilePlayer: number;

export const kAudioUnitSubType_BandPassFilter: number;

export const kAudioUnitSubType_DeferredRenderer: number;

export const kAudioUnitSubType_Delay: number;

export const kAudioUnitSubType_Distortion: number;

export const kAudioUnitSubType_DynamicsProcessor: number;

export const kAudioUnitSubType_GenericOutput: number;

export const kAudioUnitSubType_HighPassFilter: number;

export const kAudioUnitSubType_HighShelfFilter: number;

export const kAudioUnitSubType_LowPassFilter: number;

export const kAudioUnitSubType_LowShelfFilter: number;

export const kAudioUnitSubType_MIDISynth: number;

export const kAudioUnitSubType_MatrixMixer: number;

export const kAudioUnitSubType_Merger: number;

export const kAudioUnitSubType_MultiChannelMixer: number;

export const kAudioUnitSubType_MultiSplitter: number;

export const kAudioUnitSubType_NBandEQ: number;

export const kAudioUnitSubType_NewTimePitch: number;

export const kAudioUnitSubType_ParametricEQ: number;

export const kAudioUnitSubType_PeakLimiter: number;

export const kAudioUnitSubType_RemoteIO: number;

export const kAudioUnitSubType_Reverb2: number;

export const kAudioUnitSubType_RoundTripAAC: number;

export const kAudioUnitSubType_SampleDelay: number;

export const kAudioUnitSubType_Sampler: number;

export const kAudioUnitSubType_ScheduledSoundPlayer: number;

export const kAudioUnitSubType_SpatialMixer: number;

export const kAudioUnitSubType_Splitter: number;

export const kAudioUnitSubType_TimePitch: number;

export const kAudioUnitSubType_Varispeed: number;

export const kAudioUnitSubType_VoiceProcessingIO: number;

export const kAudioUnitType_Effect: number;

export const kAudioUnitType_FormatConverter: number;

export const kAudioUnitType_Generator: number;

export const kAudioUnitType_HeadTrackingBinauralRenderer: number;

export const kAudioUnitType_MIDIProcessor: number;

export const kAudioUnitType_Mixer: number;

export const kAudioUnitType_MusicDevice: number;

export const kAudioUnitType_MusicEffect: number;

export const kAudioUnitType_OfflineEffect: number;

export const kAudioUnitType_Output: number;

export const kAudioUnitType_Panner: number;

export const kAudioUnitType_RemoteEffect: number;

export const kAudioUnitType_RemoteGenerator: number;

export const kAudioUnitType_RemoteInstrument: number;

export const kAudioUnitType_RemoteMusicEffect: number;

export const kAudioUnitType_SpeechSynthesizer: number;

export const kAudioUnitUninitializeSelect: number;

export const kBandpassParam_Bandwidth: number;

export const kBandpassParam_CenterFrequency: number;

export const kCAFMarkerType_EditDestinationBegin: number;

export const kCAFMarkerType_EditDestinationEnd: number;

export const kCAFMarkerType_EditSourceBegin: number;

export const kCAFMarkerType_EditSourceEnd: number;

export const kCAFMarkerType_Generic: number;

export const kCAFMarkerType_Index: number;

export const kCAFMarkerType_KeySignature: number;

export const kCAFMarkerType_ProgramEnd: number;

export const kCAFMarkerType_ProgramStart: number;

export const kCAFMarkerType_RegionEnd: number;

export const kCAFMarkerType_RegionStart: number;

export const kCAFMarkerType_RegionSyncPoint: number;

export const kCAFMarkerType_ReleaseLoopEnd: number;

export const kCAFMarkerType_ReleaseLoopStart: number;

export const kCAFMarkerType_SavedPlayPosition: number;

export const kCAFMarkerType_SelectionEnd: number;

export const kCAFMarkerType_SelectionStart: number;

export const kCAFMarkerType_SustainLoopEnd: number;

export const kCAFMarkerType_SustainLoopStart: number;

export const kCAFMarkerType_Tempo: number;

export const kCAFMarkerType_TimeSignature: number;

export const kCAFMarkerType_TrackEnd: number;

export const kCAFMarkerType_TrackStart: number;

export const kCAF_AudioDataChunkID: number;

export const kCAF_ChannelLayoutChunkID: number;

export const kCAF_EditCommentsChunkID: number;

export const kCAF_FileType: number;

export const kCAF_FileVersion_Initial: number;

export const kCAF_FillerChunkID: number;

export const kCAF_FormatListID: number;

export const kCAF_InfoStringsChunkID: number;

export const kCAF_InstrumentChunkID: number;

export const kCAF_MIDIChunkID: number;

export const kCAF_MagicCookieID: number;

export const kCAF_MarkerChunkID: number;

export const kCAF_OverviewChunkID: number;

export const kCAF_PacketTableChunkID: number;

export const kCAF_PeakChunkID: number;

export const kCAF_RegionChunkID: number;

export const kCAF_SMPTE_TimeType2398: number;

export const kCAF_SMPTE_TimeType24: number;

export const kCAF_SMPTE_TimeType25: number;

export const kCAF_SMPTE_TimeType2997: number;

export const kCAF_SMPTE_TimeType2997Drop: number;

export const kCAF_SMPTE_TimeType30: number;

export const kCAF_SMPTE_TimeType30Drop: number;

export const kCAF_SMPTE_TimeType50: number;

export const kCAF_SMPTE_TimeType5994: number;

export const kCAF_SMPTE_TimeType5994Drop: number;

export const kCAF_SMPTE_TimeType60: number;

export const kCAF_SMPTE_TimeType60Drop: number;

export const kCAF_SMPTE_TimeTypeNone: number;

export const kCAF_StreamDescriptionChunkID: number;

export const kCAF_StringsChunkID: number;

export const kCAF_UMIDChunkID: number;

export const kCAF_UUIDChunkID: number;

export const kCAF_iXMLChunkID: number;

export const kConverterPrimeMethod_None: number;

export const kConverterPrimeMethod_Normal: number;

export const kConverterPrimeMethod_Pre: number;

export const kDelayParam_DelayTime: number;

export const kDelayParam_Feedback: number;

export const kDelayParam_LopassCutoff: number;

export const kDelayParam_WetDryMix: number;

export const kDistortionParam_CubicTerm: number;

export const kDistortionParam_Decay: number;

export const kDistortionParam_Decimation: number;

export const kDistortionParam_DecimationMix: number;

export const kDistortionParam_Delay: number;

export const kDistortionParam_DelayMix: number;

export const kDistortionParam_FinalMix: number;

export const kDistortionParam_LinearTerm: number;

export const kDistortionParam_PolynomialMix: number;

export const kDistortionParam_RingModBalance: number;

export const kDistortionParam_RingModFreq1: number;

export const kDistortionParam_RingModFreq2: number;

export const kDistortionParam_RingModMix: number;

export const kDistortionParam_Rounding: number;

export const kDistortionParam_SoftClipGain: number;

export const kDistortionParam_SquaredTerm: number;

export const kDynamicRangeCompressionProfile_GeneralCompression: number;

export const kDynamicRangeCompressionProfile_LateNight: number;

export const kDynamicRangeCompressionProfile_LimitedPlaybackRange: number;

export const kDynamicRangeCompressionProfile_NoisyEnvironment: number;

export const kDynamicRangeCompressionProfile_None: number;

export const kDynamicRangeControlMode_Heavy: number;

export const kDynamicRangeControlMode_Light: number;

export const kDynamicRangeControlMode_None: number;

export const kDynamicsProcessorParam_AttackTime: number;

export const kDynamicsProcessorParam_CompressionAmount: number;

export const kDynamicsProcessorParam_ExpansionRatio: number;

export const kDynamicsProcessorParam_ExpansionThreshold: number;

export const kDynamicsProcessorParam_HeadRoom: number;

export const kDynamicsProcessorParam_InputAmplitude: number;

export const kDynamicsProcessorParam_MasterGain: number;

export const kDynamicsProcessorParam_OutputAmplitude: number;

export const kDynamicsProcessorParam_OverallGain: number;

export const kDynamicsProcessorParam_ReleaseTime: number;

export const kDynamicsProcessorParam_Threshold: number;

export const kExtAudioFileError_AsyncWriteBufferOverflow: number;

export const kExtAudioFileError_AsyncWriteTooLarge: number;

export const kExtAudioFileError_CodecUnavailableInputConsumed: number;

export const kExtAudioFileError_CodecUnavailableInputNotConsumed: number;

export const kExtAudioFileError_InvalidChannelMap: number;

export const kExtAudioFileError_InvalidDataFormat: number;

export const kExtAudioFileError_InvalidOperationOrder: number;

export const kExtAudioFileError_InvalidProperty: number;

export const kExtAudioFileError_InvalidPropertySize: number;

export const kExtAudioFileError_InvalidSeek: number;

export const kExtAudioFileError_MaxPacketSizeUnknown: number;

export const kExtAudioFileError_NonPCMClientFormat: number;

export const kExtAudioFilePacketTableInfoOverride_UseFileValue: number;

export const kExtAudioFilePacketTableInfoOverride_UseFileValueIfValid: number;

export const kExtAudioFileProperty_AudioConverter: number;

export const kExtAudioFileProperty_AudioFile: number;

export const kExtAudioFileProperty_ClientChannelLayout: number;

export const kExtAudioFileProperty_ClientDataFormat: number;

export const kExtAudioFileProperty_ClientMaxPacketSize: number;

export const kExtAudioFileProperty_CodecManufacturer: number;

export const kExtAudioFileProperty_ConverterConfig: number;

export const kExtAudioFileProperty_FileChannelLayout: number;

export const kExtAudioFileProperty_FileDataFormat: number;

export const kExtAudioFileProperty_FileLengthFrames: number;

export const kExtAudioFileProperty_FileMaxPacketSize: number;

export const kExtAudioFileProperty_IOBuffer: number;

export const kExtAudioFileProperty_IOBufferSizeBytes: number;

export const kExtAudioFileProperty_PacketTable: number;

export const kHALOutputParam_Volume: number;

export const kHighShelfParam_CutOffFrequency: number;

export const kHighShelfParam_Gain: number;

export const kHintAdvanced: number;

export const kHintBasic: number;

export const kHintHidden: number;

export const kHipassParam_CutoffFrequency: number;

export const kHipassParam_Resonance: number;

export const kInstrumentType_AUPreset: number;

export const kInstrumentType_Audiofile: number;

export const kInstrumentType_DLSPreset: number;

export const kInstrumentType_EXS24: number;

export const kInstrumentType_SF2Preset: number;

export const kLimiterParam_AttackTime: number;

export const kLimiterParam_DecayTime: number;

export const kLimiterParam_PreGain: number;

export const kLowPassParam_CutoffFrequency: number;

export const kLowPassParam_Resonance: number;

export const kMatrixMixerParam_Enable: number;

export const kMatrixMixerParam_PostAveragePower: number;

export const kMatrixMixerParam_PostAveragePowerLinear: number;

export const kMatrixMixerParam_PostPeakHoldLevel: number;

export const kMatrixMixerParam_PostPeakHoldLevelLinear: number;

export const kMatrixMixerParam_PreAveragePower: number;

export const kMatrixMixerParam_PreAveragePowerLinear: number;

export const kMatrixMixerParam_PrePeakHoldLevel: number;

export const kMatrixMixerParam_PrePeakHoldLevelLinear: number;

export const kMatrixMixerParam_Volume: number;

export const kMultiChannelMixerParam_Enable: number;

export const kMultiChannelMixerParam_Pan: number;

export const kMultiChannelMixerParam_PostAveragePower: number;

export const kMultiChannelMixerParam_PostPeakHoldLevel: number;

export const kMultiChannelMixerParam_PreAveragePower: number;

export const kMultiChannelMixerParam_PrePeakHoldLevel: number;

export const kMultiChannelMixerParam_Volume: number;

export const kMusicDeviceMIDIEventListSelect: number;

export const kMusicDeviceMIDIEventSelect: number;

export const kMusicDevicePrepareInstrumentSelect: number;

export const kMusicDeviceProperty_BankName: number;

export const kMusicDeviceProperty_InstrumentCount: number;

export const kMusicDeviceProperty_InstrumentName: number;

export const kMusicDeviceProperty_InstrumentNumber: number;

export const kMusicDeviceProperty_SoundBankURL: number;

export const kMusicDeviceRange: number;

export const kMusicDeviceReleaseInstrumentSelect: number;

export const kMusicDeviceStartNoteSelect: number;

export const kMusicDeviceStopNoteSelect: number;

export const kMusicDeviceSysExSelect: number;

export const kMusicEventType_AUPreset: number;

export const kMusicEventType_ExtendedNote: number;

export const kMusicEventType_ExtendedTempo: number;

export const kMusicEventType_MIDIChannelMessage: number;

export const kMusicEventType_MIDINoteMessage: number;

export const kMusicEventType_MIDIRawData: number;

export const kMusicEventType_Meta: number;

export const kMusicEventType_NULL: number;

export const kMusicEventType_Parameter: number;

export const kMusicEventType_User: number;

export const kMusicNoteEvent_Unused: number;

export const kMusicNoteEvent_UseGroupInstrument: number;

export const kNewTimePitchParam_EnablePeakLocking: number;

export const kNewTimePitchParam_EnableSpectralCoherence: number;

export const kNewTimePitchParam_EnableTransientPreservation: number;

export const kNewTimePitchParam_Overlap: number;

export const kNewTimePitchParam_Pitch: number;

export const kNewTimePitchParam_Rate: number;

export const kNewTimePitchParam_Smoothness: number;

export const kNumAUNBandEQFilterTypes: number;

export const kNumberOfResponseFrequencies: number;

export const kParametricEQParam_CenterFreq: number;

export const kParametricEQParam_Gain: number;

export const kParametricEQParam_Q: number;

export const kProgramTargetLevel_Minus20dB: number;

export const kProgramTargetLevel_Minus23dB: number;

export const kProgramTargetLevel_Minus31dB: number;

export const kProgramTargetLevel_None: number;

export const kRandomParam_BoundA: number;

export const kRandomParam_BoundB: number;

export const kRandomParam_Curve: number;

export const kRenderQuality_High: number;

export const kRenderQuality_Low: number;

export const kRenderQuality_Max: number;

export const kRenderQuality_Medium: number;

export const kRenderQuality_Min: number;

export const kReverb2Param_DecayTimeAt0Hz: number;

export const kReverb2Param_DecayTimeAtNyquist: number;

export const kReverb2Param_DryWetMix: number;

export const kReverb2Param_Gain: number;

export const kReverb2Param_LegacyMode: number;

export const kReverb2Param_MaxDelayTime: number;

export const kReverb2Param_MinDelayTime: number;

export const kReverb2Param_RandomizeReflections: number;

export const kReverbParam_FilterBandwidth: number;

export const kReverbParam_FilterEnable: number;

export const kReverbParam_FilterFrequency: number;

export const kReverbParam_FilterGain: number;

export const kReverbParam_FilterType: number;

export const kRoundTripAACParam_EncodingStrategy: number;

export const kRoundTripAACParam_Format: number;

export const kRoundTripAACParam_RateOrQuality: number;

export const kSampleDelayParam_DelayFrames: number;

export const kSequenceTrackProperty_AutomatedParameters: number;

export const kSequenceTrackProperty_LoopInfo: number;

export const kSequenceTrackProperty_MuteStatus: number;

export const kSequenceTrackProperty_OffsetTime: number;

export const kSequenceTrackProperty_SoloStatus: number;

export const kSequenceTrackProperty_TimeResolution: number;

export const kSequenceTrackProperty_TrackLength: number;

export const kSpatialMixerParam_Azimuth: number;

export const kSpatialMixerParam_Distance: number;

export const kSpatialMixerParam_Elevation: number;

export const kSpatialMixerParam_Enable: number;

export const kSpatialMixerParam_Gain: number;

export const kSpatialMixerParam_GlobalReverbGain: number;

export const kSpatialMixerParam_HeadPitch: number;

export const kSpatialMixerParam_HeadRoll: number;

export const kSpatialMixerParam_HeadYaw: number;

export const kSpatialMixerParam_MaxGain: number;

export const kSpatialMixerParam_MinGain: number;

export const kSpatialMixerParam_ObstructionAttenuation: number;

export const kSpatialMixerParam_OcclusionAttenuation: number;

export const kSpatialMixerParam_PlaybackRate: number;

export const kSpatialMixerParam_ReverbBlend: number;

export const kSystemSoundID_Vibrate: number;

export const kTimePitchParam_EffectBlend: number;

export const kTimePitchParam_Pitch: number;

export const kTimePitchParam_Rate: number;

export const kVarispeedParam_PlaybackCents: number;

export const kVarispeedParam_PlaybackRate: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AudioToolbox": typeof import("ns:native/ios/AudioToolbox");
	}
}

/// <reference path="./ns!AudioToolbox.d.ts" />
/// <reference path="./ns!CoreAudioTypes.d.ts" />
/// <reference path="./ns!CoreMIDI.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AVFAudio" {
import type * as interop from "ns:interop";
import { AUAudioUnit, AudioComponentDescription, AudioComponentInstantiationOptions } from "ns:native/ios/AudioToolbox";
import { AudioBufferList, AudioChannelLayout, AudioStreamBasicDescription, AudioStreamPacketDependencyDescription, AudioStreamPacketDescription, AudioTimeStamp } from "ns:native/ios/CoreAudioTypes";
import { MIDIEventList } from "ns:native/ios/CoreMIDI";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSMutableCopying, NSPredicate, NSRange, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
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

/**
 * @since 16.0
 */
export class AVAUPresetEvent extends AVMusicEvent {

	element: number;

	readonly presetDictionary: NSDictionary<any, any>;

	scope: number;

	constructor(); // inherited from NSObject

	constructor(o: { scope: number; element: number; dictionary: NSDictionary<any, any>; });

	constructor(args: interop.Args<{}, AVAUPresetEvent.Initializers>);

	initWithScopeElementDictionary(scope: number, element: number, presetDictionary: NSDictionary<any, any>): this;
}

export namespace AVAUPresetEvent {
	/** The initializer token objects AVAUPresetEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { scope: number; element: number; dictionary: NSDictionary<any, any>; };
}

export interface AVAudio3DAngularOrientation {
	yaw: number;
	pitch: number;
	roll: number;
}
export var AVAudio3DAngularOrientation: interop.StructType<AVAudio3DAngularOrientation>;

export interface AVAudio3DMixing extends NSObjectProtocol {

	obstruction: number;

	occlusion: number;

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode;

	position: AVAudio3DPoint;

	rate: number;

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm;

	reverbBlend: number;

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode;
}
export var AVAudio3DMixing: {

	prototype: AVAudio3DMixing;
};

/**
 * @since 13.0
 */
export const enum AVAudio3DMixingPointSourceInHeadMode {

	Mono = 0,

	Bypass = 1
}

/**
 * @since 8.0
 */
export const enum AVAudio3DMixingRenderingAlgorithm {

	EqualPowerPanning = 0,

	SphericalHead = 1,

	HRTF = 2,

	SoundField = 3,

	StereoPassThrough = 5,

	HRTFHQ = 6,

	Auto = 7
}

/**
 * @since 13.0
 */
export const enum AVAudio3DMixingSourceMode {

	SpatializeIfMono = 0,

	Bypass = 1,

	PointSource = 2,

	AmbienceBed = 3
}

export interface AVAudio3DPoint {
	x: number;
	y: number;
	z: number;
}
export var AVAudio3DPoint: interop.StructType<AVAudio3DPoint>;

export interface AVAudio3DVectorOrientation {
	forward: AVAudio3DPoint;
	up: AVAudio3DPoint;
}
export var AVAudio3DVectorOrientation: interop.StructType<AVAudio3DVectorOrientation>;

/**
 * @since 17.0
 */
export class AVAudioApplication extends NSObject {

	/**
	 * @since 18.2
	 */
	static requestMicrophoneInjectionPermissionWithCompletionHandler(response: (p1: AVAudioApplicationMicrophoneInjectionPermission) => void): void;

	/**
	 * @since 17.0
	 */
	static requestRecordPermissionWithCompletionHandler(response: (p1: boolean) => void): void;

	/**
	 * @since 17.0
	 */
	readonly inputMuted: boolean;

	/**
	 * @since 18.2
	 */
	readonly microphoneInjectionPermission: AVAudioApplicationMicrophoneInjectionPermission;

	/**
	 * @since 17.0
	 */
	readonly recordPermission: AVAudioApplicationRecordPermission;

	static readonly sharedInstance: AVAudioApplication;

	/**
	 * @since 17.0
	 */
	setInputMutedError(muted: boolean, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioApplication {
	/** The initializer token objects AVAudioApplication answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export var AVAudioApplicationInputMuteStateChangeNotification: string;

export const enum AVAudioApplicationMicrophoneInjectionPermission {

	ServiceDisabled = 1936876659,

	Undetermined = 1970168948,

	Denied = 1684369017,

	Granted = 1735552628
}

/**
 * @since 17.0
 */
export var AVAudioApplicationMuteStateKey: string;

export const enum AVAudioApplicationRecordPermission {

	Undetermined = 1970168948,

	Denied = 1684369017,

	Granted = 1735552628
}

/**
 * @since 7.0
 */
export var AVAudioBitRateStrategy_Constant: string;

/**
 * @since 7.0
 */
export var AVAudioBitRateStrategy_LongTermAverage: string;

/**
 * @since 7.0
 */
export var AVAudioBitRateStrategy_Variable: string;

/**
 * @since 7.0
 */
export var AVAudioBitRateStrategy_VariableConstrained: string;

/**
 * @since 8.0
 */
export class AVAudioBuffer extends NSObject implements NSCopying, NSMutableCopying {

	readonly audioBufferList: interop.Pointer | interop.Reference<AudioBufferList> | null;

	readonly format: AVAudioFormat;

	readonly mutableAudioBufferList: interop.Pointer | interop.Reference<AudioBufferList> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioBuffer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAudioBuffer {
	/** The initializer token objects AVAudioBuffer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class AVAudioChannelLayout extends NSObject implements NSSecureCoding {

	static layoutWithLayout(layout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView): AVAudioChannelLayout;

	static layoutWithLayoutTag(layoutTag: number): AVAudioChannelLayout;

	readonly channelCount: number;

	readonly layout: interop.Pointer | interop.Reference<AudioChannelLayout> | null;

	readonly layoutTag: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView; });

	constructor(o: { layoutTag: number; });

	constructor(args: interop.Args<{}, AVAudioChannelLayout.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLayout(layout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView): this;

	initWithLayoutTag(layoutTag: number): this;
}

export namespace AVAudioChannelLayout {
	/** The initializer token objects AVAudioChannelLayout answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { layout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView; } | { layoutTag: number; };
}

/**
 * @since 8.0
 */
export const enum AVAudioCommonFormat {

	OtherFormat = 0,

	PCMFormatFloat32 = 1,

	PCMFormatFloat64 = 2,

	PCMFormatInt16 = 3,

	PCMFormatInt32 = 4
}

/**
 * @since 9.0
 */
export class AVAudioCompressedBuffer extends AVAudioBuffer {

	/**
	 * @since 11.0
	 */
	readonly byteCapacity: number;

	/**
	 * @since 11.0
	 */
	byteLength: number;

	readonly data: interop.Pointer | interop.Reference<any> | null;

	readonly maximumPacketSize: number;

	readonly packetCapacity: number;

	packetCount: number;

	/**
	 * @since 26.0
	 */
	readonly packetDependencies: interop.Pointer | interop.Reference<AudioStreamPacketDependencyDescription> | null;

	readonly packetDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null;

	constructor(); // inherited from NSObject

	constructor(o: { format: AVAudioFormat; packetCapacity: number; });

	constructor(o: { format: AVAudioFormat; packetCapacity: number; maximumPacketSize: number; });

	constructor(args: interop.Args<{}, AVAudioCompressedBuffer.Initializers>);

	initWithFormatPacketCapacity(format: AVAudioFormat, packetCapacity: number): this;

	initWithFormatPacketCapacityMaximumPacketSize(format: AVAudioFormat, packetCapacity: number, maximumPacketSize: number): this;
}

export namespace AVAudioCompressedBuffer {
	/** The initializer token objects AVAudioCompressedBuffer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { format: AVAudioFormat; packetCapacity: number; } | { format: AVAudioFormat; packetCapacity: number; maximumPacketSize: number; };
}

/**
 * @since 9.0
 */
export class AVAudioConnectionPoint extends NSObject {

	readonly bus: number;

	readonly node: AVAudioNode | null;

	constructor(o: { node: AVAudioNode; bus: number; });

	constructor(args: interop.Args<{}, AVAudioConnectionPoint.Initializers>);

	initWithNodeBus(node: AVAudioNode, bus: number): this;
}

export namespace AVAudioConnectionPoint {
	/** The initializer token objects AVAudioConnectionPoint answers to, for [interop.initializer.args]. */
	type Initializers = { node: AVAudioNode; bus: number; };
}

/**
 * @since 26.0
 */
export const enum AVAudioContentSource {

	Unspecified = -1,

	Reserved = 0,

	AppleCapture_Traditional = 1,

	AppleCapture_Spatial = 2,

	AppleCapture_Spatial_Enhanced = 3,

	AppleMusic_Traditional = 4,

	AppleMusic_Spatial = 5,

	AppleAV_Traditional_Offline = 6,

	AppleAV_Spatial_Offline = 7,

	AppleAV_Traditional_Live = 8,

	AppleAV_Spatial_Live = 9,

	ApplePassthrough = 10,

	Capture_Traditional = 33,

	Capture_Spatial = 34,

	Capture_Spatial_Enhanced = 35,

	Music_Traditional = 36,

	Music_Spatial = 37,

	AV_Traditional_Offline = 38,

	AV_Spatial_Offline = 39,

	AV_Traditional_Live = 40,

	AV_Spatial_Live = 41,

	Passthrough = 42
}

/**
 * @since 9.0
 */
export class AVAudioConverter extends NSObject {

	readonly applicableEncodeBitRates: NSArray<number> | null;

	readonly applicableEncodeSampleRates: NSArray<number> | null;

	/**
	 * @since 26.0
	 */
	audioSyncPacketFrequency: number;

	readonly availableEncodeBitRates: NSArray<number> | null;

	readonly availableEncodeChannelLayoutTags: NSArray<number> | null;

	readonly availableEncodeSampleRates: NSArray<number> | null;

	bitRate: number;

	bitRateStrategy: string | null;

	channelMap: NSArray<number>;

	/**
	 * @since 26.0
	 */
	contentSource: AVAudioContentSource;

	dither: boolean;

	downmix: boolean;

	/**
	 * @since 26.0
	 */
	dynamicRangeControlConfiguration: AVAudioDynamicRangeControlConfiguration;

	readonly inputFormat: AVAudioFormat;

	magicCookie: NSData | null;

	readonly maximumOutputPacketSize: number;

	readonly outputFormat: AVAudioFormat;

	primeInfo: AVAudioConverterPrimeInfo;

	primeMethod: AVAudioConverterPrimeMethod;

	sampleRateConverterAlgorithm: string | null;

	sampleRateConverterQuality: number;

	constructor(); // inherited from NSObject

	constructor(o: { fromFormat: AVAudioFormat; toFormat: AVAudioFormat; });

	constructor(args: interop.Args<{}, AVAudioConverter.Initializers>);

	convertToBufferErrorWithInputFromBlock(outputBuffer: AVAudioBuffer, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, inputBlock: (p1: number, p2: interop.Pointer | interop.Reference<AVAudioConverterInputStatus> | null) => AVAudioBuffer | null): AVAudioConverterOutputStatus;

	convertToBufferFromBufferError(outputBuffer: AVAudioPCMBuffer, inputBuffer: AVAudioPCMBuffer, error?: interop.Reference<NSError>): boolean;

	initFromFormatToFormat(fromFormat: AVAudioFormat, toFormat: AVAudioFormat): this;

	reset(): void;
}

export namespace AVAudioConverter {
	/** The initializer token objects AVAudioConverter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { fromFormat: AVAudioFormat; toFormat: AVAudioFormat; };
}

/**
 * @since 9.0
 */
export const enum AVAudioConverterInputStatus {

	HaveData = 0,

	NoDataNow = 1,

	EndOfStream = 2
}

/**
 * @since 9.0
 */
export const enum AVAudioConverterOutputStatus {

	HaveData = 0,

	InputRanDry = 1,

	EndOfStream = 2,

	Error = 3
}

export interface AVAudioConverterPrimeInfo {
	leadingFrames: number;
	trailingFrames: number;
}
export var AVAudioConverterPrimeInfo: interop.StructType<AVAudioConverterPrimeInfo>;

export const enum AVAudioConverterPrimeMethod {

	Pre = 0,

	Normal = 1,

	None = 2
}

export const enum AVAudioDynamicRangeControlConfiguration {

	None = 0,

	Music = 1,

	Speech = 2,

	Movie = 3,

	Capture = 4
}

/**
 * @since 8.0
 */
export class AVAudioEngine extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly attachedNodes: NSSet<AVAudioNode>;

	/**
	 * @since 11.0
	 */
	autoShutdownEnabled: boolean;

	/**
	 * @since 8.0
	 */
	readonly inputNode: AVAudioInputNode;

	/**
	 * @since 11.0
	 */
	readonly isInManualRenderingMode: boolean;

	readonly mainMixerNode: AVAudioMixerNode;

	/**
	 * @since 11.0
	 */
	readonly manualRenderingBlock: (p1: number, p2: interop.Pointer | interop.Reference<AudioBufferList> | null, p3: interop.Pointer | interop.Reference<number> | null) => AVAudioEngineManualRenderingStatus;

	/**
	 * @since 11.0
	 */
	readonly manualRenderingFormat: AVAudioFormat;

	/**
	 * @since 11.0
	 */
	readonly manualRenderingMaximumFrameCount: number;

	/**
	 * @since 11.0
	 */
	readonly manualRenderingMode: AVAudioEngineManualRenderingMode;

	/**
	 * @since 11.0
	 */
	readonly manualRenderingSampleTime: number;

	musicSequence: interop.Pointer | interop.Reference<any> | null;

	readonly outputNode: AVAudioOutputNode;

	readonly running: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioEngine.Initializers>);

	attachNode(node: AVAudioNode): void;

	/**
	 * @since 13.0
	 * @deprecated 16.0
	 */
	connectMIDIToFormatBlock(sourceNode: AVAudioNode, destinationNode: AVAudioNode, format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => number | null): void;

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	connectMIDIToFormatEventListBlock(sourceNode: AVAudioNode, destinationNode: AVAudioNode, format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null): void;

	/**
	 * @since 27.0
	 */
	connectMIDIToFormatEventListProvider(sourceNode: AVAudioNode, destinationNode: AVAudioNode, format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null): void;

	/**
	 * @since 13.0
	 * @deprecated 16.0
	 */
	connectMIDIToNodesFormatBlock(sourceNode: AVAudioNode, destinationNodes: NSArray<AVAudioNode> | AVAudioNode[], format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => number | null): void;

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	connectMIDIToNodesFormatEventListBlock(sourceNode: AVAudioNode, destinationNodes: NSArray<AVAudioNode> | AVAudioNode[], format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null): void;

	/**
	 * @since 27.0
	 */
	connectMIDIToNodesFormatEventListProvider(sourceNode: AVAudioNode, destinationNodes: NSArray<AVAudioNode> | AVAudioNode[], format: AVAudioFormat | null, tapBlock: (p1: number, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number | null): void;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	connectToConnectionPointsFromBusFormat(sourceNode: AVAudioNode, destNodes: NSArray<AVAudioConnectionPoint> | AVAudioConnectionPoint[], sourceBus: number, format: AVAudioFormat | null): void;

	/**
	 * @since 27.0
	 */
	connectToConnectionPointsFromBusFormatError(sourceNode: AVAudioNode, destNodes: NSArray<AVAudioConnectionPoint> | AVAudioConnectionPoint[], sourceBus: number, format: AVAudioFormat | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	connectToFormat(node1: AVAudioNode, node2: AVAudioNode, format: AVAudioFormat | null): void;

	/**
	 * @since 27.0
	 */
	connectToFormatError(node1: AVAudioNode, node2: AVAudioNode, format: AVAudioFormat | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	connectToFromBusToBusFormat(node1: AVAudioNode, node2: AVAudioNode, bus1: number, bus2: number, format: AVAudioFormat | null): void;

	/**
	 * @since 27.0
	 */
	connectToFromBusToBusFormatError(node1: AVAudioNode, node2: AVAudioNode, bus1: number, bus2: number, format: AVAudioFormat | null, error?: interop.Reference<NSError>): boolean;

	detachNode(node: AVAudioNode): void;

	/**
	 * @since 11.0
	 */
	disableManualRenderingMode(): void;

	/**
	 * @since 12.0
	 */
	disconnectMIDIFrom(sourceNode: AVAudioNode, destinationNode: AVAudioNode): void;

	/**
	 * @since 12.0
	 */
	disconnectMIDIFromNodes(sourceNode: AVAudioNode, destinationNodes: NSArray<AVAudioNode> | AVAudioNode[]): void;

	/**
	 * @since 12.0
	 */
	disconnectMIDIInput(node: AVAudioNode): void;

	/**
	 * @since 12.0
	 */
	disconnectMIDIOutput(node: AVAudioNode): void;

	disconnectNodeInput(node: AVAudioNode): void;

	disconnectNodeInputBus(node: AVAudioNode, bus: number): void;

	disconnectNodeOutput(node: AVAudioNode): void;

	disconnectNodeOutputBus(node: AVAudioNode, bus: number): void;

	/**
	 * @since 11.0
	 */
	enableManualRenderingModeFormatMaximumFrameCountError(mode: AVAudioEngineManualRenderingMode, pcmFormat: AVAudioFormat, maximumFrameCount: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	inputConnectionPointForNodeInputBus(node: AVAudioNode, bus: number): AVAudioConnectionPoint | null;

	/**
	 * @since 9.0
	 */
	outputConnectionPointsForNodeOutputBus(node: AVAudioNode, bus: number): NSArray<AVAudioConnectionPoint>;

	pause(): void;

	prepare(): void;

	/**
	 * @since 11.0
	 */
	renderOfflineToBufferError(numberOfFrames: number, buffer: AVAudioPCMBuffer, error?: interop.Reference<NSError>): AVAudioEngineManualRenderingStatus;

	reset(): void;

	startAndReturnError(error?: interop.Reference<NSError>): boolean;

	stop(): void;
}

export namespace AVAudioEngine {
	/** The initializer token objects AVAudioEngine answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export var AVAudioEngineConfigurationChangeNotification: string;

/**
 * @since 11.0
 */
export const enum AVAudioEngineManualRenderingError {

	InvalidMode = -80800,

	Initialized = -80801,

	NotRunning = -80802
}

/**
 * @since 11.0
 */
export const enum AVAudioEngineManualRenderingMode {

	Offline = 0,

	Realtime = 1
}

/**
 * @since 11.0
 */
export const enum AVAudioEngineManualRenderingStatus {

	Error = -1,

	Success = 0,

	InsufficientDataFromInputNode = 1,

	CannotDoInCurrentContext = 2
}

/**
 * @since 8.0
 */
export const enum AVAudioEnvironmentDistanceAttenuationModel {

	Exponential = 1,

	Inverse = 2,

	Linear = 3
}

/**
 * @since 8.0
 */
export class AVAudioEnvironmentDistanceAttenuationParameters extends NSObject {

	distanceAttenuationModel: AVAudioEnvironmentDistanceAttenuationModel;

	maximumDistance: number;

	referenceDistance: number;

	rolloffFactor: number;
}

export namespace AVAudioEnvironmentDistanceAttenuationParameters {
	/** The initializer token objects AVAudioEnvironmentDistanceAttenuationParameters answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAudioEnvironmentNode extends AVAudioNode implements AVAudioMixing {

	readonly applicableRenderingAlgorithms: NSArray<number>;

	readonly distanceAttenuationParameters: AVAudioEnvironmentDistanceAttenuationParameters;

	listenerAngularOrientation: AVAudio3DAngularOrientation;

	/**
	 * @since 18.0
	 */
	listenerHeadTrackingEnabled: boolean;

	listenerPosition: AVAudio3DPoint;

	listenerVectorOrientation: AVAudio3DVectorOrientation;

	readonly nextAvailableInputBus: number;

	/**
	 * @since 13.0
	 */
	outputType: AVAudioEnvironmentOutputType;

	outputVolume: number;

	readonly reverbParameters: AVAudioEnvironmentReverbParameters;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioEnvironmentNode.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;
}

export namespace AVAudioEnvironmentNode {
	/** The initializer token objects AVAudioEnvironmentNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum AVAudioEnvironmentOutputType {

	Auto = 0,

	Headphones = 1,

	BuiltInSpeakers = 2,

	ExternalSpeakers = 3
}

/**
 * @since 8.0
 */
export class AVAudioEnvironmentReverbParameters extends NSObject {

	enable: boolean;

	readonly filterParameters: AVAudioUnitEQFilterParameters;

	level: number;

	loadFactoryReverbPreset(preset: AVAudioUnitReverbPreset): void;
}

export namespace AVAudioEnvironmentReverbParameters {
	/** The initializer token objects AVAudioEnvironmentReverbParameters answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAudioFile extends NSObject {

	readonly fileFormat: AVAudioFormat;

	framePosition: number;

	/**
	 * @since 18.0
	 */
	readonly isOpen: boolean;

	readonly length: number;

	readonly processingFormat: AVAudioFormat;

	readonly url: NSURL;

	constructor(); // inherited from NSObject

	constructor(o: { forReading: NSURL; commonFormat: AVAudioCommonFormat; interleaved: boolean; });

	constructor(o: { forReading: NSURL; });

	constructor(o: { forWriting: NSURL; settings: NSDictionary<string, any>; commonFormat: AVAudioCommonFormat; interleaved: boolean; });

	constructor(o: { forWriting: NSURL; settings: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, AVAudioFile.Initializers>);

	/**
	 * @since 18.0
	 */
	close(): void;

	initForReadingCommonFormatInterleavedError(fileURL: NSURL, format: AVAudioCommonFormat, interleaved: boolean, error?: interop.Reference<NSError>): this;

	initForReadingError(fileURL: NSURL, error?: interop.Reference<NSError>): this;

	initForWritingSettingsCommonFormatInterleavedError(fileURL: NSURL, settings: NSDictionary<string, any>, format: AVAudioCommonFormat, interleaved: boolean, error?: interop.Reference<NSError>): this;

	initForWritingSettingsError(fileURL: NSURL, settings: NSDictionary<string, any>, error?: interop.Reference<NSError>): this;

	readIntoBufferError(buffer: AVAudioPCMBuffer, error?: interop.Reference<NSError>): boolean;

	readIntoBufferFrameCountError(buffer: AVAudioPCMBuffer, frames: number, error?: interop.Reference<NSError>): boolean;

	writeFromBufferError(buffer: AVAudioPCMBuffer, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioFile {
	/** The initializer token objects AVAudioFile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { forReading: NSURL; commonFormat: AVAudioCommonFormat; interleaved: boolean; } | { forReading: NSURL; } | { forWriting: NSURL; settings: NSDictionary<string, any>; commonFormat: AVAudioCommonFormat; interleaved: boolean; } | { forWriting: NSURL; settings: NSDictionary<string, any>; };
}

/**
 * @since 11.0
 */
export var AVAudioFileTypeKey: string;

/**
 * @since 8.0
 */
export class AVAudioFormat extends NSObject implements NSSecureCoding {

	readonly channelCount: number;

	readonly channelLayout: AVAudioChannelLayout | null;

	readonly commonFormat: AVAudioCommonFormat;

	/**
	 * @since 9.0
	 */
	readonly formatDescription: any;

	readonly interleaved: boolean;

	/**
	 * @since 10.0
	 */
	magicCookie: NSData | null;

	readonly sampleRate: number;

	readonly settings: NSDictionary<string, any>;

	readonly standard: boolean;

	readonly streamDescription: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { standardFormatWithSampleRate: number; channelLayout: AVAudioChannelLayout; });

	constructor(o: { standardFormatWithSampleRate: number; channels: number; });

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	constructor(o: { CMAudioFormatDescription: any; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { commonFormat: AVAudioCommonFormat; sampleRate: number; channels: number; interleaved: boolean; });

	constructor(o: { commonFormat: AVAudioCommonFormat; sampleRate: number; interleaved: boolean; channelLayout: AVAudioChannelLayout; });

	/**
	 * @since 27
	 */
	constructor(o: { formatDescription: any; });

	constructor(o: { settings: NSDictionary<string, any>; });

	constructor(o: { streamDescription: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView; });

	constructor(o: { streamDescription: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView; channelLayout: AVAudioChannelLayout | null; });

	constructor(args: interop.Args<{}, AVAudioFormat.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initStandardFormatWithSampleRateChannelLayout(sampleRate: number, layout: AVAudioChannelLayout): this;

	initStandardFormatWithSampleRateChannels(sampleRate: number, channels: number): this;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	initWithCMAudioFormatDescription(formatDescription: any): this;

	initWithCoder(coder: NSCoder): this;

	initWithCommonFormatSampleRateChannelsInterleaved(format: AVAudioCommonFormat, sampleRate: number, channels: number, interleaved: boolean): this;

	initWithCommonFormatSampleRateInterleavedChannelLayout(format: AVAudioCommonFormat, sampleRate: number, interleaved: boolean, layout: AVAudioChannelLayout): this;

	/**
	 * @since 27
	 */
	initWithFormatDescription(formatDescription: any): this;

	initWithSettings(settings: NSDictionary<string, any>): this;

	initWithStreamDescription(asbd: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView): this;

	initWithStreamDescriptionChannelLayout(asbd: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, layout: AVAudioChannelLayout | null): this;
}

export namespace AVAudioFormat {
	/** The initializer token objects AVAudioFormat answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { standardFormatWithSampleRate: number; channelLayout: AVAudioChannelLayout; } | { standardFormatWithSampleRate: number; channels: number; } | { CMAudioFormatDescription: any; } | { coder: NSCoder; } | { commonFormat: AVAudioCommonFormat; sampleRate: number; channels: number; interleaved: boolean; } | { commonFormat: AVAudioCommonFormat; sampleRate: number; interleaved: boolean; channelLayout: AVAudioChannelLayout; } | { formatDescription: any; } | { settings: NSDictionary<string, any>; } | { streamDescription: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView; } | { streamDescription: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView; channelLayout: AVAudioChannelLayout | null; };
}

/**
 * @since 8.0
 */
export class AVAudioIONode extends AVAudioNode {

	readonly audioUnit: interop.Pointer | interop.Reference<any> | null;

	readonly presentationLatency: number;

	/**
	 * @since 13.0
	 */
	readonly voiceProcessingEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioIONode.Initializers>);

	/**
	 * @since 13.0
	 */
	setVoiceProcessingEnabledError(enabled: boolean, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioIONode {
	/** The initializer token objects AVAudioIONode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class AVAudioInputNode extends AVAudioIONode implements AVAudioMixing {

	/**
	 * @since 13.0
	 */
	voiceProcessingAGCEnabled: boolean;

	/**
	 * @since 13.0
	 */
	voiceProcessingBypassed: boolean;

	/**
	 * @since 13.0
	 */
	voiceProcessingInputMuted: boolean;

	/**
	 * @since 17.0
	 */
	voiceProcessingOtherAudioDuckingConfiguration: AVAudioVoiceProcessingOtherAudioDuckingConfiguration;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;

	/**
	 * @since 11.0
	 */
	setManualRenderingInputPCMFormatInputBlock(format: AVAudioFormat, block: (p1: number) => interop.Pointer | interop.Reference<AudioBufferList> | null): boolean;

	/**
	 * @since 17.0
	 */
	setMutedSpeechActivityEventListener(listenerBlock: (p1: AVAudioVoiceProcessingSpeechActivityEvent) => void | null): boolean;

	/**
	 * @since 27.0
	 */
	setRealtimeSafeManualRenderingInputPCMFormatInputBlock(format: AVAudioFormat, block: (p1: number) => interop.Pointer | interop.Reference<AudioBufferList> | null): boolean;
}

export namespace AVAudioInputNode {
	/** The initializer token objects AVAudioInputNode answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAudioMixerNode extends AVAudioNode implements AVAudioMixing {

	readonly nextAvailableInputBus: number;

	outputVolume: number;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioMixerNode.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;
}

export namespace AVAudioMixerNode {
	/** The initializer token objects AVAudioMixerNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface AVAudioMixing extends AVAudio3DMixing, AVAudioStereoMixing {

	volume: number;

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;
}
export var AVAudioMixing: {

	prototype: AVAudioMixing;
};

/**
 * @since 9.0
 */
export class AVAudioMixingDestination extends NSObject implements AVAudioMixing {

	readonly connectionPoint: AVAudioConnectionPoint;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;
}

export namespace AVAudioMixingDestination {
	/** The initializer token objects AVAudioMixingDestination answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAudioNode extends NSObject {

	/**
	 * @since 11.0
	 */
	readonly AUAudioUnit: AUAudioUnit;

	readonly engine: AVAudioEngine | null;

	readonly lastRenderTime: AVAudioTime | null;

	/**
	 * @since 11.0
	 */
	readonly latency: number;

	readonly numberOfInputs: number;

	readonly numberOfOutputs: number;

	/**
	 * @since 11.0
	 */
	readonly outputPresentationLatency: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioNode.Initializers>);

	inputFormatForBus(bus: number): AVAudioFormat;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	installTapOnBusBufferSizeFormatBlock(bus: number, bufferSize: number, format: AVAudioFormat | null, tapBlock: (p1: AVAudioPCMBuffer, p2: AVAudioTime) => void): void;

	/**
	 * @since 27.0
	 */
	installTapOnBusBufferSizeFormatErrorBlock(bus: number, bufferSize: number, format: AVAudioFormat | null, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, tapBlock: (p1: AVAudioPCMBuffer, p2: AVAudioTime) => void): boolean;

	nameForInputBus(bus: number): string | null;

	nameForOutputBus(bus: number): string | null;

	outputFormatForBus(bus: number): AVAudioFormat;

	removeTapOnBus(bus: number): void;

	reset(): void;
}

export namespace AVAudioNode {
	/** The initializer token objects AVAudioNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class AVAudioOutputNode extends AVAudioIONode {
}

export namespace AVAudioOutputNode {
	/** The initializer token objects AVAudioOutputNode answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAudioPCMBuffer extends AVAudioBuffer {

	readonly floatChannelData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | null;

	readonly frameCapacity: number;

	frameLength: number;

	readonly int16ChannelData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | null;

	readonly int32ChannelData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | null;

	readonly stride: number;

	constructor(); // inherited from NSObject

	/**
	 * @since 15.0
	 */
	constructor(o: { PCMFormat: AVAudioFormat; bufferListNoCopy: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView; deallocator: (p1: interop.Pointer | interop.Reference<AudioBufferList> | null) => void | null; });

	constructor(o: { PCMFormat: AVAudioFormat; frameCapacity: number; });

	constructor(args: interop.Args<{}, AVAudioPCMBuffer.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithPCMFormatBufferListNoCopyDeallocator(format: AVAudioFormat, bufferList: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView, deallocator: (p1: interop.Pointer | interop.Reference<AudioBufferList> | null) => void | null): this;

	initWithPCMFormatFrameCapacity(format: AVAudioFormat, frameCapacity: number): this;
}

export namespace AVAudioPCMBuffer {
	/** The initializer token objects AVAudioPCMBuffer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { PCMFormat: AVAudioFormat; bufferListNoCopy: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView; deallocator: (p1: interop.Pointer | interop.Reference<AudioBufferList> | null) => void | null; } | { PCMFormat: AVAudioFormat; frameCapacity: number; };
}

/**
 * @since 2.2
 */
export class AVAudioPlayer extends NSObject {

	/**
	 * @since 7.0
	 */
	channelAssignments: NSArray<AVAudioSessionChannelDescription> | null;

	currentTime: number;

	readonly data: NSData | null;

	delegate: AVAudioPlayerDelegate | null;

	/**
	 * @since 4.0
	 */
	readonly deviceCurrentTime: number;

	readonly duration: number;

	/**
	 * @since 5.0
	 */
	enableRate: boolean;

	/**
	 * @since 10.0
	 */
	readonly format: AVAudioFormat;

	meteringEnabled: boolean;

	readonly numberOfChannels: number;

	numberOfLoops: number;

	/**
	 * @since 4.0
	 */
	pan: number;

	readonly playing: boolean;

	/**
	 * @since 5.0
	 */
	rate: number;

	/**
	 * @since 4.0
	 */
	readonly settings: NSDictionary<string, any>;

	readonly url: NSURL | null;

	volume: number;

	constructor(); // inherited from NSObject

	constructor(o: { contentsOfURL: NSURL; });

	/**
	 * @since 7.0
	 */
	constructor(o: { contentsOfURL: NSURL; fileTypeHint: string | null; });

	constructor(o: { data: NSData; });

	/**
	 * @since 7.0
	 */
	constructor(o: { data: NSData; fileTypeHint: string | null; });

	constructor(args: interop.Args<{}, AVAudioPlayer.Initializers>);

	averagePowerForChannel(channelNumber: number): number;

	initWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	/**
	 * @since 7.0
	 */
	initWithContentsOfURLFileTypeHintError(url: NSURL, utiString: string | null, error?: interop.Reference<NSError>): this;

	initWithDataError(data: NSData, error?: interop.Reference<NSError>): this;

	/**
	 * @since 7.0
	 */
	initWithDataFileTypeHintError(data: NSData, utiString: string | null, error?: interop.Reference<NSError>): this;

	pause(): void;

	peakPowerForChannel(channelNumber: number): number;

	play(): boolean;

	/**
	 * @since 4.0
	 */
	playAtTime(time: number): boolean;

	prepareToPlay(): boolean;

	/**
	 * @since 10.0
	 */
	setVolumeFadeDuration(volume: number, duration: number): void;

	stop(): void;

	updateMeters(): void;
}

export namespace AVAudioPlayer {
	/** The initializer token objects AVAudioPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; fileTypeHint: string | null; } | { data: NSData; } | { data: NSData; fileTypeHint: string | null; };
}

export interface AVAudioPlayerDelegate extends NSObjectProtocol {

	/**
	 * @since 2.2
	 * @deprecated 8.0
	 */
	audioPlayerBeginInterruption?(player: AVAudioPlayer): void;

	audioPlayerDecodeErrorDidOccurError?(player: AVAudioPlayer, error: NSError | null): void;

	audioPlayerDidFinishPlayingSuccessfully?(player: AVAudioPlayer, flag: boolean): void;

	/**
	 * @since 2.2
	 * @deprecated 6.0
	 */
	audioPlayerEndInterruption?(player: AVAudioPlayer): void;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	audioPlayerEndInterruptionWithFlags?(player: AVAudioPlayer, flags: number): void;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	audioPlayerEndInterruptionWithOptions?(player: AVAudioPlayer, flags: number): void;
}
export var AVAudioPlayerDelegate: {

	prototype: AVAudioPlayerDelegate;
};

/**
 * @since 8.0
 */
export class AVAudioPlayerNode extends AVAudioNode implements AVAudioMixing {

	readonly playing: boolean;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioPlayerNode.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;

	nodeTimeForPlayerTime(playerTime: AVAudioTime): AVAudioTime | null;

	pause(): void;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	play(): void;

	/**
	 * @since 27.0
	 */
	playAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	playAtTime(when: AVAudioTime | null): void;

	/**
	 * @since 27.0
	 */
	playAtTimeError(when: AVAudioTime | null, error?: interop.Reference<NSError>): boolean;

	playerTimeForNodeTime(nodeTime: AVAudioTime): AVAudioTime | null;

	prepareWithFrameCount(frameCount: number): void;

	/**
	 * @since 11.0
	 */
	scheduleBufferAtTimeOptionsCompletionCallbackTypeCompletionHandler(buffer: AVAudioPCMBuffer, when: AVAudioTime | null, options: AVAudioPlayerNodeBufferOptions, callbackType: AVAudioPlayerNodeCompletionCallbackType, completionHandler: (p1: AVAudioPlayerNodeCompletionCallbackType) => void | null): void;

	scheduleBufferAtTimeOptionsCompletionHandler(buffer: AVAudioPCMBuffer, when: AVAudioTime | null, options: AVAudioPlayerNodeBufferOptions, completionHandler: () => void | null): void;

	/**
	 * @since 11.0
	 */
	scheduleBufferCompletionCallbackTypeCompletionHandler(buffer: AVAudioPCMBuffer, callbackType: AVAudioPlayerNodeCompletionCallbackType, completionHandler: (p1: AVAudioPlayerNodeCompletionCallbackType) => void | null): void;

	scheduleBufferCompletionHandler(buffer: AVAudioPCMBuffer, completionHandler: () => void | null): void;

	/**
	 * @since 11.0
	 */
	scheduleFileAtTimeCompletionCallbackTypeCompletionHandler(file: AVAudioFile, when: AVAudioTime | null, callbackType: AVAudioPlayerNodeCompletionCallbackType, completionHandler: (p1: AVAudioPlayerNodeCompletionCallbackType) => void | null): void;

	scheduleFileAtTimeCompletionHandler(file: AVAudioFile, when: AVAudioTime | null, completionHandler: () => void | null): void;

	/**
	 * @since 11.0
	 */
	scheduleSegmentStartingFrameFrameCountAtTimeCompletionCallbackTypeCompletionHandler(file: AVAudioFile, startFrame: number, numberFrames: number, when: AVAudioTime | null, callbackType: AVAudioPlayerNodeCompletionCallbackType, completionHandler: (p1: AVAudioPlayerNodeCompletionCallbackType) => void | null): void;

	scheduleSegmentStartingFrameFrameCountAtTimeCompletionHandler(file: AVAudioFile, startFrame: number, numberFrames: number, when: AVAudioTime | null, completionHandler: () => void | null): void;

	stop(): void;
}

export namespace AVAudioPlayerNode {
	/** The initializer token objects AVAudioPlayerNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVAudioPlayerNodeBufferOptions {

	Loops = 1,

	Interrupts = 2,

	InterruptsAtLoop = 4
}

export const enum AVAudioPlayerNodeCompletionCallbackType {

	DataConsumed = 0,

	DataRendered = 1,

	DataPlayedBack = 2
}

export const enum AVAudioQuality {

	Min = 0,

	Low = 32,

	Medium = 64,

	High = 96,

	Max = 127
}

/**
 * @since 3.0
 */
export class AVAudioRecorder extends NSObject {

	/**
	 * @since 7.0
	 */
	channelAssignments: NSArray<AVAudioSessionChannelDescription> | null;

	readonly currentTime: number;

	delegate: AVAudioRecorderDelegate | null;

	/**
	 * @since 6.0
	 */
	readonly deviceCurrentTime: number;

	/**
	 * @since 10.0
	 */
	readonly format: AVAudioFormat;

	meteringEnabled: boolean;

	readonly recording: boolean;

	readonly settings: NSDictionary<string, any>;

	readonly url: NSURL;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { URL: NSURL; format: AVAudioFormat; });

	constructor(o: { URL: NSURL; settings: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, AVAudioRecorder.Initializers>);

	averagePowerForChannel(channelNumber: number): number;

	deleteRecording(): boolean;

	/**
	 * @since 10.0
	 */
	initWithURLFormatError(url: NSURL, format: AVAudioFormat, error?: interop.Reference<NSError>): this;

	initWithURLSettingsError(url: NSURL, settings: NSDictionary<string, any>, error?: interop.Reference<NSError>): this;

	pause(): void;

	peakPowerForChannel(channelNumber: number): number;

	prepareToRecord(): boolean;

	record(): boolean;

	/**
	 * @since 6.0
	 */
	recordAtTime(time: number): boolean;

	/**
	 * @since 6.0
	 */
	recordAtTimeForDuration(time: number, duration: number): boolean;

	recordForDuration(duration: number): boolean;

	stop(): void;

	updateMeters(): void;
}

export namespace AVAudioRecorder {
	/** The initializer token objects AVAudioRecorder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { URL: NSURL; format: AVAudioFormat; } | { URL: NSURL; settings: NSDictionary<string, any>; };
}

/**
 * @since 3.0
 */
export interface AVAudioRecorderDelegate extends NSObjectProtocol {

	/**
	 * @since 2.2
	 * @deprecated 8.0
	 */
	audioRecorderBeginInterruption?(recorder: AVAudioRecorder): void;

	audioRecorderDidFinishRecordingSuccessfully?(recorder: AVAudioRecorder, flag: boolean): void;

	audioRecorderEncodeErrorDidOccurError?(recorder: AVAudioRecorder, error: NSError | null): void;

	/**
	 * @since 2.2
	 * @deprecated 6.0
	 */
	audioRecorderEndInterruption?(recorder: AVAudioRecorder): void;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	audioRecorderEndInterruptionWithFlags?(recorder: AVAudioRecorder, flags: number): void;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	audioRecorderEndInterruptionWithOptions?(recorder: AVAudioRecorder, flags: number): void;
}
export var AVAudioRecorderDelegate: {

	prototype: AVAudioRecorderDelegate;
};

export const enum AVAudioRoutingArbitrationCategory {

	Playback = 0,

	PlayAndRecord = 1,

	PlayAndRecordVoice = 2
}

/**
 * @since 9.0
 */
export class AVAudioSequencer extends NSObject {

	currentPositionInBeats: number;

	currentPositionInSeconds: number;

	readonly playing: boolean;

	rate: number;

	readonly tempoTrack: AVMusicTrack;

	readonly tracks: NSArray<AVMusicTrack>;

	readonly userInfo: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(o: { audioEngine: AVAudioEngine; });

	constructor(args: interop.Args<{}, AVAudioSequencer.Initializers>);

	beatsForHostTimeError(inHostTime: number, error?: interop.Reference<NSError>): number;

	beatsForSeconds(seconds: number): number;

	/**
	 * @since 16.0
	 */
	createAndAppendTrack(): AVMusicTrack;

	dataWithSMPTEResolutionError(SMPTEResolution: number, error?: interop.Reference<NSError>): NSData;

	hostTimeForBeatsError(inBeats: number, error?: interop.Reference<NSError>): number;

	initWithAudioEngine(engine: AVAudioEngine): this;

	loadFromDataOptionsError(data: NSData, options: AVMusicSequenceLoadOptions, error?: interop.Reference<NSError>): boolean;

	loadFromURLOptionsError(fileURL: NSURL, options: AVMusicSequenceLoadOptions, error?: interop.Reference<NSError>): boolean;

	prepareToPlay(): void;

	/**
	 * @since 16.0
	 */
	removeTrack(track: AVMusicTrack): boolean;

	/**
	 * @since 16.0
	 */
	reverseEvents(): void;

	secondsForBeats(beats: number): number;

	/**
	 * @since 16.0
	 */
	setUserCallback(userCallback: (p1: AVMusicTrack, p2: NSData, p3: number) => void | null): void;

	startAndReturnError(error?: interop.Reference<NSError>): boolean;

	stop(): void;

	writeToURLSMPTEResolutionReplaceExistingError(fileURL: NSURL, resolution: number, replace: boolean, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioSequencer {
	/** The initializer token objects AVAudioSequencer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioEngine: AVAudioEngine; };
}

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyAlbum: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyApproximateDurationInSeconds: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyArtist: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyChannelLayout: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyComments: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyComposer: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyCopyright: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyEncodingApplication: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyGenre: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyISRC: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyKeySignature: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyLyricist: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyNominalBitRate: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyRecordedDate: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeySourceBitDepth: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeySourceEncoder: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeySubTitle: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyTempo: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyTimeSignature: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyTitle: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyTrackNumber: string;

/**
 * @since 16.0
 */
export var AVAudioSequencerInfoDictionaryKeyYear: string;

/**
 * @since 3.0
 */
export class AVAudioSession extends NSObject {

	/**
	 * @since 3.0
	 */
	static sharedInstance(): AVAudioSession;

	/**
	 * @since 6.0
	 */
	readonly IOBufferDuration: number;

	/**
	 * @since 13.0
	 */
	readonly allowHapticsAndSystemSoundsDuringRecording: boolean;

	/**
	 * @since 9.0
	 */
	readonly availableCategories: NSArray<string>;

	/**
	 * @since 7.0
	 */
	readonly availableInputs: NSArray<AVAudioSessionPortDescription> | null;

	/**
	 * @since 9.0
	 */
	readonly availableModes: NSArray<string>;

	/**
	 * @since 3.0
	 */
	readonly category: string;

	/**
	 * @since 6.0
	 */
	readonly categoryOptions: AVAudioSessionCategoryOptions;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	readonly currentHardwareInputNumberOfChannels: number;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	readonly currentHardwareOutputNumberOfChannels: number;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	readonly currentHardwareSampleRate: number;

	/**
	 * @since 6.0
	 */
	readonly currentRoute: AVAudioSessionRouteDescription;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	delegate: AVAudioSessionDelegate | null;

	/**
	 * @since 6.0
	 */
	readonly inputAvailable: boolean;

	/**
	 * @since 6.0
	 */
	readonly inputDataSource: AVAudioSessionDataSourceDescription | null;

	/**
	 * @since 6.0
	 */
	readonly inputDataSources: NSArray<AVAudioSessionDataSourceDescription> | null;

	/**
	 * @since 6.0
	 */
	readonly inputGain: number;

	/**
	 * @since 6.0
	 */
	readonly inputGainSettable: boolean;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	readonly inputIsAvailable: boolean;

	/**
	 * @since 6.0
	 */
	readonly inputLatency: number;

	/**
	 * @since 6.0
	 */
	readonly inputNumberOfChannels: number;

	/**
	 * @since 14.0
	 */
	readonly inputOrientation: AVAudioStereoOrientation;

	/**
	 * @since 18.2
	 */
	readonly isEchoCancelledInputAvailable: boolean;

	/**
	 * @since 18.2
	 */
	readonly isEchoCancelledInputEnabled: boolean;

	/**
	 * @since 18.2
	 */
	readonly isMicrophoneInjectionAvailable: boolean;

	/**
	 * @since 7.0
	 */
	readonly maximumInputNumberOfChannels: number;

	/**
	 * @since 7.0
	 */
	readonly maximumOutputNumberOfChannels: number;

	/**
	 * @since 5.0
	 */
	readonly mode: string;

	/**
	 * @since 6.0
	 */
	readonly otherAudioPlaying: boolean;

	/**
	 * @since 6.0
	 */
	readonly outputDataSource: AVAudioSessionDataSourceDescription | null;

	/**
	 * @since 6.0
	 */
	readonly outputDataSources: NSArray<AVAudioSessionDataSourceDescription> | null;

	/**
	 * @since 6.0
	 */
	readonly outputLatency: number;

	/**
	 * @since 26.0
	 */
	readonly outputMuted: boolean;

	/**
	 * @since 6.0
	 */
	readonly outputNumberOfChannels: number;

	/**
	 * @since 6.0
	 */
	readonly outputVolume: number;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	readonly preferredHardwareSampleRate: number;

	/**
	 * @since 3.0
	 */
	readonly preferredIOBufferDuration: number;

	/**
	 * @since 7.0
	 */
	readonly preferredInput: AVAudioSessionPortDescription | null;

	/**
	 * @since 7.0
	 */
	readonly preferredInputNumberOfChannels: number;

	/**
	 * @since 14.0
	 */
	readonly preferredInputOrientation: AVAudioStereoOrientation;

	/**
	 * @since 18.2
	 */
	readonly preferredMicrophoneInjectionMode: AVAudioSessionMicrophoneInjectionMode;

	/**
	 * @since 7.0
	 */
	readonly preferredOutputNumberOfChannels: number;

	/**
	 * @since 6.0
	 */
	readonly preferredSampleRate: number;

	/**
	 * @since 18.2
	 */
	readonly prefersEchoCancelledInput: boolean;

	/**
	 * @since 17.0
	 */
	readonly prefersInterruptionOnRouteDisconnect: boolean;

	/**
	 * @since 14.5
	 */
	readonly prefersNoInterruptionsFromSystemAlerts: boolean;

	/**
	 * @since 13.0
	 */
	readonly promptStyle: AVAudioSessionPromptStyle;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly recordPermission: AVAudioSessionRecordPermission;

	/**
	 * @since 17.2
	 */
	readonly renderingMode: AVAudioSessionRenderingMode;

	/**
	 * @since 11.0
	 */
	readonly routeSharingPolicy: AVAudioSessionRouteSharingPolicy;

	/**
	 * @since 6.0
	 */
	readonly sampleRate: number;

	/**
	 * @since 8.0
	 */
	readonly secondaryAudioShouldBeSilencedHint: boolean;

	/**
	 * @since 17.2
	 */
	readonly supportedOutputChannelLayouts: NSArray<AVAudioChannelLayout>;

	/**
	 * @since 15.0
	 */
	readonly supportsMultichannelContent: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSession.Initializers>);

	/**
	 * @since 27.0
	 */
	activateWithOptionsCompletionHandler(options: AVAudioSessionActivationOptions, handler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 27.0
	 */
	deactivateWithOptionsCompletionHandler(options: AVAudioSessionDeactivationOptions, handler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 6.0
	 */
	overrideOutputAudioPortError(portOverride: AVAudioSessionPortOverride, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 * @deprecated 17.0
	 */
	requestRecordPermission(response: (p1: boolean) => void): void;

	/**
	 * @since 3.0
	 */
	setActiveError(active: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	setActiveWithFlagsError(active: boolean, flags: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setActiveWithOptionsError(active: boolean, options: AVAudioSessionSetActiveOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 10.0
	 */
	setAggregatedIOPreferenceError(inIOType: AVAudioSessionIOType, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	setAllowHapticsAndSystemSoundsDuringRecordingError(inValue: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 3.0
	 */
	setCategoryError(category: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 10.0
	 */
	setCategoryModeOptionsError(category: string, mode: string, options: AVAudioSessionCategoryOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 11.0
	 */
	setCategoryModeRouteSharingPolicyOptionsError(category: string, mode: string, policy: AVAudioSessionRouteSharingPolicy, options: AVAudioSessionCategoryOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setCategoryWithOptionsError(category: string, options: AVAudioSessionCategoryOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setInputDataSourceError(dataSource: AVAudioSessionDataSourceDescription | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setInputGainError(gain: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	setModeError(mode: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setOutputDataSourceError(dataSource: AVAudioSessionDataSourceDescription | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 26.0
	 */
	setOutputMutedError(muted: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 3.0
	 * @deprecated 6.0
	 */
	setPreferredHardwareSampleRateError(sampleRate: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 3.0
	 */
	setPreferredIOBufferDurationError(duration: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	setPreferredInputError(inPort: AVAudioSessionPortDescription | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	setPreferredInputNumberOfChannelsError(count: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 */
	setPreferredInputOrientationError(orientation: AVAudioStereoOrientation, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 18.2
	 */
	setPreferredMicrophoneInjectionModeError(inValue: AVAudioSessionMicrophoneInjectionMode, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	setPreferredOutputNumberOfChannelsError(count: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	setPreferredSampleRateError(sampleRate: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 18.2
	 */
	setPrefersEchoCancelledInputError(value: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 17.0
	 */
	setPrefersInterruptionOnRouteDisconnectError(inValue: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.5
	 */
	setPrefersNoInterruptionsFromSystemAlertsError(inValue: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	setSupportsMultichannelContentError(inValue: boolean, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioSession {
	/** The initializer token objects AVAudioSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVAudioSessionActivationOptions {

	None = 0
}

/**
 * @since 26.0
 */
export var AVAudioSessionAvailableInputsChangeNotification: string;

/**
 * @since 26.0
 */
export class AVAudioSessionCapability extends NSObject {

	readonly enabled: boolean;

	readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionCapability.Initializers>);
}

export namespace AVAudioSessionCapability {
	/** The initializer token objects AVAudioSessionCapability answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export var AVAudioSessionCategoryAmbient: string;

/**
 * @since 3.0
 * @deprecated 10.0
 */
export var AVAudioSessionCategoryAudioProcessing: string;

/**
 * @since 6.0
 */
export var AVAudioSessionCategoryMultiRoute: string;

export const enum AVAudioSessionCategoryOptions {

	MixWithOthers = 1,

	DuckOthers = 2,

	AllowBluetooth = 4,

	AllowBluetoothHFP = 4,

	DefaultToSpeaker = 8,

	InterruptSpokenAudioAndMixWithOthers = 17,

	AllowBluetoothA2DP = 32,

	AllowAirPlay = 64,

	OverrideMutedMicrophoneInterruption = 128,

	FarFieldInput = 262144,

	BluetoothHighQualityRecording = 524288
}

/**
 * @since 3.0
 */
export var AVAudioSessionCategoryPlayAndRecord: string;

/**
 * @since 3.0
 */
export var AVAudioSessionCategoryPlayback: string;

/**
 * @since 3.0
 */
export var AVAudioSessionCategoryRecord: string;

/**
 * @since 3.0
 */
export var AVAudioSessionCategorySoloAmbient: string;

/**
 * @since 6.0
 */
export class AVAudioSessionChannelDescription extends NSObject {

	/**
	 * @since 6.0
	 */
	readonly channelLabel: number;

	/**
	 * @since 6.0
	 */
	readonly channelName: string;

	/**
	 * @since 6.0
	 */
	readonly channelNumber: number;

	/**
	 * @since 6.0
	 */
	readonly owningPortUID: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionChannelDescription.Initializers>);
}

export namespace AVAudioSessionChannelDescription {
	/** The initializer token objects AVAudioSessionChannelDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class AVAudioSessionDataSourceDescription extends NSObject {

	/**
	 * @since 6.0
	 */
	readonly dataSourceID: number;

	/**
	 * @since 6.0
	 */
	readonly dataSourceName: string;

	/**
	 * @since 7.0
	 */
	readonly location: string | null;

	/**
	 * @since 7.0
	 */
	readonly orientation: string | null;

	/**
	 * @since 7.0
	 */
	readonly preferredPolarPattern: string | null;

	/**
	 * @since 7.0
	 */
	readonly selectedPolarPattern: string | null;

	/**
	 * @since 7.0
	 */
	readonly supportedPolarPatterns: NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionDataSourceDescription.Initializers>);

	/**
	 * @since 7.0
	 */
	setPreferredPolarPatternError(pattern: string | null, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioSessionDataSourceDescription {
	/** The initializer token objects AVAudioSessionDataSourceDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export class AVAudioSessionDeactivationContext extends NSObject {

	readonly interruptionContext: AVAudioSessionInterruptionContext | null;

	readonly source: AVAudioSessionDeactivationSource;
}

export namespace AVAudioSessionDeactivationContext {
	/** The initializer token objects AVAudioSessionDeactivationContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVAudioSessionDeactivationContextKey: string;

export const enum AVAudioSessionDeactivationOptions {

	None = 0,

	NotifyOthersOnDeactivation = 1
}

/**
 * @since 27.0
 */
export const enum AVAudioSessionDeactivationSource {

	App = 1,

	System = 2
}

/**
 * @since 3.0
 * @deprecated 6.0
 */
export interface AVAudioSessionDelegate extends NSObjectProtocol {

	beginInterruption?(): void;

	endInterruption?(): void;

	/**
	 * @since 4.0
	 */
	endInterruptionWithFlags?(flags: number): void;

	inputIsAvailableChanged?(isInputAvailable: boolean): void;
}
export var AVAudioSessionDelegate: {

	prototype: AVAudioSessionDelegate;
};

/**
 * @since 27.0
 */
export var AVAudioSessionDidBecomeActiveNotification: string;

/**
 * @since 27.0
 */
export var AVAudioSessionDidBecomeInactiveNotification: string;

export const enum AVAudioSessionIOType {

	NotSpecified = 0,

	Aggregated = 1
}

/**
 * @since 27.0
 */
export class AVAudioSessionInterruptionContext extends NSObject {

	readonly reason: AVAudioSessionInterruptionReason;
}

export namespace AVAudioSessionInterruptionContext {
	/** The initializer token objects AVAudioSessionInterruptionContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const AVAudioSessionInterruptionFlags_ShouldResume: number;

/**
 * @since 6.0
 */
export var AVAudioSessionInterruptionNotification: string;

/**
 * @since 6.0
 */
export var AVAudioSessionInterruptionOptionKey: string;

/**
 * @since 6.0
 * @deprecated 27.0
 */
export const enum AVAudioSessionInterruptionOptions {

	ShouldResume = 1
}

export const enum AVAudioSessionInterruptionReason {

	Default = 0,

	AppWasSuspended = 1,

	BuiltInMicMuted = 2,

	RouteDisconnected = 4
}

/**
 * @since 14.5
 */
export var AVAudioSessionInterruptionReasonKey: string;

/**
 * @since 6.0
 * @deprecated 27.0
 */
export const enum AVAudioSessionInterruptionType {

	Began = 1,

	Ended = 0
}

/**
 * @since 6.0
 */
export var AVAudioSessionInterruptionTypeKey: string;

/**
 * @since 10.3
 * @deprecated 14.5
 */
export var AVAudioSessionInterruptionWasSuspendedKey: string;

/**
 * @since 7.0
 */
export var AVAudioSessionLocationLower: string;

/**
 * @since 7.0
 */
export var AVAudioSessionLocationUpper: string;

/**
 * @since 7.0
 */
export var AVAudioSessionMediaServicesWereLostNotification: string;

/**
 * @since 6.0
 */
export var AVAudioSessionMediaServicesWereResetNotification: string;

/**
 * @since 18.2
 */
export var AVAudioSessionMicrophoneInjectionCapabilitiesChangeNotification: string;

/**
 * @since 18.2
 */
export var AVAudioSessionMicrophoneInjectionIsAvailableKey: string;

export const enum AVAudioSessionMicrophoneInjectionMode {

	None = 0,

	SpokenAudio = 1
}

/**
 * @since 5.0
 */
export var AVAudioSessionModeDefault: string;

/**
 * @since 26.2
 */
export var AVAudioSessionModeDualRoute: string;

/**
 * @since 5.0
 */
export var AVAudioSessionModeGameChat: string;

/**
 * @since 5.0
 */
export var AVAudioSessionModeMeasurement: string;

/**
 * @since 6.0
 */
export var AVAudioSessionModeMoviePlayback: string;

/**
 * @since 26.0
 */
export var AVAudioSessionModeShortFormVideo: string;

/**
 * @since 9.0
 */
export var AVAudioSessionModeSpokenAudio: string;

/**
 * @since 7.0
 */
export var AVAudioSessionModeVideoChat: string;

/**
 * @since 5.0
 */
export var AVAudioSessionModeVideoRecording: string;

/**
 * @since 5.0
 */
export var AVAudioSessionModeVoiceChat: string;

/**
 * @since 12.0
 */
export var AVAudioSessionModeVoicePrompt: string;

/**
 * @since 26.0
 */
export var AVAudioSessionMuteStateKey: string;

/**
 * @since 7.0
 */
export var AVAudioSessionOrientationBack: string;

/**
 * @since 7.0
 */
export var AVAudioSessionOrientationBottom: string;

/**
 * @since 7.0
 */
export var AVAudioSessionOrientationFront: string;

/**
 * @since 8.0
 */
export var AVAudioSessionOrientationLeft: string;

/**
 * @since 8.0
 */
export var AVAudioSessionOrientationRight: string;

/**
 * @since 7.0
 */
export var AVAudioSessionOrientationTop: string;

/**
 * @since 26.0
 */
export var AVAudioSessionOutputMuteStateChangeNotification: string;

/**
 * @since 7.0
 */
export var AVAudioSessionPolarPatternCardioid: string;

/**
 * @since 7.0
 */
export var AVAudioSessionPolarPatternOmnidirectional: string;

/**
 * @since 14.0
 */
export var AVAudioSessionPolarPatternStereo: string;

/**
 * @since 7.0
 */
export var AVAudioSessionPolarPatternSubcardioid: string;

/**
 * @since 14.0
 */
export var AVAudioSessionPortAVB: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortAirPlay: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortBluetoothA2DP: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortBluetoothHFP: string;

/**
 * @since 7.0
 */
export var AVAudioSessionPortBluetoothLE: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortBuiltInMic: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortBuiltInReceiver: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortBuiltInSpeaker: string;

/**
 * @since 7.0
 */
export var AVAudioSessionPortCarAudio: string;

/**
 * @since 17.0
 */
export var AVAudioSessionPortContinuityMicrophone: string;

/**
 * @since 6.0
 */
export class AVAudioSessionPortDescription extends NSObject {

	/**
	 * @since 6.0
	 */
	readonly UID: string;

	/**
	 * @since 26.0
	 */
	readonly bluetoothMicrophoneExtension: AVAudioSessionPortExtensionBluetoothMicrophone | null;

	/**
	 * @since 6.0
	 */
	readonly channels: NSArray<AVAudioSessionChannelDescription> | null;

	/**
	 * @since 7.0
	 */
	readonly dataSources: NSArray<AVAudioSessionDataSourceDescription> | null;

	/**
	 * @since 10.0
	 */
	readonly hasHardwareVoiceCallProcessing: boolean;

	/**
	 * @since 6.0
	 */
	readonly portName: string;

	/**
	 * @since 6.0
	 */
	readonly portType: string;

	/**
	 * @since 7.0
	 */
	readonly preferredDataSource: AVAudioSessionDataSourceDescription | null;

	/**
	 * @since 7.0
	 */
	readonly selectedDataSource: AVAudioSessionDataSourceDescription | null;

	/**
	 * @since 15.0
	 */
	readonly spatialAudioEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionPortDescription.Initializers>);

	/**
	 * @since 7.0
	 */
	setPreferredDataSourceError(dataSource: AVAudioSessionDataSourceDescription | null, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioSessionPortDescription {
	/** The initializer token objects AVAudioSessionPortDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var AVAudioSessionPortDisplayPort: string;

/**
 * @since 26.0
 */
export class AVAudioSessionPortExtensionBluetoothMicrophone extends NSObject {

	readonly farFieldCapture: AVAudioSessionCapability;

	readonly highQualityRecording: AVAudioSessionCapability;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionPortExtensionBluetoothMicrophone.Initializers>);
}

export namespace AVAudioSessionPortExtensionBluetoothMicrophone {
	/** The initializer token objects AVAudioSessionPortExtensionBluetoothMicrophone answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var AVAudioSessionPortFireWire: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortHDMI: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortHeadphones: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortHeadsetMic: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortLineIn: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortLineOut: string;

/**
 * @since 27.0
 */
export var AVAudioSessionPortMediaDeviceExtension: string;

export const enum AVAudioSessionPortOverride {

	None = 0,

	Speaker = 1936747378
}

/**
 * @since 14.0
 */
export var AVAudioSessionPortPCI: string;

/**
 * @since 14.0
 */
export var AVAudioSessionPortThunderbolt: string;

/**
 * @since 6.0
 */
export var AVAudioSessionPortUSBAudio: string;

/**
 * @since 14.0
 */
export var AVAudioSessionPortVirtual: string;

export const enum AVAudioSessionPromptStyle {

	None = 1852796517,

	Short = 1936224884,

	Normal = 1852992876
}

export const enum AVAudioSessionRecordPermission {

	Undetermined = 1970168948,

	Denied = 1684369017,

	Granted = 1735552628
}

/**
 * @since 17.2
 */
export var AVAudioSessionRenderingCapabilitiesChangeNotification: string;

export const enum AVAudioSessionRenderingMode {

	NotApplicable = 0,

	MonoStereo = 1,

	Surround = 2,

	SpatialAudio = 3,

	DolbyAudio = 4,

	DolbyAtmos = 5
}

/**
 * @since 17.2
 */
export var AVAudioSessionRenderingModeChangeNotification: string;

/**
 * @since 17.2
 */
export var AVAudioSessionRenderingModeNewRenderingModeKey: string;

/**
 * @since 27.0
 */
export class AVAudioSessionResumptionContext extends NSObject {

	readonly recommendation: AVAudioSessionResumptionRecommendation;
}

export namespace AVAudioSessionResumptionContext {
	/** The initializer token objects AVAudioSessionResumptionContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVAudioSessionResumptionContextKey: string;

/**
 * @since 27.0
 */
export const enum AVAudioSessionResumptionRecommendation {

	ShouldNotResume = 0,

	ShouldResume = 1
}

/**
 * @since 27.0
 */
export var AVAudioSessionResumptionRecommendationNotification: string;

/**
 * @since 6.0
 */
export var AVAudioSessionRouteChangeNotification: string;

/**
 * @since 6.0
 */
export var AVAudioSessionRouteChangePreviousRouteKey: string;

export const enum AVAudioSessionRouteChangeReason {

	Unknown = 0,

	NewDeviceAvailable = 1,

	OldDeviceUnavailable = 2,

	CategoryChange = 3,

	Override = 4,

	WakeFromSleep = 6,

	NoSuitableRouteForCategory = 7,

	RouteConfigurationChange = 8
}

/**
 * @since 6.0
 */
export var AVAudioSessionRouteChangeReasonKey: string;

/**
 * @since 6.0
 */
export class AVAudioSessionRouteDescription extends NSObject {

	/**
	 * @since 6.0
	 */
	readonly inputs: NSArray<AVAudioSessionPortDescription>;

	/**
	 * @since 6.0
	 */
	readonly outputs: NSArray<AVAudioSessionPortDescription>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioSessionRouteDescription.Initializers>);
}

export namespace AVAudioSessionRouteDescription {
	/** The initializer token objects AVAudioSessionRouteDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVAudioSessionRouteSharingPolicy {

	Default = 0,

	LongFormAudio = 1,

	LongForm = 1,

	Independent = 2,

	LongFormVideo = 3
}

export const AVAudioSessionSetActiveFlags_NotifyOthersOnDeactivation: number;

export const enum AVAudioSessionSetActiveOptions {

	NotifyOthersOnDeactivation = 1
}

/**
 * @since 8.0
 */
export var AVAudioSessionSilenceSecondaryAudioHintNotification: string;

export const enum AVAudioSessionSilenceSecondaryAudioHintType {

	Begin = 1,

	End = 0
}

/**
 * @since 8.0
 */
export var AVAudioSessionSilenceSecondaryAudioHintTypeKey: string;

/**
 * @since 15.0
 */
export var AVAudioSessionSpatialAudioEnabledKey: string;

/**
 * @since 15.0
 */
export var AVAudioSessionSpatialPlaybackCapabilitiesChangedNotification: string;

/**
 * @since 26.0
 */
export var AVAudioSessionUserIntentToUnmuteOutputNotification: string;

/**
 * @since 13.0
 */
export class AVAudioSinkNode extends AVAudioNode {

	/**
	 * @since 27.0
	 */
	constructor(o: { realtimeSafeReceiverBlock: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	constructor(o: { receiverBlock: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	constructor(args: interop.Args<{}, AVAudioSinkNode.Initializers>);

	/**
	 * @since 27.0
	 */
	initWithRealtimeSafeReceiverBlock(block: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;

	initWithReceiverBlock(block: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;
}

export namespace AVAudioSinkNode {
	/** The initializer token objects AVAudioSinkNode answers to, for [interop.initializer.args]. */
	type Initializers = { realtimeSafeReceiverBlock: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; } | { receiverBlock: (p1: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p2: number, p3: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; };
}

/**
 * @since 13.0
 */
export class AVAudioSourceNode extends AVAudioNode implements AVAudioMixing {

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	/**
	 * @since 27.0
	 */
	constructor(o: { format: AVAudioFormat; realtimeSafeRenderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	constructor(o: { format: AVAudioFormat; renderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	/**
	 * @since 27.0
	 */
	constructor(o: { realtimeSafeRenderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	constructor(o: { renderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; });

	constructor(args: interop.Args<{}, AVAudioSourceNode.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;

	/**
	 * @since 27.0
	 */
	initWithFormatRealtimeSafeRenderBlock(format: AVAudioFormat, block: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;

	initWithFormatRenderBlock(format: AVAudioFormat, block: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;

	/**
	 * @since 27.0
	 */
	initWithRealtimeSafeRenderBlock(block: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;

	initWithRenderBlock(block: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number): this;
}

export namespace AVAudioSourceNode {
	/** The initializer token objects AVAudioSourceNode answers to, for [interop.initializer.args]. */
	type Initializers = { format: AVAudioFormat; realtimeSafeRenderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; } | { format: AVAudioFormat; renderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; } | { realtimeSafeRenderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; } | { renderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number; };
}

/**
 * @since 8.0
 */
export interface AVAudioStereoMixing extends NSObjectProtocol {

	pan: number;
}
export var AVAudioStereoMixing: {

	prototype: AVAudioStereoMixing;
};

export const enum AVAudioStereoOrientation {

	None = 0,

	Portrait = 1,

	PortraitUpsideDown = 2,

	LandscapeRight = 3,

	LandscapeLeft = 4
}

/**
 * @since 8.0
 */
export class AVAudioTime extends NSObject {

	static hostTimeForSeconds(seconds: number): number;

	static secondsForHostTime(hostTime: number): number;

	static timeWithAudioTimeStampSampleRate(ts: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, sampleRate: number): AVAudioTime;

	static timeWithHostTime(hostTime: number): AVAudioTime;

	static timeWithHostTimeSampleTimeAtRate(hostTime: number, sampleTime: number, sampleRate: number): AVAudioTime;

	static timeWithSampleTimeAtRate(sampleTime: number, sampleRate: number): AVAudioTime;

	readonly audioTimeStamp: AudioTimeStamp;

	readonly hostTime: number;

	readonly hostTimeValid: boolean;

	readonly sampleRate: number;

	readonly sampleTime: number;

	readonly sampleTimeValid: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { audioTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView; sampleRate: number; });

	constructor(o: { hostTime: number; });

	constructor(o: { hostTime: number; sampleTime: number; atRate: number; });

	constructor(o: { sampleTime: number; atRate: number; });

	constructor(args: interop.Args<{}, AVAudioTime.Initializers>);

	extrapolateTimeFromAnchor(anchorTime: AVAudioTime): AVAudioTime | null;

	initWithAudioTimeStampSampleRate(ts: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView, sampleRate: number): this;

	initWithHostTime(hostTime: number): this;

	initWithHostTimeSampleTimeAtRate(hostTime: number, sampleTime: number, sampleRate: number): this;

	initWithSampleTimeAtRate(sampleTime: number, sampleRate: number): this;
}

export namespace AVAudioTime {
	/** The initializer token objects AVAudioTime answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioTimeStamp: interop.Pointer | interop.Reference<AudioTimeStamp> | ArrayBufferLike | ArrayBufferView; sampleRate: number; } | { hostTime: number; } | { hostTime: number; sampleTime: number; atRate: number; } | { sampleTime: number; atRate: number; };
}

/**
 * @since 8.0
 */
export class AVAudioUnit extends AVAudioNode {

	/**
	 * @since 9.0
	 */
	static instantiateWithComponentDescriptionOptionsCompletionHandler(audioComponentDescription: AudioComponentDescription, options: AudioComponentInstantiationOptions, completionHandler: (p1: AVAudioUnit | null, p2: NSError | null) => void): void;

	readonly audioComponentDescription: AudioComponentDescription;

	readonly audioUnit: interop.Pointer | interop.Reference<any> | null;

	readonly manufacturerName: string;

	readonly name: string;

	readonly version: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioUnit.Initializers>);

	loadAudioUnitPresetAtURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioUnit {
	/** The initializer token objects AVAudioUnit answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVAudioUnitComponent extends NSObject {

	readonly allTagNames: NSArray<string>;

	readonly audioComponent: interop.Pointer | interop.Reference<any> | null;

	readonly audioComponentDescription: AudioComponentDescription;

	/**
	 * @since 16.0
	 */
	readonly configurationDictionary: NSDictionary<string, any>;

	readonly hasMIDIInput: boolean;

	readonly hasMIDIOutput: boolean;

	/**
	 * @since 16.0
	 */
	readonly icon: UIImage | null;

	readonly localizedTypeName: string;

	readonly manufacturerName: string;

	readonly name: string;

	/**
	 * @since 16.0
	 */
	readonly passesAUVal: boolean;

	readonly sandboxSafe: boolean;

	readonly typeName: string;

	readonly version: number;

	readonly versionString: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioUnitComponent.Initializers>);
}

export namespace AVAudioUnitComponent {
	/** The initializer token objects AVAudioUnitComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVAudioUnitComponentManager extends NSObject {

	static sharedAudioUnitComponentManager(): AVAudioUnitComponentManager;

	readonly standardLocalizedTagNames: NSArray<string>;

	readonly tagNames: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioUnitComponentManager.Initializers>);

	componentsMatchingDescription(desc: AudioComponentDescription): NSArray<AVAudioUnitComponent>;

	componentsMatchingPredicate(predicate: NSPredicate): NSArray<AVAudioUnitComponent>;

	componentsPassingTest(testHandler: (p1: AVAudioUnitComponent, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSArray<AVAudioUnitComponent>;
}

export namespace AVAudioUnitComponentManager {
	/** The initializer token objects AVAudioUnitComponentManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var AVAudioUnitComponentManagerRegistrationsChangedNotification: string;

/**
 * @since 9.0
 */
export var AVAudioUnitComponentTagsDidChangeNotification: string;

/**
 * @since 8.0
 */
export class AVAudioUnitDelay extends AVAudioUnitEffect {

	delayTime: number;

	feedback: number;

	lowPassCutoff: number;

	wetDryMix: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitEffect

	constructor(args: interop.Args<{}, AVAudioUnitDelay.Initializers>);
}

export namespace AVAudioUnitDelay {
	/** The initializer token objects AVAudioUnitDelay answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitDistortion extends AVAudioUnitEffect {

	preGain: number;

	wetDryMix: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitEffect

	constructor(args: interop.Args<{}, AVAudioUnitDistortion.Initializers>);

	loadFactoryPreset(preset: AVAudioUnitDistortionPreset): void;
}

export namespace AVAudioUnitDistortion {
	/** The initializer token objects AVAudioUnitDistortion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export const enum AVAudioUnitDistortionPreset {

	DrumsBitBrush = 0,

	DrumsBufferBeats = 1,

	DrumsLoFi = 2,

	MultiBrokenSpeaker = 3,

	MultiCellphoneConcert = 4,

	MultiDecimated1 = 5,

	MultiDecimated2 = 6,

	MultiDecimated3 = 7,

	MultiDecimated4 = 8,

	MultiDistortedFunk = 9,

	MultiDistortedCubed = 10,

	MultiDistortedSquared = 11,

	MultiEcho1 = 12,

	MultiEcho2 = 13,

	MultiEchoTight1 = 14,

	MultiEchoTight2 = 15,

	MultiEverythingIsBroken = 16,

	SpeechAlienChatter = 17,

	SpeechCosmicInterference = 18,

	SpeechGoldenPi = 19,

	SpeechRadioTower = 20,

	SpeechWaves = 21
}

/**
 * @since 8.0
 */
export class AVAudioUnitEQ extends AVAudioUnitEffect {

	readonly bands: NSArray<AVAudioUnitEQFilterParameters>;

	globalGain: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitEffect

	constructor(o: { numberOfBands: number; });

	constructor(args: interop.Args<{}, AVAudioUnitEQ.Initializers>);

	initWithNumberOfBands(numberOfBands: number): this;
}

export namespace AVAudioUnitEQ {
	/** The initializer token objects AVAudioUnitEQ answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; } | { numberOfBands: number; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitEQFilterParameters extends NSObject {

	bandwidth: number;

	bypass: boolean;

	filterType: AVAudioUnitEQFilterType;

	frequency: number;

	gain: number;
}

export namespace AVAudioUnitEQFilterParameters {
	/** The initializer token objects AVAudioUnitEQFilterParameters answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export const enum AVAudioUnitEQFilterType {

	Parametric = 0,

	LowPass = 1,

	HighPass = 2,

	ResonantLowPass = 3,

	ResonantHighPass = 4,

	BandPass = 5,

	BandStop = 6,

	LowShelf = 7,

	HighShelf = 8,

	ResonantLowShelf = 9,

	ResonantHighShelf = 10
}

/**
 * @since 8.0
 */
export class AVAudioUnitEffect extends AVAudioUnit {

	bypass: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; });

	constructor(args: interop.Args<{}, AVAudioUnitEffect.Initializers>);

	initWithAudioComponentDescription(audioComponentDescription: AudioComponentDescription): this;
}

export namespace AVAudioUnitEffect {
	/** The initializer token objects AVAudioUnitEffect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitGenerator extends AVAudioUnit implements AVAudioMixing {

	bypass: boolean;

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; });

	constructor(args: interop.Args<{}, AVAudioUnitGenerator.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;

	initWithAudioComponentDescription(audioComponentDescription: AudioComponentDescription): this;
}

export namespace AVAudioUnitGenerator {
	/** The initializer token objects AVAudioUnitGenerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitMIDIInstrument extends AVAudioUnit implements AVAudioMixing {

	obstruction: number; // inherited from AVAudio3DMixing

	occlusion: number; // inherited from AVAudio3DMixing

	pan: number; // inherited from AVAudioStereoMixing

	/**
	 * @since 13.0
	 */
	pointSourceInHeadMode: AVAudio3DMixingPointSourceInHeadMode; // inherited from AVAudio3DMixing

	position: AVAudio3DPoint; // inherited from AVAudio3DMixing

	rate: number; // inherited from AVAudio3DMixing

	renderingAlgorithm: AVAudio3DMixingRenderingAlgorithm; // inherited from AVAudio3DMixing

	reverbBlend: number; // inherited from AVAudio3DMixing

	/**
	 * @since 13.0
	 */
	sourceMode: AVAudio3DMixingSourceMode; // inherited from AVAudio3DMixing

	volume: number; // inherited from AVAudioMixing

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; });

	constructor(args: interop.Args<{}, AVAudioUnitMIDIInstrument.Initializers>);

	/**
	 * @since 9.0
	 */
	destinationForMixerBus(mixer: AVAudioNode, bus: number): AVAudioMixingDestination | null;

	initWithAudioComponentDescription(description: AudioComponentDescription): this;

	sendControllerWithValueOnChannel(controller: number, value: number, channel: number): void;

	sendMIDIEventData1(midiStatus: number, data1: number): void;

	sendMIDIEventData1Data2(midiStatus: number, data1: number, data2: number): void;

	/**
	 * @since 16.0
	 */
	sendMIDIEventList(eventList: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView): void;

	sendMIDISysExEvent(midiData: NSData): void;

	sendPitchBendOnChannel(pitchbend: number, channel: number): void;

	sendPressureForKeyWithValueOnChannel(key: number, value: number, channel: number): void;

	sendPressureOnChannel(pressure: number, channel: number): void;

	sendProgramChangeBankMSBBankLSBOnChannel(program: number, bankMSB: number, bankLSB: number, channel: number): void;

	sendProgramChangeOnChannel(program: number, channel: number): void;

	startNoteWithVelocityOnChannel(note: number, velocity: number, channel: number): void;

	stopNoteOnChannel(note: number, channel: number): void;
}

export namespace AVAudioUnitMIDIInstrument {
	/** The initializer token objects AVAudioUnitMIDIInstrument answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 9.0
 */
export var AVAudioUnitManufacturerNameApple: string;

/**
 * @since 8.0
 */
export class AVAudioUnitReverb extends AVAudioUnitEffect {

	wetDryMix: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitEffect

	constructor(args: interop.Args<{}, AVAudioUnitReverb.Initializers>);

	loadFactoryPreset(preset: AVAudioUnitReverbPreset): void;
}

export namespace AVAudioUnitReverb {
	/** The initializer token objects AVAudioUnitReverb answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export const enum AVAudioUnitReverbPreset {

	SmallRoom = 0,

	MediumRoom = 1,

	LargeRoom = 2,

	MediumHall = 3,

	LargeHall = 4,

	Plate = 5,

	MediumChamber = 6,

	LargeChamber = 7,

	Cathedral = 8,

	LargeRoom2 = 9,

	MediumHall2 = 10,

	MediumHall3 = 11,

	LargeHall2 = 12,

	OutdoorGeneral = 24
}

/**
 * @since 8.0
 */
export class AVAudioUnitSampler extends AVAudioUnitMIDIInstrument {

	globalTuning: number;

	/**
	 * @since 8.0
	 * @deprecated 15.0
	 */
	masterGain: number;

	/**
	 * @since 15.0
	 */
	overallGain: number;

	stereoPan: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitMIDIInstrument

	constructor(args: interop.Args<{}, AVAudioUnitSampler.Initializers>);

	loadAudioFilesAtURLsError(audioFiles: NSArray<NSURL> | NSURL[], error?: interop.Reference<NSError>): boolean;

	loadInstrumentAtURLError(instrumentURL: NSURL, error?: interop.Reference<NSError>): boolean;

	loadSoundBankInstrumentAtURLProgramBankMSBBankLSBError(bankURL: NSURL, program: number, bankMSB: number, bankLSB: number, error?: interop.Reference<NSError>): boolean;
}

export namespace AVAudioUnitSampler {
	/** The initializer token objects AVAudioUnitSampler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitTimeEffect extends AVAudioUnit {

	bypass: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; });

	constructor(args: interop.Args<{}, AVAudioUnitTimeEffect.Initializers>);

	initWithAudioComponentDescription(audioComponentDescription: AudioComponentDescription): this;
}

export namespace AVAudioUnitTimeEffect {
	/** The initializer token objects AVAudioUnitTimeEffect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 8.0
 */
export class AVAudioUnitTimePitch extends AVAudioUnitTimeEffect {

	overlap: number;

	pitch: number;

	rate: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitTimeEffect

	constructor(args: interop.Args<{}, AVAudioUnitTimePitch.Initializers>);
}

export namespace AVAudioUnitTimePitch {
	/** The initializer token objects AVAudioUnitTimePitch answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 9.0
 */
export var AVAudioUnitTypeEffect: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeFormatConverter: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeGenerator: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeMIDIProcessor: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeMixer: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeMusicDevice: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeMusicEffect: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeOfflineEffect: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypeOutput: string;

/**
 * @since 9.0
 */
export var AVAudioUnitTypePanner: string;

/**
 * @since 8.0
 */
export class AVAudioUnitVarispeed extends AVAudioUnitTimeEffect {

	rate: number;

	constructor(); // inherited from NSObject

	constructor(o: { audioComponentDescription: AudioComponentDescription; }); // inherited from AVAudioUnitTimeEffect

	constructor(args: interop.Args<{}, AVAudioUnitVarispeed.Initializers>);
}

export namespace AVAudioUnitVarispeed {
	/** The initializer token objects AVAudioUnitVarispeed answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioComponentDescription: AudioComponentDescription; };
}

/**
 * @since 17.0
 */
export interface AVAudioVoiceProcessingOtherAudioDuckingConfiguration {
	enableAdvancedDucking: boolean;
	duckingLevel: AVAudioVoiceProcessingOtherAudioDuckingLevel;
}
export var AVAudioVoiceProcessingOtherAudioDuckingConfiguration: interop.StructType<AVAudioVoiceProcessingOtherAudioDuckingConfiguration>;

/**
 * @since 17.0
 */
export const enum AVAudioVoiceProcessingOtherAudioDuckingLevel {

	Default = 0,

	Min = 10,

	Mid = 20,

	Max = 30
}

/**
 * @since 17.0
 */
export const enum AVAudioVoiceProcessingSpeechActivityEvent {

	Started = 0,

	Ended = 1
}

export interface AVBeatRange {
	start: number;
	length: number;
}
export var AVBeatRange: interop.StructType<AVBeatRange>;

/**
 * @since 4.0
 */
export var AVChannelLayoutKey: string;

/**
 * @since 26.0
 */
export var AVEncoderASPFrequencyKey: string;

/**
 * @since 7.0
 */
export var AVEncoderAudioQualityForVBRKey: string;

/**
 * @since 3.0
 */
export var AVEncoderAudioQualityKey: string;

/**
 * @since 3.0
 */
export var AVEncoderBitDepthHintKey: string;

/**
 * @since 3.0
 */
export var AVEncoderBitRateKey: string;

/**
 * @since 4.0
 */
export var AVEncoderBitRatePerChannelKey: string;

/**
 * @since 7.0
 */
export var AVEncoderBitRateStrategyKey: string;

/**
 * @since 26.0
 */
export var AVEncoderContentSourceKey: string;

/**
 * @since 26.0
 */
export var AVEncoderDynamicRangeControlConfigurationKey: string;

/**
 * @since 16.0
 */
export class AVExtendedNoteOnEvent extends AVMusicEvent {

	duration: number;

	groupID: number;

	instrumentID: number;

	midiNote: number;

	velocity: number;

	constructor(); // inherited from NSObject

	constructor(o: { MIDINote: number; velocity: number; groupID: number; duration: number; });

	constructor(o: { MIDINote: number; velocity: number; instrumentID: number; groupID: number; duration: number; });

	constructor(args: interop.Args<{}, AVExtendedNoteOnEvent.Initializers>);

	initWithMIDINoteVelocityGroupIDDuration(midiNote: number, velocity: number, groupID: number, duration: number): this;

	initWithMIDINoteVelocityInstrumentIDGroupIDDuration(midiNote: number, velocity: number, instrumentID: number, groupID: number, duration: number): this;
}

export namespace AVExtendedNoteOnEvent {
	/** The initializer token objects AVExtendedNoteOnEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { MIDINote: number; velocity: number; groupID: number; duration: number; } | { MIDINote: number; velocity: number; instrumentID: number; groupID: number; duration: number; };
}

/**
 * @since 16.0
 */
export var AVExtendedNoteOnEventDefaultInstrument: number;

/**
 * @since 16.0
 */
export class AVExtendedTempoEvent extends AVMusicEvent {

	tempo: number;

	constructor(); // inherited from NSObject

	constructor(o: { tempo: number; });

	constructor(args: interop.Args<{}, AVExtendedTempoEvent.Initializers>);

	initWithTempo(tempo: number): this;
}

export namespace AVExtendedTempoEvent {
	/** The initializer token objects AVExtendedTempoEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { tempo: number; };
}

/**
 * @since 3.0
 */
export var AVFormatIDKey: string;

/**
 * @since 3.0
 */
export var AVLinearPCMBitDepthKey: string;

/**
 * @since 3.0
 */
export var AVLinearPCMIsBigEndianKey: string;

/**
 * @since 3.0
 */
export var AVLinearPCMIsFloatKey: string;

/**
 * @since 4.0
 */
export var AVLinearPCMIsNonInterleaved: string;

/**
 * @since 16.0
 */
export class AVMIDIChannelEvent extends AVMusicEvent {

	channel: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMIDIChannelEvent.Initializers>);
}

export namespace AVMIDIChannelEvent {
	/** The initializer token objects AVMIDIChannelEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class AVMIDIChannelPressureEvent extends AVMIDIChannelEvent {

	pressure: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; pressure: number; });

	constructor(args: interop.Args<{}, AVMIDIChannelPressureEvent.Initializers>);

	initWithChannelPressure(channel: number, pressure: number): this;
}

export namespace AVMIDIChannelPressureEvent {
	/** The initializer token objects AVMIDIChannelPressureEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; pressure: number; };
}

/**
 * @since 16.0
 */
export class AVMIDIControlChangeEvent extends AVMIDIChannelEvent {

	readonly messageType: AVMIDIControlChangeMessageType;

	readonly value: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; messageType: AVMIDIControlChangeMessageType; value: number; });

	constructor(args: interop.Args<{}, AVMIDIControlChangeEvent.Initializers>);

	initWithChannelMessageTypeValue(channel: number, messageType: AVMIDIControlChangeMessageType, value: number): this;
}

export namespace AVMIDIControlChangeEvent {
	/** The initializer token objects AVMIDIControlChangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; messageType: AVMIDIControlChangeMessageType; value: number; };
}

/**
 * @since 16.0
 */
export const enum AVMIDIControlChangeMessageType {

	BankSelect = 0,

	ModWheel = 1,

	Breath = 2,

	Foot = 4,

	PortamentoTime = 5,

	DataEntry = 6,

	Volume = 7,

	Balance = 8,

	Pan = 10,

	Expression = 11,

	Sustain = 64,

	Portamento = 65,

	Sostenuto = 66,

	Soft = 67,

	LegatoPedal = 68,

	Hold2Pedal = 69,

	FilterResonance = 71,

	ReleaseTime = 72,

	AttackTime = 73,

	Brightness = 74,

	DecayTime = 75,

	VibratoRate = 76,

	VibratoDepth = 77,

	VibratoDelay = 78,

	ReverbLevel = 91,

	ChorusLevel = 93,

	RPN_LSB = 100,

	RPN_MSB = 101,

	AllSoundOff = 120,

	ResetAllControllers = 121,

	AllNotesOff = 123,

	OmniModeOff = 124,

	OmniModeOn = 125,

	MonoModeOn = 126,

	MonoModeOff = 127
}

/**
 * @since 16.0
 */
export class AVMIDIMetaEvent extends AVMusicEvent {

	readonly type: AVMIDIMetaEventType;

	constructor(); // inherited from NSObject

	constructor(o: { type: AVMIDIMetaEventType; data: NSData; });

	constructor(args: interop.Args<{}, AVMIDIMetaEvent.Initializers>);

	initWithTypeData(type: AVMIDIMetaEventType, data: NSData): this;
}

export namespace AVMIDIMetaEvent {
	/** The initializer token objects AVMIDIMetaEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { type: AVMIDIMetaEventType; data: NSData; };
}

/**
 * @since 16.0
 */
export const enum AVMIDIMetaEventType {

	SequenceNumber = 0,

	Text = 1,

	Copyright = 2,

	TrackName = 3,

	Instrument = 4,

	Lyric = 5,

	Marker = 6,

	CuePoint = 7,

	MidiChannel = 32,

	MidiPort = 33,

	EndOfTrack = 47,

	Tempo = 81,

	SmpteOffset = 84,

	TimeSignature = 88,

	KeySignature = 89,

	ProprietaryEvent = 127
}

/**
 * @since 16.0
 */
export class AVMIDINoteEvent extends AVMusicEvent {

	channel: number;

	duration: number;

	key: number;

	velocity: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; key: number; velocity: number; duration: number; });

	constructor(args: interop.Args<{}, AVMIDINoteEvent.Initializers>);

	initWithChannelKeyVelocityDuration(channel: number, keyNum: number, velocity: number, duration: number): this;
}

export namespace AVMIDINoteEvent {
	/** The initializer token objects AVMIDINoteEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; key: number; velocity: number; duration: number; };
}

/**
 * @since 16.0
 */
export class AVMIDIPitchBendEvent extends AVMIDIChannelEvent {

	value: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; value: number; });

	constructor(args: interop.Args<{}, AVMIDIPitchBendEvent.Initializers>);

	initWithChannelValue(channel: number, value: number): this;
}

export namespace AVMIDIPitchBendEvent {
	/** The initializer token objects AVMIDIPitchBendEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; value: number; };
}

/**
 * @since 8.0
 */
export class AVMIDIPlayer extends NSObject {

	currentPosition: number;

	readonly duration: number;

	readonly playing: boolean;

	rate: number;

	constructor(); // inherited from NSObject

	constructor(o: { contentsOfURL: NSURL; soundBankURL: NSURL | null; });

	constructor(o: { data: NSData; soundBankURL: NSURL | null; });

	constructor(args: interop.Args<{}, AVMIDIPlayer.Initializers>);

	initWithContentsOfURLSoundBankURLError(inURL: NSURL, bankURL: NSURL | null, error?: interop.Reference<NSError>): this;

	initWithDataSoundBankURLError(data: NSData, bankURL: NSURL | null, error?: interop.Reference<NSError>): this;

	play(completionHandler: () => void | null): void;

	prepareToPlay(): void;

	stop(): void;
}

export namespace AVMIDIPlayer {
	/** The initializer token objects AVMIDIPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; soundBankURL: NSURL | null; } | { data: NSData; soundBankURL: NSURL | null; };
}

/**
 * @since 16.0
 */
export class AVMIDIPolyPressureEvent extends AVMIDIChannelEvent {

	key: number;

	pressure: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; key: number; pressure: number; });

	constructor(args: interop.Args<{}, AVMIDIPolyPressureEvent.Initializers>);

	initWithChannelKeyPressure(channel: number, key: number, pressure: number): this;
}

export namespace AVMIDIPolyPressureEvent {
	/** The initializer token objects AVMIDIPolyPressureEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; key: number; pressure: number; };
}

/**
 * @since 16.0
 */
export class AVMIDIProgramChangeEvent extends AVMIDIChannelEvent {

	programNumber: number;

	constructor(); // inherited from NSObject

	constructor(o: { channel: number; programNumber: number; });

	constructor(args: interop.Args<{}, AVMIDIProgramChangeEvent.Initializers>);

	initWithChannelProgramNumber(channel: number, programNumber: number): this;
}

export namespace AVMIDIProgramChangeEvent {
	/** The initializer token objects AVMIDIProgramChangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { channel: number; programNumber: number; };
}

/**
 * @since 16.0
 */
export class AVMIDISysexEvent extends AVMusicEvent {

	readonly sizeInBytes: number;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, AVMIDISysexEvent.Initializers>);

	initWithData(data: NSData): this;
}

export namespace AVMIDISysexEvent {
	/** The initializer token objects AVMIDISysexEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; };
}

/**
 * @since 16.0
 */
export class AVMusicEvent extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMusicEvent.Initializers>);
}

export namespace AVMusicEvent {
	/** The initializer token objects AVMusicEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVMusicSequenceLoadOptions {

	SMF_PreserveTracks = 0,

	SMF_ChannelsToTracks = 1
}

/**
 * @since 9.0
 */
export class AVMusicTrack extends NSObject {

	destinationAudioUnit: AVAudioUnit | null;

	destinationMIDIEndpoint: number;

	lengthInBeats: number;

	lengthInSeconds: number;

	loopRange: AVBeatRange;

	loopingEnabled: boolean;

	muted: boolean;

	numberOfLoops: number;

	offsetTime: number;

	soloed: boolean;

	readonly timeResolution: number;

	usesAutomatedParameters: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMusicTrack.Initializers>);

	addEventAtBeat(event: AVMusicEvent, beat: number): void;

	clearEventsInRange(range: AVBeatRange): void;

	copyAndMergeEventsInRangeFromTrackMergeAtBeat(range: AVBeatRange, sourceTrack: AVMusicTrack, mergeStartBeat: number): void;

	copyEventsInRangeFromTrackInsertAtBeat(range: AVBeatRange, sourceTrack: AVMusicTrack, insertStartBeat: number): void;

	cutEventsInRange(range: AVBeatRange): void;

	enumerateEventsInRangeUsingBlock(range: AVBeatRange, block: (p1: AVMusicEvent, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	moveEventsInRangeByAmount(range: AVBeatRange, beatAmount: number): void;
}

export namespace AVMusicTrack {
	/** The initializer token objects AVMusicTrack answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum AVMusicTrackLoopCount {

	Forever = -1
}

/**
 * @since 16.0
 */
export class AVMusicUserEvent extends AVMusicEvent {

	readonly sizeInBytes: number;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, AVMusicUserEvent.Initializers>);

	initWithData(data: NSData): this;
}

export namespace AVMusicUserEvent {
	/** The initializer token objects AVMusicUserEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; };
}

/**
 * @since 3.0
 */
export var AVNumberOfChannelsKey: string;

/**
 * @since 16.0
 */
export class AVParameterEvent extends AVMusicEvent {

	element: number;

	parameterID: number;

	scope: number;

	value: number;

	constructor(); // inherited from NSObject

	constructor(o: { parameterID: number; scope: number; element: number; value: number; });

	constructor(args: interop.Args<{}, AVParameterEvent.Initializers>);

	initWithParameterIDScopeElementValue(parameterID: number, scope: number, element: number, value: number): this;
}

export namespace AVParameterEvent {
	/** The initializer token objects AVParameterEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { parameterID: number; scope: number; element: number; value: number; };
}

/**
 * @since 7.0
 */
export var AVSampleRateConverterAlgorithmKey: string;

/**
 * @since 7.0
 */
export var AVSampleRateConverterAlgorithm_Mastering: string;

/**
 * @since 10.0
 */
export var AVSampleRateConverterAlgorithm_MinimumPhase: string;

/**
 * @since 7.0
 */
export var AVSampleRateConverterAlgorithm_Normal: string;

/**
 * @since 7.0
 */
export var AVSampleRateConverterAudioQualityKey: string;

/**
 * @since 3.0
 */
export var AVSampleRateKey: string;

/**
 * @since 7.0
 */
export const enum AVSpeechBoundary {

	Immediate = 0,

	Word = 1
}

/**
 * @since 17.0
 */
export var AVSpeechSynthesisAvailableVoicesDidChangeNotification: string;

/**
 * @since 10.0
 */
export var AVSpeechSynthesisIPANotationAttribute: string;

/**
 * @since 16.0
 */
export class AVSpeechSynthesisMarker extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.0
	 */
	bookmarkName: string;

	byteSampleOffset: number;

	mark: AVSpeechSynthesisMarkerMark;

	/**
	 * @since 17.0
	 */
	phoneme: string;

	textRange: NSRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 17.0
	 */
	constructor(o: { bookmarkName: string; atByteSampleOffset: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { markerType: AVSpeechSynthesisMarkerMark; forTextRange: NSRange; atByteSampleOffset: number; });

	/**
	 * @since 17.0
	 */
	constructor(o: { paragraphRange: NSRange; atByteSampleOffset: number; });

	/**
	 * @since 17.0
	 */
	constructor(o: { phonemeString: string; atByteSampleOffset: number; });

	/**
	 * @since 17.0
	 */
	constructor(o: { sentenceRange: NSRange; atByteSampleOffset: number; });

	/**
	 * @since 17.0
	 */
	constructor(o: { wordRange: NSRange; atByteSampleOffset: number; });

	constructor(args: interop.Args<{}, AVSpeechSynthesisMarker.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 17.0
	 */
	initWithBookmarkNameAtByteSampleOffset(mark: string, byteSampleOffset: number): this;

	initWithCoder(coder: NSCoder): this;

	initWithMarkerTypeForTextRangeAtByteSampleOffset(type: AVSpeechSynthesisMarkerMark, range: NSRange, byteSampleOffset: number): this;

	/**
	 * @since 17.0
	 */
	initWithParagraphRangeAtByteSampleOffset(range: NSRange, byteSampleOffset: number): this;

	/**
	 * @since 17.0
	 */
	initWithPhonemeStringAtByteSampleOffset(phoneme: string, byteSampleOffset: number): this;

	/**
	 * @since 17.0
	 */
	initWithSentenceRangeAtByteSampleOffset(range: NSRange, byteSampleOffset: number): this;

	/**
	 * @since 17.0
	 */
	initWithWordRangeAtByteSampleOffset(range: NSRange, byteSampleOffset: number): this;
}

export namespace AVSpeechSynthesisMarker {
	/** The initializer token objects AVSpeechSynthesisMarker answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bookmarkName: string; atByteSampleOffset: number; } | { coder: NSCoder; } | { markerType: AVSpeechSynthesisMarkerMark; forTextRange: NSRange; atByteSampleOffset: number; } | { paragraphRange: NSRange; atByteSampleOffset: number; } | { phonemeString: string; atByteSampleOffset: number; } | { sentenceRange: NSRange; atByteSampleOffset: number; } | { wordRange: NSRange; atByteSampleOffset: number; };
}

/**
 * @since 16.0
 */
export const enum AVSpeechSynthesisMarkerMark {

	Phoneme = 0,

	Word = 1,

	Sentence = 2,

	Paragraph = 3,

	Bookmark = 4
}

/**
 * @since 17.0
 */
export const enum AVSpeechSynthesisPersonalVoiceAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Unsupported = 2,

	Authorized = 3
}

/**
 * @since 16.0
 */
export class AVSpeechSynthesisProviderAudioUnit extends AUAudioUnit {

	speechSynthesisOutputMetadataBlock: (p1: NSArray<AVSpeechSynthesisMarker>, p2: AVSpeechSynthesisProviderRequest) => void | null;

	speechVoices: NSArray<AVSpeechSynthesisProviderVoice>;

	constructor(o: { componentDescription: AudioComponentDescription; }); // inherited from AUAudioUnit

	constructor(o: { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; }); // inherited from AUAudioUnit

	constructor(args: interop.Args<{}, AVSpeechSynthesisProviderAudioUnit.Initializers>);

	cancelSpeechRequest(): void;

	synthesizeSpeechRequest(speechRequest: AVSpeechSynthesisProviderRequest): void;
}

export namespace AVSpeechSynthesisProviderAudioUnit {
	/** The initializer token objects AVSpeechSynthesisProviderAudioUnit answers to, for [interop.initializer.args]. */
	type Initializers = { componentDescription: AudioComponentDescription; } | { componentDescription: AudioComponentDescription; options: AudioComponentInstantiationOptions; };
}

/**
 * @since 16.0
 */
export class AVSpeechSynthesisProviderRequest extends NSObject implements NSCopying, NSSecureCoding {

	readonly ssmlRepresentation: string;

	readonly voice: AVSpeechSynthesisProviderVoice;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { SSMLRepresentation: string; voice: AVSpeechSynthesisProviderVoice; });

	constructor(args: interop.Args<{}, AVSpeechSynthesisProviderRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSSMLRepresentationVoice(text: string, voice: AVSpeechSynthesisProviderVoice): this;
}

export namespace AVSpeechSynthesisProviderRequest {
	/** The initializer token objects AVSpeechSynthesisProviderRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { SSMLRepresentation: string; voice: AVSpeechSynthesisProviderVoice; };
}

/**
 * @since 16.0
 */
export class AVSpeechSynthesisProviderVoice extends NSObject implements NSCopying, NSSecureCoding {

	static updateSpeechVoices(): void;

	age: number;

	gender: AVSpeechSynthesisVoiceGender;

	readonly identifier: string;

	readonly name: string;

	readonly primaryLanguages: NSArray<string>;

	readonly supportedLanguages: NSArray<string>;

	version: string;

	voiceSize: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; identifier: string; primaryLanguages: NSArray<string> | string[]; supportedLanguages: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, AVSpeechSynthesisProviderVoice.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameIdentifierPrimaryLanguagesSupportedLanguages(name: string, identifier: string, primaryLanguages: NSArray<string> | string[], supportedLanguages: NSArray<string> | string[]): this;
}

export namespace AVSpeechSynthesisProviderVoice {
	/** The initializer token objects AVSpeechSynthesisProviderVoice answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string; identifier: string; primaryLanguages: NSArray<string> | string[]; supportedLanguages: NSArray<string> | string[]; };
}

/**
 * @since 7.0
 */
export class AVSpeechSynthesisVoice extends NSObject implements NSSecureCoding {

	static currentLanguageCode(): string;

	static speechVoices(): NSArray<AVSpeechSynthesisVoice>;

	/**
	 * @since 9.0
	 */
	static voiceWithIdentifier(identifier: string): AVSpeechSynthesisVoice | null;

	static voiceWithLanguage(languageCode: string | null): AVSpeechSynthesisVoice | null;

	/**
	 * @since 13.0
	 */
	readonly audioFileSettings: NSDictionary<string, any>;

	/**
	 * @since 13.0
	 */
	readonly gender: AVSpeechSynthesisVoiceGender;

	/**
	 * @since 9.0
	 */
	readonly identifier: string;

	readonly language: string;

	/**
	 * @since 9.0
	 */
	readonly name: string;

	/**
	 * @since 9.0
	 */
	readonly quality: AVSpeechSynthesisVoiceQuality;

	/**
	 * @since 17.0
	 */
	readonly voiceTraits: AVSpeechSynthesisVoiceTraits;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVSpeechSynthesisVoice.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVSpeechSynthesisVoice {
	/** The initializer token objects AVSpeechSynthesisVoice answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum AVSpeechSynthesisVoiceGender {

	Unspecified = 0,

	Male = 1,

	Female = 2
}

/**
 * @since 9.0
 */
export var AVSpeechSynthesisVoiceIdentifierAlex: string;

/**
 * @since 9.0
 */
export const enum AVSpeechSynthesisVoiceQuality {

	Default = 1,

	Enhanced = 2,

	Premium = 3
}

/**
 * @since 17.0
 */
export const enum AVSpeechSynthesisVoiceTraits {

	None = 0,

	IsNoveltyVoice = 1,

	IsPersonalVoice = 2
}

/**
 * @since 7.0
 */
export class AVSpeechSynthesizer extends NSObject {

	/**
	 * @since 17.0
	 */
	static requestPersonalVoiceAuthorizationWithCompletionHandler(handler: (p1: AVSpeechSynthesisPersonalVoiceAuthorizationStatus) => void): void;

	delegate: AVSpeechSynthesizerDelegate | null;

	/**
	 * @since 13.0
	 */
	mixToTelephonyUplink: boolean;

	/**
	 * @since 10.0
	 */
	outputChannels: NSArray<AVAudioSessionChannelDescription> | null;

	readonly paused: boolean;

	readonly speaking: boolean;

	/**
	 * @since 13.0
	 */
	usesApplicationAudioSession: boolean;

	/**
	 * @since 17.0
	 */
	static readonly personalVoiceAuthorizationStatus: AVSpeechSynthesisPersonalVoiceAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVSpeechSynthesizer.Initializers>);

	continueSpeaking(): boolean;

	pauseSpeakingAtBoundary(boundary: AVSpeechBoundary): boolean;

	speakUtterance(utterance: AVSpeechUtterance): void;

	stopSpeakingAtBoundary(boundary: AVSpeechBoundary): boolean;

	/**
	 * @since 13.0
	 */
	writeUtteranceToBufferCallback(utterance: AVSpeechUtterance, bufferCallback: (p1: AVAudioBuffer) => void): void;

	/**
	 * @since 16.0
	 */
	writeUtteranceToBufferCallbackToMarkerCallback(utterance: AVSpeechUtterance, bufferCallback: (p1: AVAudioBuffer) => void, markerCallback: (p1: NSArray<AVSpeechSynthesisMarker>) => void): void;
}

export namespace AVSpeechSynthesizer {
	/** The initializer token objects AVSpeechSynthesizer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface AVSpeechSynthesizerDelegate extends NSObjectProtocol {

	/**
	 * @since 7.0
	 */
	speechSynthesizerDidCancelSpeechUtterance?(synthesizer: AVSpeechSynthesizer, utterance: AVSpeechUtterance): void;

	/**
	 * @since 7.0
	 */
	speechSynthesizerDidContinueSpeechUtterance?(synthesizer: AVSpeechSynthesizer, utterance: AVSpeechUtterance): void;

	/**
	 * @since 7.0
	 */
	speechSynthesizerDidFinishSpeechUtterance?(synthesizer: AVSpeechSynthesizer, utterance: AVSpeechUtterance): void;

	/**
	 * @since 7.0
	 */
	speechSynthesizerDidPauseSpeechUtterance?(synthesizer: AVSpeechSynthesizer, utterance: AVSpeechUtterance): void;

	/**
	 * @since 7.0
	 */
	speechSynthesizerDidStartSpeechUtterance?(synthesizer: AVSpeechSynthesizer, utterance: AVSpeechUtterance): void;

	/**
	 * @since 17.0
	 */
	speechSynthesizerWillSpeakMarkerUtterance?(synthesizer: AVSpeechSynthesizer, marker: AVSpeechSynthesisMarker, utterance: AVSpeechUtterance): void;

	/**
	 * @since 7.0
	 */
	speechSynthesizerWillSpeakRangeOfSpeechStringUtterance?(synthesizer: AVSpeechSynthesizer, characterRange: NSRange, utterance: AVSpeechUtterance): void;
}
export var AVSpeechSynthesizerDelegate: {

	prototype: AVSpeechSynthesizerDelegate;
};

/**
 * @since 7.0
 */
export class AVSpeechUtterance extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 10.0
	 */
	static speechUtteranceWithAttributedString(string: NSAttributedString): AVSpeechUtterance;

	/**
	 * @since 16.0
	 */
	static speechUtteranceWithSSMLRepresentation(string: string): AVSpeechUtterance;

	static speechUtteranceWithString(string: string): AVSpeechUtterance;

	/**
	 * @since 10.0
	 */
	readonly attributedSpeechString: NSAttributedString;

	pitchMultiplier: number;

	postUtteranceDelay: number;

	preUtteranceDelay: number;

	/**
	 * @since 14.0
	 */
	prefersAssistiveTechnologySettings: boolean;

	rate: number;

	readonly speechString: string;

	voice: AVSpeechSynthesisVoice | null;

	volume: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { attributedString: NSAttributedString; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 16.0
	 */
	constructor(o: { SSMLRepresentation: string; });

	constructor(o: { string: string; });

	constructor(args: interop.Args<{}, AVSpeechUtterance.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 10.0
	 */
	initWithAttributedString(string: NSAttributedString): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 16.0
	 */
	initWithSSMLRepresentation(string: string): this;

	initWithString(string: string): this;
}

export namespace AVSpeechUtterance {
	/** The initializer token objects AVSpeechUtterance answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { attributedString: NSAttributedString; } | { coder: NSCoder; } | { SSMLRepresentation: string; } | { string: string; };
}

/**
 * @since 7.0
 */
export var AVSpeechUtteranceDefaultSpeechRate: number;

/**
 * @since 7.0
 */
export var AVSpeechUtteranceMaximumSpeechRate: number;

/**
 * @since 7.0
 */
export var AVSpeechUtteranceMinimumSpeechRate: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AVFAudio": typeof import("ns:native/ios/AVFAudio");
	}
}

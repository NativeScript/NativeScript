/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreMIDI" {
import type * as interop from "ns:interop";
import { CFUUIDBytes } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSNetService, NSSecureCoding, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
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
 * @since 18.0
 */
export class MIDI2DeviceInfo extends NSObject {

	readonly family: number;

	readonly manufacturerID: MIDI2DeviceManufacturer;

	readonly modelNumber: number;

	readonly revisionLevel: MIDI2DeviceRevisionLevel;

	constructor(o: { manufacturerID: MIDI2DeviceManufacturer; family: number; modelNumber: number; revisionLevel: MIDI2DeviceRevisionLevel; });

	constructor(args: interop.Args<{}, MIDI2DeviceInfo.Initializers>);

	initWithManufacturerIDFamilyModelNumberRevisionLevel(manufacturerID: MIDI2DeviceManufacturer, family: number, modelNumber: number, revisionLevel: MIDI2DeviceRevisionLevel): this;
}

export namespace MIDI2DeviceInfo {
	/** The initializer token objects MIDI2DeviceInfo answers to, for [interop.initializer.args]. */
	type Initializers = { manufacturerID: MIDI2DeviceManufacturer; family: number; modelNumber: number; revisionLevel: MIDI2DeviceRevisionLevel; };
}

export interface MIDI2DeviceManufacturer {
	sysExIDByte: interop.Reference<number>;
}
export var MIDI2DeviceManufacturer: interop.StructType<MIDI2DeviceManufacturer>;

export interface MIDI2DeviceRevisionLevel {
	revisionLevel: interop.Reference<number>;
}
export var MIDI2DeviceRevisionLevel: interop.StructType<MIDI2DeviceRevisionLevel>;

/**
 * @since 16.0
 */
export function MIDIBluetoothDriverActivateAllConnections(): number;

/**
 * @since 16.0
 */
export function MIDIBluetoothDriverDisconnect(uuid: string): number;

export const enum MIDICICategoryOptions {

	kMIDICICategoryOptionsProtocolNegotiation = 2,

	kMIDICICategoryOptionsProfileConfigurationSupported = 4,

	kMIDICICategoryOptionsPropertyExchangeSupported = 8,

	kMIDICICategoryOptionsProcessInquirySupported = 16
}

/**
 * @since 18.0
 */
export class MIDICIDevice extends NSObject {

	readonly MUID: number;

	readonly deviceInfo: MIDI2DeviceInfo;

	readonly deviceType: MIDICIDeviceType;

	readonly maxPropertyExchangeRequests: number;

	readonly maxSysExSize: number;

	readonly profiles: NSArray<MIDIUMPCIProfile>;

	readonly supportsProcessInquiry: boolean;

	readonly supportsProfileConfiguration: boolean;

	readonly supportsPropertyExchange: boolean;

	readonly supportsProtocolNegotiation: boolean;
}

export namespace MIDICIDevice {
	/** The initializer token objects MIDICIDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface MIDICIDeviceIdentification {
	manufacturer: interop.Reference<number>;
	family: interop.Reference<number>;
	modelNumber: interop.Reference<number>;
	revisionLevel: interop.Reference<number>;
	reserved: interop.Reference<number>;
}
export var MIDICIDeviceIdentification: interop.StructType<MIDICIDeviceIdentification>;

/**
 * @since 12.0
 * @deprecated 18.0
 */
export class MIDICIDeviceInfo extends NSObject implements NSSecureCoding {

	readonly family: NSData;

	readonly manufacturerID: NSData;

	readonly midiDestination: number;

	readonly modelNumber: NSData;

	readonly revisionLevel: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { destination: number; manufacturer: NSData; family: NSData; model: NSData; revision: NSData; });

	constructor(args: interop.Args<{}, MIDICIDeviceInfo.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDestinationManufacturerFamilyModelRevision(midiDestination: number, manufacturer: NSData, family: NSData, modelNumber: NSData, revisionLevel: NSData): this;
}

export namespace MIDICIDeviceInfo {
	/** The initializer token objects MIDICIDeviceInfo answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { destination: number; manufacturer: NSData; family: NSData; model: NSData; revision: NSData; };
}

/**
 * @since 18.0
 */
export class MIDICIDeviceManager extends NSObject {

	readonly discoveredCIDevices: NSArray<MIDICIDevice>;

	static readonly sharedInstance: MIDICIDeviceManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDICIDeviceManager.Initializers>);
}

export namespace MIDICIDeviceManager {
	/** The initializer token objects MIDICIDeviceManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export var MIDICIDeviceObjectKey: string;

export const enum MIDICIDeviceType {

	kMIDICIDeviceTypeUnknown = 0,

	kMIDICIDeviceTypeLegacyMIDI1 = 1,

	kMIDICIDeviceTypeVirtual = 2,

	kMIDICIDeviceTypeUSBMIDI = 3
}

/**
 * @since 18.0
 */
export var MIDICIDeviceWasAddedNotification: string;

/**
 * @since 18.0
 */
export var MIDICIDeviceWasRemovedNotification: string;

/**
 * @since 14.0
 * @deprecated 18.0
 */
export class MIDICIDiscoveredNode extends NSObject implements NSSecureCoding {

	readonly destination: number;

	readonly deviceInfo: MIDICIDeviceInfo;

	readonly maximumSysExSize: number;

	readonly supportsProfiles: boolean;

	readonly supportsProperties: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MIDICIDiscoveredNode.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MIDICIDiscoveredNode {
	/** The initializer token objects MIDICIDiscoveredNode answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 18.0
 */
export class MIDICIDiscoveryManager extends NSObject {

	static sharedInstance(): MIDICIDiscoveryManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDICIDiscoveryManager.Initializers>);

	discoverWithHandler(completedHandler: (p1: NSArray<MIDICIDiscoveredNode>) => void): void;
}

export namespace MIDICIDiscoveryManager {
	/** The initializer token objects MIDICIDiscoveryManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MIDICIManagementMessageType {

	kMIDICIManagementMessageTypeDiscovery = 112,

	kMIDICIManagementMessageTypeReplyToDiscovery = 113,

	kMIDICIManagementMessageTypeInquiryEndpointInformation = 114,

	kMIDICIManagementMessageTypeReplyToEndpointInformation = 115,

	kMIDICIManagementMessageTypeMIDICIACK = 125,

	kMIDICIManagementMessageTypeInvalidateMUID = 126,

	kMIDICIManagementMessageTypeMIDICINAK = 127
}

export const enum MIDICIProcessInquiryMessageType {

	kMIDICIProcessInquiryMessageTypeInquiryProcessInquiryCapabilities = 64,

	kMIDICIProcessInquiryMessageTypeReplyToProcessInquiryCapabilities = 65,

	kMIDICIProcessInquiryMessageTypeInquiryMIDIMessageReport = 66,

	kMIDICIProcessInquiryMessageTypeReplyToMIDIMessageReport = 67,

	kMIDICIProcessInquiryMessageTypeEndOfMIDIMessageReport = 68
}

/**
 * @since 12.0
 */
export class MIDICIProfile extends NSObject implements NSSecureCoding {

	readonly name: string;

	readonly profileID: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { data: NSData; });

	constructor(o: { data: NSData; name: string; });

	constructor(args: interop.Args<{}, MIDICIProfile.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 14.0
	 */
	initWithData(data: NSData): this;

	initWithDataName(data: NSData, inName: string): this;
}

export namespace MIDICIProfile {
	/** The initializer token objects MIDICIProfile answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { data: NSData; } | { data: NSData; name: string; };
}

export interface MIDICIProfileIDManufacturerSpecific {
	sysExID1: number;
	sysExID2: number;
	sysExID3: number;
	info1: number;
	info2: number;
}
export var MIDICIProfileIDManufacturerSpecific: interop.StructType<MIDICIProfileIDManufacturerSpecific>;

export interface MIDICIProfileIDStandard {
	profileIDByte1: number;
	profileBank: number;
	profileNumber: number;
	profileVersion: number;
	profileLevel: number;
}
export var MIDICIProfileIDStandard: interop.StructType<MIDICIProfileIDStandard>;

export const enum MIDICIProfileMessageType {

	kMIDICIProfileMessageTypeProfileInquiry = 32,

	kMIDICIProfileMessageTypeReplyToProfileInquiry = 33,

	kMIDICIProfileMessageTypeSetProfileOn = 34,

	kMIDICIProfileMessageTypeSetProfileOff = 35,

	kMIDICIProfileMessageTypeProfileEnabledReport = 36,

	kMIDICIProfileMessageTypeProfileDisabledReport = 37,

	kMIDICIProfileMessageTypeProfileAdded = 38,

	kMIDICIProfileMessageTypeProfileRemoved = 39,

	kMIDICIProfileMessageTypeDetailsInquiry = 40,

	kMIDICIProfileMessageTypeReplyToDetailsInquiry = 41,

	kMIDICIProfileMessageTypeProfileSpecificData = 47
}

/**
 * @since 18.0
 */
export var MIDICIProfileObjectKey: string;

/**
 * @since 14.0
 * @deprecated 18.0
 */
export interface MIDICIProfileResponderDelegate extends NSObjectProtocol {

	connectInitiatorWithDeviceInfo(initiatorMUID: number, deviceInfo: MIDICIDeviceInfo): boolean;

	handleDataForProfileOnChannelData?(aProfile: MIDICIProfile, channel: number, inData: NSData): void;

	initiatorDisconnected(initiatorMUID: number): void;

	willSetProfileOnChannelEnabled?(aProfile: MIDICIProfile, channel: number, shouldEnable: boolean): boolean;
}
export var MIDICIProfileResponderDelegate: {

	prototype: MIDICIProfileResponderDelegate;
};

/**
 * @since 12.0
 */
export class MIDICIProfileState extends NSObject implements NSSecureCoding {

	readonly disabledProfiles: NSArray<MIDICIProfile>;

	readonly enabledProfiles: NSArray<MIDICIProfile>;

	readonly midiChannel: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	/**
	 * @since 12.0
	 * @deprecated 18.0
	 */
	constructor(o: { channel: number; enabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; disabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { enabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; disabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; });

	constructor(args: interop.Args<{}, MIDICIProfileState.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 12.0
	 * @deprecated 18.0
	 */
	initWithChannelEnabledProfilesDisabledProfiles(midiChannelNum: number, enabled: NSArray<MIDICIProfile> | MIDICIProfile[], disabled: NSArray<MIDICIProfile> | MIDICIProfile[]): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 14.0
	 */
	initWithEnabledProfilesDisabledProfiles(enabled: NSArray<MIDICIProfile> | MIDICIProfile[], disabled: NSArray<MIDICIProfile> | MIDICIProfile[]): this;
}

export namespace MIDICIProfileState {
	/** The initializer token objects MIDICIProfileState answers to, for [interop.initializer.args]. */
	type Initializers = { channel: number; enabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; disabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; } | { coder: NSCoder; } | { enabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; disabledProfiles: NSArray<MIDICIProfile> | MIDICIProfile[]; };
}

export const enum MIDICIProfileType {

	kMIDICIProfileTypeSingleChannel = 1,

	kMIDICIProfileTypeGroup = 2,

	kMIDICIProfileTypeFunctionBlock = 3,

	kMIDICIProfileTypeMultichannel = 4
}

/**
 * @since 18.0
 */
export var MIDICIProfileWasRemovedNotification: string;

/**
 * @since 18.0
 */
export var MIDICIProfileWasUpdatedNotification: string;

export const enum MIDICIPropertyExchangeMessageType {

	kMIDICIPropertyExchangeMessageTypeInquiryPropertyExchangeCapabilities = 48,

	kMIDICIPropertyExchangeMessageTypeReplyToPropertyExchangeCapabilities = 49,

	kMIDICIPropertyExchangeMessageTypeInquiryHasPropertyData_Reserved = 50,

	kMIDICIPropertyExchangeMessageTypeInquiryReplyToHasPropertyData_Reserved = 51,

	kMIDICIPropertyExchangeMessageTypeInquiryGetPropertyData = 52,

	kMIDICIPropertyExchangeMessageTypeReplyToGetProperty = 53,

	kMIDICIPropertyExchangeMessageTypeInquirySetPropertyData = 54,

	kMIDICIPropertyExchangeMessageTypeReplyToSetPropertyData = 55,

	kMIDICIPropertyExchangeMessageTypeSubscription = 56,

	kMIDICIPropertyExchangeMessageTypeReplyToSubscription = 57,

	kMIDICIPropertyExchangeMessageTypeNotify = 63
}

/**
 * @since 14.0
 * @deprecated 18.0
 */
export class MIDICIResponder extends NSObject {

	readonly deviceInfo: MIDICIDeviceInfo;

	readonly initiators: NSArray<number>;

	readonly profileDelegate: MIDICIProfileResponderDelegate;

	constructor(o: { deviceInfo: MIDICIDeviceInfo; profileDelegate: MIDICIProfileResponderDelegate; profileStates: NSArray<MIDICIProfileState> | MIDICIProfileState[]; supportProperties: boolean; });

	constructor(args: interop.Args<{}, MIDICIResponder.Initializers>);

	initWithDeviceInfoProfileDelegateProfileStatesSupportProperties(deviceInfo: MIDICIDeviceInfo, delegate: MIDICIProfileResponderDelegate, profileList: NSArray<MIDICIProfileState> | MIDICIProfileState[], propertiesSupported: boolean): this;

	notifyProfileOnChannelIsEnabled(aProfile: MIDICIProfile, channel: number, enabledState: boolean): boolean;

	sendProfileOnChannelProfileData(aProfile: MIDICIProfile, channel: number, profileSpecificData: NSData): boolean;

	start(): boolean;

	stop(): void;
}

export namespace MIDICIResponder {
	/** The initializer token objects MIDICIResponder answers to, for [interop.initializer.args]. */
	type Initializers = { deviceInfo: MIDICIDeviceInfo; profileDelegate: MIDICIProfileResponderDelegate; profileStates: NSArray<MIDICIProfileState> | MIDICIProfileState[]; supportProperties: boolean; };
}

/**
 * @since 12.0
 * @deprecated 18.0
 */
export class MIDICISession extends NSObject {

	readonly deviceInfo: MIDICIDeviceInfo;

	readonly maxPropertyRequests: number;

	readonly maxSysExSize: number;

	readonly midiDestination: number;

	profileChangedCallback: (p1: MIDICISession, p2: number, p3: MIDICIProfile, p4: boolean) => void | null;

	profileSpecificDataHandler: (p1: MIDICISession, p2: number, p3: MIDICIProfile, p4: NSData) => void | null;

	readonly supportsProfileCapability: boolean;

	readonly supportsPropertyCapability: boolean;

	constructor(o: { discoveredNode: MIDICIDiscoveredNode; dataReadyHandler: () => void; disconnectHandler: (p1: MIDICISession, p2: NSError) => void; });

	constructor(args: interop.Args<{}, MIDICISession.Initializers>);

	disableProfileOnChannelError(profile: MIDICIProfile, channel: number, error?: interop.Reference<NSError>): boolean;

	enableProfileOnChannelError(profile: MIDICIProfile, channel: number, error?: interop.Reference<NSError>): boolean;

	initWithDiscoveredNodeDataReadyHandlerDisconnectHandler(discoveredNode: MIDICIDiscoveredNode, handler: () => void, disconnectHandler: (p1: MIDICISession, p2: NSError) => void): this;

	profileStateForChannel(channel: number): MIDICIProfileState;

	/**
	 * @since 14.0
	 */
	sendProfileOnChannelProfileData(profile: MIDICIProfile, channel: number, profileSpecificData: NSData): boolean;
}

export namespace MIDICISession {
	/** The initializer token objects MIDICISession answers to, for [interop.initializer.args]. */
	type Initializers = { discoveredNode: MIDICIDiscoveredNode; dataReadyHandler: () => void; disconnectHandler: (p1: MIDICISession, p2: NSError) => void; };
}

export const enum MIDICVStatus {

	kMIDICVStatusNoteOff = 8,

	kMIDICVStatusNoteOn = 9,

	kMIDICVStatusPolyPressure = 10,

	kMIDICVStatusControlChange = 11,

	kMIDICVStatusProgramChange = 12,

	kMIDICVStatusChannelPressure = 13,

	kMIDICVStatusPitchBend = 14,

	kMIDICVStatusRegisteredPNC = 0,

	kMIDICVStatusAssignablePNC = 1,

	kMIDICVStatusRegisteredControl = 2,

	kMIDICVStatusAssignableControl = 3,

	kMIDICVStatusRelRegisteredControl = 4,

	kMIDICVStatusRelAssignableControl = 5,

	kMIDICVStatusPerNotePitchBend = 6,

	kMIDICVStatusPerNoteMgmt = 15
}

export var MIDIChannelsWholePort: number;

/**
 * @since 4.2
 */
export function MIDIClientCreate(name: string, notifyProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<MIDINotification> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null, notifyRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outClient: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 */
export function MIDIClientCreateWithBlock(name: string, outClient: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, notifyBlock: (p1: interop.Pointer | interop.Reference<MIDINotification> | null) => void | null): number;

/**
 * @since 4.2
 */
export function MIDIClientDispose(client: number): number;

export interface MIDIControlTransform {
	controlType: MIDITransformControlType;
	remappedControlType: MIDITransformControlType;
	controlNumber: number;
	transform: MIDITransformType;
	param: number;
}
export var MIDIControlTransform: interop.StructType<MIDIControlTransform>;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIDestinationCreate(client: number, name: string, readProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<MIDIPacketList> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, refCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outDest: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 * @deprecated 100000
 */
export function MIDIDestinationCreateWithBlock(client: number, name: string, outDest: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, readBlock: (p1: interop.Pointer | interop.Reference<MIDIPacketList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): number;

/**
 * @since 14.0
 */
export function MIDIDestinationCreateWithProtocol(client: number, name: string, protocol: MIDIProtocolID, outDest: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, readBlock: (p1: interop.Pointer | interop.Reference<MIDIEventList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): number;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIDeviceAddEntity(device: number, name: string, embedded: boolean, numSourceEndpoints: number, numDestinationEndpoints: number, newEntity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIDeviceCreate(owner: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | ArrayBufferLike | ArrayBufferView | null, name: string, manufacturer: string, model: string, outDevice: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIDeviceDispose(device: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceGetEntity(device: number, entityIndex0: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceGetNumberOfEntities(device: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceListAddDevice(devList: number, dev: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceListDispose(devList: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceListGetDevice(devList: number, index0: number): number;

/**
 * @since 4.2
 */
export function MIDIDeviceListGetNumberOfDevices(devList: number): number;

/**
 * @since 14.0
 */
export function MIDIDeviceNewEntity(device: number, name: string, protocol: MIDIProtocolID, embedded: boolean, numSourceEndpoints: number, numDestinationEndpoints: number, newEntity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIDeviceRemoveEntity(device: number, entity: number): number;

export interface MIDIDriverInterface {
	_reserved: interop.Pointer | interop.Reference<any> | null;
	QueryInterface: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: CFUUIDBytes, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>;
	AddRef: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	Release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	FindDevices: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number) => number>;
	Start: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number) => number>;
	Stop: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null) => number>;
	Configure: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number) => number>;
	Send: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: interop.Pointer | interop.Reference<MIDIPacketList> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number>;
	EnableSource: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number, p3: boolean) => number>;
	Flush: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number>;
	Monitor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number, p3: interop.Pointer | interop.Reference<MIDIPacketList> | null) => number>;
	SendPackets: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: interop.Pointer | interop.Reference<MIDIEventList> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number>;
	MonitorEvents: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | null, p2: number, p3: interop.Pointer | interop.Reference<MIDIEventList> | null) => number>;
}
export var MIDIDriverInterface: interop.StructType<MIDIDriverInterface>;

/**
 * @since 4.2
 */
export function MIDIEndpointDispose(endpt: number): number;

/**
 * @since 4.2
 */
export function MIDIEndpointGetEntity(inEndpoint: number, outEntity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIEndpointGetRefCons(endpt: number, ref1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, ref2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIEndpointSetRefCons(endpt: number, ref1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ref2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIEntityAddOrRemoveEndpoints(entity: number, numSourceEndpoints: number, numDestinationEndpoints: number): number;

/**
 * @since 4.2
 */
export function MIDIEntityGetDestination(entity: number, destIndex0: number): number;

/**
 * @since 4.2
 */
export function MIDIEntityGetDevice(inEntity: number, outDevice: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIEntityGetNumberOfDestinations(entity: number): number;

/**
 * @since 4.2
 */
export function MIDIEntityGetNumberOfSources(entity: number): number;

/**
 * @since 4.2
 */
export function MIDIEntityGetSource(entity: number, sourceIndex0: number): number;

export interface MIDIEventList {
	protocol: MIDIProtocolID;
	numPackets: number;
	packet: interop.Reference<MIDIEventPacket>;
}
export var MIDIEventList: interop.StructType<MIDIEventList>;

/**
 * @since 14.0
 */
export function MIDIEventListAdd(evtlist: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView, listSize: number, curPacket: interop.Pointer | interop.Reference<MIDIEventPacket> | ArrayBufferLike | ArrayBufferView, time: number, wordCount: number, words: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<MIDIEventPacket> | null;

/**
 * @since 14.0
 */
export function MIDIEventListInit(evtlist: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView, protocol: MIDIProtocolID): interop.Pointer | interop.Reference<MIDIEventPacket> | null;

export interface MIDIEventPacket {
	timeStamp: number;
	wordCount: number;
	words: interop.Reference<number>;
}
export var MIDIEventPacket: interop.StructType<MIDIEventPacket>;

/**
 * @since 17.0
 */
export function MIDIEventPacketSysexBytesForGroup(pkt: interop.Pointer | interop.Reference<MIDIEventPacket> | ArrayBufferLike | ArrayBufferView, groupIndex: number, outData: interop.Pointer | interop.Reference<NSData | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIExternalDeviceCreate(name: string, manufacturer: string, model: string, outDevice: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIFlushOutput(dest: number): number;

/**
 * @since 4.2
 */
export function MIDIGetDestination(destIndex0: number): number;

/**
 * @since 4.2
 */
export function MIDIGetDevice(deviceIndex0: number): number;

/**
 * @since 4.2
 */
export function MIDIGetDriverDeviceList(driver: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<MIDIDriverInterface> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIGetDriverIORunLoop(): interop.Unmanaged<any>;

/**
 * @since 4.2
 */
export function MIDIGetExternalDevice(deviceIndex0: number): number;

/**
 * @since 4.2
 */
export function MIDIGetNumberOfDestinations(): number;

/**
 * @since 4.2
 */
export function MIDIGetNumberOfDevices(): number;

/**
 * @since 4.2
 */
export function MIDIGetNumberOfExternalDevices(): number;

/**
 * @since 4.2
 */
export function MIDIGetNumberOfSources(): number;

/**
 * @since 4.2
 */
export function MIDIGetSource(sourceIndex0: number): number;

export interface MIDIIOErrorNotification {
	messageID: MIDINotificationMessageID;
	messageSize: number;
	driverDevice: number;
	errorCode: number;
}
export var MIDIIOErrorNotification: interop.StructType<MIDIIOErrorNotification>;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIInputPortCreate(client: number, portName: string, readProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<MIDIPacketList> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, refCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outPort: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 * @deprecated 100000
 */
export function MIDIInputPortCreateWithBlock(client: number, portName: string, outPort: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, readBlock: (p1: interop.Pointer | interop.Reference<MIDIPacketList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): number;

/**
 * @since 14.0
 */
export function MIDIInputPortCreateWithProtocol(client: number, portName: string, protocol: MIDIProtocolID, outPort: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, receiveBlock: (p1: interop.Pointer | interop.Reference<MIDIEventList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): number;

export const enum MIDIMessageType {

	kMIDIMessageTypeUtility = 0,

	kMIDIMessageTypeSystem = 1,

	kMIDIMessageTypeChannelVoice1 = 2,

	kMIDIMessageTypeSysEx = 3,

	kMIDIMessageTypeChannelVoice2 = 4,

	kMIDIMessageTypeData128 = 5,

	kMIDIMessageTypeFlexData = 13,

	kMIDIMessageTypeUnknownF = 15,

	kMIDIMessageTypeStream = 15,

	kMIDIMessageTypeInvalid = 255
}

export interface MIDIMessage_128 {
	word0: number;
	word1: number;
	word2: number;
	word3: number;
}
export var MIDIMessage_128: interop.StructType<MIDIMessage_128>;

export interface MIDIMessage_64 {
	word0: number;
	word1: number;
}
export var MIDIMessage_64: interop.StructType<MIDIMessage_64>;

export interface MIDIMessage_96 {
	word0: number;
	word1: number;
	word2: number;
}
export var MIDIMessage_96: interop.StructType<MIDIMessage_96>;

/**
 * @since 4.2
 */
export var MIDINetworkBonjourServiceType: string;

/**
 * @since 4.2
 */
export class MIDINetworkConnection extends NSObject {

	static connectionWithHost(host: MIDINetworkHost): MIDINetworkConnection;

	readonly host: MIDINetworkHost;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDINetworkConnection.Initializers>);
}

export namespace MIDINetworkConnection {
	/** The initializer token objects MIDINetworkConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MIDINetworkConnectionPolicy {

	NoOne = 0,

	HostsInContactList = 1,

	Anyone = 2
}

/**
 * @since 4.2
 */
export class MIDINetworkHost extends NSObject {

	static hostWithNameAddressPort(name: string, address: string, port: number): MIDINetworkHost;

	static hostWithNameNetService(name: string, netService: NSNetService): MIDINetworkHost;

	static hostWithNameNetServiceNameNetServiceDomain(name: string, netServiceName: string, netServiceDomain: string): MIDINetworkHost;

	readonly address: string;

	readonly name: string;

	readonly netServiceDomain: string | null;

	readonly netServiceName: string | null;

	readonly port: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDINetworkHost.Initializers>);

	hasSameAddressAs(other: MIDINetworkHost): boolean;
}

export namespace MIDINetworkHost {
	/** The initializer token objects MIDINetworkHost answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.2
 */
export var MIDINetworkNotificationContactsDidChange: string;

/**
 * @since 4.2
 */
export var MIDINetworkNotificationSessionDidChange: string;

/**
 * @since 4.2
 */
export class MIDINetworkSession extends NSObject {

	static defaultSession(): MIDINetworkSession;

	connectionPolicy: MIDINetworkConnectionPolicy;

	enabled: boolean;

	readonly localName: string;

	readonly networkName: string;

	readonly networkPort: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDINetworkSession.Initializers>);

	addConnection(connection: MIDINetworkConnection): boolean;

	addContact(contact: MIDINetworkHost): boolean;

	connections(): NSSet<MIDINetworkConnection>;

	contacts(): NSSet<MIDINetworkHost>;

	destinationEndpoint(): number;

	removeConnection(connection: MIDINetworkConnection): boolean;

	removeContact(contact: MIDINetworkHost): boolean;

	sourceEndpoint(): number;
}

export namespace MIDINetworkSession {
	/** The initializer token objects MIDINetworkSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MIDINoteAttribute {

	kMIDINoteAttributeNone = 0,

	kMIDINoteAttributeManufacturerSpecific = 1,

	kMIDINoteAttributeProfileSpecific = 2,

	kMIDINoteAttributePitch = 3
}

export interface MIDINotification {
	messageID: MIDINotificationMessageID;
	messageSize: number;
}
export var MIDINotification: interop.StructType<MIDINotification>;

export const enum MIDINotificationMessageID {

	kMIDIMsgSetupChanged = 1,

	kMIDIMsgObjectAdded = 2,

	kMIDIMsgObjectRemoved = 3,

	kMIDIMsgPropertyChanged = 4,

	kMIDIMsgThruConnectionsChanged = 5,

	kMIDIMsgSerialPortOwnerChanged = 6,

	kMIDIMsgIOError = 7,

	kMIDIMsgInternalStart = 4096
}

export interface MIDIObjectAddRemoveNotification {
	messageID: MIDINotificationMessageID;
	messageSize: number;
	parent: number;
	parentType: MIDIObjectType;
	child: number;
	childType: MIDIObjectType;
}
export var MIDIObjectAddRemoveNotification: interop.StructType<MIDIObjectAddRemoveNotification>;

/**
 * @since 4.2
 */
export function MIDIObjectFindByUniqueID(inUniqueID: number, outObject: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outObjectType: interop.Pointer | interop.Reference<MIDIObjectType> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIObjectGetDataProperty(obj: number, propertyID: string, outData: interop.Pointer | interop.Reference<NSData | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIObjectGetDictionaryProperty(obj: number, propertyID: string, outDict: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIObjectGetIntegerProperty(obj: number, propertyID: string, outValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIObjectGetProperties(obj: number, outProperties: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, deep: boolean): number;

/**
 * @since 4.2
 */
export function MIDIObjectGetStringProperty(obj: number, propertyID: string, str: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

export interface MIDIObjectPropertyChangeNotification {
	messageID: MIDINotificationMessageID;
	messageSize: number;
	object: number;
	objectType: MIDIObjectType;
	propertyName: string;
}
export var MIDIObjectPropertyChangeNotification: interop.StructType<MIDIObjectPropertyChangeNotification>;

/**
 * @since 4.2
 */
export function MIDIObjectRemoveProperty(obj: number, propertyID: string): number;

/**
 * @since 4.2
 */
export function MIDIObjectSetDataProperty(obj: number, propertyID: string, data: NSData): number;

/**
 * @since 4.2
 */
export function MIDIObjectSetDictionaryProperty(obj: number, propertyID: string, dict: NSDictionary<any, any>): number;

/**
 * @since 4.2
 */
export function MIDIObjectSetIntegerProperty(obj: number, propertyID: string, value: number): number;

/**
 * @since 4.2
 */
export function MIDIObjectSetStringProperty(obj: number, propertyID: string, str: string): number;

export const enum MIDIObjectType {

	kMIDIObjectType_Other = -1,

	kMIDIObjectType_Device = 0,

	kMIDIObjectType_Entity = 1,

	kMIDIObjectType_Source = 2,

	kMIDIObjectType_Destination = 3,

	kMIDIObjectType_ExternalDevice = 16,

	kMIDIObjectType_ExternalEntity = 17,

	kMIDIObjectType_ExternalSource = 18,

	kMIDIObjectType_ExternalDestination = 19
}

/**
 * @since 4.2
 */
export function MIDIOutputPortCreate(client: number, portName: string, outPort: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export interface MIDIPacket {
	timeStamp: number;
	length: number;
	data: interop.Reference<number>;
}
export var MIDIPacket: interop.StructType<MIDIPacket>;

export interface MIDIPacketList {
	numPackets: number;
	packet: interop.Reference<MIDIPacket>;
}
export var MIDIPacketList: interop.StructType<MIDIPacketList>;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIPacketListAdd(pktlist: interop.Pointer | interop.Reference<MIDIPacketList> | ArrayBufferLike | ArrayBufferView, listSize: number, curPacket: interop.Pointer | interop.Reference<MIDIPacket> | ArrayBufferLike | ArrayBufferView, time: number, nData: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<MIDIPacket> | null;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIPacketListInit(pktlist: interop.Pointer | interop.Reference<MIDIPacketList> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<MIDIPacket> | null;

export const enum MIDIPerNoteManagementOptions {

	kMIDIPerNoteManagementReset = 1,

	kMIDIPerNoteManagementDetach = 2
}

/**
 * @since 4.2
 */
export function MIDIPortConnectSource(port: number, source: number, connRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.2
 */
export function MIDIPortDisconnectSource(port: number, source: number): number;

/**
 * @since 4.2
 */
export function MIDIPortDispose(port: number): number;

export const enum MIDIProgramChangeOptions {

	kMIDIProgramChangeBankValid = 1
}

export const enum MIDIProtocolID {

	kMIDIProtocol_1_0 = 1,

	kMIDIProtocol_2_0 = 2
}

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDIReceived(src: number, pktlist: interop.Pointer | interop.Reference<MIDIPacketList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function MIDIReceivedEventList(src: number, evtlist: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIRestart(): number;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDISend(port: number, dest: number, pktlist: interop.Pointer | interop.Reference<MIDIPacketList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function MIDISendEventList(port: number, dest: number, evtlist: interop.Pointer | interop.Reference<MIDIEventList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDISendSysex(request: interop.Pointer | interop.Reference<MIDISysexSendRequest> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function MIDISendUMPSysex(umpRequest: interop.Pointer | interop.Reference<MIDISysexSendRequestUMP> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function MIDISendUMPSysex8(umpRequest: interop.Pointer | interop.Reference<MIDISysexSendRequestUMP> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDISetupAddDevice(device: number): number;

/**
 * @since 4.2
 */
export function MIDISetupAddExternalDevice(device: number): number;

/**
 * @since 4.2
 */
export function MIDISetupRemoveDevice(device: number): number;

/**
 * @since 4.2
 */
export function MIDISetupRemoveExternalDevice(device: number): number;

/**
 * @since 4.2
 * @deprecated 100000
 */
export function MIDISourceCreate(client: number, name: string, outSrc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function MIDISourceCreateWithProtocol(client: number, name: string, protocol: MIDIProtocolID, outSrc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export const enum MIDISysExStatus {

	kMIDISysExStatusComplete = 0,

	kMIDISysExStatusStart = 1,

	kMIDISysExStatusContinue = 2,

	kMIDISysExStatusEnd = 3,

	kMIDISysExStatusMixedDataSetHeader = 8,

	kMIDISysExStatusMixedDataSetPayload = 9
}

export interface MIDISysexSendRequest {
	destination: number;
	data: interop.Pointer | interop.Reference<any> | null;
	bytesToSend: number;
	complete: boolean;
	reserved: interop.Reference<number>;
	completionProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<MIDISysexSendRequest> | null) => void>;
	completionRefCon: interop.Pointer | interop.Reference<any> | null;
}
export var MIDISysexSendRequest: interop.StructType<MIDISysexSendRequest>;

export interface MIDISysexSendRequestUMP {
	destination: number;
	words: interop.Pointer | interop.Reference<number> | null;
	wordsToSend: number;
	complete: boolean;
	completionProc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<MIDISysexSendRequestUMP> | null) => void>;
	completionRefCon: interop.Pointer | interop.Reference<any> | null;
}
export var MIDISysexSendRequestUMP: interop.StructType<MIDISysexSendRequestUMP>;

export const enum MIDISystemStatus {

	kMIDIStatusStartOfExclusive = 240,

	kMIDIStatusEndOfExclusive = 247,

	kMIDIStatusMTC = 241,

	kMIDIStatusSongPosPointer = 242,

	kMIDIStatusSongSelect = 243,

	kMIDIStatusTuneRequest = 246,

	kMIDIStatusTimingClock = 248,

	kMIDIStatusStart = 250,

	kMIDIStatusContinue = 251,

	kMIDIStatusStop = 252,

	kMIDIStatusActiveSending = 254,

	kMIDIStatusActiveSensing = 254,

	kMIDIStatusSystemReset = 255
}

/**
 * @since 4.2
 */
export function MIDIThruConnectionCreate(inPersistentOwnerID: string | null, inConnectionParams: NSData, outConnection: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIThruConnectionDispose(connection: number): number;

export interface MIDIThruConnectionEndpoint {
	endpointRef: number;
	uniqueID: number;
}
export var MIDIThruConnectionEndpoint: interop.StructType<MIDIThruConnectionEndpoint>;

/**
 * @since 4.2
 */
export function MIDIThruConnectionFind(inPersistentOwnerID: string, outConnectionList: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.2
 */
export function MIDIThruConnectionGetParams(connection: number, outConnectionParams: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView): number;

export interface MIDIThruConnectionParams {
	version: number;
	numSources: number;
	sources: interop.Reference<MIDIThruConnectionEndpoint>;
	numDestinations: number;
	destinations: interop.Reference<MIDIThruConnectionEndpoint>;
	channelMap: interop.Reference<number>;
	lowVelocity: number;
	highVelocity: number;
	lowNote: number;
	highNote: number;
	noteNumber: MIDITransform;
	velocity: MIDITransform;
	keyPressure: MIDITransform;
	channelPressure: MIDITransform;
	programChange: MIDITransform;
	pitchBend: MIDITransform;
	filterOutSysEx: number;
	filterOutMTC: number;
	filterOutBeatClock: number;
	filterOutTuneRequest: number;
	reserved2: interop.Reference<number>;
	filterOutAllControls: number;
	numControlTransforms: number;
	numMaps: number;
	reserved3: interop.Reference<number>;
}
export var MIDIThruConnectionParams: interop.StructType<MIDIThruConnectionParams>;

/**
 * @since 4.2
 */
export function MIDIThruConnectionParamsInitialize(inConnectionParams: interop.Pointer | interop.Reference<MIDIThruConnectionParams> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 4.2
 */
export function MIDIThruConnectionSetParams(connection: number, inConnectionParams: NSData): number;

export interface MIDITransform {
	transform: MIDITransformType;
	param: number;
}
export var MIDITransform: interop.StructType<MIDITransform>;

export const enum MIDITransformControlType {

	kMIDIControlType_7Bit = 0,

	kMIDIControlType_14Bit = 1,

	kMIDIControlType_7BitRPN = 2,

	kMIDIControlType_14BitRPN = 3,

	kMIDIControlType_7BitNRPN = 4,

	kMIDIControlType_14BitNRPN = 5
}

export const enum MIDITransformType {

	kMIDITransform_None = 0,

	kMIDITransform_FilterOut = 1,

	kMIDITransform_MapControl = 2,

	kMIDITransform_Add = 8,

	kMIDITransform_Scale = 9,

	kMIDITransform_MinValue = 10,

	kMIDITransform_MaxValue = 11,

	kMIDITransform_MapValue = 12
}

export const enum MIDIUMPCIObjectBackingType {

	kMIDIUMPCIObjectBackingTypeUnknown = 0,

	kMIDIUMPCIObjectBackingTypeVirtual = 1,

	kMIDIUMPCIObjectBackingTypeDriverDevice = 2,

	kMIDIUMPCIObjectBackingTypeUSBMIDI = 3
}

/**
 * @since 18.0
 */
export class MIDIUMPCIProfile extends NSObject {

	readonly enabledChannelCount: number;

	readonly firstChannel: number;

	readonly groupOffset: number;

	readonly isEnabled: boolean;

	readonly name: string;

	readonly profileType: MIDICIProfileType;

	readonly totalChannelCount: number;

	setProfileStateEnabledChannelCountError(isEnabled: boolean, enabledChannelCount: number, error?: interop.Reference<NSError>): boolean;
}

export namespace MIDIUMPCIProfile {
	/** The initializer token objects MIDIUMPCIProfile answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class MIDIUMPEndpoint extends NSObject {

	readonly MIDIDestination: number;

	readonly MIDIProtocol: MIDIProtocolID;

	readonly MIDISource: number;

	readonly deviceInfo: MIDI2DeviceInfo;

	readonly endpointType: MIDIUMPCIObjectBackingType;

	functionBlocks: NSArray<MIDIUMPFunctionBlock>;

	readonly hasJRTSReceiveCapability: boolean;

	readonly hasJRTSTransmitCapability: boolean;

	readonly hasStaticFunctionBlocks: boolean;

	readonly name: string;

	readonly productInstanceID: string;

	readonly supportedMIDIProtocols: MIDIUMPProtocolOptions;
}

export namespace MIDIUMPEndpoint {
	/** The initializer token objects MIDIUMPEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class MIDIUMPEndpointManager extends NSObject {

	readonly UMPEndpoints: NSArray<MIDIUMPEndpoint>;

	static readonly sharedInstance: MIDIUMPEndpointManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MIDIUMPEndpointManager.Initializers>);
}

export namespace MIDIUMPEndpointManager {
	/** The initializer token objects MIDIUMPEndpointManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export var MIDIUMPEndpointObjectKey: string;

/**
 * @since 18.0
 */
export var MIDIUMPEndpointWasAddedNotification: string;

/**
 * @since 18.0
 */
export var MIDIUMPEndpointWasRemovedNotification: string;

/**
 * @since 18.0
 */
export var MIDIUMPEndpointWasUpdatedNotification: string;

/**
 * @since 18.0
 */
export class MIDIUMPFunctionBlock extends NSObject {

	readonly MIDI1Info: MIDIUMPFunctionBlockMIDI1Info;

	readonly UIHint: MIDIUMPFunctionBlockUIHint;

	readonly UMPEndpoint: MIDIUMPEndpoint | null;

	readonly direction: MIDIUMPFunctionBlockDirection;

	readonly firstGroup: number;

	readonly functionBlockID: number;

	readonly isEnabled: boolean;

	readonly maxSysEx8Streams: number;

	readonly midiCIDevice: MIDICIDevice | null;

	readonly name: string;

	readonly totalGroupsSpanned: number;
}

export namespace MIDIUMPFunctionBlock {
	/** The initializer token objects MIDIUMPFunctionBlock answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum MIDIUMPFunctionBlockDirection {

	kMIDIUMPFunctionBlockDirectionUnknown = 0,

	kMIDIUMPFunctionBlockDirectionInput = 1,

	kMIDIUMPFunctionBlockDirectionOutput = 2,

	kMIDIUMPFunctionBlockDirectionBidirectional = 3
}

export const enum MIDIUMPFunctionBlockMIDI1Info {

	kMIDIUMPFunctionBlockMIDI1InfoNotMIDI1 = 0,

	kMIDIUMPFunctionBlockMIDI1InfoUnrestrictedBandwidth = 1,

	kMIDIUMPFunctionBlockMIDI1InfoRestrictedBandwidth = 2
}

/**
 * @since 18.0
 */
export var MIDIUMPFunctionBlockObjectKey: string;

export const enum MIDIUMPFunctionBlockUIHint {

	kMIDIUMPFunctionBlockUIHintUnknown = 0,

	kMIDIUMPFunctionBlockUIHintReceiver = 1,

	kMIDIUMPFunctionBlockUIHintSender = 2,

	kMIDIUMPFunctionBlockUIHintSenderReceiver = 3
}

/**
 * @since 18.0
 */
export var MIDIUMPFunctionBlockWasUpdatedNotification: string;

/**
 * @since 18.0
 */
export class MIDIUMPMutableEndpoint extends MIDIUMPEndpoint {

	readonly isEnabled: boolean;

	mutableFunctionBlocks: NSArray<MIDIUMPMutableFunctionBlock>;

	constructor(o: { name: string; deviceInfo: MIDI2DeviceInfo; productInstanceID: string; MIDIProtocol: MIDIProtocolID; destinationCallback: (p1: interop.Pointer | interop.Reference<MIDIEventList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void; });

	constructor(args: interop.Args<{}, MIDIUMPMutableEndpoint.Initializers>);

	initWithNameDeviceInfoProductInstanceIDMIDIProtocolDestinationCallback(name: string, deviceInfo: MIDI2DeviceInfo, productInstanceID: string, MIDIProtocol: MIDIProtocolID, destinationCallback: (p1: interop.Pointer | interop.Reference<MIDIEventList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): this;

	registerFunctionBlocksMarkAsStaticError(functionBlocks: NSArray<MIDIUMPMutableFunctionBlock> | MIDIUMPMutableFunctionBlock[], markAsStatic: boolean, error?: interop.Reference<NSError>): boolean;

	setEnabledError(isEnabled: boolean, error?: interop.Reference<NSError>): boolean;

	setNameError(name: string, error?: interop.Reference<NSError>): boolean;
}

export namespace MIDIUMPMutableEndpoint {
	/** The initializer token objects MIDIUMPMutableEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; deviceInfo: MIDI2DeviceInfo; productInstanceID: string; MIDIProtocol: MIDIProtocolID; destinationCallback: (p1: interop.Pointer | interop.Reference<MIDIEventList> | null, p2: interop.Pointer | interop.Reference<any> | null) => void; };
}

/**
 * @since 18.0
 */
export class MIDIUMPMutableFunctionBlock extends MIDIUMPFunctionBlock {

	readonly UMPEndpoint: MIDIUMPMutableEndpoint | null;

	constructor(o: { name: string; direction: MIDIUMPFunctionBlockDirection; firstGroup: number; totalGroupsSpanned: number; maxSysEx8Streams: number; MIDI1Info: MIDIUMPFunctionBlockMIDI1Info; UIHint: MIDIUMPFunctionBlockUIHint; isEnabled: boolean; });

	constructor(args: interop.Args<{}, MIDIUMPMutableFunctionBlock.Initializers>);

	initWithNameDirectionFirstGroupTotalGroupsSpannedMaxSysEx8StreamsMIDI1InfoUIHintIsEnabled(name: string, direction: MIDIUMPFunctionBlockDirection, firstGroup: number, totalGroupsSpanned: number, maxSysEx8Streams: number, MIDI1Info: MIDIUMPFunctionBlockMIDI1Info, UIHint: MIDIUMPFunctionBlockUIHint, isEnabled: boolean): this;

	reconfigureWithFirstGroupDirectionMIDI1InfoUIHintError(firstGroup: number, direction: MIDIUMPFunctionBlockDirection, MIDI1Info: MIDIUMPFunctionBlockMIDI1Info, UIHint: MIDIUMPFunctionBlockUIHint, error?: interop.Reference<NSError>): boolean;

	setEnabledError(isEnabled: boolean, error?: interop.Reference<NSError>): boolean;

	setNameError(name: string, error?: interop.Reference<NSError>): boolean;
}

export namespace MIDIUMPMutableFunctionBlock {
	/** The initializer token objects MIDIUMPMutableFunctionBlock answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; direction: MIDIUMPFunctionBlockDirection; firstGroup: number; totalGroupsSpanned: number; maxSysEx8Streams: number; MIDI1Info: MIDIUMPFunctionBlockMIDI1Info; UIHint: MIDIUMPFunctionBlockUIHint; isEnabled: boolean; };
}

export const enum MIDIUMPProtocolOptions {

	kMIDIUMPProtocolOptionsMIDI1 = 1,

	kMIDIUMPProtocolOptionsMIDI2 = 2
}

export const enum MIDIUtilityStatus {

	kMIDIUtilityStatusNOOP = 0,

	kMIDIUtilityStatusJitterReductionClock = 1,

	kMIDIUtilityStatusJitterReductionTimestamp = 2,

	kMIDIUtilityStatusDeltaClockstampTicksPerQuarterNote = 3,

	kMIDIUtilityStatusTicksSinceLastEvent = 4
}

export interface MIDIValueMap {
	value: interop.Reference<number>;
}
export var MIDIValueMap: interop.StructType<MIDIValueMap>;

export const enum UMPStreamMessageFormat {

	kUMPStreamMessageFormatComplete = 0,

	kUMPStreamMessageFormatStart = 1,

	kUMPStreamMessageFormatContinuing = 2,

	kUMPStreamMessageFormatEnd = 3
}

export const enum UMPStreamMessageStatus {

	kUMPStreamMessageStatusEndpointDiscovery = 0,

	kUMPStreamMessageStatusEndpointInfoNotification = 1,

	kUMPStreamMessageStatusDeviceIdentityNotification = 2,

	kUMPStreamMessageStatusEndpointNameNotification = 3,

	kUMPStreamMessageStatusProductInstanceIDNotification = 4,

	kUMPStreamMessageStatusStreamConfigurationRequest = 5,

	kUMPStreamMessageStatusStreamConfigurationNotification = 6,

	kUMPStreamMessageStatusFunctionBlockDiscovery = 16,

	kUMPStreamMessageStatusFunctionBlockInfoNotification = 17,

	kUMPStreamMessageStatusFunctionBlockNameNotification = 18,

	kUMPStreamMessageStatusStartOfClip = 32,

	kUMPStreamMessageStatusEndOfClip = 33
}

export var kMIDI1UPMaxSysexSize: number;

export var kMIDICIPropertyExchangeBadRequestID: number;

export var kMIDIDeviceIDFunctionBlock: number;

export var kMIDIDeviceIDUMPGroup: number;

export const kMIDIIDNotUnique: number;

export const kMIDIInvalidClient: number;

export const kMIDIInvalidPort: number;

export const kMIDIInvalidUniqueID: number;

export const kMIDIMessageSendErr: number;

export const kMIDINoConnection: number;

export const kMIDINoCurrentSetup: number;

export const kMIDINotPermitted: number;

export const kMIDIObjectNotFound: number;

export var kMIDIObjectType_ExternalMask: MIDIObjectType;

/**
 * @since 4.2
 */
export var kMIDIPropertyAdvanceScheduleTimeMuSec: string;

/**
 * @since 18.0
 */
export var kMIDIPropertyAssociatedEndpoint: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyCanRoute: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyConnectionUniqueID: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyDeviceID: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyDisplayName: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyDriverDeviceEditorApp: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyDriverOwner: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyDriverVersion: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyImage: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsBroadcast: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsDrumMachine: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsEffectUnit: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsEmbeddedEntity: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsMixer: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyIsSampler: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyManufacturer: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyMaxReceiveChannels: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyMaxSysExSpeed: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyMaxTransmitChannels: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyModel: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyName: string;

/**
 * @since 4.2
 * @deprecated 13.0
 */
export var kMIDIPropertyNameConfiguration: string;

/**
 * @since 13.0
 */
export var kMIDIPropertyNameConfigurationDictionary: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyOffline: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyPanDisruptsStereo: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyPrivate: string;

/**
 * @since 14.0
 */
export var kMIDIPropertyProtocolID: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceiveChannels: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesBankSelectLSB: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesBankSelectMSB: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesClock: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesMTC: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesNotes: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyReceivesProgramChanges: string;

/**
 * @since 4.2
 */
export var kMIDIPropertySingleRealtimeEntity: string;

/**
 * @since 4.2
 */
export var kMIDIPropertySupportsGeneralMIDI: string;

/**
 * @since 4.2
 */
export var kMIDIPropertySupportsMMC: string;

/**
 * @since 4.2
 */
export var kMIDIPropertySupportsShowControl: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitChannels: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsBankSelectLSB: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsBankSelectMSB: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsClock: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsMTC: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsNotes: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyTransmitsProgramChanges: string;

/**
 * @since 17.0
 */
export var kMIDIPropertyUMPActiveGroupBitmap: string;

/**
 * @since 17.0
 */
export var kMIDIPropertyUMPCanTransmitGroupless: string;

/**
 * @since 4.2
 */
export var kMIDIPropertyUniqueID: string;

export const kMIDIServerStartErr: number;

export const kMIDISetupFormatErr: number;

export const kMIDIThruConnection_MaxEndpoints: number;

export var kMIDIUInteger14Max: number;

export var kMIDIUInteger28Max: number;

export var kMIDIUInteger2Max: number;

export var kMIDIUInteger4Max: number;

export var kMIDIUInteger7Max: number;

export const kMIDIUnknownEndpoint: number;

export const kMIDIUnknownError: number;

export const kMIDIUnknownProperty: number;

export const kMIDIWrongEndpointType: number;

export const kMIDIWrongPropertyType: number;

export const kMIDIWrongThread: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreMIDI": typeof import("ns:native/ios/CoreMIDI");
	}
}

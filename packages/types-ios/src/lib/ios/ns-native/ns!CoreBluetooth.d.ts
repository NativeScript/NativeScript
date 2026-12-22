/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreBluetooth" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCopying, NSData, NSDictionary, NSError, NSInputStream, NSOutputStream, NSUUID } from "ns:native/ios/Foundation";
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

export const enum CBATTError {

	Success = 0,

	InvalidHandle = 1,

	ReadNotPermitted = 2,

	WriteNotPermitted = 3,

	InvalidPdu = 4,

	InsufficientAuthentication = 5,

	RequestNotSupported = 6,

	InvalidOffset = 7,

	InsufficientAuthorization = 8,

	PrepareQueueFull = 9,

	AttributeNotFound = 10,

	AttributeNotLong = 11,

	InsufficientEncryptionKeySize = 12,

	InvalidAttributeValueLength = 13,

	UnlikelyError = 14,

	InsufficientEncryption = 15,

	UnsupportedGroupType = 16,

	InsufficientResources = 17
}

export var CBATTErrorDomain: string;

/**
 * @since 6.0
 */
export class CBATTRequest extends NSObject {

	readonly central: CBCentral;

	readonly characteristic: CBCharacteristic;

	readonly offset: number;

	value: NSData | null;
}

export namespace CBATTRequest {
	/** The initializer token objects CBATTRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export var CBAdvertisementDataIsConnectable: string;

export var CBAdvertisementDataLocalNameKey: string;

export var CBAdvertisementDataManufacturerDataKey: string;

/**
 * @since 6.0
 */
export var CBAdvertisementDataOverflowServiceUUIDsKey: string;

export var CBAdvertisementDataServiceDataKey: string;

export var CBAdvertisementDataServiceUUIDsKey: string;

/**
 * @since 7.0
 */
export var CBAdvertisementDataSolicitedServiceUUIDsKey: string;

export var CBAdvertisementDataTxPowerLevelKey: string;

/**
 * @since 8.0
 */
export class CBAttribute extends NSObject {

	readonly UUID: CBUUID;
}

export namespace CBAttribute {
	/** The initializer token objects CBAttribute answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 6.0
 */
export const enum CBAttributePermissions {

	Readable = 1,

	Writeable = 2,

	ReadEncryptionRequired = 4,

	WriteEncryptionRequired = 8
}

/**
 * @since 6.0
 */
export class CBCentral extends CBPeer {

	readonly maximumUpdateValueLength: number;
}

export namespace CBCentral {
	/** The initializer token objects CBCentral answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 5.0
 */
export class CBCentralManager extends CBManager {

	/**
	 * @since 13.0
	 */
	static supportsFeatures(features: CBCentralManagerFeature): boolean;

	delegate: CBCentralManagerDelegate | null;

	/**
	 * @since 9.0
	 */
	readonly isScanning: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { delegate: CBCentralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; });

	/**
	 * @since 7.0
	 */
	constructor(o: { delegate: CBCentralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, CBCentralManager.Initializers>);

	cancelPeripheralConnection(peripheral: CBPeripheral): void;

	connectPeripheralOptions(peripheral: CBPeripheral, options: NSDictionary<string, any> | null): void;

	initWithDelegateQueue(delegate: CBCentralManagerDelegate | null, queue: NSObject & OS_dispatch_queue | null): this;

	/**
	 * @since 7.0
	 */
	initWithDelegateQueueOptions(delegate: CBCentralManagerDelegate | null, queue: NSObject & OS_dispatch_queue | null, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 13.0
	 */
	registerForConnectionEventsWithOptions(options: NSDictionary<string, any> | null): void;

	/**
	 * @since 7.0
	 */
	retrieveConnectedPeripheralsWithServices(serviceUUIDs: NSArray<CBUUID> | CBUUID[]): NSArray<CBPeripheral>;

	/**
	 * @since 7.0
	 */
	retrievePeripheralsWithIdentifiers(identifiers: NSArray<NSUUID> | NSUUID[]): NSArray<CBPeripheral>;

	scanForPeripheralsWithServicesOptions(serviceUUIDs: NSArray<CBUUID> | CBUUID[] | null, options: NSDictionary<string, any> | null): void;

	stopScan(): void;
}

export namespace CBCentralManager {
	/** The initializer token objects CBCentralManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { delegate: CBCentralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; } | { delegate: CBCentralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; options: NSDictionary<string, any> | null; };
}

export interface CBCentralManagerDelegate extends NSObjectProtocol {

	/**
	 * @since 13.0
	 */
	centralManagerConnectionEventDidOccurForPeripheral?(central: CBCentralManager, event: CBConnectionEvent, peripheral: CBPeripheral): void;

	centralManagerDidConnectPeripheral?(central: CBCentralManager, peripheral: CBPeripheral): void;

	centralManagerDidDisconnectPeripheralError?(central: CBCentralManager, peripheral: CBPeripheral, error: NSError | null): void;

	centralManagerDidDisconnectPeripheralTimestampIsReconnectingError?(central: CBCentralManager, peripheral: CBPeripheral, timestamp: number, isReconnecting: boolean, error: NSError | null): void;

	centralManagerDidDiscoverPeripheralAdvertisementDataRSSI?(central: CBCentralManager, peripheral: CBPeripheral, advertisementData: NSDictionary<string, any>, RSSI: number): void;

	centralManagerDidFailToConnectPeripheralError?(central: CBCentralManager, peripheral: CBPeripheral, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	centralManagerDidUpdateANCSAuthorizationForPeripheral?(central: CBCentralManager, peripheral: CBPeripheral): void;

	centralManagerDidUpdateState(central: CBCentralManager): void;

	centralManagerWillRestoreState?(central: CBCentralManager, dict: NSDictionary<string, any>): void;
}
export var CBCentralManagerDelegate: {

	prototype: CBCentralManagerDelegate;
};

export const enum CBCentralManagerFeature {

	ExtendedScanAndConnect = 1,

	ChannelSounding = 1024
}

/**
 * @since 16.0
 */
export var CBCentralManagerOptionDeviceAccessForMedia: string;

/**
 * @since 7.0
 */
export var CBCentralManagerOptionRestoreIdentifierKey: string;

/**
 * @since 7.0
 */
export var CBCentralManagerOptionShowPowerAlertKey: string;

/**
 * @since 7.0
 */
export var CBCentralManagerRestoredStatePeripheralsKey: string;

/**
 * @since 7.0
 */
export var CBCentralManagerRestoredStateScanOptionsKey: string;

/**
 * @since 7.0
 */
export var CBCentralManagerRestoredStateScanServicesKey: string;

export var CBCentralManagerScanOptionAllowDuplicatesKey: string;

/**
 * @since 7.0
 */
export var CBCentralManagerScanOptionSolicitedServiceUUIDsKey: string;

/**
 * @since 5.0
 * @deprecated 10.0
 */
export const enum CBCentralManagerState {

	Unknown = 0,

	Resetting = 1,

	Unsupported = 2,

	Unauthorized = 3,

	PoweredOff = 4,

	PoweredOn = 5
}

/**
 * @since 27.0
 */
export class CBChannelSoundingProcedureResults extends NSObject {

	readonly distance: number;
}

export namespace CBChannelSoundingProcedureResults {
	/** The initializer token objects CBChannelSoundingProcedureResults answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class CBChannelSoundingSessionConfiguration extends NSObject {

	readonly role: CBChannelSoundingSessionConfigurationRole;

	constructor(o: { role: CBChannelSoundingSessionConfigurationRole; });

	constructor(args: interop.Args<{}, CBChannelSoundingSessionConfiguration.Initializers>);

	initWithRole(role: CBChannelSoundingSessionConfigurationRole): this;
}

export namespace CBChannelSoundingSessionConfiguration {
	/** The initializer token objects CBChannelSoundingSessionConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { role: CBChannelSoundingSessionConfigurationRole; };
}

/**
 * @since 27.0
 */
export const enum CBChannelSoundingSessionConfigurationRole {

	Initiator = 0
}

/**
 * @since 5.0
 */
export class CBCharacteristic extends CBAttribute {

	readonly descriptors: NSArray<CBDescriptor> | null;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	readonly isBroadcasted: boolean;

	readonly isNotifying: boolean;

	readonly properties: CBCharacteristicProperties;

	readonly service: CBService | null;

	readonly value: NSData | null;
}

export namespace CBCharacteristic {
	/** The initializer token objects CBCharacteristic answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CBCharacteristicProperties {

	PropertyBroadcast = 1,

	PropertyRead = 2,

	PropertyWriteWithoutResponse = 4,

	PropertyWrite = 8,

	PropertyNotify = 16,

	PropertyIndicate = 32,

	PropertyAuthenticatedSignedWrites = 64,

	PropertyExtendedProperties = 128,

	PropertyNotifyEncryptionRequired = 256,

	PropertyIndicateEncryptionRequired = 512
}

export const enum CBCharacteristicWriteType {

	WithResponse = 0,

	WithoutResponse = 1
}

/**
 * @since 17.0
 */
export var CBConnectPeripheralOptionEnableAutoReconnect: string;

/**
 * @since 13.0
 */
export var CBConnectPeripheralOptionEnableTransportBridgingKey: string;

/**
 * @since 6.0
 */
export var CBConnectPeripheralOptionNotifyOnConnectionKey: string;

export var CBConnectPeripheralOptionNotifyOnDisconnectionKey: string;

/**
 * @since 6.0
 */
export var CBConnectPeripheralOptionNotifyOnNotificationKey: string;

/**
 * @since 13.0
 */
export var CBConnectPeripheralOptionRequiresANCS: string;

/**
 * @since 6.0
 */
export var CBConnectPeripheralOptionStartDelayKey: string;

export const enum CBConnectionEvent {

	PeerDisconnected = 0,

	PeerConnected = 1
}

/**
 * @since 13.0
 */
export var CBConnectionEventMatchingOptionPeripheralUUIDs: string;

/**
 * @since 13.0
 */
export var CBConnectionEventMatchingOptionServiceUUIDs: string;

/**
 * @since 5.0
 */
export class CBDescriptor extends CBAttribute {

	readonly characteristic: CBCharacteristic | null;

	readonly value: any | null;
}

export namespace CBDescriptor {
	/** The initializer token objects CBDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CBError {

	Unknown = 0,

	InvalidParameters = 1,

	InvalidHandle = 2,

	NotConnected = 3,

	OutOfSpace = 4,

	OperationCancelled = 5,

	ConnectionTimeout = 6,

	PeripheralDisconnected = 7,

	UUIDNotAllowed = 8,

	AlreadyAdvertising = 9,

	ConnectionFailed = 10,

	ConnectionLimitReached = 11,

	UnkownDevice = 12,

	UnknownDevice = 12,

	OperationNotSupported = 13,

	PeerRemovedPairingInformation = 14,

	EncryptionTimedOut = 15,

	TooManyLEPairedDevices = 16,

	LeGattExceededBackgroundNotificationLimit = 17,

	LeGattNearBackgroundNotificationLimit = 18,

	ChannelSoundingConfigurationFailed = 19,

	ChannelSoundingProcedureFailed = 20
}

export var CBErrorDomain: string;

/**
 * @since 11.0
 */
export class CBL2CAPChannel extends NSObject {

	readonly PSM: number;

	readonly inputStream: NSInputStream;

	readonly outputStream: NSOutputStream;

	readonly peer: CBPeer;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CBL2CAPChannel.Initializers>);
}

export namespace CBL2CAPChannel {
	/** The initializer token objects CBL2CAPChannel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class CBManager extends NSObject {

	/**
	 * @since 13.0
	 * @deprecated 13.1
	 */
	readonly authorization: CBManagerAuthorization;

	readonly state: CBManagerState;

	/**
	 * @since 13.1
	 */
	static readonly authorization: CBManagerAuthorization;
}

export namespace CBManager {
	/** The initializer token objects CBManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum CBManagerAuthorization {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	AllowedAlways = 3
}

/**
 * @since 10.0
 */
export const enum CBManagerState {

	Unknown = 0,

	Resetting = 1,

	Unsupported = 2,

	Unauthorized = 3,

	PoweredOff = 4,

	PoweredOn = 5
}

/**
 * @since 6.0
 */
export class CBMutableCharacteristic extends CBCharacteristic {

	descriptors: NSArray<CBDescriptor> | null;

	permissions: CBAttributePermissions;

	properties: CBCharacteristicProperties;

	/**
	 * @since 7.0
	 */
	readonly subscribedCentrals: NSArray<CBCentral> | null;

	value: NSData | null;

	/**
	 * @since 6.0
	 */
	constructor(o: { type: CBUUID; properties: CBCharacteristicProperties; value: NSData | null; permissions: CBAttributePermissions; });

	constructor(args: interop.Args<{}, CBMutableCharacteristic.Initializers>);

	/**
	 * @since 6.0
	 */
	initWithTypePropertiesValuePermissions(UUID: CBUUID, properties: CBCharacteristicProperties, value: NSData | null, permissions: CBAttributePermissions): this;
}

export namespace CBMutableCharacteristic {
	/** The initializer token objects CBMutableCharacteristic answers to, for [interop.initializer.args]. */
	type Initializers = { type: CBUUID; properties: CBCharacteristicProperties; value: NSData | null; permissions: CBAttributePermissions; };
}

/**
 * @since 6.0
 */
export class CBMutableDescriptor extends CBDescriptor {

	/**
	 * @since 6.0
	 */
	constructor(o: { type: CBUUID; value: any | null; });

	constructor(args: interop.Args<{}, CBMutableDescriptor.Initializers>);

	/**
	 * @since 6.0
	 */
	initWithTypeValue(UUID: CBUUID, value: any | null): this;
}

export namespace CBMutableDescriptor {
	/** The initializer token objects CBMutableDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { type: CBUUID; value: any | null; };
}

/**
 * @since 6.0
 */
export class CBMutableService extends CBService {

	characteristics: NSArray<CBCharacteristic> | null;

	includedServices: NSArray<CBService> | null;

	/**
	 * @since 6.0
	 */
	constructor(o: { type: CBUUID; primary: boolean; });

	constructor(args: interop.Args<{}, CBMutableService.Initializers>);

	/**
	 * @since 6.0
	 */
	initWithTypePrimary(UUID: CBUUID, isPrimary: boolean): this;
}

export namespace CBMutableService {
	/** The initializer token objects CBMutableService answers to, for [interop.initializer.args]. */
	type Initializers = { type: CBUUID; primary: boolean; };
}

/**
 * @since 8.0
 */
export class CBPeer extends NSObject implements NSCopying {

	/**
	 * @since 7.0
	 */
	readonly identifier: NSUUID;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CBPeer {
	/** The initializer token objects CBPeer answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 5.0
 */
export class CBPeripheral extends CBPeer {

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	readonly RSSI: number | null;

	/**
	 * @since 13.0
	 */
	readonly ancsAuthorized: boolean;

	/**
	 * @since 11.0
	 */
	readonly canSendWriteWithoutResponse: boolean;

	delegate: CBPeripheralDelegate | null;

	readonly name: string | null;

	readonly services: NSArray<CBService> | null;

	readonly state: CBPeripheralState;

	/**
	 * @since 27.0
	 */
	cancelChannelSoundingSession(): void;

	discoverCharacteristicsForService(characteristicUUIDs: NSArray<CBUUID> | CBUUID[] | null, service: CBService): void;

	discoverDescriptorsForCharacteristic(characteristic: CBCharacteristic): void;

	discoverIncludedServicesForService(includedServiceUUIDs: NSArray<CBUUID> | CBUUID[] | null, service: CBService): void;

	discoverServices(serviceUUIDs: NSArray<CBUUID> | CBUUID[] | null): void;

	/**
	 * @since 9.0
	 */
	maximumWriteValueLengthForType(type: CBCharacteristicWriteType): number;

	/**
	 * @since 11.0
	 */
	openL2CAPChannel(PSM: number): void;

	readRSSI(): void;

	readValueForCharacteristic(characteristic: CBCharacteristic): void;

	readValueForDescriptor(descriptor: CBDescriptor): void;

	setNotifyValueForCharacteristic(enabled: boolean, characteristic: CBCharacteristic): void;

	/**
	 * @since 27.0
	 */
	startChannelSoundingSession(configuration: CBChannelSoundingSessionConfiguration): void;

	writeValueForCharacteristicType(data: NSData, characteristic: CBCharacteristic, type: CBCharacteristicWriteType): void;

	writeValueForDescriptor(data: NSData, descriptor: CBDescriptor): void;
}

export namespace CBPeripheral {
	/** The initializer token objects CBPeripheral answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface CBPeripheralDelegate extends NSObjectProtocol {

	/**
	 * @since 27.0
	 */
	peripheralDidCompleteChannelSoundingSession?(peripheral: CBPeripheral, error: NSError | null): void;

	peripheralDidDiscoverCharacteristicsForServiceError?(peripheral: CBPeripheral, service: CBService, error: NSError | null): void;

	peripheralDidDiscoverDescriptorsForCharacteristicError?(peripheral: CBPeripheral, characteristic: CBCharacteristic, error: NSError | null): void;

	peripheralDidDiscoverIncludedServicesForServiceError?(peripheral: CBPeripheral, service: CBService, error: NSError | null): void;

	peripheralDidDiscoverServices?(peripheral: CBPeripheral, error: NSError | null): void;

	/**
	 * @since 7.0
	 */
	peripheralDidModifyServices?(peripheral: CBPeripheral, invalidatedServices: NSArray<CBService> | CBService[]): void;

	peripheralDidOpenL2CAPChannelError?(peripheral: CBPeripheral, channel: CBL2CAPChannel | null, error: NSError | null): void;

	/**
	 * @since 8.0
	 */
	peripheralDidReadRSSIError?(peripheral: CBPeripheral, RSSI: number, error: NSError | null): void;

	/**
	 * @since 27.0
	 */
	peripheralDidReceiveChannelSoundingProcedureResultsError?(peripheral: CBPeripheral, results: CBChannelSoundingProcedureResults | null, error: NSError | null): void;

	/**
	 * @since 6.0
	 */
	peripheralDidUpdateName?(peripheral: CBPeripheral): void;

	peripheralDidUpdateNotificationStateForCharacteristicError?(peripheral: CBPeripheral, characteristic: CBCharacteristic, error: NSError | null): void;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	peripheralDidUpdateRSSIError?(peripheral: CBPeripheral, error: NSError | null): void;

	peripheralDidUpdateValueForCharacteristicError?(peripheral: CBPeripheral, characteristic: CBCharacteristic, error: NSError | null): void;

	peripheralDidUpdateValueForDescriptorError?(peripheral: CBPeripheral, descriptor: CBDescriptor, error: NSError | null): void;

	peripheralDidWriteValueForCharacteristicError?(peripheral: CBPeripheral, characteristic: CBCharacteristic, error: NSError | null): void;

	peripheralDidWriteValueForDescriptorError?(peripheral: CBPeripheral, descriptor: CBDescriptor, error: NSError | null): void;

	peripheralIsReadyToSendWriteWithoutResponse?(peripheral: CBPeripheral): void;
}
export var CBPeripheralDelegate: {

	prototype: CBPeripheralDelegate;
};

/**
 * @since 6.0
 */
export class CBPeripheralManager extends CBManager {

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	static authorizationStatus(): CBPeripheralManagerAuthorizationStatus;

	delegate: CBPeripheralManagerDelegate | null;

	readonly isAdvertising: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 6.0
	 */
	constructor(o: { delegate: CBPeripheralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; });

	/**
	 * @since 7.0
	 */
	constructor(o: { delegate: CBPeripheralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, CBPeripheralManager.Initializers>);

	addService(service: CBMutableService): void;

	/**
	 * @since 6.0
	 */
	initWithDelegateQueue(delegate: CBPeripheralManagerDelegate | null, queue: NSObject & OS_dispatch_queue | null): this;

	/**
	 * @since 7.0
	 */
	initWithDelegateQueueOptions(delegate: CBPeripheralManagerDelegate | null, queue: NSObject & OS_dispatch_queue | null, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 11.0
	 */
	publishL2CAPChannelWithEncryption(encryptionRequired: boolean): void;

	removeAllServices(): void;

	removeService(service: CBMutableService): void;

	respondToRequestWithResult(request: CBATTRequest, result: CBATTError): void;

	setDesiredConnectionLatencyForCentral(latency: CBPeripheralManagerConnectionLatency, central: CBCentral): void;

	startAdvertising(advertisementData: NSDictionary<string, any> | null): void;

	stopAdvertising(): void;

	/**
	 * @since 11.0
	 */
	unpublishL2CAPChannel(PSM: number): void;

	updateValueForCharacteristicOnSubscribedCentrals(value: NSData, characteristic: CBMutableCharacteristic, centrals: NSArray<CBCentral> | CBCentral[] | null): boolean;
}

export namespace CBPeripheralManager {
	/** The initializer token objects CBPeripheralManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { delegate: CBPeripheralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; } | { delegate: CBPeripheralManagerDelegate | null; queue: NSObject & OS_dispatch_queue | null; options: NSDictionary<string, any> | null; };
}

/**
 * @since 7.0
 * @deprecated 13.0
 */
export const enum CBPeripheralManagerAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 6.0
 */
export const enum CBPeripheralManagerConnectionLatency {

	Low = 0,

	Medium = 1,

	High = 2
}

export interface CBPeripheralManagerDelegate extends NSObjectProtocol {

	peripheralManagerCentralDidSubscribeToCharacteristic?(peripheral: CBPeripheralManager, central: CBCentral, characteristic: CBCharacteristic): void;

	peripheralManagerCentralDidUnsubscribeFromCharacteristic?(peripheral: CBPeripheralManager, central: CBCentral, characteristic: CBCharacteristic): void;

	peripheralManagerDidAddServiceError?(peripheral: CBPeripheralManager, service: CBService, error: NSError | null): void;

	peripheralManagerDidOpenL2CAPChannelError?(peripheral: CBPeripheralManager, channel: CBL2CAPChannel | null, error: NSError | null): void;

	peripheralManagerDidPublishL2CAPChannelError?(peripheral: CBPeripheralManager, PSM: number, error: NSError | null): void;

	peripheralManagerDidReceiveReadRequest?(peripheral: CBPeripheralManager, request: CBATTRequest): void;

	peripheralManagerDidReceiveWriteRequests?(peripheral: CBPeripheralManager, requests: NSArray<CBATTRequest> | CBATTRequest[]): void;

	peripheralManagerDidStartAdvertisingError?(peripheral: CBPeripheralManager, error: NSError | null): void;

	peripheralManagerDidUnpublishL2CAPChannelError?(peripheral: CBPeripheralManager, PSM: number, error: NSError | null): void;

	peripheralManagerDidUpdateState(peripheral: CBPeripheralManager): void;

	peripheralManagerIsReadyToUpdateSubscribers?(peripheral: CBPeripheralManager): void;

	peripheralManagerWillRestoreState?(peripheral: CBPeripheralManager, dict: NSDictionary<string, any>): void;
}
export var CBPeripheralManagerDelegate: {

	prototype: CBPeripheralManagerDelegate;
};

/**
 * @since 7.0
 */
export var CBPeripheralManagerOptionRestoreIdentifierKey: string;

/**
 * @since 7.0
 */
export var CBPeripheralManagerOptionShowPowerAlertKey: string;

/**
 * @since 7.0
 */
export var CBPeripheralManagerRestoredStateAdvertisementDataKey: string;

/**
 * @since 7.0
 */
export var CBPeripheralManagerRestoredStateServicesKey: string;

/**
 * @since 6.0
 * @deprecated 10.0
 */
export const enum CBPeripheralManagerState {

	Unknown = 0,

	Resetting = 1,

	Unsupported = 2,

	Unauthorized = 3,

	PoweredOff = 4,

	PoweredOn = 5
}

/**
 * @since 7.0
 */
export const enum CBPeripheralState {

	Disconnected = 0,

	Connecting = 1,

	Connected = 2,

	Disconnecting = 3
}

/**
 * @since 5.0
 */
export class CBService extends CBAttribute {

	readonly characteristics: NSArray<CBCharacteristic> | null;

	readonly includedServices: NSArray<CBService> | null;

	readonly isPrimary: boolean;

	readonly peripheral: CBPeripheral | null;
}

export namespace CBService {
	/** The initializer token objects CBService answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 5.0
 */
export class CBUUID extends NSObject implements NSCopying {

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static UUIDWithCFUUID(theUUID: any): CBUUID;

	static UUIDWithData(theData: NSData): CBUUID;

	/**
	 * @since 7.0
	 */
	static UUIDWithNSUUID(theUUID: NSUUID): CBUUID;

	static UUIDWithString(theString: string): CBUUID;

	/**
	 * @since 7.1
	 */
	readonly UUIDString: string;

	readonly data: NSData;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CBUUID.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CBUUID {
	/** The initializer token objects CBUUID answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var CBUUIDCharacteristicAggregateFormatString: string;

export var CBUUIDCharacteristicExtendedPropertiesString: string;

export var CBUUIDCharacteristicFormatString: string;

export var CBUUIDCharacteristicObservationScheduleString: string;

export var CBUUIDCharacteristicUserDescriptionString: string;

export var CBUUIDCharacteristicValidRangeString: string;

export var CBUUIDClientCharacteristicConfigurationString: string;

/**
 * @since 11.0
 */
export var CBUUIDL2CAPPSMCharacteristicString: string;

export var CBUUIDServerCharacteristicConfigurationString: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreBluetooth": typeof import("ns:native/ios/CoreBluetooth");
	}
}

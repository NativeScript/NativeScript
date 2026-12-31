/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/HomeKit" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { CLRegion } from "ns:native/ios/CoreLocation";
import { NSArray, NSCalendar, NSCoder, NSCopying, NSData, NSDateComponents, NSError, NSMutableCopying, NSPredicate, NSPredicateOperatorType, NSSet, NSTimeZone, NSURL, NSUUID, NSXPCConnection } from "ns:native/ios/Foundation";
import type { NativeModules } from "ns:native";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UITraitCollection, UIView } from "ns:native/ios/UIKit";
export * from "ns:native/ios/UIKit";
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
 * @since 11.2
 */
export class HMAccessControl extends NSObject {
}

export namespace HMAccessControl {
	/** The initializer token objects HMAccessControl answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class HMAccessory extends NSObject {

	/**
	 * @since 26.1
	 */
	readonly HAPInstanceID: number | null;

	readonly blocked: boolean;

	readonly bridged: boolean;

	/**
	 * @since 13.0
	 */
	readonly bridgedAccessories: NSArray<HMAccessory>;

	/**
	 * @since 10.0
	 */
	readonly cameraProfiles: NSArray<HMCameraProfile> | null;

	/**
	 * @since 9.0
	 */
	readonly category: HMAccessoryCategory;

	delegate: HMAccessoryDelegate | null;

	/**
	 * @since 11.0
	 */
	readonly firmwareVersion: string | null;

	/**
	 * @since 10.0
	 */
	readonly home: HMHome | null;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly identifier: NSUUID;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly identifiersForBridgedAccessories: NSArray<NSUUID> | null;

	/**
	 * @since 11.0
	 */
	readonly manufacturer: string | null;

	/**
	 * @since 16.1
	 */
	readonly matterNodeID: number | null;

	/**
	 * @since 11.0
	 */
	readonly model: string | null;

	readonly name: string;

	/**
	 * @since 11.0
	 */
	readonly profiles: NSArray<HMAccessoryProfile>;

	readonly reachable: boolean;

	readonly room: HMRoom | null;

	readonly services: NSArray<HMService>;

	/**
	 * @since 11.3
	 */
	readonly supportsIdentify: boolean;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifiersForBridgedAccessories: NSArray<NSUUID> | null;

	/**
	 * @since 26.1
	 */
	readonly vendorAccessory: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAccessory.Initializers>);

	identifyWithCompletionHandler(completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMAccessory {
	/** The initializer token objects HMAccessory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class HMAccessoryBrowser extends NSObject {

	delegate: HMAccessoryBrowserDelegate | null;

	readonly discoveredAccessories: NSArray<HMAccessory>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAccessoryBrowser.Initializers>);

	startSearchingForNewAccessories(): void;

	stopSearchingForNewAccessories(): void;
}

export namespace HMAccessoryBrowser {
	/** The initializer token objects HMAccessoryBrowser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface HMAccessoryBrowserDelegate extends NSObjectProtocol {

	accessoryBrowserDidFindNewAccessory?(browser: HMAccessoryBrowser, accessory: HMAccessory): void;

	accessoryBrowserDidRemoveNewAccessory?(browser: HMAccessoryBrowser, accessory: HMAccessory): void;
}
export var HMAccessoryBrowserDelegate: {

	prototype: HMAccessoryBrowserDelegate;
};

/**
 * @since 9.0
 */
export class HMAccessoryCategory extends NSObject {

	readonly categoryType: string;

	readonly localizedDescription: string;
}

export namespace HMAccessoryCategory {
	/** The initializer token objects HMAccessoryCategory answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.2
 */
export var HMAccessoryCategoryTypeAirConditioner: string;

/**
 * @since 10.2
 */
export var HMAccessoryCategoryTypeAirDehumidifier: string;

/**
 * @since 10.2
 */
export var HMAccessoryCategoryTypeAirHeater: string;

/**
 * @since 10.2
 */
export var HMAccessoryCategoryTypeAirHumidifier: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeAirPort: string;

/**
 * @since 10.2
 */
export var HMAccessoryCategoryTypeAirPurifier: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeAudioReceiver: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeBridge: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeDoor: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeDoorLock: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeFan: string;

/**
 * @since 11.2
 */
export var HMAccessoryCategoryTypeFaucet: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeGarageDoorOpener: string;

/**
 * @since 10.0
 */
export var HMAccessoryCategoryTypeIPCamera: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeLightbulb: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeOther: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeOutlet: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeProgrammableSwitch: string;

/**
 * @since 9.3
 */
export var HMAccessoryCategoryTypeRangeExtender: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeSecuritySystem: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeSensor: string;

/**
 * @since 11.2
 */
export var HMAccessoryCategoryTypeShowerHead: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeSpeaker: string;

/**
 * @since 11.2
 */
export var HMAccessoryCategoryTypeSprinkler: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeSwitch: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeTelevision: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeTelevisionSetTopBox: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeTelevisionStreamingStick: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeThermostat: string;

/**
 * @since 10.0
 */
export var HMAccessoryCategoryTypeVideoDoorbell: string;

/**
 * @since 18.0
 */
export var HMAccessoryCategoryTypeWiFiRouter: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeWindow: string;

/**
 * @since 9.0
 */
export var HMAccessoryCategoryTypeWindowCovering: string;

/**
 * @since 8.0
 */
export interface HMAccessoryDelegate extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	accessoryDidAddProfile?(accessory: HMAccessory, profile: HMAccessoryProfile): void;

	/**
	 * @since 11.0
	 */
	accessoryDidRemoveProfile?(accessory: HMAccessory, profile: HMAccessoryProfile): void;

	accessoryDidUpdateAssociatedServiceTypeForService?(accessory: HMAccessory, service: HMService): void;

	/**
	 * @since 11.0
	 */
	accessoryDidUpdateFirmwareVersion?(accessory: HMAccessory, firmwareVersion: string): void;

	accessoryDidUpdateName?(accessory: HMAccessory): void;

	accessoryDidUpdateNameForService?(accessory: HMAccessory, service: HMService): void;

	accessoryDidUpdateReachability?(accessory: HMAccessory): void;

	accessoryDidUpdateServices?(accessory: HMAccessory): void;

	accessoryServiceDidUpdateValueForCharacteristic?(accessory: HMAccessory, service: HMService, characteristic: HMCharacteristic): void;
}
export var HMAccessoryDelegate: {

	prototype: HMAccessoryDelegate;
};

/**
 * @since 13.0
 */
export class HMAccessoryOwnershipToken extends NSObject {

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, HMAccessoryOwnershipToken.Initializers>);

	initWithData(data: NSData): this;
}

export namespace HMAccessoryOwnershipToken {
	/** The initializer token objects HMAccessoryOwnershipToken answers to, for [interop.initializer.args]. */
	type Initializers = { data: NSData; };
}

/**
 * @since 10.0
 */
export class HMAccessoryProfile extends NSObject {

	readonly accessory: HMAccessory | null;

	readonly services: NSArray<HMService>;

	readonly uniqueIdentifier: NSUUID;
}

export namespace HMAccessoryProfile {
	/** The initializer token objects HMAccessoryProfile answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class HMAccessorySetupManager extends NSObject {

	/**
	 * @since 27.0
	 */
	static readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAccessorySetupManager.Initializers>);

	/**
	 * @since 15.4
	 */
	performAccessorySetupUsingRequestCompletionHandler(request: HMAccessorySetupRequest, completion: (p1: HMAccessorySetupResult | null, p2: NSError | null) => void): void;
}

export namespace HMAccessorySetupManager {
	/** The initializer token objects HMAccessorySetupManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.3
 */
export class HMAccessorySetupPayload extends NSObject {

	constructor(o: { URL: NSURL | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { URL: NSURL; ownershipToken: HMAccessoryOwnershipToken | null; });

	constructor(args: interop.Args<{}, HMAccessorySetupPayload.Initializers>);

	initWithURL(setupPayloadURL: NSURL | null): this;

	/**
	 * @since 13.0
	 */
	initWithURLOwnershipToken(setupPayloadURL: NSURL, ownershipToken: HMAccessoryOwnershipToken | null): this;
}

export namespace HMAccessorySetupPayload {
	/** The initializer token objects HMAccessorySetupPayload answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL | null; } | { URL: NSURL; ownershipToken: HMAccessoryOwnershipToken | null; };
}

/**
 * @since 15.4
 */
export class HMAccessorySetupRequest extends NSObject implements NSCopying {

	homeUniqueIdentifier: NSUUID | null;

	matterPayload: (NativeModules extends { "ns:native/ios/Matter": { MTRSetupPayload: { prototype: infer T } } } ? T : NSObject) | null;

	payload: HMAccessorySetupPayload | null;

	suggestedAccessoryName: string | null;

	suggestedRoomUniqueIdentifier: NSUUID | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAccessorySetupRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMAccessorySetupRequest {
	/** The initializer token objects HMAccessorySetupRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.4
 */
export class HMAccessorySetupResult extends NSObject implements NSCopying {

	readonly accessoryUniqueIdentifiers: NSArray<NSUUID>;

	readonly homeUniqueIdentifier: NSUUID;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMAccessorySetupResult {
	/** The initializer token objects HMAccessorySetupResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class HMAction extends NSObject {

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAction.Initializers>);
}

export namespace HMAction {
	/** The initializer token objects HMAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class HMActionSet extends NSObject {

	/**
	 * @since 9.0
	 */
	readonly actionSetType: string;

	readonly actions: NSSet<HMAction>;

	readonly executing: boolean;

	/**
	 * @since 10.0
	 */
	readonly lastExecutionDate: Date | null;

	readonly name: string;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	addActionCompletionHandler(action: HMAction, completion: (p1: NSError | null) => void): void;

	removeActionCompletionHandler(action: HMAction, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMActionSet {
	/** The initializer token objects HMActionSet answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export var HMActionSetTypeHomeArrival: string;

/**
 * @since 9.0
 */
export var HMActionSetTypeHomeDeparture: string;

/**
 * @since 9.0
 */
export var HMActionSetTypeSleep: string;

/**
 * @since 10.0
 */
export var HMActionSetTypeTriggerOwned: string;

/**
 * @since 9.0
 */
export var HMActionSetTypeUserDefined: string;

/**
 * @since 9.0
 */
export var HMActionSetTypeWakeUp: string;

export class HMAddAccessoryRequest extends NSObject {

	readonly accessoryCategory: HMAccessoryCategory;

	readonly accessoryName: string;

	readonly home: HMHome;

	/**
	 * @since 13.0
	 * @deprecated 13.0
	 */
	readonly requiresOwnershipToken: boolean;

	readonly requiresSetupPayloadURL: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMAddAccessoryRequest.Initializers>);

	payloadWithOwnershipToken(ownershipToken: HMAccessoryOwnershipToken): HMAccessorySetupPayload | null;

	payloadWithURLOwnershipToken(setupPayloadURL: NSURL, ownershipToken: HMAccessoryOwnershipToken): HMAccessorySetupPayload | null;
}

export namespace HMAddAccessoryRequest {
	/** The initializer token objects HMAddAccessoryRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class HMCalendarEvent extends HMTimeEvent implements NSCopying, NSMutableCopying {

	readonly fireDateComponents: NSDateComponents;

	constructor(o: { fireDateComponents: NSDateComponents; });

	constructor(args: interop.Args<{}, HMCalendarEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithFireDateComponents(fireDateComponents: NSDateComponents): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMCalendarEvent {
	/** The initializer token objects HMCalendarEvent answers to, for [interop.initializer.args]. */
	type Initializers = { fireDateComponents: NSDateComponents; };
}

/**
 * @since 10.0
 */
export class HMCameraAudioControl extends HMCameraControl {

	readonly mute: HMCharacteristic | null;

	readonly volume: HMCharacteristic | null;
}

export namespace HMCameraAudioControl {
	/** The initializer token objects HMCameraAudioControl answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum HMCameraAudioStreamSetting {

	Muted = 1,

	IncomingAudioAllowed = 2,

	BidirectionalAudioAllowed = 3
}

/**
 * @since 10.0
 */
export class HMCameraControl extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraControl.Initializers>);
}

export namespace HMCameraControl {
	/** The initializer token objects HMCameraControl answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class HMCameraProfile extends HMAccessoryProfile {

	readonly microphoneControl: HMCameraAudioControl | null;

	readonly settingsControl: HMCameraSettingsControl | null;

	readonly snapshotControl: HMCameraSnapshotControl | null;

	readonly speakerControl: HMCameraAudioControl | null;

	readonly streamControl: HMCameraStreamControl | null;
}

export namespace HMCameraProfile {
	/** The initializer token objects HMCameraProfile answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class HMCameraSettingsControl extends HMCameraControl {

	readonly currentHorizontalTilt: HMCharacteristic | null;

	readonly currentVerticalTilt: HMCharacteristic | null;

	readonly digitalZoom: HMCharacteristic | null;

	readonly imageMirroring: HMCharacteristic | null;

	readonly imageRotation: HMCharacteristic | null;

	readonly nightVision: HMCharacteristic | null;

	readonly opticalZoom: HMCharacteristic | null;

	readonly targetHorizontalTilt: HMCharacteristic | null;

	readonly targetVerticalTilt: HMCharacteristic | null;
}

export namespace HMCameraSettingsControl {
	/** The initializer token objects HMCameraSettingsControl answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class HMCameraSnapshot extends HMCameraSource {

	readonly captureDate: Date;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraSnapshot.Initializers>);
}

export namespace HMCameraSnapshot {
	/** The initializer token objects HMCameraSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class HMCameraSnapshotControl extends HMCameraControl {

	delegate: HMCameraSnapshotControlDelegate | null;

	readonly mostRecentSnapshot: HMCameraSnapshot | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraSnapshotControl.Initializers>);

	takeSnapshot(): void;
}

export namespace HMCameraSnapshotControl {
	/** The initializer token objects HMCameraSnapshotControl answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface HMCameraSnapshotControlDelegate extends NSObjectProtocol {

	cameraSnapshotControlDidTakeSnapshotError?(cameraSnapshotControl: HMCameraSnapshotControl, snapshot: HMCameraSnapshot | null, error: NSError | null): void;

	cameraSnapshotControlDidUpdateMostRecentSnapshot?(cameraSnapshotControl: HMCameraSnapshotControl): void;
}
export var HMCameraSnapshotControlDelegate: {

	prototype: HMCameraSnapshotControlDelegate;
};

/**
 * @since 10.0
 */
export class HMCameraSource extends NSObject {

	/**
	 * @since 14.5
	 */
	readonly aspectRatio: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraSource.Initializers>);
}

export namespace HMCameraSource {
	/** The initializer token objects HMCameraSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class HMCameraStream extends HMCameraSource {

	readonly audioStreamSetting: HMCameraAudioStreamSetting;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraStream.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	setAudioStreamSetting(audioStreamSetting: HMCameraAudioStreamSetting): void;

	updateAudioStreamSettingCompletionHandler(audioStreamSetting: HMCameraAudioStreamSetting, completion: (p1: NSError | null) => void): void;
}

export namespace HMCameraStream {
	/** The initializer token objects HMCameraStream answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class HMCameraStreamControl extends HMCameraControl {

	readonly cameraStream: HMCameraStream | null;

	delegate: HMCameraStreamControlDelegate | null;

	readonly streamState: HMCameraStreamState;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCameraStreamControl.Initializers>);

	startStream(): void;

	stopStream(): void;
}

export namespace HMCameraStreamControl {
	/** The initializer token objects HMCameraStreamControl answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface HMCameraStreamControlDelegate extends NSObjectProtocol {

	cameraStreamControlDidStartStream?(cameraStreamControl: HMCameraStreamControl): void;

	cameraStreamControlDidStopStreamWithError?(cameraStreamControl: HMCameraStreamControl, error: NSError | null): void;
}
export var HMCameraStreamControlDelegate: {

	prototype: HMCameraStreamControlDelegate;
};

export const enum HMCameraStreamState {

	Starting = 1,

	Streaming = 2,

	Stopping = 3,

	NotStreaming = 4
}

/**
 * @since 10.0
 */
export class HMCameraView extends UIView {

	static appearance(): HMCameraView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): HMCameraView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): HMCameraView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): HMCameraView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): HMCameraView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): HMCameraView; // inherited from UIAppearance

	cameraSource: HMCameraSource | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, HMCameraView.Initializers>);
}

export namespace HMCameraView {
	/** The initializer token objects HMCameraView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 8.0
 */
export class HMCharacteristic extends NSObject {

	readonly characteristicType: string;

	/**
	 * @since 9.0
	 */
	readonly localizedDescription: string;

	readonly metadata: HMCharacteristicMetadata | null;

	readonly notificationEnabled: boolean;

	readonly properties: NSArray<string>;

	readonly service: HMService | null;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	readonly value: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCharacteristic.Initializers>);

	enableNotificationCompletionHandler(enable: boolean, completion: (p1: NSError | null) => void): void;

	readValueWithCompletionHandler(completion: (p1: NSError | null) => void): void;

	updateAuthorizationDataCompletionHandler(data: NSData | null, completion: (p1: NSError | null) => void): void;

	writeValueCompletionHandler(value: any | null, completion: (p1: NSError | null) => void): void;
}

export namespace HMCharacteristic {
	/** The initializer token objects HMCharacteristic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class HMCharacteristicEvent<TriggerValueType> extends HMEvent implements NSCopying, NSMutableCopying {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<TriggerValueType>(): HMCharacteristicEvent<TriggerValueType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<TriggerValueType>(): HMCharacteristicEvent<TriggerValueType>; // inherited from NSObject

	readonly characteristic: HMCharacteristic;

	readonly triggerValue: any | null;

	constructor(o: { characteristic: HMCharacteristic; triggerValue: any | null; });

	constructor(args: interop.Args<{}, HMCharacteristicEvent.Initializers<TriggerValueType>>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithCharacteristicTriggerValue(characteristic: HMCharacteristic, triggerValue: any | null): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	updateTriggerValueCompletionHandler(triggerValue: any | null, completion: (p1: NSError | null) => void): void;
}

export namespace HMCharacteristicEvent {
	/** The initializer token objects HMCharacteristicEvent answers to, for [interop.initializer.args]. */
	type Initializers<TriggerValueType> = { characteristic: HMCharacteristic; triggerValue: any | null; };
}

/**
 * @since 9.0
 */
export var HMCharacteristicKeyPath: string;

/**
 * @since 8.0
 */
export class HMCharacteristicMetadata extends NSObject {

	readonly format: string | null;

	readonly manufacturerDescription: string | null;

	readonly maxLength: number | null;

	readonly maximumValue: number | null;

	readonly minimumValue: number | null;

	readonly stepValue: number | null;

	readonly units: string | null;

	/**
	 * @since 10.0
	 */
	readonly validValues: NSArray<number> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMCharacteristicMetadata.Initializers>);
}

export namespace HMCharacteristicMetadata {
	/** The initializer token objects HMCharacteristicMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatArray: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatBool: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatData: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatDictionary: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatFloat: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatInt: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatString: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatTLV8: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatUInt16: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatUInt32: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatUInt64: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataFormatUInt8: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataUnitsArcDegree: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataUnitsCelsius: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataUnitsFahrenheit: string;

/**
 * @since 9.3
 */
export var HMCharacteristicMetadataUnitsLux: string;

/**
 * @since 10.0
 */
export var HMCharacteristicMetadataUnitsMicrogramsPerCubicMeter: string;

/**
 * @since 10.0
 */
export var HMCharacteristicMetadataUnitsPartsPerMillion: string;

/**
 * @since 8.0
 */
export var HMCharacteristicMetadataUnitsPercentage: string;

/**
 * @since 8.3
 */
export var HMCharacteristicMetadataUnitsSeconds: string;

/**
 * @since 9.3
 */
export var HMCharacteristicPropertyHidden: string;

/**
 * @since 8.0
 */
export var HMCharacteristicPropertyReadable: string;

/**
 * @since 18.0
 */
export var HMCharacteristicPropertyRequiresAuthorizationData: string;

/**
 * @since 8.0
 */
export var HMCharacteristicPropertySupportsEventNotification: string;

/**
 * @since 8.0
 */
export var HMCharacteristicPropertyWritable: string;

/**
 * @since 11.0
 */
export class HMCharacteristicThresholdRangeEvent extends HMEvent implements NSCopying, NSMutableCopying {

	readonly characteristic: HMCharacteristic;

	readonly thresholdRange: HMNumberRange;

	constructor(o: { characteristic: HMCharacteristic; thresholdRange: HMNumberRange; });

	constructor(args: interop.Args<{}, HMCharacteristicThresholdRangeEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithCharacteristicThresholdRange(characteristic: HMCharacteristic, thresholdRange: HMNumberRange): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMCharacteristicThresholdRangeEvent {
	/** The initializer token objects HMCharacteristicThresholdRangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { characteristic: HMCharacteristic; thresholdRange: HMNumberRange; };
}

/**
 * @since 10.2
 */
export var HMCharacteristicTypeActive: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeActiveIdentifier: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeAdminOnlyAccess: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeAirParticulateDensity: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeAirParticulateSize: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeAirQuality: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeAudioFeedback: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeBatteryLevel: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeBrightness: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonDioxideDetected: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonDioxideLevel: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonDioxidePeakLevel: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonMonoxideDetected: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonMonoxideLevel: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCarbonMonoxidePeakLevel: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeChargingState: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeClosedCaptions: string;

/**
 * @since 11.0
 */
export var HMCharacteristicTypeColorTemperature: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeConfiguredName: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeContactState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCoolingThreshold: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentAirPurifierState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCurrentDoorState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentFanState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentHeaterCoolerState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCurrentHeatingCooling: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCurrentHorizontalTilt: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentHumidifierDehumidifierState: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCurrentLightLevel: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCurrentLockMechanismState: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeCurrentMediaState: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCurrentPosition: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCurrentRelativeHumidity: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCurrentSecuritySystemState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentSlatState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeCurrentTemperature: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeCurrentTilt: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeCurrentVerticalTilt: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeCurrentVisibilityState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeDehumidifierThreshold: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeDigitalZoom: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeFilterChangeIndication: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeFilterLifeLevel: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeFilterResetChangeIndication: string;

/**
 * @since 8.0
 * @deprecated 11.0
 */
export var HMCharacteristicTypeFirmwareVersion: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeHardwareVersion: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeHeatingThreshold: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeHoldPosition: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeHue: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeHumidifierThreshold: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeIdentifier: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeIdentify: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeImageMirroring: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeImageRotation: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeInUse: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeInputDeviceType: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeInputEvent: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeInputSourceType: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeIsConfigured: string;

/**
 * @since 10.3
 */
export var HMCharacteristicTypeLabelIndex: string;

/**
 * @since 10.3
 */
export var HMCharacteristicTypeLabelNamespace: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeLeakDetected: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeLockManagementAutoSecureTimeout: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeLockManagementControlPoint: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeLockMechanismLastKnownAction: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeLockPhysicalControls: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeLogs: string;

/**
 * @since 8.0
 * @deprecated 11.0
 */
export var HMCharacteristicTypeManufacturer: string;

/**
 * @since 8.0
 * @deprecated 11.0
 */
export var HMCharacteristicTypeModel: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeMotionDetected: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeMute: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeName: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeNightVision: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeNitrogenDioxideDensity: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeObstructionDetected: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeOccupancyDetected: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeOpticalZoom: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeOutletInUse: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeOutputState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeOzoneDensity: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypePM10Density: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypePM2_5Density: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypePictureMode: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypePositionState: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypePowerModeSelection: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypePowerState: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeProgramMode: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeRemainingDuration: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeRemoteKey: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeRotationDirection: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeRotationSpeed: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeRouterStatus: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeSaturation: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeSecuritySystemAlarmType: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeSelectedStreamConfiguration: string;

/**
 * @since 8.0
 * @deprecated 11.0
 */
export var HMCharacteristicTypeSerialNumber: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeSetDuration: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeSetupStreamEndpoint: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeSlatType: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeSmokeDetected: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeSoftwareVersion: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeStatusActive: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeStatusFault: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeStatusJammed: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeStatusLowBattery: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeStatusTampered: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeStreamingStatus: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeSulphurDioxideDensity: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeSupportedAudioStreamConfiguration: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeSupportedRTPConfiguration: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeSupportedVideoStreamConfiguration: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeSwingMode: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeTargetAirPurifierState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTargetDoorState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeTargetFanState: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeTargetHeaterCoolerState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTargetHeatingCooling: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeTargetHorizontalTilt: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeTargetHumidifierDehumidifierState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTargetLockMechanismState: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeTargetMediaState: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeTargetPosition: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTargetRelativeHumidity: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeTargetSecuritySystemState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTargetTemperature: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeTargetTilt: string;

/**
 * @since 9.0
 */
export var HMCharacteristicTypeTargetVerticalTilt: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeTargetVisibilityState: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeTemperatureUnits: string;

/**
 * @since 11.2
 */
export var HMCharacteristicTypeValveType: string;

/**
 * @since 8.0
 */
export var HMCharacteristicTypeVersion: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeVolatileOrganicCompoundDensity: string;

/**
 * @since 10.0
 */
export var HMCharacteristicTypeVolume: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeVolumeControlType: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeVolumeSelector: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeWANStatusList: string;

/**
 * @since 10.2
 */
export var HMCharacteristicTypeWaterLevel: string;

/**
 * @since 18.0
 */
export var HMCharacteristicTypeWiFiSatelliteStatus: string;

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueActivationState {

	Inactive = 0,

	Active = 1
}

/**
 * @since 9.0
 */
export const enum HMCharacteristicValueAirParticulateSize {

	Size2_5 = 0,

	Size10 = 1
}

/**
 * @since 9.0
 */
export const enum HMCharacteristicValueAirQuality {

	Unknown = 0,

	Excellent = 1,

	Good = 2,

	Fair = 3,

	Inferior = 4,

	Poor = 5
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueBatteryStatus {

	Normal = 0,

	Low = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueCarbonDioxideDetectionStatus {

	NotDetected = 0,

	Detected = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueCarbonMonoxideDetectionStatus {

	NotDetected = 0,

	Detected = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueChargingState {

	None = 0,

	InProgress = 1,

	NotChargeable = 2
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueClosedCaptions {

	Disabled = 0,

	Enabled = 1
}

/**
 * @since 11.2
 */
export const enum HMCharacteristicValueConfigurationState {

	NotConfigured = 0,

	Configured = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueContactState {

	Detected = 0,

	None = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueCurrentAirPurifierState {

	Inactive = 0,

	Idle = 1,

	Active = 2
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueCurrentFanState {

	Inactive = 0,

	Idle = 1,

	Active = 2
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueCurrentHeaterCoolerState {

	Inactive = 0,

	Idle = 1,

	Heating = 2,

	Cooling = 3
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueCurrentHeatingCooling {

	Off = 0,

	Heat = 1,

	Cool = 2
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueCurrentHumidifierDehumidifierState {

	Inactive = 0,

	Idle = 1,

	Humidifying = 2,

	Dehumidifying = 3
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueCurrentMediaState {

	Playing = 0,

	Paused = 1,

	Stopped = 2,

	Unknown = 3,

	Loading = 4,

	Interrupted = 5
}

/**
 * @since 9.0
 */
export const enum HMCharacteristicValueCurrentSecuritySystemState {

	StayArm = 0,

	AwayArm = 1,

	NightArm = 2,

	Disarmed = 3,

	Triggered = 4
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueCurrentSlatState {

	Stationary = 0,

	Jammed = 1,

	Oscillating = 2
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueCurrentVisibilityState {

	Shown = 0,

	Hidden = 1,

	Connected = 2,

	AlwaysShown = 3
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueDoorState {

	Open = 0,

	Closed = 1,

	Opening = 2,

	Closing = 3,

	Stopped = 4
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueFilterChange {

	NotNeeded = 0,

	Needed = 1
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueHeatingCooling {

	Off = 0,

	Heat = 1,

	Cool = 2,

	Auto = 3
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueInputDeviceType {

	Other = 0,

	TV = 1,

	Recording = 2,

	Tuner = 3,

	Playback = 4,

	AudioSystem = 5,

	None = 6
}

/**
 * @since 10.3
 */
export const enum HMCharacteristicValueInputEvent {

	SinglePress = 0,

	DoublePress = 1,

	LongPress = 2
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueInputSourceType {

	Other = 0,

	HomeScreen = 1,

	Tuner = 2,

	HDMI = 3,

	CompositeVideo = 4,

	SVideo = 5,

	ComponentVideo = 6,

	DVI = 7,

	AirPlay = 8,

	USB = 9,

	Application = 10
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueJammedStatus {

	None = 0,

	Jammed = 1
}

/**
 * @since 9.0
 */
export var HMCharacteristicValueKeyPath: string;

/**
 * @since 10.3
 */
export const enum HMCharacteristicValueLabelNamespace {

	Dot = 0,

	Numeral = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueLeakStatus {

	None = 0,

	Detected = 1
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueLockMechanismLastKnownAction {

	SecuredUsingPhysicalMovementInterior = 0,

	UnsecuredUsingPhysicalMovementInterior = 1,

	SecuredUsingPhysicalMovementExterior = 2,

	UnsecuredUsingPhysicalMovementExterior = 3,

	SecuredWithKeypad = 4,

	UnsecuredWithKeypad = 5,

	SecuredRemotely = 6,

	UnsecuredRemotely = 7,

	SecuredWithAutomaticSecureTimeout = 8,

	SecuredUsingPhysicalMovement = 9,

	UnsecuredUsingPhysicalMovement = 10
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueLockMechanismState {

	Unsecured = 0,

	Secured = 1,

	Jammed = 2,

	Unknown = 3
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueLockPhysicalControlsState {

	NotLocked = 0,

	Locked = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueOccupancyStatus {

	NotOccupied = 0,

	Occupied = 1
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValuePictureMode {

	Standard = 0,

	Movie = 1,

	Sport = 2,

	Game = 3,

	Photo = 4,

	Vivid = 5,

	Dark = 6,

	Bright = 7,

	Computer = 8,

	Night = 9,

	Calibrated = 10,

	Custom1 = 11,

	Custom2 = 12,

	Custom3 = 13
}

/**
 * @since 9.0
 */
export const enum HMCharacteristicValuePositionState {

	Closing = 0,

	Opening = 1,

	Stopped = 2
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValuePowerModeSelection {

	Show = 0,

	Hide = 1
}

/**
 * @since 11.2
 */
export const enum HMCharacteristicValueProgramMode {

	NotScheduled = 0,

	Scheduled = 1,

	ScheduleOverriddenToManual = 2
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueRemoteKey {

	Rewind = 0,

	FastForward = 1,

	NextTrack = 2,

	PreviousTrack = 3,

	ArrowUp = 4,

	ArrowDown = 5,

	ArrowLeft = 6,

	ArrowRight = 7,

	Select = 8,

	Back = 9,

	Exit = 10,

	PlayPause = 11,

	Play = 12,

	Pause = 13,

	Menu = 14,

	Info = 15,

	Home = 16
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueRotationDirection {

	Clockwise = 0,

	CounterClockwise = 1
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueRouterStatus {

	Ready = 0,

	NotReady = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueSecuritySystemAlarmType {

	NoAlarm = 0,

	Unknown = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueSlatType {

	Horizontal = 0,

	Vertical = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueSmokeDetectionStatus {

	None = 0,

	Detected = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueStatusFault {

	NoFault = 0,

	GeneralFault = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueSwingMode {

	Disabled = 0,

	Enabled = 1
}

/**
 * @since 10.0
 */
export const enum HMCharacteristicValueTamperedStatus {

	None = 0,

	Tampered = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueTargetAirPurifierState {

	Manual = 0,

	Automatic = 1
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueTargetDoorState {

	Open = 0,

	Closed = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueTargetFanState {

	Manual = 0,

	Automatic = 1
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueTargetHeaterCoolerState {

	Automatic = 0,

	Heat = 1,

	Cool = 2
}

/**
 * @since 10.2
 */
export const enum HMCharacteristicValueTargetHumidifierDehumidifierState {

	Automatic = 0,

	Humidify = 1,

	Dehumidify = 2
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueTargetLockMechanismState {

	Unsecured = 0,

	Secured = 1
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueTargetMediaState {

	Play = 0,

	Pause = 1,

	Stop = 2
}

/**
 * @since 9.0
 */
export const enum HMCharacteristicValueTargetSecuritySystemState {

	StayArm = 0,

	AwayArm = 1,

	NightArm = 2,

	Disarm = 3
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueTargetVisibilityState {

	Show = 0,

	Hide = 1
}

/**
 * @since 8.0
 */
export const enum HMCharacteristicValueTemperatureUnit {

	Celsius = 0,

	Fahrenheit = 1
}

/**
 * @since 11.2
 */
export const enum HMCharacteristicValueUsageState {

	NotInUse = 0,

	InUse = 1
}

/**
 * @since 11.2
 */
export const enum HMCharacteristicValueValveType {

	GenericValve = 0,

	Irrigation = 1,

	ShowerHead = 2,

	WaterFaucet = 3
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueVolumeControlType {

	None = 0,

	Relative = 1,

	RelativeWithCurrent = 2,

	Absolute = 3
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueVolumeSelector {

	VolumeIncrement = 0,

	VolumeDecrement = 1
}

/**
 * @since 18.0
 */
export const enum HMCharacteristicValueWiFiSatelliteStatus {

	Unknown = 0,

	Connected = 1,

	NotConnected = 2
}

/**
 * @since 8.0
 */
export class HMCharacteristicWriteAction<TargetValueType> extends HMAction {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<TargetValueType>(): HMCharacteristicWriteAction<TargetValueType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<TargetValueType>(): HMCharacteristicWriteAction<TargetValueType>; // inherited from NSObject

	readonly characteristic: HMCharacteristic;

	readonly targetValue: any;

	constructor(o: { characteristic: HMCharacteristic; targetValue: any; });

	constructor(args: interop.Args<{}, HMCharacteristicWriteAction.Initializers<TargetValueType>>);

	initWithCharacteristicTargetValue(characteristic: HMCharacteristic, targetValue: any): this;

	updateTargetValueCompletionHandler(targetValue: any, completion: (p1: NSError | null) => void): void;
}

export namespace HMCharacteristicWriteAction {
	/** The initializer token objects HMCharacteristicWriteAction answers to, for [interop.initializer.args]. */
	type Initializers<TargetValueType> = { characteristic: HMCharacteristic; targetValue: any; };
}

/**
 * @since 11.0
 */
export class HMDurationEvent extends HMTimeEvent implements NSCopying, NSMutableCopying {

	readonly duration: number;

	constructor(o: { duration: number; });

	constructor(args: interop.Args<{}, HMDurationEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithDuration(duration: number): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMDurationEvent {
	/** The initializer token objects HMDurationEvent answers to, for [interop.initializer.args]. */
	type Initializers = { duration: number; };
}

/**
 * @since 8.0
 */
export const enum HMErrorCode {

	UnexpectedError = -1,

	AlreadyExists = 1,

	NotFound = 2,

	InvalidParameter = 3,

	AccessoryNotReachable = 4,

	ReadOnlyCharacteristic = 5,

	WriteOnlyCharacteristic = 6,

	NotificationNotSupported = 7,

	OperationTimedOut = 8,

	AccessoryPoweredOff = 9,

	AccessDenied = 10,

	ObjectAssociatedToAnotherHome = 11,

	ObjectNotAssociatedToAnyHome = 12,

	ObjectAlreadyAssociatedToHome = 13,

	AccessoryIsBusy = 14,

	OperationInProgress = 15,

	AccessoryOutOfResources = 16,

	InsufficientPrivileges = 17,

	AccessoryPairingFailed = 18,

	InvalidDataFormatSpecified = 19,

	NilParameter = 20,

	UnconfiguredParameter = 21,

	InvalidClass = 22,

	OperationCancelled = 23,

	RoomForHomeCannotBeInZone = 24,

	NoActionsInActionSet = 25,

	NoRegisteredActionSets = 26,

	MissingParameter = 27,

	FireDateInPast = 28,

	RoomForHomeCannotBeUpdated = 29,

	ActionInAnotherActionSet = 30,

	ObjectWithSimilarNameExistsInHome = 31,

	HomeWithSimilarNameExists = 32,

	RenameWithSimilarName = 33,

	CannotRemoveNonBridgeAccessory = 34,

	NameContainsProhibitedCharacters = 35,

	NameDoesNotStartWithValidCharacters = 36,

	UserIDNotEmailAddress = 37,

	UserDeclinedAddingUser = 38,

	UserDeclinedRemovingUser = 39,

	UserDeclinedInvite = 40,

	UserManagementFailed = 41,

	RecurrenceTooSmall = 42,

	InvalidValueType = 43,

	ValueLowerThanMinimum = 44,

	ValueHigherThanMaximum = 45,

	StringLongerThanMaximum = 46,

	HomeAccessNotAuthorized = 47,

	OperationNotSupported = 48,

	MaximumObjectLimitReached = 49,

	AccessorySentInvalidResponse = 50,

	StringShorterThanMinimum = 51,

	GenericError = 52,

	SecurityFailure = 53,

	CommunicationFailure = 54,

	MessageAuthenticationFailed = 55,

	InvalidMessageSize = 56,

	AccessoryDiscoveryFailed = 57,

	ClientRequestError = 58,

	AccessoryResponseError = 59,

	NameDoesNotEndWithValidCharacters = 60,

	AccessoryIsBlocked = 61,

	InvalidAssociatedServiceType = 62,

	ActionSetExecutionFailed = 63,

	ActionSetExecutionPartialSuccess = 64,

	ActionSetExecutionInProgress = 65,

	AccessoryOutOfCompliance = 66,

	DataResetFailure = 67,

	NotificationAlreadyEnabled = 68,

	RecurrenceMustBeOnSpecifiedBoundaries = 69,

	DateMustBeOnSpecifiedBoundaries = 70,

	CannotActivateTriggerTooFarInFuture = 71,

	RecurrenceTooLarge = 72,

	ReadWritePartialSuccess = 73,

	ReadWriteFailure = 74,

	NotSignedIntoiCloud = 75,

	KeychainSyncNotEnabled = 76,

	CloudDataSyncInProgress = 77,

	NetworkUnavailable = 78,

	AddAccessoryFailed = 79,

	MissingEntitlement = 80,

	CannotUnblockNonBridgeAccessory = 81,

	DeviceLocked = 82,

	CannotRemoveBuiltinActionSet = 83,

	LocationForHomeDisabled = 84,

	NotAuthorizedForLocationServices = 85,

	ReferToUserManual = 86,

	InvalidOrMissingAuthorizationData = 87,

	BridgedAccessoryNotReachable = 88,

	NotAuthorizedForMicrophoneAccess = 89,

	IncompatibleNetwork = 90,

	NoHomeHub = 91,

	NoCompatibleHomeHub = 92,

	IncompatibleAccessory = 93,

	IncompatibleHomeHub = 92,

	ObjectWithSimilarNameExists = 95,

	OwnershipFailure = 96,

	MaximumAccessoriesOfTypeInHome = 97,

	WiFiCredentialGenerationFailed = 98,

	EnterpriseNetworkNotSupported = 99,

	TimedOutWaitingForAccessory = 100,

	AccessoryCommunicationFailure = 101,

	FailedToJoinNetwork = 102,

	AccessoryIsSuspended = 103,

	PartialCommunicationFailure = 104,

	HomeUpgradeRequired = 105
}

/**
 * @since 8.0
 */
export var HMErrorDomain: string;

/**
 * @since 9.0
 */
export class HMEvent extends NSObject {

	/**
	 * @since 11.0
	 */
	static isSupportedForHome(home: HMHome): boolean;

	readonly uniqueIdentifier: NSUUID;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMEvent.Initializers>);
}

export namespace HMEvent {
	/** The initializer token objects HMEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class HMEventTrigger extends HMTrigger {

	static predicateForEvaluatingTriggerOccurringAfterDateWithComponents(dateComponents: NSDateComponents): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForEvaluatingTriggerOccurringAfterSignificantEvent(significantEvent: HMSignificantTimeEvent): NSPredicate;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	static predicateForEvaluatingTriggerOccurringAfterSignificantEventApplyingOffset(significantEvent: string, offset: NSDateComponents | null): NSPredicate;

	static predicateForEvaluatingTriggerOccurringBeforeDateWithComponents(dateComponents: NSDateComponents): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForEvaluatingTriggerOccurringBeforeSignificantEvent(significantEvent: HMSignificantTimeEvent): NSPredicate;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	static predicateForEvaluatingTriggerOccurringBeforeSignificantEventApplyingOffset(significantEvent: string, offset: NSDateComponents | null): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForEvaluatingTriggerOccurringBetweenDateWithComponentsSecondDateWithComponents(firstDateComponents: NSDateComponents, secondDateWithComponents: NSDateComponents): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForEvaluatingTriggerOccurringBetweenSignificantEventSecondSignificantEvent(firstSignificantEvent: HMSignificantTimeEvent, secondSignificantEvent: HMSignificantTimeEvent): NSPredicate;

	static predicateForEvaluatingTriggerOccurringOnDateWithComponents(dateComponents: NSDateComponents): NSPredicate;

	static predicateForEvaluatingTriggerWithCharacteristicRelatedByToValue(characteristic: HMCharacteristic, operatorType: NSPredicateOperatorType, value: any): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForEvaluatingTriggerWithPresence(presenceEvent: HMPresenceEvent): NSPredicate;

	/**
	 * @since 11.0
	 */
	readonly endEvents: NSArray<HMEvent>;

	readonly events: NSArray<HMEvent>;

	/**
	 * @since 11.0
	 */
	readonly executeOnce: boolean;

	readonly predicate: NSPredicate | null;

	/**
	 * @since 11.0
	 */
	readonly recurrences: NSArray<NSDateComponents> | null;

	/**
	 * @since 11.0
	 */
	readonly triggerActivationState: HMEventTriggerActivationState;

	/**
	 * @since 11.0
	 */
	constructor(o: { name: string; events: NSArray<HMEvent> | HMEvent[]; endEvents: NSArray<HMEvent> | HMEvent[] | null; recurrences: NSArray<NSDateComponents> | NSDateComponents[] | null; predicate: NSPredicate | null; });

	constructor(o: { name: string; events: NSArray<HMEvent> | HMEvent[]; predicate: NSPredicate | null; });

	constructor(args: interop.Args<{}, HMEventTrigger.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	addEventCompletionHandler(event: HMEvent, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	initWithNameEventsEndEventsRecurrencesPredicate(name: string, events: NSArray<HMEvent> | HMEvent[], endEvents: NSArray<HMEvent> | HMEvent[] | null, recurrences: NSArray<NSDateComponents> | NSDateComponents[] | null, predicate: NSPredicate | null): this;

	initWithNameEventsPredicate(name: string, events: NSArray<HMEvent> | HMEvent[], predicate: NSPredicate | null): this;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	removeEventCompletionHandler(event: HMEvent, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	updateEndEventsCompletionHandler(endEvents: NSArray<HMEvent> | HMEvent[], completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	updateEventsCompletionHandler(events: NSArray<HMEvent> | HMEvent[], completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	updateExecuteOnceCompletionHandler(executeOnce: boolean, completion: (p1: NSError | null) => void): void;

	updatePredicateCompletionHandler(predicate: NSPredicate | null, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	updateRecurrencesCompletionHandler(recurrences: NSArray<NSDateComponents> | NSDateComponents[] | null, completion: (p1: NSError | null) => void): void;
}

export namespace HMEventTrigger {
	/** The initializer token objects HMEventTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; events: NSArray<HMEvent> | HMEvent[]; endEvents: NSArray<HMEvent> | HMEvent[] | null; recurrences: NSArray<NSDateComponents> | NSDateComponents[] | null; predicate: NSPredicate | null; } | { name: string; events: NSArray<HMEvent> | HMEvent[]; predicate: NSPredicate | null; };
}

export const enum HMEventTriggerActivationState {

	Disabled = 0,

	DisabledNoHomeHub = 1,

	DisabledNoCompatibleHomeHub = 2,

	DisabledNoLocationServicesAuthorization = 3,

	Enabled = 4
}

/**
 * @since 8.0
 */
export class HMHome extends NSObject {

	readonly accessories: NSArray<HMAccessory>;

	readonly actionSets: NSArray<HMActionSet>;

	/**
	 * @since 9.0
	 */
	readonly currentUser: HMUser;

	delegate: HMHomeDelegate | null;

	/**
	 * @since 11.0
	 */
	readonly homeHubState: HMHomeHubState;

	/**
	 * @since 16.1
	 */
	readonly matterControllerID: string;

	/**
	 * @since 16.1
	 */
	readonly matterControllerXPCConnectBlock: () => NSXPCConnection;

	/**
	 * @since 18.2
	 */
	readonly matterStartupParametersXPCConnectBlock: () => NSXPCConnection;

	readonly name: string;

	readonly primary: boolean;

	readonly rooms: NSArray<HMRoom>;

	readonly serviceGroups: NSArray<HMServiceGroup>;

	/**
	 * @since 13.2
	 */
	readonly supportsAddingNetworkRouter: boolean;

	readonly triggers: NSArray<HMTrigger>;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly users: NSArray<HMUser>;

	readonly zones: NSArray<HMZone>;

	addAccessoryCompletionHandler(accessory: HMAccessory, completion: (p1: NSError | null) => void): void;

	addActionSetWithNameCompletionHandler(actionSetName: string, completion: (p1: HMActionSet | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 15.4
	 */
	addAndSetupAccessoriesWithCompletionHandler(completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.3
	 * @deprecated 15.0
	 */
	addAndSetupAccessoriesWithPayloadCompletionHandler(payload: HMAccessorySetupPayload, completion: (p1: NSArray<HMAccessory> | null, p2: NSError | null) => void): void;

	addRoomWithNameCompletionHandler(roomName: string, completion: (p1: HMRoom | null, p2: NSError | null) => void): void;

	addServiceGroupWithNameCompletionHandler(serviceGroupName: string, completion: (p1: HMServiceGroup | null, p2: NSError | null) => void): void;

	addTriggerCompletionHandler(trigger: HMTrigger, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	addUserWithCompletionHandler(completion: (p1: HMUser | null, p2: NSError | null) => void): void;

	addZoneWithNameCompletionHandler(zoneName: string, completion: (p1: HMZone | null, p2: NSError | null) => void): void;

	assignAccessoryToRoomCompletionHandler(accessory: HMAccessory, room: HMRoom, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	builtinActionSetOfType(actionSetType: string): HMActionSet | null;

	executeActionSetCompletionHandler(actionSet: HMActionSet, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	homeAccessControlForUser(user: HMUser): HMHomeAccessControl;

	/**
	 * @since 9.0
	 */
	manageUsersWithCompletionHandler(completion: (p1: NSError | null) => void): void;

	removeAccessoryCompletionHandler(accessory: HMAccessory, completion: (p1: NSError | null) => void): void;

	removeActionSetCompletionHandler(actionSet: HMActionSet, completion: (p1: NSError | null) => void): void;

	removeRoomCompletionHandler(room: HMRoom, completion: (p1: NSError | null) => void): void;

	removeServiceGroupCompletionHandler(group: HMServiceGroup, completion: (p1: NSError | null) => void): void;

	removeTriggerCompletionHandler(trigger: HMTrigger, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	removeUserCompletionHandler(user: HMUser, completion: (p1: NSError | null) => void): void;

	removeZoneCompletionHandler(zone: HMZone, completion: (p1: NSError | null) => void): void;

	roomForEntireHome(): HMRoom;

	servicesWithTypes(serviceTypes: NSArray<string> | string[]): NSArray<HMService> | null;

	unblockAccessoryCompletionHandler(accessory: HMAccessory, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMHome {
	/** The initializer token objects HMHome answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export class HMHomeAccessControl extends HMAccessControl {

	readonly administrator: boolean;
}

export namespace HMHomeAccessControl {
	/** The initializer token objects HMHomeAccessControl answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export interface HMHomeDelegate extends NSObjectProtocol {

	homeDidAddAccessory?(home: HMHome, accessory: HMAccessory): void;

	homeDidAddActionSet?(home: HMHome, actionSet: HMActionSet): void;

	homeDidAddRoom?(home: HMHome, room: HMRoom): void;

	homeDidAddRoomToZone?(home: HMHome, room: HMRoom, zone: HMZone): void;

	homeDidAddServiceGroup?(home: HMHome, group: HMServiceGroup): void;

	homeDidAddServiceToServiceGroup?(home: HMHome, service: HMService, group: HMServiceGroup): void;

	homeDidAddTrigger?(home: HMHome, trigger: HMTrigger): void;

	homeDidAddUser?(home: HMHome, user: HMUser): void;

	homeDidAddZone?(home: HMHome, zone: HMZone): void;

	homeDidEncounterErrorForAccessory?(home: HMHome, error: NSError, accessory: HMAccessory): void;

	homeDidRemoveAccessory?(home: HMHome, accessory: HMAccessory): void;

	homeDidRemoveActionSet?(home: HMHome, actionSet: HMActionSet): void;

	homeDidRemoveRoom?(home: HMHome, room: HMRoom): void;

	homeDidRemoveRoomFromZone?(home: HMHome, room: HMRoom, zone: HMZone): void;

	homeDidRemoveServiceFromServiceGroup?(home: HMHome, service: HMService, group: HMServiceGroup): void;

	homeDidRemoveServiceGroup?(home: HMHome, group: HMServiceGroup): void;

	homeDidRemoveTrigger?(home: HMHome, trigger: HMTrigger): void;

	homeDidRemoveUser?(home: HMHome, user: HMUser): void;

	homeDidRemoveZone?(home: HMHome, zone: HMZone): void;

	homeDidUnblockAccessory?(home: HMHome, accessory: HMAccessory): void;

	/**
	 * @since 11.0
	 */
	homeDidUpdateAccessControlForCurrentUser?(home: HMHome): void;

	homeDidUpdateActionsForActionSet?(home: HMHome, actionSet: HMActionSet): void;

	/**
	 * @since 11.0
	 */
	homeDidUpdateHomeHubState?(home: HMHome, homeHubState: HMHomeHubState): void;

	homeDidUpdateName?(home: HMHome): void;

	homeDidUpdateNameForActionSet?(home: HMHome, actionSet: HMActionSet): void;

	homeDidUpdateNameForRoom?(home: HMHome, room: HMRoom): void;

	homeDidUpdateNameForServiceGroup?(home: HMHome, group: HMServiceGroup): void;

	homeDidUpdateNameForTrigger?(home: HMHome, trigger: HMTrigger): void;

	homeDidUpdateNameForZone?(home: HMHome, zone: HMZone): void;

	homeDidUpdateRoomForAccessory?(home: HMHome, room: HMRoom, accessory: HMAccessory): void;

	/**
	 * @since 13.2
	 */
	homeDidUpdateSupportedFeatures?(home: HMHome): void;

	homeDidUpdateTrigger?(home: HMHome, trigger: HMTrigger): void;
}
export var HMHomeDelegate: {

	prototype: HMHomeDelegate;
};

/**
 * @since 11.0
 */
export const enum HMHomeHubState {

	NotAvailable = 0,

	Connected = 1,

	Disconnected = 2
}

/**
 * @since 8.0
 */
export class HMHomeManager extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly authorizationStatus: HMHomeManagerAuthorizationStatus;

	delegate: HMHomeManagerDelegate | null;

	readonly homes: NSArray<HMHome>;

	/**
	 * @since 8.0
	 * @deprecated 16.1
	 */
	readonly primaryHome: HMHome | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMHomeManager.Initializers>);

	addHomeWithNameCompletionHandler(homeName: string, completion: (p1: HMHome | null, p2: NSError | null) => void): void;

	/**
	 * @since 26.1
	 */
	findVendorAccessoryWithHAPPublicKeyCompletionHandler(hapPublicKey: NSData, completion: (p1: HMAccessory, p2: NSError | null) => void): void;

	removeHomeCompletionHandler(home: HMHome, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 16.1
	 */
	updatePrimaryHomeCompletionHandler(home: HMHome, completion: (p1: NSError | null) => void): void;
}

export namespace HMHomeManager {
	/** The initializer token objects HMHomeManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum HMHomeManagerAuthorizationStatus {

	Determined = 1,

	Restricted = 2,

	Authorized = 4
}

/**
 * @since 8.0
 */
export interface HMHomeManagerDelegate extends NSObjectProtocol {

	homeManagerDidAddHome?(manager: HMHomeManager, home: HMHome): void;

	homeManagerDidReceiveAddAccessoryRequest?(manager: HMHomeManager, request: HMAddAccessoryRequest): void;

	homeManagerDidRemoveHome?(manager: HMHomeManager, home: HMHome): void;

	/**
	 * @since 13.0
	 */
	homeManagerDidUpdateAuthorizationStatus?(manager: HMHomeManager, status: HMHomeManagerAuthorizationStatus): void;

	homeManagerDidUpdateHomes?(manager: HMHomeManager): void;

	homeManagerDidUpdatePrimaryHome?(manager: HMHomeManager): void;
}
export var HMHomeManagerDelegate: {

	prototype: HMHomeManagerDelegate;
};

/**
 * @since 9.0
 */
export class HMLocationEvent extends HMEvent implements NSCopying, NSMutableCopying {

	readonly region: CLRegion | null;

	constructor(o: { region: CLRegion; });

	constructor(args: interop.Args<{}, HMLocationEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithRegion(region: CLRegion): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	updateRegionCompletionHandler(region: CLRegion, completion: (p1: NSError | null) => void): void;
}

export namespace HMLocationEvent {
	/** The initializer token objects HMLocationEvent answers to, for [interop.initializer.args]. */
	type Initializers = { region: CLRegion; };
}

/**
 * @since 11.0
 */
export class HMMutableCalendarEvent extends HMCalendarEvent {

	fireDateComponents: NSDateComponents;

	constructor(o: { fireDateComponents: NSDateComponents; }); // inherited from HMCalendarEvent

	constructor(args: interop.Args<{}, HMMutableCalendarEvent.Initializers>);
}

export namespace HMMutableCalendarEvent {
	/** The initializer token objects HMMutableCalendarEvent answers to, for [interop.initializer.args]. */
	type Initializers = { fireDateComponents: NSDateComponents; };
}

/**
 * @since 11.0
 */
export class HMMutableCharacteristicEvent<TriggerValueType extends NSObject> extends HMCharacteristicEvent<NSObject> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc(): any; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new(): any; // inherited from NSObject

	characteristic: HMCharacteristic;

	triggerValue: any | null;

	constructor(o: { characteristic: HMCharacteristic; triggerValue: any | null; }); // inherited from HMCharacteristicEvent

	constructor(args: interop.Args<{}, HMMutableCharacteristicEvent.Initializers<TriggerValueType>>);
}

export namespace HMMutableCharacteristicEvent {
	/** The initializer token objects HMMutableCharacteristicEvent answers to, for [interop.initializer.args]. */
	type Initializers<TriggerValueType extends NSObject> = { characteristic: HMCharacteristic; triggerValue: any | null; };
}

/**
 * @since 11.0
 */
export class HMMutableCharacteristicThresholdRangeEvent extends HMCharacteristicThresholdRangeEvent {

	characteristic: HMCharacteristic;

	thresholdRange: HMNumberRange;

	constructor(o: { characteristic: HMCharacteristic; thresholdRange: HMNumberRange; }); // inherited from HMCharacteristicThresholdRangeEvent

	constructor(args: interop.Args<{}, HMMutableCharacteristicThresholdRangeEvent.Initializers>);
}

export namespace HMMutableCharacteristicThresholdRangeEvent {
	/** The initializer token objects HMMutableCharacteristicThresholdRangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { characteristic: HMCharacteristic; thresholdRange: HMNumberRange; };
}

/**
 * @since 11.0
 */
export class HMMutableDurationEvent extends HMDurationEvent {

	duration: number;

	constructor(o: { duration: number; }); // inherited from HMDurationEvent

	constructor(args: interop.Args<{}, HMMutableDurationEvent.Initializers>);
}

export namespace HMMutableDurationEvent {
	/** The initializer token objects HMMutableDurationEvent answers to, for [interop.initializer.args]. */
	type Initializers = { duration: number; };
}

/**
 * @since 11.0
 */
export class HMMutableLocationEvent extends HMLocationEvent {

	region: CLRegion | null;

	constructor(o: { region: CLRegion; }); // inherited from HMLocationEvent

	constructor(args: interop.Args<{}, HMMutableLocationEvent.Initializers>);
}

export namespace HMMutableLocationEvent {
	/** The initializer token objects HMMutableLocationEvent answers to, for [interop.initializer.args]. */
	type Initializers = { region: CLRegion; };
}

/**
 * @since 11.0
 */
export class HMMutablePresenceEvent extends HMPresenceEvent {

	presenceEventType: HMPresenceEventType;

	presenceUserType: HMPresenceEventUserType;

	constructor(o: { presenceEventType: HMPresenceEventType; presenceUserType: HMPresenceEventUserType; }); // inherited from HMPresenceEvent

	constructor(args: interop.Args<{}, HMMutablePresenceEvent.Initializers>);
}

export namespace HMMutablePresenceEvent {
	/** The initializer token objects HMMutablePresenceEvent answers to, for [interop.initializer.args]. */
	type Initializers = { presenceEventType: HMPresenceEventType; presenceUserType: HMPresenceEventUserType; };
}

/**
 * @since 11.0
 */
export class HMMutableSignificantTimeEvent extends HMSignificantTimeEvent {

	offset: NSDateComponents;

	significantEvent: string;

	constructor(o: { significantEvent: string; offset: NSDateComponents | null; }); // inherited from HMSignificantTimeEvent

	constructor(args: interop.Args<{}, HMMutableSignificantTimeEvent.Initializers>);
}

export namespace HMMutableSignificantTimeEvent {
	/** The initializer token objects HMMutableSignificantTimeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { significantEvent: string; offset: NSDateComponents | null; };
}

/**
 * @since 13.0
 */
export class HMNetworkConfigurationProfile extends HMAccessoryProfile {

	delegate: HMNetworkConfigurationProfileDelegate | null;

	readonly networkAccessRestricted: boolean;
}

export namespace HMNetworkConfigurationProfile {
	/** The initializer token objects HMNetworkConfigurationProfile answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export interface HMNetworkConfigurationProfileDelegate extends NSObjectProtocol {

	profileDidUpdateNetworkAccessMode?(profile: HMNetworkConfigurationProfile): void;
}
export var HMNetworkConfigurationProfileDelegate: {

	prototype: HMNetworkConfigurationProfileDelegate;
};

/**
 * @since 11.0
 */
export class HMNumberRange extends NSObject {

	static numberRangeWithMaxValue(maxValue: number): HMNumberRange;

	static numberRangeWithMinValue(minValue: number): HMNumberRange;

	static numberRangeWithMinValueMaxValue(minValue: number, maxValue: number): HMNumberRange;

	readonly maxValue: number | null;

	readonly minValue: number | null;
}

export namespace HMNumberRange {
	/** The initializer token objects HMNumberRange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class HMPresenceEvent extends HMEvent implements NSCopying, NSMutableCopying {

	readonly presenceEventType: HMPresenceEventType;

	readonly presenceUserType: HMPresenceEventUserType;

	constructor(o: { presenceEventType: HMPresenceEventType; presenceUserType: HMPresenceEventUserType; });

	constructor(args: interop.Args<{}, HMPresenceEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithPresenceEventTypePresenceUserType(presenceEventType: HMPresenceEventType, presenceUserType: HMPresenceEventUserType): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMPresenceEvent {
	/** The initializer token objects HMPresenceEvent answers to, for [interop.initializer.args]. */
	type Initializers = { presenceEventType: HMPresenceEventType; presenceUserType: HMPresenceEventUserType; };
}

export const enum HMPresenceEventType {

	EveryEntry = 1,

	EveryExit = 2,

	FirstEntry = 3,

	LastExit = 4,

	AtHome = 3,

	NotAtHome = 4
}

export const enum HMPresenceEventUserType {

	CurrentUser = 1,

	HomeUsers = 2,

	CustomUsers = 3
}

/**
 * @since 11.0
 */
export var HMPresenceKeyPath: string;

/**
 * @since 8.0
 */
export class HMRoom extends NSObject {

	readonly accessories: NSArray<HMAccessory>;

	readonly name: string;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMRoom {
	/** The initializer token objects HMRoom answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class HMService extends NSObject {

	readonly accessory: HMAccessory | null;

	readonly associatedServiceType: string | null;

	readonly characteristics: NSArray<HMCharacteristic>;

	/**
	 * @since 10.0
	 */
	readonly linkedServices: NSArray<HMService> | null;

	/**
	 * @since 9.0
	 */
	readonly localizedDescription: string;

	/**
	 * @since 18.0
	 */
	readonly matterEndpointID: number | null;

	readonly name: string;

	/**
	 * @since 10.0
	 */
	readonly primaryService: boolean;

	readonly serviceType: string;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	/**
	 * @since 9.0
	 */
	readonly userInteractive: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMService.Initializers>);

	updateAssociatedServiceTypeCompletionHandler(serviceType: string | null, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMService {
	/** The initializer token objects HMService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class HMServiceGroup extends NSObject {

	readonly name: string;

	readonly services: NSArray<HMService>;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	addServiceCompletionHandler(service: HMService, completion: (p1: NSError | null) => void): void;

	removeServiceCompletionHandler(service: HMService, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMServiceGroup {
	/** The initializer token objects HMServiceGroup answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export var HMServiceTypeAccessoryInformation: string;

/**
 * @since 10.2
 */
export var HMServiceTypeAirPurifier: string;

/**
 * @since 9.0
 */
export var HMServiceTypeAirQualitySensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeBattery: string;

/**
 * @since 10.0
 */
export var HMServiceTypeCameraControl: string;

/**
 * @since 10.0
 */
export var HMServiceTypeCameraRTPStreamManagement: string;

/**
 * @since 9.0
 */
export var HMServiceTypeCarbonDioxideSensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeCarbonMonoxideSensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeContactSensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeDoor: string;

/**
 * @since 10.0
 */
export var HMServiceTypeDoorbell: string;

/**
 * @since 8.0
 */
export var HMServiceTypeFan: string;

/**
 * @since 11.2
 */
export var HMServiceTypeFaucet: string;

/**
 * @since 10.2
 */
export var HMServiceTypeFilterMaintenance: string;

/**
 * @since 8.0
 */
export var HMServiceTypeGarageDoorOpener: string;

/**
 * @since 10.2
 */
export var HMServiceTypeHeaterCooler: string;

/**
 * @since 10.2
 */
export var HMServiceTypeHumidifierDehumidifier: string;

/**
 * @since 9.0
 */
export var HMServiceTypeHumiditySensor: string;

/**
 * @since 18.0
 */
export var HMServiceTypeInputSource: string;

/**
 * @since 11.2
 */
export var HMServiceTypeIrrigationSystem: string;

/**
 * @since 10.3
 */
export var HMServiceTypeLabel: string;

/**
 * @since 9.0
 */
export var HMServiceTypeLeakSensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeLightSensor: string;

/**
 * @since 8.0
 */
export var HMServiceTypeLightbulb: string;

/**
 * @since 8.0
 */
export var HMServiceTypeLockManagement: string;

/**
 * @since 8.0
 */
export var HMServiceTypeLockMechanism: string;

/**
 * @since 10.0
 */
export var HMServiceTypeMicrophone: string;

/**
 * @since 9.0
 */
export var HMServiceTypeMotionSensor: string;

/**
 * @since 9.0
 */
export var HMServiceTypeOccupancySensor: string;

/**
 * @since 8.0
 */
export var HMServiceTypeOutlet: string;

/**
 * @since 9.0
 */
export var HMServiceTypeSecuritySystem: string;

/**
 * @since 10.2
 */
export var HMServiceTypeSlats: string;

/**
 * @since 9.0
 */
export var HMServiceTypeSmokeSensor: string;

/**
 * @since 10.0
 */
export var HMServiceTypeSpeaker: string;

/**
 * @since 9.0
 */
export var HMServiceTypeStatefulProgrammableSwitch: string;

/**
 * @since 9.0
 */
export var HMServiceTypeStatelessProgrammableSwitch: string;

/**
 * @since 8.0
 */
export var HMServiceTypeSwitch: string;

/**
 * @since 18.0
 */
export var HMServiceTypeTelevision: string;

/**
 * @since 9.0
 */
export var HMServiceTypeTemperatureSensor: string;

/**
 * @since 8.0
 */
export var HMServiceTypeThermostat: string;

/**
 * @since 11.2
 */
export var HMServiceTypeValve: string;

/**
 * @since 10.2
 */
export var HMServiceTypeVentilationFan: string;

/**
 * @since 18.0
 */
export var HMServiceTypeWiFiRouter: string;

/**
 * @since 18.0
 */
export var HMServiceTypeWiFiSatellite: string;

/**
 * @since 9.0
 */
export var HMServiceTypeWindow: string;

/**
 * @since 9.0
 */
export var HMServiceTypeWindowCovering: string;

/**
 * @since 9.0
 */
export var HMSignificantEventSunrise: string;

/**
 * @since 9.0
 */
export var HMSignificantEventSunset: string;

/**
 * @since 11.0
 */
export class HMSignificantTimeEvent extends HMTimeEvent implements NSCopying, NSMutableCopying {

	readonly offset: NSDateComponents | null;

	readonly significantEvent: string;

	constructor(o: { significantEvent: string; offset: NSDateComponents | null; });

	constructor(args: interop.Args<{}, HMSignificantTimeEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithSignificantEventOffset(significantEvent: string, offset: NSDateComponents | null): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HMSignificantTimeEvent {
	/** The initializer token objects HMSignificantTimeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { significantEvent: string; offset: NSDateComponents | null; };
}

/**
 * @since 11.0
 */
export class HMTimeEvent extends HMEvent {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HMTimeEvent.Initializers>);
}

export namespace HMTimeEvent {
	/** The initializer token objects HMTimeEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class HMTimerTrigger extends HMTrigger {

	readonly fireDate: Date;

	readonly recurrence: NSDateComponents | null;

	/**
	 * @since 8.0
	 * @deprecated 16.4
	 */
	readonly recurrenceCalendar: NSCalendar | null;

	/**
	 * @since 8.0
	 * @deprecated 16.4
	 */
	readonly timeZone: NSTimeZone | null;

	/**
	 * @since 16.4
	 */
	constructor(o: { name: string; fireDate: Date; recurrence: NSDateComponents | null; });

	/**
	 * @since 8.0
	 * @deprecated 16.4
	 */
	constructor(o: { name: string; fireDate: Date; timeZone: NSTimeZone | null; recurrence: NSDateComponents | null; recurrenceCalendar: NSCalendar | null; });

	constructor(args: interop.Args<{}, HMTimerTrigger.Initializers>);

	/**
	 * @since 16.4
	 */
	initWithNameFireDateRecurrence(name: string, fireDate: Date, recurrence: NSDateComponents | null): this;

	/**
	 * @since 8.0
	 * @deprecated 16.4
	 */
	initWithNameFireDateTimeZoneRecurrenceRecurrenceCalendar(name: string, fireDate: Date, timeZone: NSTimeZone | null, recurrence: NSDateComponents | null, recurrenceCalendar: NSCalendar | null): this;

	updateFireDateCompletionHandler(fireDate: Date, completion: (p1: NSError | null) => void): void;

	updateRecurrenceCompletionHandler(recurrence: NSDateComponents | null, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 16.4
	 */
	updateTimeZoneCompletionHandler(timeZone: NSTimeZone | null, completion: (p1: NSError | null) => void): void;
}

export namespace HMTimerTrigger {
	/** The initializer token objects HMTimerTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; fireDate: Date; recurrence: NSDateComponents | null; } | { name: string; fireDate: Date; timeZone: NSTimeZone | null; recurrence: NSDateComponents | null; recurrenceCalendar: NSCalendar | null; };
}

/**
 * @since 8.0
 */
export class HMTrigger extends NSObject {

	readonly actionSets: NSArray<HMActionSet>;

	readonly enabled: boolean;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly lastFireDate: Date | null;

	readonly name: string;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	addActionSetCompletionHandler(actionSet: HMActionSet, completion: (p1: NSError | null) => void): void;

	enableCompletionHandler(enable: boolean, completion: (p1: NSError | null) => void): void;

	removeActionSetCompletionHandler(actionSet: HMActionSet, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMTrigger {
	/** The initializer token objects HMTrigger answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class HMUser extends NSObject {

	readonly name: string;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;
}

export namespace HMUser {
	/** The initializer token objects HMUser answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 * @deprecated 27.0
 */
export var HMUserFailedAccessoriesKey: string;

/**
 * @since 8.0
 */
export class HMZone extends NSObject {

	readonly name: string;

	readonly rooms: NSArray<HMRoom>;

	/**
	 * @since 9.0
	 */
	readonly uniqueIdentifier: NSUUID;

	addRoomCompletionHandler(room: HMRoom, completion: (p1: NSError | null) => void): void;

	removeRoomCompletionHandler(room: HMRoom, completion: (p1: NSError | null) => void): void;

	updateNameCompletionHandler(name: string, completion: (p1: NSError | null) => void): void;
}

export namespace HMZone {
	/** The initializer token objects HMZone answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/HomeKit": typeof import("ns:native/ios/HomeKit");
	}
}

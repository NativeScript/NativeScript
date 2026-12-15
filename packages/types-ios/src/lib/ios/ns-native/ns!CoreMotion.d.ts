/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreMotion" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSCopying, NSError, NSFastEnumeration, NSMeasurement, NSOperationQueue, NSSecureCoding, NSUnitLength, NSUnitPressure, NSUnitTemperature } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreLocation";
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
 * @since 15.0
 */
export class CMAbsoluteAltitudeData extends CMLogItem {

	readonly accuracy: number;

	readonly altitude: number;

	readonly precision: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMAbsoluteAltitudeData.Initializers>);
}

export namespace CMAbsoluteAltitudeData {
	/** The initializer token objects CMAbsoluteAltitudeData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CMAcceleration {
	x: number;
	y: number;
	z: number;
}
export var CMAcceleration: interop.StructType<CMAcceleration>;

/**
 * @since 4.0
 */
export class CMAccelerometerData extends CMLogItem {

	readonly acceleration: CMAcceleration;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMAccelerometerData.Initializers>);
}

export namespace CMAccelerometerData {
	/** The initializer token objects CMAccelerometerData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class CMAltimeter extends NSObject {

	/**
	 * @since 11.0
	 */
	static authorizationStatus(): CMAuthorizationStatus;

	/**
	 * @since 15.0
	 */
	static isAbsoluteAltitudeAvailable(): boolean;

	static isRelativeAltitudeAvailable(): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMAltimeter.Initializers>);

	/**
	 * @since 15.0
	 */
	startAbsoluteAltitudeUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMAbsoluteAltitudeData | null, p2: NSError | null) => void): void;

	startRelativeAltitudeUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMAltitudeData | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	stopAbsoluteAltitudeUpdates(): void;

	stopRelativeAltitudeUpdates(): void;
}

export namespace CMAltimeter {
	/** The initializer token objects CMAltimeter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class CMAltitudeData extends CMLogItem {

	readonly pressure: number;

	readonly relativeAltitude: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMAltitudeData.Initializers>);
}

export namespace CMAltitudeData {
	/** The initializer token objects CMAltitudeData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CMAmbientPressureData extends CMLogItem {

	readonly pressure: NSMeasurement<NSUnitPressure>;

	readonly temperature: NSMeasurement<NSUnitTemperature>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMAmbientPressureData.Initializers>);
}

export namespace CMAmbientPressureData {
	/** The initializer token objects CMAmbientPressureData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export class CMAttitude extends NSObject implements NSCopying, NSSecureCoding {

	readonly pitch: number;

	readonly quaternion: CMQuaternion;

	readonly roll: number;

	readonly rotationMatrix: CMRotationMatrix;

	readonly yaw: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMAttitude.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	multiplyByInverseOfAttitude(attitude: CMAttitude): void;
}

export namespace CMAttitude {
	/** The initializer token objects CMAttitude answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMAttitudeReferenceFrame {

	XArbitraryZVertical = 1,

	XArbitraryCorrectedZVertical = 2,

	XMagneticNorthZVertical = 4,

	XTrueNorthZVertical = 8
}

/**
 * @since 11.0
 */
export const enum CMAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

export class CMBatchedSensorManager extends NSObject {

	readonly accelerometerActive: boolean;

	readonly accelerometerBatch: NSArray<CMAccelerometerData> | null;

	readonly accelerometerDataFrequency: number;

	readonly deviceMotionActive: boolean;

	readonly deviceMotionBatch: NSArray<CMDeviceMotion> | null;

	readonly deviceMotionDataFrequency: number;

	static readonly accelerometerSupported: boolean;

	static readonly authorizationStatus: CMAuthorizationStatus;

	static readonly deviceMotionSupported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMBatchedSensorManager.Initializers>);

	startAccelerometerUpdates(): void;

	startAccelerometerUpdatesWithHandler(handler: (p1: NSArray<CMAccelerometerData> | null, p2: NSError | null) => void): void;

	startDeviceMotionUpdates(): void;

	startDeviceMotionUpdatesWithHandler(handler: (p1: NSArray<CMDeviceMotion> | null, p2: NSError | null) => void): void;

	stopAccelerometerUpdates(): void;

	stopDeviceMotionUpdates(): void;
}

export namespace CMBatchedSensorManager {
	/** The initializer token objects CMBatchedSensorManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export interface CMBodyIdentifiable extends NSObjectProtocol {
}
export var CMBodyIdentifiable: {

	prototype: CMBodyIdentifiable;
};

export interface CMCalibratedMagneticField {
	field: CMMagneticField;
	accuracy: CMMagneticFieldCalibrationAccuracy;
}
export var CMCalibratedMagneticField: interop.StructType<CMCalibratedMagneticField>;

/**
 * @since 4.0
 */
export class CMDeviceMotion extends CMLogItem {

	readonly attitude: CMAttitude;

	readonly gravity: CMAcceleration;

	/**
	 * @since 11.0
	 */
	readonly heading: number;

	/**
	 * @since 27.0
	 */
	readonly headingAccuracy: number;

	/**
	 * @since 5.0
	 */
	readonly magneticField: CMCalibratedMagneticField;

	readonly rotationRate: CMRotationRate;

	/**
	 * @since 14.0
	 */
	readonly sensorLocation: CMDeviceMotionSensorLocation;

	readonly userAcceleration: CMAcceleration;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMDeviceMotion.Initializers>);
}

export namespace CMDeviceMotion {
	/** The initializer token objects CMDeviceMotion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMDeviceMotionSensorLocation {

	Default = 0,

	HeadphoneLeft = 1,

	HeadphoneRight = 2
}

/**
 * @since 12.0
 */
export class CMDyskineticSymptomResult extends NSObject implements NSCopying, NSSecureCoding {

	readonly endDate: Date;

	readonly percentLikely: number;

	readonly percentUnlikely: number;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMDyskineticSymptomResult.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMDyskineticSymptomResult {
	/** The initializer token objects CMDyskineticSymptomResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMError {

	NULL = 100,

	DeviceRequiresMovement = 101,

	TrueNorthNotAvailable = 102,

	Unknown = 103,

	MotionActivityNotAvailable = 104,

	MotionActivityNotAuthorized = 105,

	MotionActivityNotEntitled = 106,

	InvalidParameter = 107,

	InvalidAction = 108,

	NotAvailable = 109,

	NotEntitled = 110,

	NotAuthorized = 111,

	NilData = 112,

	Size = 113
}

/**
 * @since 4.0
 */
export var CMErrorDomain: string;

export const enum CMFallDetectionEventUserResolution {

	Confirmed = 0,

	Dismissed = 1,

	Rejected = 2,

	Unresponsive = 3
}

/**
 * @since 4.0
 */
export class CMGyroData extends CMLogItem {

	readonly rotationRate: CMRotationRate;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMGyroData.Initializers>);
}

export namespace CMGyroData {
	/** The initializer token objects CMGyroData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class CMHeadphoneActivityManager extends NSObject {

	static authorizationStatus(): CMAuthorizationStatus;

	readonly activityActive: boolean;

	readonly activityAvailable: boolean;

	readonly statusActive: boolean;

	readonly statusAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMHeadphoneActivityManager.Initializers>);

	startActivityUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMMotionActivity | null, p2: NSError | null) => void): void;

	startStatusUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMHeadphoneActivityStatus, p2: NSError | null) => void): void;

	stopActivityUpdates(): void;

	stopStatusUpdates(): void;
}

export namespace CMHeadphoneActivityManager {
	/** The initializer token objects CMHeadphoneActivityManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum CMHeadphoneActivityStatus {

	Disconnected = 0,

	Connected = 1
}

/**
 * @since 14.0
 */
export class CMHeadphoneMotionManager extends NSObject {

	static authorizationStatus(): CMAuthorizationStatus;

	readonly connectionStatusActive: boolean;

	delegate: CMHeadphoneMotionManagerDelegate | null;

	readonly deviceMotion: CMDeviceMotion | null;

	readonly deviceMotionActive: boolean;

	readonly deviceMotionAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMHeadphoneMotionManager.Initializers>);

	startConnectionStatusUpdates(): void;

	startDeviceMotionUpdates(): void;

	startDeviceMotionUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMDeviceMotion | null, p2: NSError | null) => void): void;

	stopConnectionStatusUpdates(): void;

	stopDeviceMotionUpdates(): void;
}

export namespace CMHeadphoneMotionManager {
	/** The initializer token objects CMHeadphoneMotionManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface CMHeadphoneMotionManagerDelegate extends NSObjectProtocol {

	headphoneMotionManagerDidConnect?(manager: CMHeadphoneMotionManager): void;

	headphoneMotionManagerDidDisconnect?(manager: CMHeadphoneMotionManager): void;
}
export var CMHeadphoneMotionManagerDelegate: {

	prototype: CMHeadphoneMotionManagerDelegate;
};

/**
 * @since 17.0
 */
export class CMHighFrequencyHeartRateData extends CMLogItem {

	readonly confidence: CMHighFrequencyHeartRateDataConfidence;

	readonly date: Date | null;

	readonly heartRate: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMHighFrequencyHeartRateData.Initializers>);
}

export namespace CMHighFrequencyHeartRateData {
	/** The initializer token objects CMHighFrequencyHeartRateData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum CMHighFrequencyHeartRateDataConfidence {

	Low = 0,

	Medium = 1,

	High = 2,

	Highest = 3
}

/**
 * @since 4.0
 */
export class CMLogItem extends NSObject implements NSCopying, NSSecureCoding {

	readonly timestamp: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMLogItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMLogItem {
	/** The initializer token objects CMLogItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CMMagneticField {
	x: number;
	y: number;
	z: number;
}
export var CMMagneticField: interop.StructType<CMMagneticField>;

export const enum CMMagneticFieldCalibrationAccuracy {

	Uncalibrated = -1,

	Low = 0,

	Medium = 1,

	High = 2
}

/**
 * @since 5.0
 */
export class CMMagnetometerData extends CMLogItem {

	readonly magneticField: CMMagneticField;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMMagnetometerData.Initializers>);
}

export namespace CMMagnetometerData {
	/** The initializer token objects CMMagnetometerData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export class CMMotionActivity extends CMLogItem {

	readonly automotive: boolean;

	readonly confidence: CMMotionActivityConfidence;

	/**
	 * @since 8.0
	 */
	readonly cycling: boolean;

	readonly running: boolean;

	readonly startDate: Date;

	readonly stationary: boolean;

	readonly unknown: boolean;

	readonly walking: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMMotionActivity.Initializers>);
}

export namespace CMMotionActivity {
	/** The initializer token objects CMMotionActivity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMMotionActivityConfidence {

	Low = 0,

	Medium = 1,

	High = 2
}

/**
 * @since 7.0
 */
export class CMMotionActivityManager extends NSObject {

	/**
	 * @since 11.0
	 */
	static authorizationStatus(): CMAuthorizationStatus;

	static isActivityAvailable(): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMMotionActivityManager.Initializers>);

	queryActivityStartingFromDateToDateToQueueWithHandler(start: Date, end: Date, queue: NSOperationQueue, handler: (p1: NSArray<CMMotionActivity> | null, p2: NSError | null) => void): void;

	startActivityUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMMotionActivity | null) => void): void;

	stopActivityUpdates(): void;
}

export namespace CMMotionActivityManager {
	/** The initializer token objects CMMotionActivityManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class CMMotionManager extends NSObject {

	/**
	 * @since 5.0
	 */
	static availableAttitudeReferenceFrames(): CMAttitudeReferenceFrame;

	readonly accelerometerActive: boolean;

	readonly accelerometerAvailable: boolean;

	readonly accelerometerData: CMAccelerometerData | null;

	accelerometerUpdateInterval: number;

	/**
	 * @since 5.0
	 */
	readonly attitudeReferenceFrame: CMAttitudeReferenceFrame;

	readonly deviceMotion: CMDeviceMotion | null;

	readonly deviceMotionActive: boolean;

	readonly deviceMotionAvailable: boolean;

	/**
	 * @since 27.0
	 */
	deviceMotionBody: CMBodyIdentifiable | null;

	deviceMotionUpdateInterval: number;

	readonly gyroActive: boolean;

	readonly gyroAvailable: boolean;

	readonly gyroData: CMGyroData | null;

	gyroUpdateInterval: number;

	/**
	 * @since 5.0
	 */
	readonly magnetometerActive: boolean;

	/**
	 * @since 5.0
	 */
	readonly magnetometerAvailable: boolean;

	/**
	 * @since 5.0
	 */
	readonly magnetometerData: CMMagnetometerData | null;

	/**
	 * @since 5.0
	 */
	magnetometerUpdateInterval: number;

	/**
	 * @since 5.0
	 */
	showsDeviceMovementDisplay: boolean;

	/**
	 * @since 27.2
	 */
	static readonly authorizationStatus: CMAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMMotionManager.Initializers>);

	startAccelerometerUpdates(): void;

	startAccelerometerUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMAccelerometerData | null, p2: NSError | null) => void): void;

	startDeviceMotionUpdates(): void;

	startDeviceMotionUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMDeviceMotion | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 */
	startDeviceMotionUpdatesUsingReferenceFrame(referenceFrame: CMAttitudeReferenceFrame): void;

	/**
	 * @since 5.0
	 */
	startDeviceMotionUpdatesUsingReferenceFrameToQueueWithHandler(referenceFrame: CMAttitudeReferenceFrame, queue: NSOperationQueue, handler: (p1: CMDeviceMotion | null, p2: NSError | null) => void): void;

	startGyroUpdates(): void;

	startGyroUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMGyroData | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 */
	startMagnetometerUpdates(): void;

	/**
	 * @since 5.0
	 */
	startMagnetometerUpdatesToQueueWithHandler(queue: NSOperationQueue, handler: (p1: CMMagnetometerData | null, p2: NSError | null) => void): void;

	stopAccelerometerUpdates(): void;

	stopDeviceMotionUpdates(): void;

	stopGyroUpdates(): void;

	/**
	 * @since 5.0
	 */
	stopMagnetometerUpdates(): void;
}

export namespace CMMotionManager {
	/** The initializer token objects CMMotionManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class CMOdometerData extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.0
	 */
	readonly deltaAltitude: number;

	/**
	 * @since 17.0
	 */
	readonly deltaDistance: number;

	/**
	 * @since 17.0
	 */
	readonly deltaDistanceAccuracy: number;

	readonly endDate: Date;

	/**
	 * @since 17.0
	 */
	readonly gpsDate: Date;

	/**
	 * @since 17.0
	 */
	readonly maxAbsSlope: number | null;

	/**
	 * @since 15.4
	 */
	readonly originDevice: CMOdometerOriginDevice;

	/**
	 * @since 17.0
	 */
	readonly slope: number | null;

	/**
	 * @since 17.0
	 */
	readonly speed: number;

	/**
	 * @since 17.0
	 */
	readonly speedAccuracy: number;

	readonly startDate: Date;

	/**
	 * @since 17.0
	 */
	readonly verticalAccuracy: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMOdometerData.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMOdometerData {
	/** The initializer token objects CMOdometerData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.4
 */
export const enum CMOdometerOriginDevice {

	Unknown = 0,

	Local = 1,

	Remote = 2
}

/**
 * @since 8.0
 */
export class CMPedometer extends NSObject {

	/**
	 * @since 11.0
	 */
	static authorizationStatus(): CMAuthorizationStatus;

	/**
	 * @since 9.0
	 */
	static isCadenceAvailable(): boolean;

	static isDistanceAvailable(): boolean;

	static isFloorCountingAvailable(): boolean;

	/**
	 * @since 9.0
	 */
	static isPaceAvailable(): boolean;

	/**
	 * @since 10.0
	 */
	static isPedometerEventTrackingAvailable(): boolean;

	static isStepCountingAvailable(): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMPedometer.Initializers>);

	queryPedometerDataFromDateToDateWithHandler(start: Date, end: Date, handler: (p1: CMPedometerData | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	startPedometerEventUpdatesWithHandler(handler: (p1: CMPedometerEvent | null, p2: NSError | null) => void): void;

	startPedometerUpdatesFromDateWithHandler(start: Date, handler: (p1: CMPedometerData | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	stopPedometerEventUpdates(): void;

	stopPedometerUpdates(): void;
}

export namespace CMPedometer {
	/** The initializer token objects CMPedometer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class CMPedometerData extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 10.0
	 */
	readonly averageActivePace: number | null;

	/**
	 * @since 9.0
	 */
	readonly currentCadence: number | null;

	/**
	 * @since 9.0
	 */
	readonly currentPace: number | null;

	readonly distance: number | null;

	readonly endDate: Date;

	readonly floorsAscended: number | null;

	readonly floorsDescended: number | null;

	readonly numberOfSteps: number;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMPedometerData.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMPedometerData {
	/** The initializer token objects CMPedometerData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CMPedometerEvent extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly type: CMPedometerEventType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMPedometerEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMPedometerEvent {
	/** The initializer token objects CMPedometerEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum CMPedometerEventType {

	Pause = 0,

	Resume = 1
}

export interface CMQuaternion {
	x: number;
	y: number;
	z: number;
	w: number;
}
export var CMQuaternion: interop.StructType<CMQuaternion>;

/**
 * @since 9.0
 */
export class CMRecordedAccelerometerData extends CMAccelerometerData {

	readonly identifier: number;

	readonly startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMRecordedAccelerometerData.Initializers>);
}

export namespace CMRecordedAccelerometerData {
	/** The initializer token objects CMRecordedAccelerometerData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 27
 */
export class CMRecordedDeviceMotion extends CMDeviceMotion {

	readonly identifier: number;

	readonly startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMRecordedDeviceMotion.Initializers>);
}

export namespace CMRecordedDeviceMotion {
	/** The initializer token objects CMRecordedDeviceMotion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class CMRecordedPressureData extends CMAmbientPressureData {

	readonly identifier: number;

	readonly startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMRecordedPressureData.Initializers>);
}

export namespace CMRecordedPressureData {
	/** The initializer token objects CMRecordedPressureData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class CMRecordedRotationRateData extends CMRotationRateData {

	readonly startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMRecordedRotationRateData.Initializers>);
}

export namespace CMRecordedRotationRateData {
	/** The initializer token objects CMRecordedRotationRateData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CMRotationMatrix {
	m11: number;
	m12: number;
	m13: number;
	m21: number;
	m22: number;
	m23: number;
	m31: number;
	m32: number;
	m33: number;
}
export var CMRotationMatrix: interop.StructType<CMRotationMatrix>;

export interface CMRotationRate {
	x: number;
	y: number;
	z: number;
}
export var CMRotationRate: interop.StructType<CMRotationRate>;

/**
 * @since 14.0
 */
export class CMRotationRateData extends CMLogItem {

	readonly rotationRate: CMRotationRate;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMRotationRateData.Initializers>);
}

export namespace CMRotationRateData {
	/** The initializer token objects CMRotationRateData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CMSensorDataList extends NSObject implements NSFastEnumeration {
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMSensorDataList.Initializers>);
}

export namespace CMSensorDataList {
	/** The initializer token objects CMSensorDataList answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CMSensorRecorder extends NSObject {

	/**
	 * @since 11.0
	 */
	static authorizationStatus(): CMAuthorizationStatus;

	static isAccelerometerRecordingAvailable(): boolean;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	static isAuthorizedForRecording(): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMSensorRecorder.Initializers>);

	accelerometerDataFromDateToDate(fromDate: Date, toDate: Date): CMSensorDataList | null;

	recordAccelerometerForDuration(duration: number): void;
}

export namespace CMSensorRecorder {
	/** The initializer token objects CMSensorRecorder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 * @deprecated 8.0
 */
export class CMStepCounter extends NSObject {

	static isStepCountingAvailable(): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMStepCounter.Initializers>);

	queryStepCountStartingFromToToQueueWithHandler(start: Date, end: Date, queue: NSOperationQueue, handler: (p1: number, p2: NSError | null) => void): void;

	startStepCountingUpdatesToQueueUpdateOnWithHandler(queue: NSOperationQueue, stepCounts: number, handler: (p1: number, p2: Date, p3: NSError | null) => void): void;

	stopStepCountingUpdates(): void;
}

export namespace CMStepCounter {
	/** The initializer token objects CMStepCounter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export class CMTremorResult extends NSObject implements NSCopying, NSSecureCoding {

	readonly endDate: Date;

	readonly percentMild: number;

	readonly percentModerate: number;

	readonly percentNone: number;

	readonly percentSlight: number;

	readonly percentStrong: number;

	readonly percentUnknown: number;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMTremorResult.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMTremorResult {
	/** The initializer token objects CMTremorResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMWaterSubmersionDepthState {

	Unknown = 0,

	NotSubmerged = 100,

	SubmergedShallow = 200,

	SubmergedDeep = 300,

	ApproachingMaxDepth = 400,

	PastMaxDepth = 500,

	SensorDepthError = 600
}

/**
 * @since 16.0
 */
export class CMWaterSubmersionEvent extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly state: CMWaterSubmersionState;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMWaterSubmersionEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMWaterSubmersionEvent {
	/** The initializer token objects CMWaterSubmersionEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class CMWaterSubmersionManager extends NSObject {

	delegate: CMWaterSubmersionManagerDelegate | null;

	readonly maximumDepth: NSMeasurement<NSUnitLength> | null;

	static readonly authorizationStatus: CMAuthorizationStatus;

	static readonly waterSubmersionAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CMWaterSubmersionManager.Initializers>);
}

export namespace CMWaterSubmersionManager {
	/** The initializer token objects CMWaterSubmersionManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export interface CMWaterSubmersionManagerDelegate extends NSObjectProtocol {

	managerDidUpdateEvent?(manager: CMWaterSubmersionManager, event: CMWaterSubmersionEvent): void;

	managerDidUpdateMeasurement?(manager: CMWaterSubmersionManager, measurement: CMWaterSubmersionMeasurement): void;

	managerDidUpdateTemperature?(manager: CMWaterSubmersionManager, measurement: CMWaterTemperature): void;

	managerErrorOccurred?(manager: CMWaterSubmersionManager, error: NSError): void;
}
export var CMWaterSubmersionManagerDelegate: {

	prototype: CMWaterSubmersionManagerDelegate;
};

/**
 * @since 16.0
 */
export class CMWaterSubmersionMeasurement extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly depth: NSMeasurement<NSUnitLength> | null;

	readonly pressure: NSMeasurement<NSUnitPressure> | null;

	readonly submersionState: CMWaterSubmersionDepthState;

	readonly surfacePressure: NSMeasurement<NSUnitPressure>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMWaterSubmersionMeasurement.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMWaterSubmersionMeasurement {
	/** The initializer token objects CMWaterSubmersionMeasurement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CMWaterSubmersionState {

	Unknown = 0,

	NotSubmerged = 1,

	Submerged = 2
}

/**
 * @since 16.0
 */
export class CMWaterTemperature extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly temperature: NSMeasurement<NSUnitTemperature>;

	readonly temperatureUncertainty: NSMeasurement<NSUnitTemperature>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CMWaterTemperature.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CMWaterTemperature {
	/** The initializer token objects CMWaterTemperature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreMotion": typeof import("ns:native/ios/CoreMotion");
	}
}

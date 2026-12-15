/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!SoundAnalysis.d.ts" />
/// <reference path="./ns!Speech.d.ts" />
declare module "ns:native/ios/SensorKit" {
import type * as interop from "ns:interop";
import { CMTimeRange } from "ns:native/ios/CoreMedia";
import { NSArray, NSCoder, NSCopying, NSDateInterval, NSDictionary, NSEnumerator, NSError, NSIndexSet, NSMeasurement, NSSecureCoding, NSSet, NSUUID, NSUnit, NSUnitAcceleration, NSUnitDuration, NSUnitElectricPotentialDifference, NSUnitFrequency, NSUnitIlluminance, NSUnitLength, NSUnitTemperature } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { SNClassificationResult } from "ns:native/ios/SoundAnalysis";
import { SFSpeechRecognitionResult } from "ns:native/ios/Speech";

/**
 * @since 14.0
 */
export function SRAbsoluteTimeFromCFAbsoluteTime(cf: number): number;

/**
 * @since 14.0
 */
export function SRAbsoluteTimeFromContinuousTime(cont: number): number;

/**
 * @since 14.0
 */
export function SRAbsoluteTimeGetCurrent(): number;

/**
 * @since 14.0
 */
export function SRAbsoluteTimeToCFAbsoluteTime(sr: number): number;

/**
 * @since 26.0
 */
export class SRAcousticSettings extends NSObject implements NSCopying, NSSecureCoding {

	readonly accessibilitySettings: SRAcousticSettingsAccessibility;

	readonly audioExposureSampleLifetime: SRAcousticSettingsSampleLifetime;

	readonly environmentalSoundMeasurementsEnabled: boolean;

	readonly headphoneSafetyAudioLevel: number | null;

	readonly musicEQSettings: SRAcousticSettingsMusicEQ;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAcousticSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAcousticSettings {
	/** The initializer token objects SRAcousticSettings answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class SRAcousticSettingsAccessibility extends NSObject implements NSCopying, NSSecureCoding {

	readonly backgroundSounds: SRAcousticSettingsAccessibilityBackgroundSounds;

	readonly headphoneAccommodations: SRAcousticSettingsAccessibilityHeadphoneAccommodations;

	readonly leftRightBalance: number;

	readonly monoAudioEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAcousticSettingsAccessibility.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAcousticSettingsAccessibility {
	/** The initializer token objects SRAcousticSettingsAccessibility answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class SRAcousticSettingsAccessibilityBackgroundSounds extends NSObject implements NSCopying, NSSecureCoding {

	readonly enabled: boolean;

	readonly playWithMediaEnabled: boolean;

	readonly relativeVolume: number;

	readonly relativeVolumeWithMedia: number;

	readonly soundName: SRAcousticSettingsAccessibilityBackgroundSoundsName;

	readonly stopOnLockEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAcousticSettingsAccessibilityBackgroundSounds.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAcousticSettingsAccessibilityBackgroundSounds {
	/** The initializer token objects SRAcousticSettingsAccessibilityBackgroundSounds answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export const enum SRAcousticSettingsAccessibilityBackgroundSoundsName {

	BalancedNoise = 1,

	BrightNoise = 2,

	DarkNoise = 3,

	Ocean = 4,

	Rain = 5,

	Stream = 6,

	Night = 7,

	Fire = 8,

	Babble = 9,

	Steam = 10,

	Airplane = 11,

	Boat = 12,

	Bus = 13,

	Train = 14,

	RainOnRoof = 15,

	QuietNight = 16
}

/**
 * @since 26.0
 */
export class SRAcousticSettingsAccessibilityHeadphoneAccommodations extends NSObject implements NSCopying, NSSecureCoding {

	readonly enabled: boolean;

	readonly mediaEnhanceApplication: SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceApplication;

	readonly mediaEnhanceBoosting: SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceBoosting;

	readonly mediaEnhanceTuning: SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceTuning;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAcousticSettingsAccessibilityHeadphoneAccommodations.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAcousticSettingsAccessibilityHeadphoneAccommodations {
	/** The initializer token objects SRAcousticSettingsAccessibilityHeadphoneAccommodations answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export const enum SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceApplication {

	None = 1,

	Phone = 2,

	Media = 3,

	PhoneAndMedia = 4
}

/**
 * @since 26.0
 */
export const enum SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceBoosting {

	None = 0,

	Slight = 1,

	Moderate = 2,

	Strong = 3
}

/**
 * @since 26.0
 */
export const enum SRAcousticSettingsAccessibilityHeadphoneAccommodationsMediaEnhanceTuning {

	None = 0,

	BalancedTone = 1,

	VocalRange = 2,

	Brightness = 3
}

/**
 * @since 26.0
 */
export class SRAcousticSettingsMusicEQ extends NSObject implements NSCopying, NSSecureCoding {

	readonly lateNightModeEnabled: boolean;

	readonly soundCheckEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAcousticSettingsMusicEQ.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAcousticSettingsMusicEQ {
	/** The initializer token objects SRAcousticSettingsMusicEQ answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export const enum SRAcousticSettingsSampleLifetime {

	EightDays = 1,

	UntilUserDeletes = 2
}

export interface SRAmbientLightChromaticity {
	x: number;
	y: number;
}
export var SRAmbientLightChromaticity: interop.StructType<SRAmbientLightChromaticity>;

/**
 * @since 14.0
 */
export class SRAmbientLightSample extends NSObject {

	readonly chromaticity: SRAmbientLightChromaticity;

	readonly lux: NSMeasurement<NSUnitIlluminance>;

	readonly placement: SRAmbientLightSensorPlacement;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRAmbientLightSample.Initializers>);
}

export namespace SRAmbientLightSample {
	/** The initializer token objects SRAmbientLightSample answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum SRAmbientLightSensorPlacement {

	Unknown = 0,

	FrontTop = 1,

	FrontBottom = 2,

	FrontRight = 3,

	FrontLeft = 4,

	FrontTopRight = 5,

	FrontTopLeft = 6,

	FrontBottomRight = 7,

	FrontBottomLeft = 8
}

/**
 * @since 14.0
 */
export class SRApplicationUsage extends NSObject {

	readonly bundleIdentifier: string | null;

	/**
	 * @since 16.4
	 */
	readonly relativeStartTime: number;

	/**
	 * @since 15.0
	 */
	readonly reportApplicationIdentifier: string;

	/**
	 * @since 16.4
	 */
	readonly supplementalCategories: NSArray<SRSupplementalCategory>;

	/**
	 * @since 15.0
	 */
	readonly textInputSessions: NSArray<SRTextInputSession>;

	readonly usageTime: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRApplicationUsage.Initializers>);
}

export namespace SRApplicationUsage {
	/** The initializer token objects SRApplicationUsage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class SRAudioLevel extends NSObject implements NSCopying, NSSecureCoding {

	readonly loudness: number;

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRAudioLevel.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRAudioLevel {
	/** The initializer token objects SRAudioLevel answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export const enum SRAuthorizationStatus {

	NotDetermined = 0,

	Authorized = 1,

	Denied = 2
}

/**
 * @since 14.0
 */
export const enum SRCrownOrientation {

	Left = 0,

	Right = 1
}

/**
 * @since 14.0
 */
export const enum SRDeletionReason {

	UserInitiated = 0,

	LowDiskSpace = 1,

	AgeLimit = 2,

	NoInterestedClients = 3,

	SystemInitiated = 4
}

/**
 * @since 14.0
 */
export class SRDeletionRecord extends NSObject implements NSSecureCoding {

	readonly endTime: number;

	readonly reason: SRDeletionReason;

	readonly startTime: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRDeletionRecord.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRDeletionRecord {
	/** The initializer token objects SRDeletionRecord answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class SRDevice extends NSObject implements NSCopying, NSSecureCoding {

	readonly model: string;

	readonly name: string;

	/**
	 * @since 17.0
	 */
	readonly productType: string;

	readonly systemName: string;

	readonly systemVersion: string;

	static readonly currentDevice: SRDevice;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRDevice.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRDevice {
	/** The initializer token objects SRDevice answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryBooks: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryBusiness: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryCatalogs: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryDeveloperTools: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryEducation: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryEntertainment: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryFinance: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryFoodAndDrink: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryGames: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryGraphicsAndDesign: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryHealthAndFitness: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryKids: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryLifestyle: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryMedical: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryMiscellaneous: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryMusic: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryNavigation: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryNews: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryNewsstand: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryPhotoAndVideo: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryProductivity: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryReference: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryShopping: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategorySocialNetworking: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategorySports: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryStickers: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryTravel: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryUtilities: string;

/**
 * @since 14.0
 */
export var SRDeviceUsageCategoryWeather: string;

/**
 * @since 14.0
 */
export class SRDeviceUsageReport extends NSObject {

	readonly applicationUsageByCategory: NSDictionary<string, NSArray<SRApplicationUsage>>;

	readonly duration: number;

	readonly notificationUsageByCategory: NSDictionary<string, NSArray<SRNotificationUsage>>;

	readonly totalScreenWakes: number;

	readonly totalUnlockDuration: number;

	readonly totalUnlocks: number;

	/**
	 * @since 16.4
	 */
	readonly version: string;

	readonly webUsageByCategory: NSDictionary<string, NSArray<SRWebUsage>>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRDeviceUsageReport.Initializers>);
}

export namespace SRDeviceUsageReport {
	/** The initializer token objects SRDeviceUsageReport answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export class SRElectrocardiogramData extends NSObject implements NSCopying, NSSecureCoding {

	readonly flags: SRElectrocardiogramDataFlags;

	readonly value: NSMeasurement<NSUnitElectricPotentialDifference>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRElectrocardiogramData.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRElectrocardiogramData {
	/** The initializer token objects SRElectrocardiogramData answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export const enum SRElectrocardiogramDataFlags {

	None = 0,

	SignalInvalid = 1,

	CrownTouched = 2
}

/**
 * @since 17.4
 */
export const enum SRElectrocardiogramLead {

	RightArmMinusLeftArm = 1,

	LeftArmMinusRightArm = 2
}

/**
 * @since 17.4
 */
export class SRElectrocardiogramSample extends NSObject implements NSCopying, NSSecureCoding {

	readonly data: NSArray<SRElectrocardiogramData>;

	readonly date: Date;

	readonly frequency: NSMeasurement<NSUnitFrequency>;

	readonly lead: SRElectrocardiogramLead;

	readonly session: SRElectrocardiogramSession;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRElectrocardiogramSample.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRElectrocardiogramSample {
	/** The initializer token objects SRElectrocardiogramSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class SRElectrocardiogramSession extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifier: string;

	readonly sessionGuidance: SRElectrocardiogramSessionGuidance;

	readonly state: SRElectrocardiogramSessionState;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRElectrocardiogramSession.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRElectrocardiogramSession {
	/** The initializer token objects SRElectrocardiogramSession answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export const enum SRElectrocardiogramSessionGuidance {

	Guided = 1,

	Unguided = 2
}

/**
 * @since 17.4
 */
export const enum SRElectrocardiogramSessionState {

	Begin = 1,

	Active = 2,

	End = 3
}

/**
 * @since 14.0
 */
export const enum SRErrorCode {

	InvalidEntitlement = 0,

	NoAuthorization = 1,

	DataInaccessible = 2,

	FetchRequestInvalid = 3,

	PromptDeclined = 4
}

/**
 * @since 14.0
 */
export var SRErrorDomain: string;

/**
 * @since 17.0
 */
export class SRFaceMetrics extends NSObject implements NSCopying, NSSecureCoding {

	readonly context: SRFaceMetricsContext;

	readonly partialFaceExpressions: NSArray<SRFaceMetricsExpression>;

	readonly sessionIdentifier: string;

	readonly version: string;

	readonly wholeFaceExpressions: NSArray<SRFaceMetricsExpression>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRFaceMetrics.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRFaceMetrics {
	/** The initializer token objects SRFaceMetrics answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum SRFaceMetricsContext {

	DeviceUnlock = 1,

	MessagingAppUsage = 2
}

/**
 * @since 17.0
 */
export class SRFaceMetricsExpression extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifier: string;

	readonly value: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRFaceMetricsExpression.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRFaceMetricsExpression {
	/** The initializer token objects SRFaceMetricsExpression answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class SRFetchRequest extends NSObject {

	device: SRDevice;

	from: number;

	to: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRFetchRequest.Initializers>);
}

export namespace SRFetchRequest {
	/** The initializer token objects SRFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class SRFetchResult<SampleType> extends NSObject implements NSCopying {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<SampleType>(): SRFetchResult<SampleType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<SampleType>(): SRFetchResult<SampleType>; // inherited from NSObject

	readonly sample: any;

	/**
	 * @since 27.0
	 */
	readonly sourceDevice: SRSourceDevice | null;

	readonly timestamp: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace SRFetchResult {
	/** The initializer token objects SRFetchResult answers to, for [interop.initializer.args]. */
	type Initializers<SampleType> = never;
}

/**
 * @since 27.0
 */
export class SRHeadphoneSettings extends NSObject implements NSCopying, NSSecureCoding {

	readonly adaptiveAudioStrength: SRHeadphoneSettingsAdaptiveAudioStrength;

	readonly conversationAwarenessEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly hearingAssistance: SRHeadphoneSettingsHearingAssistance | null;

	readonly listeningMode: SRHeadphoneSettingsListeningMode;

	readonly personalizedSpatialAudioEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly personalizedVolumeEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly spatialAudioEnabled: SRHeadphoneSettingsSettingEnablement;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRHeadphoneSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRHeadphoneSettings {
	/** The initializer token objects SRHeadphoneSettings answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export const enum SRHeadphoneSettingsAdaptiveAudioStrength {

	Low = 1,

	Medium = 2,

	High = 3
}

/**
 * @since 27.0
 */
export class SRHeadphoneSettingsHearingAssistance extends NSObject implements NSCopying, NSSecureCoding {

	readonly adjustMediaEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly adjustVoiceEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly ambientNoiseReduction: number;

	readonly conversationBoostEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly hearingAidAmplification: number;

	readonly hearingAidBalance: number;

	readonly hearingAidEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly hearingAidTone: number;

	readonly hearingProtectionEnabled: SRHeadphoneSettingsSettingEnablement;

	readonly mediaAssistEnabled: SRHeadphoneSettingsSettingEnablement;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRHeadphoneSettingsHearingAssistance.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRHeadphoneSettingsHearingAssistance {
	/** The initializer token objects SRHeadphoneSettingsHearingAssistance answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export const enum SRHeadphoneSettingsListeningMode {

	Normal = 1,

	ActiveNoiseCancelling = 2,

	Transparency = 3,

	AutoActiveNoiseCancelling = 4
}

/**
 * @since 27.0
 */
export const enum SRHeadphoneSettingsSettingEnablement {

	Unsupported = 0,

	Enabled = 1,

	Disabled = 2
}

/**
 * @since 14.0
 */
export class SRKeyboardMetrics extends NSObject {

	readonly anyTapToCharKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly anyTapToPlaneChangeKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly charKeyToAnyTapKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly charKeyToDelete: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly charKeyToPlaneChangeKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly charKeyToPrediction: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly charKeyToSpaceKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteDownErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly deleteToCharKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteToDelete: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteToDeletes: NSArray<SRKeyboardProbabilityMetric<NSUnitDuration>>;

	readonly deleteToPath: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteToPlaneChangeKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteToShiftKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteToSpaceKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteTouchDownUp: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly deleteUpErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly downErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly duration: number;

	readonly height: NSMeasurement<NSUnitLength>;

	/**
	 * @since 15.0
	 */
	readonly inputModes: NSArray<string>;

	readonly keyboardIdentifier: string;

	readonly longWordDownErrorDistance: NSArray<SRKeyboardProbabilityMetric<NSUnitLength>>;

	readonly longWordTouchDownDown: NSArray<SRKeyboardProbabilityMetric<NSUnitDuration>>;

	readonly longWordTouchDownUp: NSArray<SRKeyboardProbabilityMetric<NSUnitDuration>>;

	/**
	 * @since 16.4
	 */
	readonly longWordTouchUpDown: NSArray<SRKeyboardProbabilityMetric<NSUnitDuration>>;

	readonly longWordUpErrorDistance: NSArray<SRKeyboardProbabilityMetric<NSUnitLength>>;

	readonly pathErrorDistanceRatio: NSArray<number>;

	readonly pathToDelete: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly pathToPath: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly pathToSpace: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly pathTypingSpeed: number;

	readonly planeChangeKeyToCharKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly planeChangeToAnyTap: SRKeyboardProbabilityMetric<NSUnitDuration>;

	/**
	 * @since 16.4
	 */
	readonly sessionIdentifiers: NSArray<string>;

	readonly shortWordCharKeyDownErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly shortWordCharKeyToCharKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly shortWordCharKeyTouchDownUp: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly shortWordCharKeyUpErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly spaceDownErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly spaceToCharKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToDeleteKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToPath: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToPlaneChangeKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToPredictionKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToShiftKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceToSpaceKey: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceTouchDownUp: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly spaceUpErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly totalAlteredWords: number;

	readonly totalAutoCorrections: number;

	readonly totalDeletes: number;

	readonly totalDrags: number;

	readonly totalEmojis: number;

	readonly totalHitTestCorrections: number;

	readonly totalInsertKeyCorrections: number;

	readonly totalNearKeyCorrections: number;

	readonly totalPathLength: NSMeasurement<NSUnitLength>;

	readonly totalPathPauses: number;

	readonly totalPathTime: number;

	readonly totalPaths: number;

	readonly totalPauses: number;

	readonly totalRetroCorrections: number;

	readonly totalSkipTouchCorrections: number;

	readonly totalSpaceCorrections: number;

	readonly totalSubstitutionCorrections: number;

	readonly totalTaps: number;

	readonly totalTranspositionCorrections: number;

	readonly totalTypingDuration: number;

	readonly totalTypingEpisodes: number;

	readonly totalWords: number;

	readonly touchDownDown: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly touchDownUp: SRKeyboardProbabilityMetric<NSUnitDuration>;

	/**
	 * @since 16.4
	 */
	readonly touchUpDown: SRKeyboardProbabilityMetric<NSUnitDuration>;

	readonly typingSpeed: number;

	readonly upErrorDistance: SRKeyboardProbabilityMetric<NSUnitLength>;

	readonly version: string;

	readonly width: NSMeasurement<NSUnitLength>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRKeyboardMetrics.Initializers>);

	emojiCountForSentimentCategory(category: SRKeyboardMetricsSentimentCategory): number;

	wordCountForSentimentCategory(category: SRKeyboardMetricsSentimentCategory): number;
}

export namespace SRKeyboardMetrics {
	/** The initializer token objects SRKeyboardMetrics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum SRKeyboardMetricsSentimentCategory {

	Absolutist = 0,

	Down = 1,

	Death = 2,

	Anxiety = 3,

	Anger = 4,

	Health = 5,

	Positive = 6,

	Sad = 7,

	LowEnergy = 8,

	Confused = 9
}

/**
 * @since 14.0
 */
export class SRKeyboardProbabilityMetric<UnitType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<UnitType>(): SRKeyboardProbabilityMetric<UnitType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<UnitType>(): SRKeyboardProbabilityMetric<UnitType>; // inherited from NSObject

	readonly distributionSampleValues: NSArray<NSMeasurement<NSUnit>>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRKeyboardProbabilityMetric.Initializers<UnitType>>);
}

export namespace SRKeyboardProbabilityMetric {
	/** The initializer token objects SRKeyboardProbabilityMetric answers to, for [interop.initializer.args]. */
	type Initializers<UnitType> = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum SRLocationCategory {

	Unknown = 0,

	Home = 1,

	Work = 2,

	School = 3,

	Gym = 4
}

/**
 * @since 16.4
 */
export class SRMediaEvent extends NSObject implements NSCopying, NSSecureCoding {

	readonly eventType: SRMediaEventType;

	readonly mediaIdentifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRMediaEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRMediaEvent {
	/** The initializer token objects SRMediaEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.4
 */
export const enum SRMediaEventType {

	OnScreen = 1,

	OffScreen = 2
}

/**
 * @since 14.0
 */
export class SRMessagesUsageReport extends NSObject {

	readonly duration: number;

	readonly totalIncomingMessages: number;

	readonly totalOutgoingMessages: number;

	readonly totalUniqueContacts: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRMessagesUsageReport.Initializers>);
}

export namespace SRMessagesUsageReport {
	/** The initializer token objects SRMessagesUsageReport answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum SRNotificationEvent {

	Unknown = 0,

	Received = 1,

	DefaultAction = 2,

	SupplementaryAction = 3,

	Clear = 4,

	NotificationCenterClearAll = 5,

	Removed = 6,

	Hide = 7,

	LongLook = 8,

	Silence = 9,

	AppLaunch = 10,

	Expired = 11,

	BannerPulldown = 12,

	TapCoalesce = 13,

	Deduped = 14,

	DeviceActivated = 15,

	DeviceUnlocked = 16
}

/**
 * @since 14.0
 */
export class SRNotificationUsage extends NSObject {

	readonly bundleIdentifier: string | null;

	readonly event: SRNotificationEvent;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRNotificationUsage.Initializers>);
}

export namespace SRNotificationUsage {
	/** The initializer token objects SRNotificationUsage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class SRPhoneUsageReport extends NSObject {

	readonly duration: number;

	readonly totalIncomingCalls: number;

	readonly totalOutgoingCalls: number;

	readonly totalPhoneCallDuration: number;

	readonly totalUniqueContacts: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRPhoneUsageReport.Initializers>);
}

export namespace SRPhoneUsageReport {
	/** The initializer token objects SRPhoneUsageReport answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export class SRPhotoplethysmogramAccelerometerSample extends NSObject implements NSCopying, NSSecureCoding {

	readonly nanosecondsSinceStart: number;

	readonly samplingFrequency: NSMeasurement<NSUnitFrequency>;

	readonly x: NSMeasurement<NSUnitAcceleration>;

	readonly y: NSMeasurement<NSUnitAcceleration>;

	readonly z: NSMeasurement<NSUnitAcceleration>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRPhotoplethysmogramAccelerometerSample.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRPhotoplethysmogramAccelerometerSample {
	/** The initializer token objects SRPhotoplethysmogramAccelerometerSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class SRPhotoplethysmogramOpticalSample extends NSObject implements NSCopying, NSSecureCoding {

	readonly activePhotodiodeIndexes: NSIndexSet;

	readonly backgroundNoise: number | null;

	readonly backgroundNoiseOffset: number | null;

	readonly conditions: NSArray<string>;

	readonly effectiveWavelength: NSMeasurement<NSUnitLength>;

	readonly emitter: number;

	readonly nanosecondsSinceStart: number;

	readonly nominalWavelength: NSMeasurement<NSUnitLength>;

	readonly normalizedReflectance: number | null;

	readonly pinkNoise: number | null;

	readonly samplingFrequency: NSMeasurement<NSUnitFrequency>;

	readonly signalIdentifier: number;

	readonly whiteNoise: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRPhotoplethysmogramOpticalSample.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRPhotoplethysmogramOpticalSample {
	/** The initializer token objects SRPhotoplethysmogramOpticalSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramOpticalSampleConditionSignalSaturation: string;

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramOpticalSampleConditionUnreliableNoise: string;

/**
 * @since 17.4
 */
export class SRPhotoplethysmogramSample extends NSObject implements NSCopying, NSSecureCoding {

	readonly accelerometerSamples: NSArray<SRPhotoplethysmogramAccelerometerSample>;

	readonly nanosecondsSinceStart: number;

	readonly opticalSamples: NSArray<SRPhotoplethysmogramOpticalSample>;

	readonly startDate: Date;

	readonly temperature: NSMeasurement<NSUnitTemperature> | null;

	readonly usage: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRPhotoplethysmogramSample.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRPhotoplethysmogramSample {
	/** The initializer token objects SRPhotoplethysmogramSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramSampleUsageBackgroundSystem: string;

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramSampleUsageDeepBreathing: string;

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramSampleUsageForegroundBloodOxygen: string;

/**
 * @since 17.4
 */
export var SRPhotoplethysmogramSampleUsageForegroundHeartRate: string;

/**
 * @since 14.0
 */
export var SRSensorAccelerometer: string;

/**
 * @since 26.0
 */
export var SRSensorAcousticSettings: string;

/**
 * @since 14.0
 */
export var SRSensorAmbientLightSensor: string;

/**
 * @since 15.4
 */
export var SRSensorAmbientPressure: string;

/**
 * @since 14.0
 */
export var SRSensorDeviceUsageReport: string;

/**
 * @since 17.4
 */
export var SRSensorElectrocardiogram: string;

/**
 * @since 17.0
 */
export var SRSensorFaceMetrics: string;

/**
 * @since 27.0
 */
export var SRSensorHeadphoneMotion: string;

/**
 * @since 27.0
 */
export var SRSensorHeadphoneSettings: string;

/**
 * @since 17.0
 */
export var SRSensorHeartRate: string;

/**
 * @since 14.0
 */
export var SRSensorKeyboardMetrics: string;

/**
 * @since 16.4
 */
export var SRSensorMediaEvents: string;

/**
 * @since 14.0
 */
export var SRSensorMessagesUsageReport: string;

/**
 * @since 17.0
 */
export var SRSensorOdometer: string;

/**
 * @since 14.0
 */
export var SRSensorOnWristState: string;

/**
 * @since 14.0
 */
export var SRSensorPedometerData: string;

/**
 * @since 14.0
 */
export var SRSensorPhoneUsageReport: string;

/**
 * @since 17.4
 */
export var SRSensorPhotoplethysmogram: string;

/**
 * @since 13.0
 */
export class SRSensorReader extends NSObject {

	static requestAuthorizationForSensorsCompletion(sensors: NSSet<string>, completion: (p1: NSError | null) => void): void;

	readonly authorizationStatus: SRAuthorizationStatus;

	delegate: SRSensorReaderDelegate | null;

	readonly sensor: string;

	constructor(o: { sensor: string; });

	constructor(args: interop.Args<{}, SRSensorReader.Initializers>);

	fetch(request: SRFetchRequest): void;

	fetchDevices(): void;

	initWithSensor(sensor: string): this;

	startRecording(): void;

	stopRecording(): void;
}

export namespace SRSensorReader {
	/** The initializer token objects SRSensorReader answers to, for [interop.initializer.args]. */
	type Initializers = { sensor: string; };
}

/**
 * @since 13.0
 */
export interface SRSensorReaderDelegate extends NSObjectProtocol {

	sensorReaderDidChangeAuthorizationStatus?(reader: SRSensorReader, authorizationStatus: SRAuthorizationStatus): void;

	sensorReaderDidCompleteFetch?(reader: SRSensorReader, fetchRequest: SRFetchRequest): void;

	sensorReaderDidFetchDevices?(reader: SRSensorReader, devices: NSArray<SRDevice> | SRDevice[]): void;

	sensorReaderDidStopRecording?(reader: SRSensorReader): void;

	sensorReaderFetchDevicesDidFailWithError?(reader: SRSensorReader, error: NSError): void;

	sensorReaderFetchingRequestDidFetchResult?(reader: SRSensorReader, fetchRequest: SRFetchRequest, result: SRFetchResult<any>): boolean;

	sensorReaderFetchingRequestFailedWithError?(reader: SRSensorReader, fetchRequest: SRFetchRequest, error: NSError): void;

	sensorReaderStartRecordingFailedWithError?(reader: SRSensorReader, error: NSError): void;

	sensorReaderStopRecordingFailedWithError?(reader: SRSensorReader, error: NSError): void;

	sensorReaderWillStartRecording?(reader: SRSensorReader): void;
}
export var SRSensorReaderDelegate: {

	prototype: SRSensorReaderDelegate;
};

/**
 * @since 14.0
 */
export var SRSensorRotationRate: string;

/**
 * @since 15.0
 */
export var SRSensorSiriSpeechMetrics: string;

/**
 * @since 26.0
 */
export var SRSensorSleepSessions: string;

/**
 * @since 15.0
 */
export var SRSensorTelephonySpeechMetrics: string;

/**
 * @since 14.0
 */
export var SRSensorVisits: string;

/**
 * @since 17.0
 */
export var SRSensorWristTemperature: string;

/**
 * @since 26.0
 */
export class SRSleepSession extends NSObject implements NSCopying, NSSecureCoding {

	readonly duration: number;

	readonly identifier: string;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRSleepSession.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRSleepSession {
	/** The initializer token objects SRSleepSession answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class SRSourceDevice extends NSObject implements NSCopying, NSSecureCoding {

	readonly firmwareVersion: string | null;

	readonly hardwareVersion: string | null;

	readonly localIdentifier: string;

	readonly manufacturer: string | null;

	readonly model: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRSourceDevice.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRSourceDevice {
	/** The initializer token objects SRSourceDevice answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class SRSpeechExpression extends NSObject implements NSCopying, NSSecureCoding {

	readonly activation: number;

	readonly confidence: number;

	readonly dominance: number;

	readonly mood: number;

	readonly timeRange: CMTimeRange;

	readonly valence: number;

	readonly version: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRSpeechExpression.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRSpeechExpression {
	/** The initializer token objects SRSpeechExpression answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class SRSpeechMetrics extends NSObject implements NSCopying, NSSecureCoding {

	readonly audioLevel: SRAudioLevel | null;

	readonly sessionFlags: SRSpeechMetricsSessionFlags;

	readonly sessionIdentifier: string;

	readonly soundClassification: SNClassificationResult | null;

	readonly speechExpression: SRSpeechExpression | null;

	readonly speechRecognition: SFSpeechRecognitionResult | null;

	/**
	 * @since 17.2
	 */
	readonly timeSinceAudioStart: number;

	readonly timestamp: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRSpeechMetrics.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRSpeechMetrics {
	/** The initializer token objects SRSpeechMetrics answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum SRSpeechMetricsSessionFlags {

	Default = 0,

	BypassVoiceProcessing = 1
}

/**
 * @since 16.4
 */
export class SRSupplementalCategory extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRSupplementalCategory.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRSupplementalCategory {
	/** The initializer token objects SRSupplementalCategory answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class SRTextInputSession extends NSObject {

	readonly duration: number;

	/**
	 * @since 16.4
	 */
	readonly sessionIdentifier: string;

	readonly sessionType: SRTextInputSessionType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRTextInputSession.Initializers>);
}

export namespace SRTextInputSession {
	/** The initializer token objects SRTextInputSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum SRTextInputSessionType {

	Keyboard = 1,

	ThirdPartyKeyboard = 2,

	Pencil = 3,

	Dictation = 4
}

/**
 * @since 14.0
 */
export class SRVisit extends NSObject {

	readonly arrivalDateInterval: NSDateInterval;

	readonly departureDateInterval: NSDateInterval;

	readonly distanceFromHome: number;

	readonly identifier: NSUUID;

	readonly locationCategory: SRLocationCategory;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRVisit.Initializers>);
}

export namespace SRVisit {
	/** The initializer token objects SRVisit answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class SRWebUsage extends NSObject {

	readonly totalUsageTime: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRWebUsage.Initializers>);
}

export namespace SRWebUsage {
	/** The initializer token objects SRWebUsage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class SRWristDetection extends NSObject {

	readonly crownOrientation: SRCrownOrientation;

	/**
	 * @since 16.4
	 */
	readonly offWristDate: Date | null;

	readonly onWrist: boolean;

	/**
	 * @since 16.4
	 */
	readonly onWristDate: Date | null;

	readonly wristLocation: SRWristLocation;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SRWristDetection.Initializers>);
}

export namespace SRWristDetection {
	/** The initializer token objects SRWristDetection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum SRWristLocation {

	Left = 0,

	Right = 1
}

/**
 * @since 17.0
 */
export class SRWristTemperature extends NSObject implements NSCopying, NSSecureCoding {

	readonly condition: SRWristTemperatureCondition;

	readonly errorEstimate: NSMeasurement<NSUnitTemperature>;

	readonly timestamp: Date;

	readonly value: NSMeasurement<NSUnitTemperature>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRWristTemperature.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRWristTemperature {
	/** The initializer token objects SRWristTemperature answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum SRWristTemperatureCondition {

	None = 0,

	OffWrist = 1,

	OnCharger = 2,

	InMotion = 4
}

/**
 * @since 17.0
 */
export class SRWristTemperatureSession extends NSObject implements NSCopying, NSSecureCoding {

	readonly duration: number;

	readonly startDate: Date;

	readonly temperatures: NSEnumerator<SRWristTemperature>;

	readonly version: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SRWristTemperatureSession.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SRWristTemperatureSession {
	/** The initializer token objects SRWristTemperatureSession answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSDate {

	readonly srAbsoluteTime: number;

	initWithSRAbsoluteTime(time: number): this;
}

export namespace NSDate {

	function dateWithSRAbsoluteTime(time: number): NSDate;
}

export interface NSString {

	sr_sensorForDeletionRecordsFromSensor(): string | null;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SensorKit": typeof import("ns:native/ios/SensorKit");
	}
}

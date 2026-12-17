/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ExposureNotification" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSData, NSDictionary, NSError, NSProgress, NSURL } from "ns:native/ios/Foundation";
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
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENActivityFlags {

	Reserved1 = 1,

	Reserved2 = 2,

	PeriodicRun = 4,

	PreAuthorizedKeyReleaseNotificationTapped = 8
}

export const ENAttenuationMax: number;

export const ENAttenuationMin: number;

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENAuthorizationStatus {

	Unknown = 0,

	Restricted = 1,

	NotAuthorized = 2,

	Authorized = 3
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENCalibrationConfidence {

	Lowest = 0,

	Low = 1,

	Medium = 2,

	High = 3
}

/**
 * @since 14.0
 * @deprecated 14.2
 */
export var ENDaysSinceOnsetOfSymptomsUnknown: number;

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENDiagnosisReportType {

	Unknown = 0,

	ConfirmedTest = 1,

	ConfirmedClinicalDiagnosis = 2,

	SelfReported = 3,

	Recursive = 4,

	Revoked = 5
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENErrorCode {

	Unknown = 1,

	BadParameter = 2,

	NotEntitled = 3,

	NotAuthorized = 4,

	Unsupported = 5,

	Invalidated = 6,

	BluetoothOff = 7,

	InsufficientStorage = 8,

	NotEnabled = 9,

	APIMisuse = 10,

	Internal = 11,

	InsufficientMemory = 12,

	RateLimited = 13,

	Restricted = 14,

	BadFormat = 15,

	DataInaccessible = 16,

	TravelStatusNotAvailable = 17
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export var ENErrorDomain: string;

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureConfiguration extends NSObject {

	attenuationDurationThresholds: NSArray<number>;

	attenuationLevelValues: NSArray<number>;

	attenuationWeight: number;

	daysSinceLastExposureLevelValues: NSArray<number>;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	daysSinceLastExposureThreshold: number;

	daysSinceLastExposureWeight: number;

	durationLevelValues: NSArray<number>;

	durationWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	immediateDurationWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	infectiousnessForDaysSinceOnsetOfSymptoms: NSDictionary<number, number> | null;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	infectiousnessHighWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	infectiousnessStandardWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	mediumDurationWeight: number;

	metadata: NSDictionary<any, any> | null;

	minimumRiskScore: number;

	minimumRiskScoreFullRange: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	nearDurationWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	otherDurationWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	reportTypeConfirmedClinicalDiagnosisWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	reportTypeConfirmedTestWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	reportTypeNoneMap: ENDiagnosisReportType;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	reportTypeRecursiveWeight: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	reportTypeSelfReportedWeight: number;

	transmissionRiskLevelValues: NSArray<number>;

	transmissionRiskWeight: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureConfiguration.Initializers>);
}

export namespace ENExposureConfiguration {
	/** The initializer token objects ENExposureConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureDaySummary extends NSObject {

	readonly confirmedClinicalDiagnosisSummary: ENExposureSummaryItem | null;

	readonly confirmedTestSummary: ENExposureSummaryItem | null;

	readonly date: Date;

	readonly daySummary: ENExposureSummaryItem;

	readonly recursiveSummary: ENExposureSummaryItem | null;

	readonly selfReportedSummary: ENExposureSummaryItem | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureDaySummary.Initializers>);
}

export namespace ENExposureDaySummary {
	/** The initializer token objects ENExposureDaySummary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureDetectionSummary extends NSObject {

	readonly attenuationDurations: NSArray<number>;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	readonly daySummaries: NSArray<ENExposureDaySummary>;

	readonly daysSinceLastExposure: number;

	readonly matchedKeyCount: number;

	readonly maximumRiskScore: number;

	readonly maximumRiskScoreFullRange: number;

	readonly metadata: NSDictionary<any, any> | null;

	readonly riskScoreSumFullRange: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureDetectionSummary.Initializers>);
}

export namespace ENExposureDetectionSummary {
	/** The initializer token objects ENExposureDetectionSummary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureInfo extends NSObject {

	readonly attenuationDurations: NSArray<number>;

	readonly attenuationValue: number;

	readonly date: Date;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	readonly daysSinceOnsetOfSymptoms: number;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	readonly diagnosisReportType: ENDiagnosisReportType;

	readonly duration: number;

	readonly metadata: NSDictionary<any, any> | null;

	readonly totalRiskScore: number;

	readonly totalRiskScoreFullRange: number;

	readonly transmissionRiskLevel: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureInfo.Initializers>);
}

export namespace ENExposureInfo {
	/** The initializer token objects ENExposureInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureSummaryItem extends NSObject {

	readonly maximumScore: number;

	readonly scoreSum: number;

	readonly weightedDurationSum: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureSummaryItem.Initializers>);
}

export namespace ENExposureSummaryItem {
	/** The initializer token objects ENExposureSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENExposureWindow extends NSObject {

	readonly calibrationConfidence: ENCalibrationConfidence;

	readonly date: Date;

	readonly diagnosisReportType: ENDiagnosisReportType;

	readonly infectiousness: ENInfectiousness;

	readonly scanInstances: NSArray<ENScanInstance>;

	/**
	 * @since 15.2
	 * @deprecated 27.0
	 */
	readonly variantOfConcernType: ENVariantOfConcernType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENExposureWindow.Initializers>);
}

export namespace ENExposureWindow {
	/** The initializer token objects ENExposureWindow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENInfectiousness {

	None = 0,

	Standard = 1,

	High = 2
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENManager extends NSObject {

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	activityHandler: (p1: ENActivityFlags) => void | null;

	/**
	 * @since 14.4
	 * @deprecated 27.0
	 */
	diagnosisKeysAvailableHandler: (p1: NSArray<ENTemporaryExposureKey>) => void | null;

	dispatchQueue: NSObject & OS_dispatch_queue;

	readonly exposureNotificationEnabled: boolean;

	readonly exposureNotificationStatus: ENStatus;

	invalidationHandler: () => void | null;

	static readonly authorizationStatus: ENAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENManager.Initializers>);

	activateWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	detectExposuresWithConfigurationCompletionHandler(configuration: ENExposureConfiguration, completionHandler: (p1: ENExposureDetectionSummary | null, p2: NSError | null) => void): NSProgress;

	detectExposuresWithConfigurationDiagnosisKeyURLsCompletionHandler(configuration: ENExposureConfiguration, diagnosisKeyURLs: NSArray<NSURL> | NSURL[], completionHandler: (p1: ENExposureDetectionSummary | null, p2: NSError | null) => void): NSProgress;

	getDiagnosisKeysWithCompletionHandler(completionHandler: (p1: NSArray<ENTemporaryExposureKey> | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.5
	 * @deprecated 13.6
	 */
	getExposureInfoFromSummaryUserExplanationCompletionHandler(summary: ENExposureDetectionSummary, userExplanation: string, completionHandler: (p1: NSArray<ENExposureInfo> | null, p2: NSError | null) => void): NSProgress;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	getExposureWindowsFromSummaryCompletionHandler(summary: ENExposureDetectionSummary, completionHandler: (p1: NSArray<ENExposureWindow> | null, p2: NSError | null) => void): NSProgress;

	getTestDiagnosisKeysWithCompletionHandler(completionHandler: (p1: NSArray<ENTemporaryExposureKey> | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.5
	 * @deprecated 27.0
	 */
	getUserTraveledWithCompletionHandler(completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	invalidate(): void;

	/**
	 * @since 14.4
	 * @deprecated 27.0
	 */
	preAuthorizeDiagnosisKeysWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.4
	 * @deprecated 27.0
	 */
	requestPreAuthorizedDiagnosisKeysWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	setExposureNotificationEnabledCompletionHandler(enabled: boolean, completionHandler: (p1: NSError | null) => void): void;
}

export namespace ENManager {
	/** The initializer token objects ENManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const ENRiskLevelMax: number;

export const ENRiskLevelMin: number;

export const ENRiskLevelValueMax: number;

export const ENRiskLevelValueMin: number;

export const ENRiskScoreMax: number;

export const ENRiskScoreMin: number;

export const ENRiskWeightDefault: number;

export const ENRiskWeightDefaultV2: number;

export const ENRiskWeightMax: number;

export const ENRiskWeightMaxV2: number;

export const ENRiskWeightMin: number;

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENScanInstance extends NSObject {

	readonly minimumAttenuation: number;

	readonly secondsSinceLastScan: number;

	readonly typicalAttenuation: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENScanInstance.Initializers>);
}

export namespace ENScanInstance {
	/** The initializer token objects ENScanInstance answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export const enum ENStatus {

	Unknown = 0,

	Active = 1,

	Disabled = 2,

	BluetoothOff = 3,

	Restricted = 4,

	Paused = 5,

	Unauthorized = 6
}

/**
 * @since 12.5
 * @deprecated 27.0
 */
export class ENTemporaryExposureKey extends NSObject {

	keyData: NSData;

	rollingPeriod: number;

	rollingStartNumber: number;

	transmissionRiskLevel: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ENTemporaryExposureKey.Initializers>);
}

export namespace ENTemporaryExposureKey {
	/** The initializer token objects ENTemporaryExposureKey answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.2
 * @deprecated 27.0
 */
export const enum ENVariantOfConcernType {

	TypeUnknown = 0,

	Type1 = 1,

	Type2 = 2,

	Type3 = 3,

	Type4 = 4
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ExposureNotification": typeof import("ns:native/ios/ExposureNotification");
	}
}

/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!os.d.ts" />
declare module "ns:native/ios/MetricKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDictionary, NSDimension, NSEnumerator, NSError, NSMeasurement, NSSecureCoding, NSUnit, NSUnitConverter, NSUnitDuration, NSUnitInformationStorage } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { OS_os_log } from "ns:native/ios/os";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/os";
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
 * @since 14.0
 * @deprecated 100000
 */
export class MXAnimationMetric extends MXMetric {

	/**
	 * @since 26.0
	 */
	readonly hitchTimeRatio: NSMeasurement<NSUnit>;

	readonly scrollHitchTimeRatio: NSMeasurement<NSUnit>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAnimationMetric.Initializers>);
}

export namespace MXAnimationMetric {
	/** The initializer token objects MXAnimationMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXAppExitMetric extends MXMetric {

	readonly backgroundExitData: MXBackgroundExitData;

	readonly foregroundExitData: MXForegroundExitData;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAppExitMetric.Initializers>);
}

export namespace MXAppExitMetric {
	/** The initializer token objects MXAppExitMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 * @deprecated 100000
 */
export class MXAppLaunchDiagnostic extends MXDiagnostic {

	readonly callStackTree: MXCallStackTree;

	readonly launchDuration: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAppLaunchDiagnostic.Initializers>);
}

export namespace MXAppLaunchDiagnostic {
	/** The initializer token objects MXAppLaunchDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXAppLaunchMetric extends MXMetric {

	readonly histogrammedApplicationResumeTime: MXHistogram<NSUnitDuration>;

	/**
	 * @since 16.0
	 */
	readonly histogrammedExtendedLaunch: MXHistogram<NSUnitDuration>;

	/**
	 * @since 15.2
	 */
	readonly histogrammedOptimizedTimeToFirstDraw: MXHistogram<NSUnitDuration>;

	readonly histogrammedTimeToFirstDraw: MXHistogram<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAppLaunchMetric.Initializers>);
}

export namespace MXAppLaunchMetric {
	/** The initializer token objects MXAppLaunchMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXAppResponsivenessMetric extends MXMetric {

	readonly histogrammedApplicationHangTime: MXHistogram<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAppResponsivenessMetric.Initializers>);
}

export namespace MXAppResponsivenessMetric {
	/** The initializer token objects MXAppResponsivenessMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXAppRunTimeMetric extends MXMetric {

	readonly cumulativeBackgroundAudioTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeBackgroundLocationTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeBackgroundTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeForegroundTime: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAppRunTimeMetric.Initializers>);
}

export namespace MXAppRunTimeMetric {
	/** The initializer token objects MXAppRunTimeMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXAverage<UnitType> extends NSObject implements NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<UnitType>(): MXAverage<UnitType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<UnitType>(): MXAverage<UnitType>; // inherited from NSObject

	readonly averageMeasurement: NSMeasurement<NSUnit>;

	readonly sampleCount: number;

	readonly standardDeviation: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXAverage.Initializers<UnitType>>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXAverage {
	/** The initializer token objects MXAverage answers to, for [interop.initializer.args]. */
	type Initializers<UnitType> = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXBackgroundExitData extends NSObject implements NSSecureCoding {

	readonly cumulativeAbnormalExitCount: number;

	readonly cumulativeAppWatchdogExitCount: number;

	readonly cumulativeBackgroundTaskAssertionTimeoutExitCount: number;

	readonly cumulativeBadAccessExitCount: number;

	readonly cumulativeCPUResourceLimitExitCount: number;

	readonly cumulativeIllegalInstructionExitCount: number;

	readonly cumulativeMemoryPressureExitCount: number;

	readonly cumulativeMemoryResourceLimitExitCount: number;

	readonly cumulativeNormalAppExitCount: number;

	readonly cumulativeSuspendedWithLockedFileExitCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXBackgroundExitData.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXBackgroundExitData {
	/** The initializer token objects MXBackgroundExitData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXCPUExceptionDiagnostic extends MXDiagnostic {

	readonly callStackTree: MXCallStackTree;

	readonly totalCPUTime: NSMeasurement<NSUnitDuration>;

	readonly totalSampledTime: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCPUExceptionDiagnostic.Initializers>);
}

export namespace MXCPUExceptionDiagnostic {
	/** The initializer token objects MXCPUExceptionDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXCPUMetric extends MXMetric {

	/**
	 * @since 14.0
	 */
	readonly cumulativeCPUInstructions: NSMeasurement<NSUnit>;

	readonly cumulativeCPUTime: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCPUMetric.Initializers>);
}

export namespace MXCPUMetric {
	/** The initializer token objects MXCPUMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXCallStackTree extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCallStackTree.Initializers>);

	JSONRepresentation(): NSData;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXCallStackTree {
	/** The initializer token objects MXCallStackTree answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXCellularConditionMetric extends MXMetric {

	readonly histogrammedCellularConditionTime: MXHistogram<MXUnitSignalBars>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCellularConditionMetric.Initializers>);
}

export namespace MXCellularConditionMetric {
	/** The initializer token objects MXCellularConditionMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXCrashDiagnostic extends MXDiagnostic {

	readonly callStackTree: MXCallStackTree;

	readonly exceptionCode: number | null;

	/**
	 * @since 17.0
	 */
	readonly exceptionReason: MXCrashDiagnosticObjectiveCExceptionReason | null;

	readonly exceptionType: number | null;

	readonly signal: number | null;

	readonly terminationReason: string | null;

	readonly virtualMemoryRegionInfo: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCrashDiagnostic.Initializers>);
}

export namespace MXCrashDiagnostic {
	/** The initializer token objects MXCrashDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 * @deprecated 100000
 */
export class MXCrashDiagnosticObjectiveCExceptionReason extends NSObject implements NSSecureCoding {

	readonly arguments: NSArray<string>;

	readonly className: string;

	readonly composedMessage: string;

	readonly exceptionName: string;

	readonly exceptionType: string;

	readonly formatString: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXCrashDiagnosticObjectiveCExceptionReason.Initializers>);

	JSONRepresentation(): NSData;

	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXCrashDiagnosticObjectiveCExceptionReason {
	/** The initializer token objects MXCrashDiagnosticObjectiveCExceptionReason answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXDiagnostic extends NSObject implements NSSecureCoding {

	readonly applicationVersion: string;

	readonly metaData: MXMetaData;

	/**
	 * @since 17.0
	 */
	readonly signpostData: NSArray<MXSignpostRecord> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDiagnostic.Initializers>);

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXDiagnostic {
	/** The initializer token objects MXDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXDiagnosticPayload extends NSObject implements NSSecureCoding {

	/**
	 * @since 16.0
	 */
	readonly appLaunchDiagnostics: NSArray<MXAppLaunchDiagnostic> | null;

	readonly cpuExceptionDiagnostics: NSArray<MXCPUExceptionDiagnostic> | null;

	readonly crashDiagnostics: NSArray<MXCrashDiagnostic> | null;

	readonly diskWriteExceptionDiagnostics: NSArray<MXDiskWriteExceptionDiagnostic> | null;

	readonly hangDiagnostics: NSArray<MXHangDiagnostic> | null;

	readonly timeStampBegin: Date;

	readonly timeStampEnd: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDiagnosticPayload.Initializers>);

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXDiagnosticPayload {
	/** The initializer token objects MXDiagnosticPayload answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXDiskIOMetric extends MXMetric {

	readonly cumulativeLogicalWrites: NSMeasurement<NSUnitInformationStorage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDiskIOMetric.Initializers>);
}

export namespace MXDiskIOMetric {
	/** The initializer token objects MXDiskIOMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 * @deprecated 100000
 */
export class MXDiskSpaceUsageMetric extends MXMetric {

	readonly totalBinaryFileCount: number;

	readonly totalBinaryFileSize: NSMeasurement<NSUnitInformationStorage>;

	readonly totalCacheFolderSize: NSMeasurement<NSUnitInformationStorage>;

	readonly totalCloneSize: NSMeasurement<NSUnitInformationStorage>;

	readonly totalDataFileCount: number;

	readonly totalDataFileSize: NSMeasurement<NSUnitInformationStorage>;

	readonly totalDiskSpaceCapacity: NSMeasurement<NSUnitInformationStorage>;

	readonly totalDiskSpaceUsedSize: NSMeasurement<NSUnitInformationStorage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDiskSpaceUsageMetric.Initializers>);
}

export namespace MXDiskSpaceUsageMetric {
	/** The initializer token objects MXDiskSpaceUsageMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXDiskWriteExceptionDiagnostic extends MXDiagnostic {

	readonly callStackTree: MXCallStackTree;

	readonly totalWritesCaused: NSMeasurement<NSUnitInformationStorage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDiskWriteExceptionDiagnostic.Initializers>);
}

export namespace MXDiskWriteExceptionDiagnostic {
	/** The initializer token objects MXDiskWriteExceptionDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXDisplayMetric extends MXMetric {

	readonly averagePixelLuminance: MXAverage<MXUnitAveragePixelLuminance> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXDisplayMetric.Initializers>);
}

export namespace MXDisplayMetric {
	/** The initializer token objects MXDisplayMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 * @deprecated 100000
 */
export const enum MXErrorCode {

	LaunchTaskInvalidID = 0,

	LaunchTaskMaxCount = 1,

	LaunchTaskPastDeadline = 2,

	LaunchTaskDuplicated = 3,

	LaunchTaskUnknown = 4,

	LaunchTaskInternalFailure = 5
}

/**
 * @since 16.0
 * @deprecated 100000
 */
export var MXErrorDomain: string;

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXForegroundExitData extends NSObject implements NSSecureCoding {

	readonly cumulativeAbnormalExitCount: number;

	readonly cumulativeAppWatchdogExitCount: number;

	readonly cumulativeBadAccessExitCount: number;

	readonly cumulativeIllegalInstructionExitCount: number;

	readonly cumulativeMemoryResourceLimitExitCount: number;

	readonly cumulativeNormalAppExitCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXForegroundExitData.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXForegroundExitData {
	/** The initializer token objects MXForegroundExitData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXGPUMetric extends MXMetric {

	readonly cumulativeGPUTime: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXGPUMetric.Initializers>);
}

export namespace MXGPUMetric {
	/** The initializer token objects MXGPUMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 * @deprecated 100000
 */
export class MXHangDiagnostic extends MXDiagnostic {

	readonly callStackTree: MXCallStackTree;

	readonly hangDuration: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXHangDiagnostic.Initializers>);
}

export namespace MXHangDiagnostic {
	/** The initializer token objects MXHangDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXHistogram<UnitType> extends NSObject implements NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<UnitType>(): MXHistogram<UnitType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<UnitType>(): MXHistogram<UnitType>; // inherited from NSObject

	readonly bucketEnumerator: NSEnumerator<MXHistogramBucket<NSUnit>>;

	readonly totalBucketCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXHistogram.Initializers<UnitType>>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXHistogram {
	/** The initializer token objects MXHistogram answers to, for [interop.initializer.args]. */
	type Initializers<UnitType> = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXHistogramBucket<UnitType> extends NSObject implements NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<UnitType>(): MXHistogramBucket<UnitType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<UnitType>(): MXHistogramBucket<UnitType>; // inherited from NSObject

	readonly bucketCount: number;

	readonly bucketEnd: NSMeasurement<NSUnit>;

	readonly bucketStart: NSMeasurement<NSUnit>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXHistogramBucket.Initializers<UnitType>>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXHistogramBucket {
	/** The initializer token objects MXHistogramBucket answers to, for [interop.initializer.args]. */
	type Initializers<UnitType> = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXLocationActivityMetric extends MXMetric {

	readonly cumulativeBestAccuracyForNavigationTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeBestAccuracyTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeHundredMetersAccuracyTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeKilometerAccuracyTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeNearestTenMetersAccuracyTime: NSMeasurement<NSUnitDuration>;

	readonly cumulativeThreeKilometersAccuracyTime: NSMeasurement<NSUnitDuration>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXLocationActivityMetric.Initializers>);
}

export namespace MXLocationActivityMetric {
	/** The initializer token objects MXLocationActivityMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXMemoryMetric extends MXMetric {

	readonly averageSuspendedMemory: MXAverage<NSUnitInformationStorage>;

	readonly peakMemoryUsage: NSMeasurement<NSUnitInformationStorage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXMemoryMetric.Initializers>);
}

export namespace MXMemoryMetric {
	/** The initializer token objects MXMemoryMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXMetaData extends NSObject implements NSSecureCoding {

	readonly applicationBuildVersion: string;

	/**
	 * @since 26.0
	 */
	readonly bundleIdentifier: string;

	readonly deviceType: string;

	/**
	 * @since 17.0
	 */
	readonly isTestFlightApp: boolean;

	/**
	 * @since 17.0
	 */
	readonly lowPowerModeEnabled: boolean;

	readonly osVersion: string;

	/**
	 * @since 17.0
	 */
	readonly pid: number;

	/**
	 * @since 14.0
	 */
	readonly platformArchitecture: string;

	readonly regionFormat: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXMetaData.Initializers>);

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	DictionaryRepresentation(): NSDictionary<any, any>;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXMetaData {
	/** The initializer token objects MXMetaData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXMetric extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXMetric.Initializers>);

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	DictionaryRepresentation(): NSDictionary<any, any>;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXMetric {
	/** The initializer token objects MXMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXMetricManager extends NSObject {

	/**
	 * @since 16.0
	 * @deprecated 100000
	 */
	static extendLaunchMeasurementForTaskIDError(taskID: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 16.0
	 * @deprecated 100000
	 */
	static finishExtendedLaunchMeasurementForTaskIDError(taskID: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	static makeLogHandleWithCategory(category: string): NSObject & OS_os_log;

	/**
	 * @since 14.0
	 */
	readonly pastDiagnosticPayloads: NSArray<MXDiagnosticPayload>;

	readonly pastPayloads: NSArray<MXMetricPayload>;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	static readonly sharedManager: MXMetricManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MXMetricManager.Initializers>);

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	addSubscriber(subscriber: MXMetricManagerSubscriber): void;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	removeSubscriber(subscriber: MXMetricManagerSubscriber): void;
}

export namespace MXMetricManager {
	/** The initializer token objects MXMetricManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export interface MXMetricManagerSubscriber extends NSObjectProtocol {

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	didReceiveDiagnosticPayloads?(payloads: NSArray<MXDiagnosticPayload> | MXDiagnosticPayload[]): void;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	didReceiveMetricPayloads?(payloads: NSArray<MXMetricPayload> | MXMetricPayload[]): void;
}
export var MXMetricManagerSubscriber: {

	prototype: MXMetricManagerSubscriber;
};

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXMetricPayload extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	readonly animationMetrics: MXAnimationMetric | null;

	/**
	 * @since 14.0
	 */
	readonly applicationExitMetrics: MXAppExitMetric | null;

	readonly applicationLaunchMetrics: MXAppLaunchMetric | null;

	readonly applicationResponsivenessMetrics: MXAppResponsivenessMetric | null;

	readonly applicationTimeMetrics: MXAppRunTimeMetric | null;

	readonly cellularConditionMetrics: MXCellularConditionMetric | null;

	readonly cpuMetrics: MXCPUMetric | null;

	readonly diskIOMetrics: MXDiskIOMetric | null;

	/**
	 * @since 26.0
	 */
	readonly diskSpaceUsageMetrics: MXDiskSpaceUsageMetric | null;

	readonly displayMetrics: MXDisplayMetric | null;

	readonly gpuMetrics: MXGPUMetric | null;

	readonly includesMultipleApplicationVersions: boolean;

	readonly latestApplicationVersion: string;

	readonly locationActivityMetrics: MXLocationActivityMetric | null;

	readonly memoryMetrics: MXMemoryMetric | null;

	readonly metaData: MXMetaData | null;

	readonly networkTransferMetrics: MXNetworkTransferMetric | null;

	readonly signpostMetrics: NSArray<MXSignpostMetric> | null;

	readonly timeStampBegin: Date;

	readonly timeStampEnd: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXMetricPayload.Initializers>);

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	DictionaryRepresentation(): NSDictionary<any, any>;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXMetricPayload {
	/** The initializer token objects MXMetricPayload answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXNetworkTransferMetric extends MXMetric {

	readonly cumulativeCellularDownload: NSMeasurement<NSUnitInformationStorage>;

	readonly cumulativeCellularUpload: NSMeasurement<NSUnitInformationStorage>;

	readonly cumulativeWifiDownload: NSMeasurement<NSUnitInformationStorage>;

	readonly cumulativeWifiUpload: NSMeasurement<NSUnitInformationStorage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXNetworkTransferMetric.Initializers>);
}

export namespace MXNetworkTransferMetric {
	/** The initializer token objects MXNetworkTransferMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXSignpostIntervalData extends NSObject implements NSSecureCoding {

	readonly averageMemory: MXAverage<NSUnitInformationStorage> | null;

	readonly cumulativeCPUTime: NSMeasurement<NSUnitDuration> | null;

	/**
	 * @since 15.0
	 */
	readonly cumulativeHitchTimeRatio: NSMeasurement<NSUnit> | null;

	readonly cumulativeLogicalWrites: NSMeasurement<NSUnitInformationStorage> | null;

	readonly histogrammedSignpostDuration: MXHistogram<NSUnitDuration>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXSignpostIntervalData.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXSignpostIntervalData {
	/** The initializer token objects MXSignpostIntervalData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXSignpostMetric extends MXMetric {

	readonly signpostCategory: string;

	readonly signpostIntervalData: MXSignpostIntervalData | null;

	readonly signpostName: string;

	readonly totalCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXSignpostMetric.Initializers>);
}

export namespace MXSignpostMetric {
	/** The initializer token objects MXSignpostMetric answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 * @deprecated 100000
 */
export class MXSignpostRecord extends NSObject implements NSSecureCoding {

	readonly beginTimeStamp: Date;

	readonly category: string;

	readonly duration: NSMeasurement<NSUnitDuration> | null;

	readonly endTimeStamp: Date | null;

	readonly isInterval: boolean;

	readonly name: string;

	readonly subsystem: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MXSignpostRecord.Initializers>);

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	JSONRepresentation(): NSData;

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MXSignpostRecord {
	/** The initializer token objects MXSignpostRecord answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXUnitAveragePixelLuminance extends NSDimension {

	static baseUnit(): MXUnitAveragePixelLuminance; // inherited from NSDimension

	static readonly apl: MXUnitAveragePixelLuminance;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, MXUnitAveragePixelLuminance.Initializers>);
}

export namespace MXUnitAveragePixelLuminance {
	/** The initializer token objects MXUnitAveragePixelLuminance answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class MXUnitSignalBars extends NSDimension {

	static baseUnit(): MXUnitSignalBars; // inherited from NSDimension

	static readonly bars: MXUnitSignalBars;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, MXUnitSignalBars.Initializers>);
}

export namespace MXUnitSignalBars {
	/** The initializer token objects MXUnitSignalBars answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MetricKit": typeof import("ns:native/ios/MetricKit");
	}
}

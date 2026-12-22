/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/HealthKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCalendar, NSCoder, NSComparisonResult, NSCopying, NSData, NSDateComponents, NSDateInterval, NSDictionary, NSEnergyFormatterUnit, NSError, NSLengthFormatterUnit, NSMassFormatterUnit, NSOperatingSystemVersion, NSPredicate, NSPredicateOperatorType, NSProgress, NSSecureCoding, NSSet, NSSortDescriptor, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/UniformTypeIdentifiers";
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
 */
export const enum HKActivityMoveMode {

	ActiveEnergy = 1,

	AppleMoveTime = 2
}

/**
 * @since 14.0
 */
export class HKActivityMoveModeObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly activityMoveMode: HKActivityMoveMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKActivityMoveModeObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKActivityMoveModeObject {
	/** The initializer token objects HKActivityMoveModeObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.3
 */
export class HKActivitySummary extends NSObject implements NSCopying, NSSecureCoding {

	activeEnergyBurned: HKQuantity;

	activeEnergyBurnedGoal: HKQuantity;

	/**
	 * @since 14.0
	 */
	activityMoveMode: HKActivityMoveMode;

	appleExerciseTime: HKQuantity;

	/**
	 * @since 9.3
	 * @deprecated 100000
	 */
	appleExerciseTimeGoal: HKQuantity;

	/**
	 * @since 14.0
	 */
	appleMoveTime: HKQuantity;

	/**
	 * @since 14.0
	 */
	appleMoveTimeGoal: HKQuantity;

	appleStandHours: HKQuantity;

	/**
	 * @since 9.3
	 * @deprecated 100000
	 */
	appleStandHoursGoal: HKQuantity;

	/**
	 * @since 16.0
	 */
	exerciseTimeGoal: HKQuantity | null;

	/**
	 * @since 18.0
	 */
	paused: boolean;

	/**
	 * @since 16.0
	 */
	standHoursGoal: HKQuantity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKActivitySummary.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dateComponentsForCalendar(calendar: NSCalendar): NSDateComponents;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKActivitySummary {
	/** The initializer token objects HKActivitySummary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.3
 */
export class HKActivitySummaryQuery extends HKQuery {

	updateHandler: (p1: HKActivitySummaryQuery, p2: NSArray<HKActivitySummary> | null, p3: NSError | null) => void | null;

	constructor(o: { predicate: NSPredicate | null; resultsHandler: (p1: HKActivitySummaryQuery, p2: NSArray<HKActivitySummary> | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKActivitySummaryQuery.Initializers>);

	initWithPredicateResultsHandler(predicate: NSPredicate | null, handler: (p1: HKActivitySummaryQuery, p2: NSArray<HKActivitySummary> | null, p3: NSError | null) => void): this;
}

export namespace HKActivitySummaryQuery {
	/** The initializer token objects HKActivitySummaryQuery answers to, for [interop.initializer.args]. */
	type Initializers = { predicate: NSPredicate | null; resultsHandler: (p1: HKActivitySummaryQuery, p2: NSArray<HKActivitySummary> | null, p3: NSError | null) => void; };
}

/**
 * @since 9.3
 */
export class HKActivitySummaryType extends HKObjectType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKActivitySummaryType.Initializers>);
}

export namespace HKActivitySummaryType {
	/** The initializer token objects HKActivitySummaryType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKAnchoredObjectQuery extends HKQuery {

	/**
	 * @since 9.0
	 */
	updateHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	constructor(o: { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; anchor: HKQueryAnchor | null; limit: number; resultsHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void; });

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	constructor(o: { type: HKSampleType; predicate: NSPredicate | null; anchor: number; limit: number; completionHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: number, p4: NSError | null) => void; });

	/**
	 * @since 9.0
	 */
	constructor(o: { type: HKSampleType; predicate: NSPredicate | null; anchor: HKQueryAnchor | null; limit: number; resultsHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKAnchoredObjectQuery.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithQueryDescriptorsAnchorLimitResultsHandler(queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[], anchor: HKQueryAnchor | null, limit: number, handler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void): this;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	initWithTypePredicateAnchorLimitCompletionHandler(type: HKSampleType, predicate: NSPredicate | null, anchor: number, limit: number, handler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: number, p4: NSError | null) => void): this;

	/**
	 * @since 9.0
	 */
	initWithTypePredicateAnchorLimitResultsHandler(type: HKSampleType, predicate: NSPredicate | null, anchor: HKQueryAnchor | null, limit: number, handler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void): this;
}

export namespace HKAnchoredObjectQuery {
	/** The initializer token objects HKAnchoredObjectQuery answers to, for [interop.initializer.args]. */
	type Initializers = { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; anchor: HKQueryAnchor | null; limit: number; resultsHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void; } | { type: HKSampleType; predicate: NSPredicate | null; anchor: number; limit: number; completionHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: number, p4: NSError | null) => void; } | { type: HKSampleType; predicate: NSPredicate | null; anchor: HKQueryAnchor | null; limit: number; resultsHandler: (p1: HKAnchoredObjectQuery, p2: NSArray<HKSample> | null, p3: NSArray<HKDeletedObject> | null, p4: HKQueryAnchor | null, p5: NSError | null) => void; };
}

/**
 * @since 14.0
 */
export const enum HKAppleECGAlgorithmVersion {

	Version1 = 1,

	Version2 = 2
}

/**
 * @since 18.0
 */
export const enum HKAppleSleepingBreathingDisturbancesClassification {

	NotElevated = 0,

	Elevated = 1
}

/**
 * @since 18.0
 */
export function HKAppleSleepingBreathingDisturbancesClassificationForQuantity(value: HKQuantity): number | null;

/**
 * @since 18.0
 */
export function HKAppleSleepingBreathingDisturbancesMinimumQuantityForClassification(classification: HKAppleSleepingBreathingDisturbancesClassification): HKQuantity;

/**
 * @since 15.0
 */
export const enum HKAppleWalkingSteadinessClassification {

	OK = 1,

	Low = 2,

	VeryLow = 3
}

/**
 * @since 15.0
 */
export function HKAppleWalkingSteadinessClassificationForQuantity(value: HKQuantity, classificationOut: interop.Pointer | interop.Reference<HKAppleWalkingSteadinessClassification> | ArrayBufferLike | ArrayBufferView, errorOut: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 15.0
 */
export function HKAppleWalkingSteadinessMaximumQuantityForClassification(classification: HKAppleWalkingSteadinessClassification): HKQuantity;

/**
 * @since 15.0
 */
export function HKAppleWalkingSteadinessMinimumQuantityForClassification(classification: HKAppleWalkingSteadinessClassification): HKQuantity;

/**
 * @since 16.0
 */
export class HKAttachment extends NSObject implements NSCopying, NSSecureCoding {

	readonly contentType: UTType;

	readonly creationDate: Date;

	readonly identifier: NSUUID;

	readonly metadata: NSDictionary<string, any> | null;

	readonly name: string;

	readonly size: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKAttachment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKAttachment {
	/** The initializer token objects HKAttachment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class HKAttachmentStore extends NSObject {

	constructor(); // inherited from NSObject

	constructor(o: { healthStore: HKHealthStore; });

	constructor(args: interop.Args<{}, HKAttachmentStore.Initializers>);

	addAttachmentToObjectNameContentTypeURLMetadataCompletion(object: HKObject, name: string, contentType: UTType, URL: NSURL, metadata: NSDictionary<string, any> | null, completion: (p1: HKAttachment | null, p2: NSError | null) => void): void;

	getAttachmentsForObjectCompletion(object: HKObject, completion: (p1: NSArray<HKAttachment> | null, p2: NSError | null) => void): void;

	getDataForAttachmentCompletion(attachment: HKAttachment, completion: (p1: NSData | null, p2: NSError | null) => void): NSProgress;

	initWithHealthStore(healthStore: HKHealthStore): this;

	removeAttachmentFromObjectCompletion(attachment: HKAttachment, object: HKObject, completion: (p1: boolean, p2: NSError | null) => void): void;

	streamDataForAttachmentDataHandler(attachment: HKAttachment, dataHandler: (p1: NSData | null, p2: NSError | null, p3: boolean) => void): NSProgress;
}

export namespace HKAttachmentStore {
	/** The initializer token objects HKAttachmentStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { healthStore: HKHealthStore; };
}

/**
 * @since 18.1
 */
export const enum HKAudiogramConductionType {

	Air = 0
}

/**
 * @since 13.0
 */
export class HKAudiogramSample extends HKSample {

	/**
	 * @since 18.1
	 */
	static audiogramSampleWithSensitivityPointsStartDateEndDateDeviceMetadata(sensitivityPoints: NSArray<HKAudiogramSensitivityPoint> | HKAudiogramSensitivityPoint[], startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKAudiogramSample;

	/**
	 * @since 13.0
	 * @deprecated 18.1
	 */
	static audiogramSampleWithSensitivityPointsStartDateEndDateMetadata(sensitivityPoints: NSArray<HKAudiogramSensitivityPoint> | HKAudiogramSensitivityPoint[], startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKAudiogramSample;

	readonly sensitivityPoints: NSArray<HKAudiogramSensitivityPoint>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKAudiogramSample.Initializers>);
}

export namespace HKAudiogramSample {
	/** The initializer token objects HKAudiogramSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class HKAudiogramSampleType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKAudiogramSampleType.Initializers>);
}

export namespace HKAudiogramSampleType {
	/** The initializer token objects HKAudiogramSampleType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class HKAudiogramSensitivityPoint extends NSObject implements NSSecureCoding {

	/**
	 * @since 13.0
	 * @deprecated 18.1
	 */
	static sensitivityPointWithFrequencyLeftEarSensitivityRightEarSensitivityError(frequency: HKQuantity, leftEarSensitivity: HKQuantity | null, rightEarSensitivity: HKQuantity | null, error?: interop.Reference<NSError>): HKAudiogramSensitivityPoint;

	/**
	 * @since 18.1
	 */
	static sensitivityPointWithFrequencyTestsError(frequency: HKQuantity, tests: NSArray<HKAudiogramSensitivityTest> | HKAudiogramSensitivityTest[], error?: interop.Reference<NSError>): HKAudiogramSensitivityPoint;

	readonly frequency: HKQuantity;

	/**
	 * @since 13.0
	 * @deprecated 18.1
	 */
	readonly leftEarSensitivity: HKQuantity | null;

	/**
	 * @since 13.0
	 * @deprecated 18.1
	 */
	readonly rightEarSensitivity: HKQuantity | null;

	/**
	 * @since 18.1
	 */
	readonly tests: NSArray<HKAudiogramSensitivityTest>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKAudiogramSensitivityPoint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKAudiogramSensitivityPoint {
	/** The initializer token objects HKAudiogramSensitivityPoint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.1
 */
export class HKAudiogramSensitivityPointClampingRange extends NSObject implements NSCopying, NSSecureCoding {

	static clampingRangeWithLowerBoundUpperBoundError(lowerBound: number | null, upperBound: number | null, error?: interop.Reference<NSError>): HKAudiogramSensitivityPointClampingRange;

	readonly lowerBound: HKQuantity | null;

	readonly upperBound: HKQuantity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKAudiogramSensitivityPointClampingRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKAudiogramSensitivityPointClampingRange {
	/** The initializer token objects HKAudiogramSensitivityPointClampingRange answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.1
 */
export class HKAudiogramSensitivityTest extends NSObject implements NSCopying, NSSecureCoding {

	readonly clampingRange: HKAudiogramSensitivityPointClampingRange | null;

	readonly masked: boolean;

	readonly sensitivity: HKQuantity;

	readonly side: HKAudiogramSensitivityTestSide;

	readonly type: HKAudiogramConductionType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sensitivity: HKQuantity; type: HKAudiogramConductionType; masked: boolean; side: HKAudiogramSensitivityTestSide; clampingRange: HKAudiogramSensitivityPointClampingRange | null; });

	constructor(args: interop.Args<{}, HKAudiogramSensitivityTest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSensitivityTypeMaskedSideClampingRangeError(sensitivity: HKQuantity, type: HKAudiogramConductionType, masked: boolean, side: HKAudiogramSensitivityTestSide, clampingRange: HKAudiogramSensitivityPointClampingRange | null, error?: interop.Reference<NSError>): this;
}

export namespace HKAudiogramSensitivityTest {
	/** The initializer token objects HKAudiogramSensitivityTest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sensitivity: HKQuantity; type: HKAudiogramConductionType; masked: boolean; side: HKAudiogramSensitivityTestSide; clampingRange: HKAudiogramSensitivityPointClampingRange | null; };
}

/**
 * @since 18.1
 */
export const enum HKAudiogramSensitivityTestSide {

	Left = 0,

	Right = 1
}

/**
 * @since 12.0
 */
export const enum HKAuthorizationRequestStatus {

	Unknown = 0,

	ShouldRequest = 1,

	Unnecessary = 2
}

/**
 * @since 8.0
 */
export const enum HKAuthorizationStatus {

	NotDetermined = 0,

	SharingDenied = 1,

	SharingAuthorized = 2
}

/**
 * @since 8.0
 */
export const enum HKBiologicalSex {

	NotSet = 0,

	Female = 1,

	Male = 2,

	Other = 3
}

/**
 * @since 8.0
 */
export class HKBiologicalSexObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly biologicalSex: HKBiologicalSex;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKBiologicalSexObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKBiologicalSexObject {
	/** The initializer token objects HKBiologicalSexObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum HKBloodGlucoseMealTime {

	Preprandial = 1,

	Postprandial = 2
}

/**
 * @since 8.0
 */
export const enum HKBloodType {

	NotSet = 0,

	APositive = 1,

	ANegative = 2,

	BPositive = 3,

	BNegative = 4,

	ABPositive = 5,

	ABNegative = 6,

	OPositive = 7,

	ONegative = 8
}

/**
 * @since 8.0
 */
export class HKBloodTypeObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly bloodType: HKBloodType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKBloodTypeObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKBloodTypeObject {
	/** The initializer token objects HKBloodTypeObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum HKBodyTemperatureSensorLocation {

	Other = 0,

	Armpit = 1,

	Body = 2,

	Ear = 3,

	Finger = 4,

	GastroIntestinal = 5,

	Mouth = 6,

	Rectum = 7,

	Toe = 8,

	EarDrum = 9,

	TemporalArtery = 10,

	Forehead = 11
}

/**
 * @since 11.0
 */
export class HKCDADocument extends NSObject {

	/**
	 * @since 10.0
	 */
	readonly authorName: string;

	/**
	 * @since 10.0
	 */
	readonly custodianName: string;

	/**
	 * @since 10.0
	 */
	readonly documentData: NSData | null;

	/**
	 * @since 10.0
	 */
	readonly patientName: string;

	/**
	 * @since 10.0
	 */
	readonly title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HKCDADocument.Initializers>);
}

export namespace HKCDADocument {
	/** The initializer token objects HKCDADocument answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class HKCDADocumentSample extends HKDocumentSample {

	static CDADocumentSampleWithDataStartDateEndDateMetadataValidationError(documentData: NSData, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): HKCDADocumentSample;

	readonly document: HKCDADocument | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCDADocumentSample.Initializers>);
}

export namespace HKCDADocumentSample {
	/** The initializer token objects HKCDADocumentSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKCategorySample extends HKSample {

	static categorySampleWithTypeValueStartDateEndDate(type: HKCategoryType, value: number, startDate: Date, endDate: Date): HKCategorySample;

	/**
	 * @since 9.0
	 */
	static categorySampleWithTypeValueStartDateEndDateDeviceMetadata(type: HKCategoryType, value: number, startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKCategorySample;

	static categorySampleWithTypeValueStartDateEndDateMetadata(type: HKCategoryType, value: number, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKCategorySample;

	readonly categoryType: HKCategoryType;

	readonly value: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCategorySample.Initializers>);
}

export namespace HKCategorySample {
	/** The initializer token objects HKCategorySample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKCategoryType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCategoryType.Initializers>);
}

export namespace HKCategoryType {
	/** The initializer token objects HKCategoryType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierAbdominalCramps: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierAcne: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierAppetiteChanges: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierAppleStandHour: string;

/**
 * @since 15.0
 */
export var HKCategoryTypeIdentifierAppleWalkingSteadinessEvent: string;

/**
 * @since 13.0
 * @deprecated 14.0
 */
export var HKCategoryTypeIdentifierAudioExposureEvent: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierBladderIncontinence: string;

/**
 * @since 27.0
 */
export var HKCategoryTypeIdentifierBleedingAfterMenopause: string;

/**
 * @since 18.0
 */
export var HKCategoryTypeIdentifierBleedingAfterPregnancy: string;

/**
 * @since 18.0
 */
export var HKCategoryTypeIdentifierBleedingDuringPregnancy: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierBloating: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierBreastPain: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierCervicalMucusQuality: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierChestTightnessOrPain: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierChills: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierConstipation: string;

/**
 * @since 14.3
 */
export var HKCategoryTypeIdentifierContraceptive: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierCoughing: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierDiarrhea: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierDizziness: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierDrySkin: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierEnvironmentalAudioExposureEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierFainting: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierFatigue: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierFever: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierGeneralizedBodyAche: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierHairLoss: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierHandwashingEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierHeadache: string;

/**
 * @since 14.2
 */
export var HKCategoryTypeIdentifierHeadphoneAudioExposureEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierHeartburn: string;

/**
 * @since 12.2
 */
export var HKCategoryTypeIdentifierHighHeartRateEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierHotFlashes: string;

/**
 * @since 26.2
 */
export var HKCategoryTypeIdentifierHypertensionEvent: string;

/**
 * @since 16.0
 */
export var HKCategoryTypeIdentifierInfrequentMenstrualCycles: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierIntermenstrualBleeding: string;

/**
 * @since 12.2
 */
export var HKCategoryTypeIdentifierIrregularHeartRhythmEvent: string;

/**
 * @since 16.0
 */
export var HKCategoryTypeIdentifierIrregularMenstrualCycles: string;

/**
 * @since 14.3
 */
export var HKCategoryTypeIdentifierLactation: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierLossOfSmell: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierLossOfTaste: string;

/**
 * @since 14.3
 */
export var HKCategoryTypeIdentifierLowCardioFitnessEvent: string;

/**
 * @since 12.2
 */
export var HKCategoryTypeIdentifierLowHeartRateEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierLowerBackPain: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierMemoryLapse: string;

/**
 * @since 27.0
 */
export var HKCategoryTypeIdentifierMenopausalState: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierMenstrualFlow: string;

/**
 * @since 10.0
 */
export var HKCategoryTypeIdentifierMindfulSession: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierMoodChanges: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierNausea: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierNightSweats: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierOvulationTestResult: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierPelvicPain: string;

/**
 * @since 16.0
 */
export var HKCategoryTypeIdentifierPersistentIntermenstrualBleeding: string;

/**
 * @since 14.3
 */
export var HKCategoryTypeIdentifierPregnancy: string;

/**
 * @since 15.0
 */
export var HKCategoryTypeIdentifierPregnancyTestResult: string;

/**
 * @since 15.0
 */
export var HKCategoryTypeIdentifierProgesteroneTestResult: string;

/**
 * @since 16.0
 */
export var HKCategoryTypeIdentifierProlongedMenstrualPeriods: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierRapidPoundingOrFlutteringHeartbeat: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierRunnyNose: string;

/**
 * @since 9.0
 */
export var HKCategoryTypeIdentifierSexualActivity: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierShortnessOfBreath: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierSinusCongestion: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierSkippedHeartbeat: string;

/**
 * @since 8.0
 */
export var HKCategoryTypeIdentifierSleepAnalysis: string;

/**
 * @since 18.0
 */
export var HKCategoryTypeIdentifierSleepApneaEvent: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierSleepChanges: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierSoreThroat: string;

/**
 * @since 13.0
 */
export var HKCategoryTypeIdentifierToothbrushingEvent: string;

/**
 * @since 14.0
 */
export var HKCategoryTypeIdentifierVaginalDryness: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierVomiting: string;

/**
 * @since 13.6
 */
export var HKCategoryTypeIdentifierWheezing: string;

/**
 * @since 9.0
 */
export const enum HKCategoryValue {

	NotApplicable = 0
}

/**
 * @since 13.6
 */
export const enum HKCategoryValueAppetiteChanges {

	Unspecified = 0,

	NoChange = 1,

	Decreased = 2,

	Increased = 3
}

/**
 * @since 9.0
 */
export const enum HKCategoryValueAppleStandHour {

	Stood = 0,

	Idle = 1
}

/**
 * @since 15.0
 */
export const enum HKCategoryValueAppleWalkingSteadinessEvent {

	InitialLow = 1,

	InitialVeryLow = 2,

	RepeatLow = 3,

	RepeatVeryLow = 4
}

/**
 * @since 13.0
 * @deprecated 14.0
 */
export const enum HKCategoryValueAudioExposureEvent {

	LoudEnvironment = 1
}

/**
 * @since 9.0
 */
export const enum HKCategoryValueCervicalMucusQuality {

	Dry = 1,

	Sticky = 2,

	Creamy = 3,

	Watery = 4,

	EggWhite = 5
}

/**
 * @since 14.3
 */
export const enum HKCategoryValueContraceptive {

	Unspecified = 1,

	Implant = 2,

	Injection = 3,

	IntrauterineDevice = 4,

	IntravaginalRing = 5,

	Oral = 6,

	Patch = 7
}

/**
 * @since 14.0
 */
export const enum HKCategoryValueEnvironmentalAudioExposureEvent {

	MomentaryLimit = 1
}

/**
 * @since 14.2
 */
export const enum HKCategoryValueHeadphoneAudioExposureEvent {

	SevenDayLimit = 1
}

/**
 * @since 14.3
 */
export const enum HKCategoryValueLowCardioFitnessEvent {

	LowFitness = 1
}

/**
 * @since 27.0
 */
export const enum HKCategoryValueMenopausalState {

	Menopause = 1,

	Perimenopause = 2,

	None = 3
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export const enum HKCategoryValueMenstrualFlow {

	Unspecified = 1,

	Light = 2,

	Medium = 3,

	Heavy = 4,

	None = 5
}

/**
 * @since 9.0
 */
export const enum HKCategoryValueOvulationTestResult {

	Negative = 1,

	LuteinizingHormoneSurge = 2,

	Positive = 2,

	Indeterminate = 3,

	EstrogenSurge = 4
}

/**
 * @since 15.0
 */
export const enum HKCategoryValuePregnancyTestResult {

	Negative = 1,

	Positive = 2,

	Indeterminate = 3
}

/**
 * @since 13.6
 */
export const enum HKCategoryValuePresence {

	Present = 0,

	NotPresent = 1
}

/**
 * @since 15.0
 */
export const enum HKCategoryValueProgesteroneTestResult {

	Negative = 1,

	Positive = 2,

	Indeterminate = 3
}

/**
 * @since 13.6
 */
export const enum HKCategoryValueSeverity {

	Unspecified = 0,

	NotPresent = 1,

	Mild = 2,

	Moderate = 3,

	Severe = 4
}

/**
 * @since 8.0
 */
export const enum HKCategoryValueSleepAnalysis {

	InBed = 0,

	AsleepUnspecified = 1,

	Asleep = 1,

	Awake = 2,

	AsleepCore = 3,

	AsleepDeep = 4,

	AsleepREM = 5
}

/**
 * @since 16.0
 */
export function HKCategoryValueSleepAnalysisAsleepValues(): NSSet<number>;

/**
 * @since 18.0
 */
export const enum HKCategoryValueVaginalBleeding {

	Unspecified = 1,

	Light = 2,

	Medium = 3,

	Heavy = 4,

	None = 5
}

/**
 * @since 8.0
 */
export class HKCharacteristicType extends HKObjectType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCharacteristicType.Initializers>);
}

export namespace HKCharacteristicType {
	/** The initializer token objects HKCharacteristicType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var HKCharacteristicTypeIdentifierActivityMoveMode: string;

/**
 * @since 8.0
 */
export var HKCharacteristicTypeIdentifierBiologicalSex: string;

/**
 * @since 8.0
 */
export var HKCharacteristicTypeIdentifierBloodType: string;

/**
 * @since 8.0
 */
export var HKCharacteristicTypeIdentifierDateOfBirth: string;

/**
 * @since 9.0
 */
export var HKCharacteristicTypeIdentifierFitzpatrickSkinType: string;

/**
 * @since 10.0
 */
export var HKCharacteristicTypeIdentifierWheelchairUse: string;

/**
 * @since 26.0
 */
export class HKClinicalCoding extends NSObject implements NSCopying, NSSecureCoding {

	readonly code: string;

	readonly system: string;

	readonly version: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { system: string; version: string | null; code: string; });

	constructor(args: interop.Args<{}, HKClinicalCoding.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSystemVersionCode(system: string, version: string | null, code: string): this;
}

export namespace HKClinicalCoding {
	/** The initializer token objects HKClinicalCoding answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { system: string; version: string | null; code: string; };
}

/**
 * @since 12.0
 */
export class HKClinicalRecord extends HKSample implements NSCopying, NSSecureCoding {

	readonly FHIRResource: HKFHIRResource | null;

	readonly clinicalType: HKClinicalType;

	readonly displayName: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKClinicalRecord.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HKClinicalRecord {
	/** The initializer token objects HKClinicalRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class HKClinicalType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKClinicalType.Initializers>);
}

export namespace HKClinicalType {
	/** The initializer token objects HKClinicalType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierAllergyRecord: string;

/**
 * @since 16.4
 */
export var HKClinicalTypeIdentifierClinicalNoteRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierConditionRecord: string;

/**
 * @since 14.0
 */
export var HKClinicalTypeIdentifierCoverageRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierImmunizationRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierLabResultRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierMedicationRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierProcedureRecord: string;

/**
 * @since 12.0
 */
export var HKClinicalTypeIdentifierVitalSignRecord: string;

/**
 * @since 16.0
 */
export class HKContactsLensSpecification extends HKLensSpecification implements NSCopying, NSSecureCoding {

	readonly baseCurve: HKQuantity | null;

	readonly diameter: HKQuantity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sphere: HKQuantity; cylinder: HKQuantity | null; axis: HKQuantity | null; addPower: HKQuantity | null; baseCurve: HKQuantity | null; diameter: HKQuantity | null; });

	constructor(args: interop.Args<{}, HKContactsLensSpecification.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSphereCylinderAxisAddPowerBaseCurveDiameter(sphere: HKQuantity, cylinder: HKQuantity | null, axis: HKQuantity | null, addPower: HKQuantity | null, baseCurve: HKQuantity | null, diameter: HKQuantity | null): this;
}

export namespace HKContactsLensSpecification {
	/** The initializer token objects HKContactsLensSpecification answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sphere: HKQuantity; cylinder: HKQuantity | null; axis: HKQuantity | null; addPower: HKQuantity | null; baseCurve: HKQuantity | null; diameter: HKQuantity | null; };
}

/**
 * @since 16.0
 */
export class HKContactsPrescription extends HKVisionPrescription implements NSCopying, NSSecureCoding {

	static prescriptionWithRightEyeSpecificationLeftEyeSpecificationBrandDateIssuedExpirationDateDeviceMetadata(rightEyeSpecification: HKContactsLensSpecification | null, leftEyeSpecification: HKContactsLensSpecification | null, brand: string, dateIssued: Date, expirationDate: Date | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKContactsPrescription;

	static prescriptionWithTypeDateIssuedExpirationDateDeviceMetadata(type: HKVisionPrescriptionType, dateIssued: Date, expirationDate: Date | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKContactsPrescription; // inherited from HKVisionPrescription

	readonly brand: string;

	readonly leftEye: HKContactsLensSpecification | null;

	readonly rightEye: HKContactsLensSpecification | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKContactsPrescription.Initializers>);
}

export namespace HKContactsPrescription {
	/** The initializer token objects HKContactsPrescription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKCorrelation extends HKSample {

	static correlationWithTypeStartDateEndDateObjects(correlationType: HKCorrelationType, startDate: Date, endDate: Date, objects: NSSet<HKSample>): HKCorrelation;

	/**
	 * @since 9.0
	 */
	static correlationWithTypeStartDateEndDateObjectsDeviceMetadata(correlationType: HKCorrelationType, startDate: Date, endDate: Date, objects: NSSet<HKSample>, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKCorrelation;

	static correlationWithTypeStartDateEndDateObjectsMetadata(correlationType: HKCorrelationType, startDate: Date, endDate: Date, objects: NSSet<HKSample>, metadata: NSDictionary<string, any> | null): HKCorrelation;

	readonly correlationType: HKCorrelationType;

	readonly objects: NSSet<HKSample>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCorrelation.Initializers>);

	objectsForType(objectType: HKObjectType): NSSet<HKSample>;
}

export namespace HKCorrelation {
	/** The initializer token objects HKCorrelation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKCorrelationQuery extends HKQuery {

	readonly correlationType: HKCorrelationType;

	readonly samplePredicates: NSDictionary<HKSampleType, NSPredicate> | null;

	constructor(o: { type: HKCorrelationType; predicate: NSPredicate | null; samplePredicates: NSDictionary<HKSampleType, NSPredicate> | null; completion: (p1: HKCorrelationQuery, p2: NSArray<HKCorrelation> | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKCorrelationQuery.Initializers>);

	initWithTypePredicateSamplePredicatesCompletion(correlationType: HKCorrelationType, predicate: NSPredicate | null, samplePredicates: NSDictionary<HKSampleType, NSPredicate> | null, completion: (p1: HKCorrelationQuery, p2: NSArray<HKCorrelation> | null, p3: NSError | null) => void): this;
}

export namespace HKCorrelationQuery {
	/** The initializer token objects HKCorrelationQuery answers to, for [interop.initializer.args]. */
	type Initializers = { type: HKCorrelationType; predicate: NSPredicate | null; samplePredicates: NSDictionary<HKSampleType, NSPredicate> | null; completion: (p1: HKCorrelationQuery, p2: NSArray<HKCorrelation> | null, p3: NSError | null) => void; };
}

/**
 * @since 8.0
 */
export class HKCorrelationType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCorrelationType.Initializers>);
}

export namespace HKCorrelationType {
	/** The initializer token objects HKCorrelationType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var HKCorrelationTypeIdentifierBloodPressure: string;

/**
 * @since 8.0
 */
export var HKCorrelationTypeIdentifierFood: string;

/**
 * @since 13.0
 */
export class HKCumulativeQuantitySample extends HKQuantitySample {

	static quantitySampleWithTypeQuantityStartDateEndDate(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date): HKCumulativeQuantitySample; // inherited from HKQuantitySample

	/**
	 * @since 9.0
	 */
	static quantitySampleWithTypeQuantityStartDateEndDateDeviceMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKCumulativeQuantitySample; // inherited from HKQuantitySample

	static quantitySampleWithTypeQuantityStartDateEndDateMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKCumulativeQuantitySample; // inherited from HKQuantitySample

	readonly sumQuantity: HKQuantity;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCumulativeQuantitySample.Initializers>);
}

export namespace HKCumulativeQuantitySample {
	/** The initializer token objects HKCumulativeQuantitySample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 * @deprecated 13.0
 */
export class HKCumulativeQuantitySeriesSample extends HKCumulativeQuantitySample {

	static quantitySampleWithTypeQuantityStartDateEndDate(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date): HKCumulativeQuantitySeriesSample; // inherited from HKQuantitySample

	/**
	 * @since 9.0
	 */
	static quantitySampleWithTypeQuantityStartDateEndDateDeviceMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKCumulativeQuantitySeriesSample; // inherited from HKQuantitySample

	static quantitySampleWithTypeQuantityStartDateEndDateMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKCumulativeQuantitySeriesSample; // inherited from HKQuantitySample

	readonly sum: HKQuantity;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKCumulativeQuantitySeriesSample.Initializers>);
}

export namespace HKCumulativeQuantitySeriesSample {
	/** The initializer token objects HKCumulativeQuantitySeriesSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum HKCyclingFunctionalThresholdPowerTestType {

	MaxExercise60Minute = 1,

	MaxExercise20Minute = 2,

	RampTest = 3,

	PredictionExercise = 4
}

/**
 * @since 13.0
 */
export var HKDataTypeIdentifierHeartbeatSeries: string;

/**
 * @since 18.0
 */
export var HKDataTypeIdentifierStateOfMind: string;

/**
 * @since 26.0
 */
export var HKDataTypeIdentifierUserAnnotatedMedicationConcept: string;

/**
 * @since 9.0
 */
export class HKDeletedObject extends NSObject implements NSSecureCoding {

	readonly UUID: NSUUID;

	/**
	 * @since 11.0
	 */
	readonly metadata: NSDictionary<string, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKDeletedObject.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKDeletedObject {
	/** The initializer token objects HKDeletedObject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export var HKDetailedCDAValidationErrorKey: string;

/**
 * @since 9.0
 */
export class HKDevice extends NSObject implements NSCopying, NSSecureCoding {

	static localDevice(): HKDevice;

	readonly UDIDeviceIdentifier: string | null;

	readonly firmwareVersion: string | null;

	readonly hardwareVersion: string | null;

	readonly localIdentifier: string | null;

	readonly manufacturer: string | null;

	readonly model: string | null;

	readonly name: string | null;

	readonly softwareVersion: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string | null; manufacturer: string | null; model: string | null; hardwareVersion: string | null; firmwareVersion: string | null; softwareVersion: string | null; localIdentifier: string | null; UDIDeviceIdentifier: string | null; });

	constructor(args: interop.Args<{}, HKDevice.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameManufacturerModelHardwareVersionFirmwareVersionSoftwareVersionLocalIdentifierUDIDeviceIdentifier(name: string | null, manufacturer: string | null, model: string | null, hardwareVersion: string | null, firmwareVersion: string | null, softwareVersion: string | null, localIdentifier: string | null, UDIDeviceIdentifier: string | null): this;
}

export namespace HKDevice {
	/** The initializer token objects HKDevice answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string | null; manufacturer: string | null; model: string | null; hardwareVersion: string | null; firmwareVersion: string | null; softwareVersion: string | null; localIdentifier: string | null; UDIDeviceIdentifier: string | null; };
}

/**
 * @since 14.0
 */
export const enum HKDevicePlacementSide {

	Unknown = 0,

	Left = 1,

	Right = 2,

	Central = 3
}

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyFirmwareVersion: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyHardwareVersion: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyLocalIdentifier: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyManufacturer: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyModel: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyName: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeySoftwareVersion: string;

/**
 * @since 9.0
 */
export var HKDevicePropertyKeyUDIDeviceIdentifier: string;

/**
 * @since 13.0
 */
export class HKDiscreteQuantitySample extends HKQuantitySample {

	static quantitySampleWithTypeQuantityStartDateEndDate(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date): HKDiscreteQuantitySample; // inherited from HKQuantitySample

	/**
	 * @since 9.0
	 */
	static quantitySampleWithTypeQuantityStartDateEndDateDeviceMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKDiscreteQuantitySample; // inherited from HKQuantitySample

	static quantitySampleWithTypeQuantityStartDateEndDateMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKDiscreteQuantitySample; // inherited from HKQuantitySample

	readonly averageQuantity: HKQuantity;

	readonly maximumQuantity: HKQuantity;

	readonly minimumQuantity: HKQuantity;

	readonly mostRecentQuantity: HKQuantity;

	readonly mostRecentQuantityDateInterval: NSDateInterval;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKDiscreteQuantitySample.Initializers>);
}

export namespace HKDiscreteQuantitySample {
	/** The initializer token objects HKDiscreteQuantitySample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class HKDocumentQuery extends HKQuery {

	readonly includeDocumentData: boolean;

	readonly limit: number;

	readonly sortDescriptors: NSArray<NSSortDescriptor> | null;

	constructor(o: { documentType: HKDocumentType; predicate: NSPredicate | null; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null; includeDocumentData: boolean; resultsHandler: (p1: HKDocumentQuery, p2: NSArray<HKDocumentSample> | null, p3: boolean, p4: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKDocumentQuery.Initializers>);

	initWithDocumentTypePredicateLimitSortDescriptorsIncludeDocumentDataResultsHandler(documentType: HKDocumentType, predicate: NSPredicate | null, limit: number, sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null, includeDocumentData: boolean, resultsHandler: (p1: HKDocumentQuery, p2: NSArray<HKDocumentSample> | null, p3: boolean, p4: NSError | null) => void): this;
}

export namespace HKDocumentQuery {
	/** The initializer token objects HKDocumentQuery answers to, for [interop.initializer.args]. */
	type Initializers = { documentType: HKDocumentType; predicate: NSPredicate | null; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null; includeDocumentData: boolean; resultsHandler: (p1: HKDocumentQuery, p2: NSArray<HKDocumentSample> | null, p3: boolean, p4: NSError | null) => void; };
}

/**
 * @since 10.0
 */
export class HKDocumentSample extends HKSample {

	readonly documentType: HKDocumentType;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKDocumentSample.Initializers>);
}

export namespace HKDocumentSample {
	/** The initializer token objects HKDocumentSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class HKDocumentType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKDocumentType.Initializers>);
}

export namespace HKDocumentType {
	/** The initializer token objects HKDocumentType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export var HKDocumentTypeIdentifierCDA: string;

/**
 * @since 14.0
 */
export class HKElectrocardiogram extends HKSample {

	readonly averageHeartRate: HKQuantity | null;

	readonly classification: HKElectrocardiogramClassification;

	readonly numberOfVoltageMeasurements: number;

	readonly samplingFrequency: HKQuantity | null;

	readonly symptomsStatus: HKElectrocardiogramSymptomsStatus;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKElectrocardiogram.Initializers>);
}

export namespace HKElectrocardiogram {
	/** The initializer token objects HKElectrocardiogram answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export const enum HKElectrocardiogramClassification {

	NotSet = 0,

	SinusRhythm = 1,

	AtrialFibrillation = 2,

	InconclusiveLowHeartRate = 3,

	InconclusiveHighHeartRate = 4,

	InconclusivePoorReading = 5,

	InconclusiveOther = 6,

	Unrecognized = 100
}

/**
 * @since 14.0
 */
export const enum HKElectrocardiogramLead {

	AppleWatchSimilarToLeadI = 1
}

/**
 * @since 14.0
 */
export class HKElectrocardiogramQuery extends HKQuery {

	constructor(o: { electrocardiogram: HKElectrocardiogram; dataHandler: (p1: HKElectrocardiogramQuery, p2: HKElectrocardiogramVoltageMeasurement | null, p3: boolean, p4: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKElectrocardiogramQuery.Initializers>);

	initWithElectrocardiogramDataHandler(electrocardiogram: HKElectrocardiogram, dataHandler: (p1: HKElectrocardiogramQuery, p2: HKElectrocardiogramVoltageMeasurement | null, p3: boolean, p4: NSError | null) => void): this;
}

export namespace HKElectrocardiogramQuery {
	/** The initializer token objects HKElectrocardiogramQuery answers to, for [interop.initializer.args]. */
	type Initializers = { electrocardiogram: HKElectrocardiogram; dataHandler: (p1: HKElectrocardiogramQuery, p2: HKElectrocardiogramVoltageMeasurement | null, p3: boolean, p4: NSError | null) => void; };
}

/**
 * @since 14.0
 */
export const enum HKElectrocardiogramSymptomsStatus {

	NotSet = 0,

	None = 1,

	Present = 2
}

/**
 * @since 14.0
 */
export class HKElectrocardiogramType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKElectrocardiogramType.Initializers>);
}

export namespace HKElectrocardiogramType {
	/** The initializer token objects HKElectrocardiogramType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class HKElectrocardiogramVoltageMeasurement extends NSObject implements NSCopying {

	readonly timeSinceSampleStart: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HKElectrocardiogramVoltageMeasurement.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	quantityForLead(lead: HKElectrocardiogramLead): HKQuantity | null;
}

export namespace HKElectrocardiogramVoltageMeasurement {
	/** The initializer token objects HKElectrocardiogramVoltageMeasurement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum HKErrorCode {

	UnknownError = 0,

	NoError = 0,

	ErrorHealthDataUnavailable = 1,

	ErrorHealthDataRestricted = 2,

	ErrorInvalidArgument = 3,

	ErrorAuthorizationDenied = 4,

	ErrorAuthorizationNotDetermined = 5,

	ErrorDatabaseInaccessible = 6,

	ErrorUserCanceled = 7,

	ErrorAnotherWorkoutSessionStarted = 8,

	ErrorUserExitedWorkoutSession = 9,

	ErrorRequiredAuthorizationDenied = 10,

	ErrorNoData = 11,

	ErrorWorkoutActivityNotAllowed = 12,

	ErrorDataSizeExceeded = 13,

	ErrorBackgroundWorkoutSessionNotAllowed = 14,

	ErrorNotPermissibleForGuestUserMode = 15
}

/**
 * @since 8.0
 */
export var HKErrorDomain: string;

/**
 * @since 14.0
 */
export var HKFHIRReleaseDSTU2: string;

/**
 * @since 14.0
 */
export var HKFHIRReleaseR4: string;

/**
 * @since 14.0
 */
export var HKFHIRReleaseUnknown: string;

/**
 * @since 12.0
 */
export class HKFHIRResource extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 14.0
	 */
	readonly FHIRVersion: HKFHIRVersion;

	readonly data: NSData;

	readonly identifier: string;

	readonly resourceType: string;

	readonly sourceURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKFHIRResource.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKFHIRResource {
	/** The initializer token objects HKFHIRResource answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeAllergyIntolerance: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeCondition: string;

/**
 * @since 14.0
 */
export var HKFHIRResourceTypeCoverage: string;

/**
 * @since 16.4
 */
export var HKFHIRResourceTypeDiagnosticReport: string;

/**
 * @since 16.4
 */
export var HKFHIRResourceTypeDocumentReference: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeImmunization: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeMedicationDispense: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeMedicationOrder: string;

/**
 * @since 14.0
 */
export var HKFHIRResourceTypeMedicationRequest: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeMedicationStatement: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeObservation: string;

/**
 * @since 12.0
 */
export var HKFHIRResourceTypeProcedure: string;

/**
 * @since 14.0
 */
export class HKFHIRVersion extends NSObject implements NSCopying, NSSecureCoding {

	static primaryDSTU2Version(): HKFHIRVersion;

	static primaryR4Version(): HKFHIRVersion;

	static versionFromVersionStringError(versionString: string, error?: interop.Reference<NSError>): HKFHIRVersion;

	readonly FHIRRelease: string;

	readonly majorVersion: number;

	readonly minorVersion: number;

	readonly patchVersion: number;

	readonly stringRepresentation: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKFHIRVersion.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKFHIRVersion {
	/** The initializer token objects HKFHIRVersion answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum HKFitzpatrickSkinType {

	NotSet = 0,

	I = 1,

	II = 2,

	III = 3,

	IV = 4,

	V = 5,

	VI = 6
}

/**
 * @since 9.0
 */
export class HKFitzpatrickSkinTypeObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly skinType: HKFitzpatrickSkinType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKFitzpatrickSkinTypeObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKFitzpatrickSkinTypeObject {
	/** The initializer token objects HKFitzpatrickSkinTypeObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class HKGAD7Assessment extends HKScoredAssessment {

	static assessmentWithDateAnswers(date: Date, answers: NSArray<number> | number[]): HKGAD7Assessment;

	static assessmentWithDateAnswersMetadata(date: Date, answers: NSArray<number> | number[], metadata: NSDictionary<string, any> | null): HKGAD7Assessment;

	readonly answers: NSArray<number>;

	readonly risk: HKGAD7AssessmentRisk;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKGAD7Assessment.Initializers>);
}

export namespace HKGAD7Assessment {
	/** The initializer token objects HKGAD7Assessment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum HKGAD7AssessmentAnswer {

	NotAtAll = 0,

	SeveralDays = 1,

	MoreThanHalfTheDays = 2,

	NearlyEveryDay = 3
}

/**
 * @since 18.0
 */
export const enum HKGAD7AssessmentRisk {

	NoneToMinimal = 1,

	Mild = 2,

	Moderate = 3,

	Severe = 4
}

/**
 * @since 16.0
 */
export class HKGlassesLensSpecification extends HKLensSpecification implements NSCopying, NSSecureCoding {

	readonly farPupillaryDistance: HKQuantity | null;

	readonly nearPupillaryDistance: HKQuantity | null;

	readonly prism: HKVisionPrism | null;

	readonly vertexDistance: HKQuantity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sphere: HKQuantity; cylinder: HKQuantity | null; axis: HKQuantity | null; addPower: HKQuantity | null; vertexDistance: HKQuantity | null; prism: HKVisionPrism | null; farPupillaryDistance: HKQuantity | null; nearPupillaryDistance: HKQuantity | null; });

	constructor(args: interop.Args<{}, HKGlassesLensSpecification.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSphereCylinderAxisAddPowerVertexDistancePrismFarPupillaryDistanceNearPupillaryDistance(sphere: HKQuantity, cylinder: HKQuantity | null, axis: HKQuantity | null, addPower: HKQuantity | null, vertexDistance: HKQuantity | null, prism: HKVisionPrism | null, farPupillaryDistance: HKQuantity | null, nearPupillaryDistance: HKQuantity | null): this;
}

export namespace HKGlassesLensSpecification {
	/** The initializer token objects HKGlassesLensSpecification answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sphere: HKQuantity; cylinder: HKQuantity | null; axis: HKQuantity | null; addPower: HKQuantity | null; vertexDistance: HKQuantity | null; prism: HKVisionPrism | null; farPupillaryDistance: HKQuantity | null; nearPupillaryDistance: HKQuantity | null; };
}

/**
 * @since 16.0
 */
export class HKGlassesPrescription extends HKVisionPrescription implements NSCopying, NSSecureCoding {

	static prescriptionWithRightEyeSpecificationLeftEyeSpecificationDateIssuedExpirationDateDeviceMetadata(rightEyeSpecification: HKGlassesLensSpecification | null, leftEyeSpecification: HKGlassesLensSpecification | null, dateIssued: Date, expirationDate: Date | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKGlassesPrescription;

	static prescriptionWithTypeDateIssuedExpirationDateDeviceMetadata(type: HKVisionPrescriptionType, dateIssued: Date, expirationDate: Date | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKGlassesPrescription; // inherited from HKVisionPrescription

	readonly leftEye: HKGlassesLensSpecification | null;

	readonly rightEye: HKGlassesLensSpecification | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKGlassesPrescription.Initializers>);
}

export namespace HKGlassesPrescription {
	/** The initializer token objects HKGlassesPrescription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export var HKHealthConceptDomainMedication: string;

/**
 * @since 26.0
 */
export class HKHealthConceptIdentifier extends NSObject implements NSCopying, NSSecureCoding {

	readonly domain: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKHealthConceptIdentifier.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKHealthConceptIdentifier {
	/** The initializer token objects HKHealthConceptIdentifier answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKHealthStore extends NSObject {

	static isHealthDataAvailable(): boolean;

	/**
	 * @since 17.0
	 */
	workoutSessionMirroringStartHandler: (p1: HKWorkoutSession) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, HKHealthStore.Initializers>);

	/**
	 * @since 14.0
	 */
	activityMoveModeWithError(error?: interop.Reference<NSError>): HKActivityMoveModeObject | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	addSamplesToWorkoutCompletion(samples: NSArray<HKSample> | HKSample[], workout: HKWorkout, completion: (p1: boolean, p2: NSError | null) => void): void;

	authorizationStatusForType(type: HKObjectType): HKAuthorizationStatus;

	biologicalSexWithError(error?: interop.Reference<NSError>): HKBiologicalSexObject | null;

	bloodTypeWithError(error?: interop.Reference<NSError>): HKBloodTypeObject | null;

	/**
	 * @since 10.0
	 */
	dateOfBirthComponentsWithError(error?: interop.Reference<NSError>): NSDateComponents | null;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	dateOfBirthWithError(error?: interop.Reference<NSError>): Date | null;

	deleteObjectWithCompletion(object: HKObject, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	deleteObjectsOfTypePredicateWithCompletion(objectType: HKObjectType, predicate: NSPredicate, completion: (p1: boolean, p2: number, p3: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	deleteObjectsWithCompletion(objects: NSArray<HKObject> | HKObject[], completion: (p1: boolean, p2: NSError | null) => void): void;

	disableAllBackgroundDeliveryWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;

	disableBackgroundDeliveryForTypeWithCompletion(type: HKObjectType, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	earliestPermittedSampleDate(): Date;

	enableBackgroundDeliveryForTypeFrequencyWithCompletion(type: HKObjectType, frequency: HKUpdateFrequency, completion: (p1: boolean, p2: NSError | null) => void): void;

	executeQuery(query: HKQuery): void;

	/**
	 * @since 9.0
	 */
	fitzpatrickSkinTypeWithError(error?: interop.Reference<NSError>): HKFitzpatrickSkinTypeObject | null;

	/**
	 * @since 27.0
	 */
	getEarliestAuthorizedSampleDateForTypesCompletion(types: NSSet<HKObjectType>, completion: (p1: NSDictionary<HKObjectType, Date> | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.0
	 */
	getRequestStatusForAuthorizationToShareTypesReadTypesCompletion(typesToShare: NSSet<HKSampleType>, typesToRead: NSSet<HKObjectType>, completion: (p1: HKAuthorizationRequestStatus, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	handleAuthorizationForExtensionWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 8.2
	 */
	preferredUnitsForQuantityTypesCompletion(quantityTypes: NSSet<HKQuantityType>, completion: (p1: NSDictionary<HKQuantityType, HKUnit>, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	recalibrateEstimatesForSampleTypeAtDateCompletion(sampleType: HKSampleType, date: Date, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	recoverActiveWorkoutSessionWithCompletion(completion: (p1: HKWorkoutSession, p2: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	relateWorkoutEffortSampleWithWorkoutActivityCompletion(sample: HKSample, workout: HKWorkout, activity: HKWorkoutActivity | null, completion: (p1: boolean, p2: NSError | null) => void): void;

	requestAuthorizationToShareTypesReadTypesCompletion(typesToShare: NSSet<HKSampleType> | null, typesToRead: NSSet<HKObjectType> | null, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	requestPerObjectReadAuthorizationForTypePredicateCompletion(objectType: HKObjectType, predicate: NSPredicate | null, completion: (p1: boolean, p2: NSError | null) => void): void;

	saveObjectWithCompletion(object: HKObject, completion: (p1: boolean, p2: NSError | null) => void): void;

	saveObjectsWithCompletion(objects: NSArray<HKObject> | HKObject[], completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	splitTotalEnergyStartDateEndDateResultsHandler(totalEnergy: HKQuantity, startDate: Date, endDate: Date, resultsHandler: (p1: HKQuantity | null, p2: HKQuantity | null, p3: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	startWatchAppWithWorkoutConfigurationCompletion(workoutConfiguration: HKWorkoutConfiguration, completion: (p1: boolean, p2: NSError | null) => void): void;

	stopQuery(query: HKQuery): void;

	/**
	 * @since 12.0
	 */
	supportsHealthRecords(): boolean;

	/**
	 * @since 18.0
	 */
	unrelateWorkoutEffortSampleFromWorkoutActivityCompletion(sample: HKSample, workout: HKWorkout, activity: HKWorkoutActivity | null, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	wheelchairUseWithError(error?: interop.Reference<NSError>): HKWheelchairUseObject | null;
}

export namespace HKHealthStore {
	/** The initializer token objects HKHealthStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum HKHeartRateMotionContext {

	NotSet = 0,

	Sedentary = 1,

	Active = 2
}

/**
 * @since 16.0
 */
export const enum HKHeartRateRecoveryTestType {

	MaxExercise = 1,

	PredictionSubMaxExercise = 2,

	PredictionNonExercise = 3,

	StepTest = 4
}

/**
 * @since 8.0
 */
export const enum HKHeartRateSensorLocation {

	Other = 0,

	Chest = 1,

	Wrist = 2,

	Finger = 3,

	Hand = 4,

	EarLobe = 5,

	Foot = 6
}

/**
 * @since 13.0
 */
export class HKHeartbeatSeriesBuilder extends HKSeriesBuilder {

	static readonly maximumCount: number;

	constructor(o: { healthStore: HKHealthStore; device: HKDevice | null; startDate: Date; });

	constructor(args: interop.Args<{}, HKHeartbeatSeriesBuilder.Initializers>);

	addHeartbeatWithTimeIntervalSinceSeriesStartDatePrecededByGapCompletion(timeIntervalSinceStart: number, precededByGap: boolean, completion: (p1: boolean, p2: NSError | null) => void): void;

	addMetadataCompletion(metadata: NSDictionary<string, any>, completion: (p1: boolean, p2: NSError | null) => void): void;

	finishSeriesWithCompletion(completion: (p1: HKHeartbeatSeriesSample | null, p2: NSError | null) => void): void;

	initWithHealthStoreDeviceStartDate(healthStore: HKHealthStore, device: HKDevice | null, startDate: Date): this;
}

export namespace HKHeartbeatSeriesBuilder {
	/** The initializer token objects HKHeartbeatSeriesBuilder answers to, for [interop.initializer.args]. */
	type Initializers = { healthStore: HKHealthStore; device: HKDevice | null; startDate: Date; };
}

/**
 * @since 13.0
 */
export class HKHeartbeatSeriesQuery extends HKQuery {

	constructor(o: { heartbeatSeries: HKHeartbeatSeriesSample; dataHandler: (p1: HKHeartbeatSeriesQuery, p2: number, p3: boolean, p4: boolean, p5: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKHeartbeatSeriesQuery.Initializers>);

	initWithHeartbeatSeriesDataHandler(heartbeatSeries: HKHeartbeatSeriesSample, dataHandler: (p1: HKHeartbeatSeriesQuery, p2: number, p3: boolean, p4: boolean, p5: NSError | null) => void): this;
}

export namespace HKHeartbeatSeriesQuery {
	/** The initializer token objects HKHeartbeatSeriesQuery answers to, for [interop.initializer.args]. */
	type Initializers = { heartbeatSeries: HKHeartbeatSeriesSample; dataHandler: (p1: HKHeartbeatSeriesQuery, p2: number, p3: boolean, p4: boolean, p5: NSError | null) => void; };
}

/**
 * @since 13.0
 */
export class HKHeartbeatSeriesSample extends HKSeriesSample {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKHeartbeatSeriesSample.Initializers>);
}

export namespace HKHeartbeatSeriesSample {
	/** The initializer token objects HKHeartbeatSeriesSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum HKInsulinDeliveryReason {

	Basal = 1,

	Bolus = 2
}

/**
 * @since 16.0
 */
export class HKLensSpecification extends NSObject {

	readonly addPower: HKQuantity | null;

	readonly axis: HKQuantity | null;

	readonly cylinder: HKQuantity | null;

	readonly sphere: HKQuantity;
}

export namespace HKLensSpecification {
	/** The initializer token objects HKLensSpecification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class HKLiveWorkoutBuilder extends HKWorkoutBuilder {

	/**
	 * @since 26.0
	 */
	readonly currentWorkoutActivity: HKWorkoutActivity | null;

	dataSource: HKLiveWorkoutDataSource | null;

	delegate: HKLiveWorkoutBuilderDelegate | null;

	readonly elapsedTime: number;

	shouldCollectWorkoutEvents: boolean;

	readonly workoutSession: HKWorkoutSession | null;
}

export namespace HKLiveWorkoutBuilder {
	/** The initializer token objects HKLiveWorkoutBuilder answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export interface HKLiveWorkoutBuilderDelegate extends NSObjectProtocol {

	/**
	 * @since 26.0
	 */
	workoutBuilderDidBeginActivity?(workoutBuilder: HKLiveWorkoutBuilder, workoutActivity: HKWorkoutActivity): void;

	workoutBuilderDidCollectDataOfTypes(workoutBuilder: HKLiveWorkoutBuilder, collectedTypes: NSSet<HKSampleType>): void;

	workoutBuilderDidCollectEvent(workoutBuilder: HKLiveWorkoutBuilder): void;

	/**
	 * @since 26.0
	 */
	workoutBuilderDidEndActivity?(workoutBuilder: HKLiveWorkoutBuilder, workoutActivity: HKWorkoutActivity): void;
}
export var HKLiveWorkoutBuilderDelegate: {

	prototype: HKLiveWorkoutBuilderDelegate;
};

/**
 * @since 26.0
 */
export class HKLiveWorkoutDataSource extends NSObject {

	/**
	 * @since 26.0
	 */
	readonly typesToCollect: NSSet<HKQuantityType>;

	constructor(o: { healthStore: HKHealthStore; workoutConfiguration: HKWorkoutConfiguration | null; });

	constructor(args: interop.Args<{}, HKLiveWorkoutDataSource.Initializers>);

	disableCollectionForType(quantityType: HKQuantityType): void;

	enableCollectionForTypePredicate(quantityType: HKQuantityType, predicate: NSPredicate | null): void;

	initWithHealthStoreWorkoutConfiguration(healthStore: HKHealthStore, configuration: HKWorkoutConfiguration | null): this;
}

export namespace HKLiveWorkoutDataSource {
	/** The initializer token objects HKLiveWorkoutDataSource answers to, for [interop.initializer.args]. */
	type Initializers = { healthStore: HKHealthStore; workoutConfiguration: HKWorkoutConfiguration | null; };
}

/**
 * @since 27.0
 */
export class HKLiveWorkoutZoneUpdate extends NSObject {

	readonly lastSampleProcessedDate: Date | null;
}

export namespace HKLiveWorkoutZoneUpdate {
	/** The initializer token objects HKLiveWorkoutZoneUpdate answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class HKMedicationConcept extends NSObject implements NSCopying, NSSecureCoding {

	readonly displayText: string;

	readonly generalForm: string;

	readonly identifier: HKHealthConceptIdentifier;

	readonly relatedCodings: NSSet<HKClinicalCoding>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKMedicationConcept.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKMedicationConcept {
	/** The initializer token objects HKMedicationConcept answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class HKMedicationDoseEvent extends HKSample implements NSCopying, NSSecureCoding {

	readonly doseQuantity: number | null;

	readonly logStatus: HKMedicationDoseEventLogStatus;

	readonly medicationConceptIdentifier: HKHealthConceptIdentifier;

	readonly medicationDoseEventType: HKMedicationDoseEventType;

	readonly scheduleType: HKMedicationDoseEventScheduleType;

	readonly scheduledDate: Date | null;

	readonly scheduledDoseQuantity: number | null;

	readonly unit: HKUnit;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKMedicationDoseEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HKMedicationDoseEvent {
	/** The initializer token objects HKMedicationDoseEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export const enum HKMedicationDoseEventLogStatus {

	NotInteracted = 1,

	NotificationNotSent = 2,

	Snoozed = 3,

	Taken = 4,

	Skipped = 5,

	NotLogged = 6
}

/**
 * @since 26.0
 */
export const enum HKMedicationDoseEventScheduleType {

	AsNeeded = 1,

	Schedule = 2
}

/**
 * @since 26.0
 */
export class HKMedicationDoseEventType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKMedicationDoseEventType.Initializers>);
}

export namespace HKMedicationDoseEventType {
	/** The initializer token objects HKMedicationDoseEventType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export var HKMedicationDoseEventTypeIdentifierMedicationDoseEvent: string;

export var HKMedicationGeneralFormCapsule: string;

export var HKMedicationGeneralFormCream: string;

export var HKMedicationGeneralFormDevice: string;

export var HKMedicationGeneralFormDrops: string;

export var HKMedicationGeneralFormFoam: string;

export var HKMedicationGeneralFormGel: string;

export var HKMedicationGeneralFormInhaler: string;

export var HKMedicationGeneralFormInjection: string;

export var HKMedicationGeneralFormLiquid: string;

export var HKMedicationGeneralFormLotion: string;

export var HKMedicationGeneralFormOintment: string;

export var HKMedicationGeneralFormPatch: string;

export var HKMedicationGeneralFormPowder: string;

export var HKMedicationGeneralFormSpray: string;

export var HKMedicationGeneralFormSuppository: string;

export var HKMedicationGeneralFormTablet: string;

export var HKMedicationGeneralFormTopical: string;

export var HKMedicationGeneralFormUnknown: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyActivityType: string;

/**
 * @since 15.0
 */
export var HKMetadataKeyAlgorithmVersion: string;

/**
 * @since 11.2
 */
export var HKMetadataKeyAlpineSlopeGrade: string;

/**
 * @since 14.0
 */
export var HKMetadataKeyAppleDeviceCalibrated: string;

/**
 * @since 14.0
 */
export var HKMetadataKeyAppleECGAlgorithmVersion: string;

/**
 * @since 18.2
 */
export var HKMetadataKeyAppleFitnessPlusCatalogIdentifier: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyAppleFitnessPlusSession: string;

/**
 * @since 14.2
 */
export var HKMetadataKeyAudioExposureDuration: string;

/**
 * @since 13.0
 */
export var HKMetadataKeyAudioExposureLevel: string;

/**
 * @since 13.0
 */
export var HKMetadataKeyAverageMETs: string;

/**
 * @since 11.2
 */
export var HKMetadataKeyAverageSpeed: string;

/**
 * @since 14.0
 */
export var HKMetadataKeyBarometricPressure: string;

/**
 * @since 11.0
 */
export var HKMetadataKeyBloodGlucoseMealTime: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyBodyTemperatureSensorLocation: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyCoachedWorkout: string;

/**
 * @since 12.0
 */
export var HKMetadataKeyCrossTrainerDistance: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyCyclingFunctionalThresholdPowerTestType: string;

/**
 * @since 15.0
 */
export var HKMetadataKeyDateOfEarliestDataUsedForEstimate: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyDeviceManufacturerName: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyDeviceName: string;

/**
 * @since 14.0
 */
export var HKMetadataKeyDevicePlacementSide: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyDeviceSerialNumber: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyDigitalSignature: string;

/**
 * @since 11.2
 */
export var HKMetadataKeyElevationAscended: string;

/**
 * @since 11.2
 */
export var HKMetadataKeyElevationDescended: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyExternalUUID: string;

/**
 * @since 12.0
 */
export var HKMetadataKeyFitnessMachineDuration: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyFoodType: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyGlassesPrescriptionDescription: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyGroupFitness: string;

/**
 * @since 16.4
 */
export var HKMetadataKeyHeadphoneGain: string;

/**
 * @since 12.2
 */
export var HKMetadataKeyHeartRateEventThreshold: string;

/**
 * @since 11.0
 */
export var HKMetadataKeyHeartRateMotionContext: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyHeartRateRecoveryActivityDuration: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyHeartRateRecoveryActivityType: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyHeartRateRecoveryMaxObservedRecoveryHeartRate: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyHeartRateRecoveryTestType: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyHeartRateSensorLocation: string;

/**
 * @since 12.0
 */
export var HKMetadataKeyIndoorBikeDistance: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyIndoorWorkout: string;

/**
 * @since 11.0
 */
export var HKMetadataKeyInsulinDeliveryReason: string;

/**
 * @since 10.0
 */
export var HKMetadataKeyLapLength: string;

/**
 * @since 14.3
 */
export var HKMetadataKeyLowCardioFitnessEventThreshold: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyMaximumLightIntensity: string;

/**
 * @since 11.2
 */
export var HKMetadataKeyMaximumSpeed: string;

/**
 * @since 9.0
 */
export var HKMetadataKeyMenstrualCycleStart: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyPhysicalEffortEstimationType: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyQuantityClampedToLowerBound: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyQuantityClampedToUpperBound: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyReferenceRangeLowerLimit: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyReferenceRangeUpperLimit: string;

/**
 * @since 16.0
 */
export var HKMetadataKeySWOLFScore: string;

/**
 * @since 16.0
 */
export var HKMetadataKeySessionEstimate: string;

/**
 * @since 9.0
 */
export var HKMetadataKeySexualActivityProtectionUsed: string;

/**
 * @since 10.0
 */
export var HKMetadataKeySwimmingLocationType: string;

/**
 * @since 10.0
 */
export var HKMetadataKeySwimmingStrokeStyle: string;

/**
 * @since 11.0
 */
export var HKMetadataKeySyncIdentifier: string;

/**
 * @since 11.0
 */
export var HKMetadataKeySyncVersion: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyTimeZone: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyUDIDeviceIdentifier: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyUDIProductionIdentifier: string;

/**
 * @since 16.0
 */
export var HKMetadataKeyUserMotionContext: string;

/**
 * @since 11.0
 */
export var HKMetadataKeyVO2MaxTestType: string;

/**
 * @since 14.3
 */
export var HKMetadataKeyVO2MaxValue: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyWasTakenInLab: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyWasUserEntered: string;

/**
 * @since 17.0
 */
export var HKMetadataKeyWaterSalinity: string;

/**
 * @since 10.0
 */
export var HKMetadataKeyWeatherCondition: string;

/**
 * @since 10.0
 */
export var HKMetadataKeyWeatherHumidity: string;

/**
 * @since 10.0
 */
export var HKMetadataKeyWeatherTemperature: string;

/**
 * @since 8.0
 */
export var HKMetadataKeyWorkoutBrandName: string;

/**
 * @since 8.0
 */
export const enum HKMetricPrefix {

	None = 0,

	Femto = 13,

	Pico = 1,

	Nano = 2,

	Micro = 3,

	Milli = 4,

	Centi = 5,

	Deci = 6,

	Deca = 7,

	Hecto = 8,

	Kilo = 9,

	Mega = 10,

	Giga = 11,

	Tera = 12
}

/**
 * @since 8.0
 */
export class HKObject extends NSObject implements NSSecureCoding {

	readonly UUID: NSUUID;

	/**
	 * @since 9.0
	 */
	readonly device: HKDevice | null;

	readonly metadata: NSDictionary<string, any> | null;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly source: HKSource;

	/**
	 * @since 9.0
	 */
	readonly sourceRevision: HKSourceRevision;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKObject.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKObject {
	/** The initializer token objects HKObject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export var HKObjectQueryNoLimit: number;

/**
 * @since 8.0
 */
export class HKObjectType extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.3
	 */
	static activitySummaryType(): HKActivitySummaryType;

	/**
	 * @since 13.0
	 */
	static audiogramSampleType(): HKAudiogramSampleType;

	static categoryTypeForIdentifier(identifier: string): HKCategoryType | null;

	static characteristicTypeForIdentifier(identifier: string): HKCharacteristicType | null;

	/**
	 * @since 12.0
	 */
	static clinicalTypeForIdentifier(identifier: string): HKClinicalType | null;

	static correlationTypeForIdentifier(identifier: string): HKCorrelationType | null;

	/**
	 * @since 10.0
	 */
	static documentTypeForIdentifier(identifier: string): HKDocumentType | null;

	/**
	 * @since 14.0
	 */
	static electrocardiogramType(): HKElectrocardiogramType;

	/**
	 * @since 26.0
	 */
	static medicationDoseEventType(): HKMedicationDoseEventType;

	static quantityTypeForIdentifier(identifier: string): HKQuantityType | null;

	/**
	 * @since 18.0
	 */
	static scoredAssessmentTypeForIdentifier(identifier: string): HKScoredAssessmentType | null;

	/**
	 * @since 11.0
	 */
	static seriesTypeForIdentifier(identifier: string): HKSeriesType | null;

	/**
	 * @since 18.0
	 */
	static stateOfMindType(): HKStateOfMindType;

	/**
	 * @since 26.0
	 */
	static userAnnotatedMedicationType(): HKUserAnnotatedMedicationType;

	/**
	 * @since 16.0
	 */
	static visionPrescriptionType(): HKPrescriptionType;

	static workoutType(): HKWorkoutType;

	readonly identifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKObjectType.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 16.0
	 */
	requiresPerObjectAuthorization(): boolean;
}

export namespace HKObjectType {
	/** The initializer token objects HKObjectType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKObserverQuery extends HKQuery {

	/**
	 * @since 15.0
	 */
	constructor(o: { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; updateHandler: (p1: HKObserverQuery, p2: NSSet<HKSampleType> | null, p3: () => void, p4: NSError | null) => void; });

	constructor(o: { sampleType: HKSampleType; predicate: NSPredicate | null; updateHandler: (p1: HKObserverQuery, p2: () => void, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKObserverQuery.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithQueryDescriptorsUpdateHandler(queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[], updateHandler: (p1: HKObserverQuery, p2: NSSet<HKSampleType> | null, p3: () => void, p4: NSError | null) => void): this;

	initWithSampleTypePredicateUpdateHandler(sampleType: HKSampleType, predicate: NSPredicate | null, updateHandler: (p1: HKObserverQuery, p2: () => void, p3: NSError | null) => void): this;
}

export namespace HKObserverQuery {
	/** The initializer token objects HKObserverQuery answers to, for [interop.initializer.args]. */
	type Initializers = { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; updateHandler: (p1: HKObserverQuery, p2: NSSet<HKSampleType> | null, p3: () => void, p4: NSError | null) => void; } | { sampleType: HKSampleType; predicate: NSPredicate | null; updateHandler: (p1: HKObserverQuery, p2: () => void, p3: NSError | null) => void; };
}

/**
 * @since 18.0
 */
export class HKPHQ9Assessment extends HKScoredAssessment {

	static assessmentWithDateAnswers(date: Date, answers: NSArray<number> | number[]): HKPHQ9Assessment;

	static assessmentWithDateAnswersMetadata(date: Date, answers: NSArray<number> | number[], metadata: NSDictionary<string, any> | null): HKPHQ9Assessment;

	readonly answers: NSArray<number>;

	readonly risk: HKPHQ9AssessmentRisk;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKPHQ9Assessment.Initializers>);
}

export namespace HKPHQ9Assessment {
	/** The initializer token objects HKPHQ9Assessment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum HKPHQ9AssessmentAnswer {

	NotAtAll = 0,

	SeveralDays = 1,

	MoreThanHalfTheDays = 2,

	NearlyEveryDay = 3,

	PreferNotToAnswer = 4
}

/**
 * @since 18.0
 */
export const enum HKPHQ9AssessmentRisk {

	NoneToMinimal = 1,

	Mild = 2,

	Moderate = 3,

	ModeratelySevere = 4,

	Severe = 5
}

/**
 * @since 17.0
 */
export const enum HKPhysicalEffortEstimationType {

	ActivityLookup = 1,

	DeviceSensed = 2
}

/**
 * @since 13.0
 */
export var HKPredicateKeyPathAverage: string;

/**
 * @since 14.0
 */
export var HKPredicateKeyPathAverageHeartRate: string;

/**
 * @since 10.0
 */
export var HKPredicateKeyPathCDAAuthorName: string;

/**
 * @since 10.0
 */
export var HKPredicateKeyPathCDACustodianName: string;

/**
 * @since 10.0
 */
export var HKPredicateKeyPathCDAPatientName: string;

/**
 * @since 10.0
 */
export var HKPredicateKeyPathCDATitle: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathCategoryValue: string;

/**
 * @since 12.0
 */
export var HKPredicateKeyPathClinicalRecordFHIRResourceIdentifier: string;

/**
 * @since 12.0
 */
export var HKPredicateKeyPathClinicalRecordFHIRResourceType: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathCorrelation: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathCount: string;

/**
 * @since 9.3
 */
export var HKPredicateKeyPathDateComponents: string;

/**
 * @since 9.0
 */
export var HKPredicateKeyPathDevice: string;

/**
 * @since 14.0
 */
export var HKPredicateKeyPathECGClassification: string;

/**
 * @since 14.0
 */
export var HKPredicateKeyPathECGSymptomsStatus: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathEndDate: string;

/**
 * @since 26.0
 */
export var HKPredicateKeyPathLogOrigin: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMax: string;

/**
 * @since 26.0
 */
export var HKPredicateKeyPathMedicationConceptIdentifier: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathMetadata: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMin: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMostRecent: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMostRecentDuration: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMostRecentEndDate: string;

/**
 * @since 13.0
 */
export var HKPredicateKeyPathMostRecentStartDate: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathQuantity: string;

/**
 * @since 26.0
 */
export var HKPredicateKeyPathScheduledDate: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathSource: string;

/**
 * @since 9.0
 */
export var HKPredicateKeyPathSourceRevision: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathStartDate: string;

/**
 * @since 26.0
 */
export var HKPredicateKeyPathStatus: string;

/**
 * @since 12.0
 */
export var HKPredicateKeyPathSum: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathUUID: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathWorkout: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityAverageQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityDuration: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityEndDate: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityMaximumQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityMinimumQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityStartDate: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivitySumQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutActivityType: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutAverageQuantity: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathWorkoutDuration: string;

/**
 * @since 18.0
 */
export var HKPredicateKeyPathWorkoutEffortRelationship: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutMaximumQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutMinimumQuantity: string;

/**
 * @since 16.0
 */
export var HKPredicateKeyPathWorkoutSumQuantity: string;

/**
 * @since 8.0
 * @deprecated 100000
 */
export var HKPredicateKeyPathWorkoutTotalDistance: string;

/**
 * @since 8.0
 * @deprecated 18.0
 */
export var HKPredicateKeyPathWorkoutTotalEnergyBurned: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var HKPredicateKeyPathWorkoutTotalFlightsClimbed: string;

/**
 * @since 10.0
 * @deprecated 18.0
 */
export var HKPredicateKeyPathWorkoutTotalSwimmingStrokeCount: string;

/**
 * @since 8.0
 */
export var HKPredicateKeyPathWorkoutType: string;

/**
 * @since 16.0
 */
export class HKPrescriptionType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKPrescriptionType.Initializers>);
}

export namespace HKPrescriptionType {
	/** The initializer token objects HKPrescriptionType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum HKPrismBase {

	None = 0,

	Up = 1,

	Down = 2,

	In = 3,

	Out = 4
}

/**
 * @since 8.0
 */
export class HKQuantity extends NSObject implements NSCopying, NSSecureCoding {

	static quantityWithUnitDoubleValue(unit: HKUnit, value: number): HKQuantity;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKQuantity.Initializers>);

	compare(quantity: HKQuantity): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	doubleValueForUnit(unit: HKUnit): number;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isCompatibleWithUnit(unit: HKUnit): boolean;
}

export namespace HKQuantity {
	/** The initializer token objects HKQuantity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum HKQuantityAggregationStyle {

	Cumulative = 0,

	DiscreteArithmetic = 1,

	Discrete = 1,

	DiscreteTemporallyWeighted = 2,

	DiscreteEquivalentContinuousLevel = 3
}

/**
 * @since 8.0
 */
export class HKQuantitySample extends HKSample {

	static quantitySampleWithTypeQuantityStartDateEndDate(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date): HKQuantitySample;

	/**
	 * @since 9.0
	 */
	static quantitySampleWithTypeQuantityStartDateEndDateDeviceMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKQuantitySample;

	static quantitySampleWithTypeQuantityStartDateEndDateMetadata(quantityType: HKQuantityType, quantity: HKQuantity, startDate: Date, endDate: Date, metadata: NSDictionary<string, any> | null): HKQuantitySample;

	/**
	 * @since 12.0
	 */
	readonly count: number;

	readonly quantity: HKQuantity;

	readonly quantityType: HKQuantityType;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKQuantitySample.Initializers>);
}

export namespace HKQuantitySample {
	/** The initializer token objects HKQuantitySample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class HKQuantitySeriesSampleBuilder extends NSObject {

	readonly device: HKDevice | null;

	readonly quantityType: HKQuantityType;

	readonly startDate: Date;

	constructor(o: { healthStore: HKHealthStore; quantityType: HKQuantityType; startDate: Date; device: HKDevice | null; });

	constructor(args: interop.Args<{}, HKQuantitySeriesSampleBuilder.Initializers>);

	discard(): void;

	finishSeriesWithMetadataCompletion(metadata: NSDictionary<string, any> | null, completion: (p1: NSArray<HKQuantitySample> | null, p2: NSError | null) => void): void;

	finishSeriesWithMetadataEndDateCompletion(metadata: NSDictionary<string, any> | null, endDate: Date | null, completion: (p1: NSArray<HKQuantitySample> | null, p2: NSError | null) => void): void;

	initWithHealthStoreQuantityTypeStartDateDevice(healthStore: HKHealthStore, quantityType: HKQuantityType, startDate: Date, device: HKDevice | null): this;

	insertQuantityDateError(quantity: HKQuantity, date: Date, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	insertQuantityDateIntervalError(quantity: HKQuantity, dateInterval: NSDateInterval, error?: interop.Reference<NSError>): boolean;
}

export namespace HKQuantitySeriesSampleBuilder {
	/** The initializer token objects HKQuantitySeriesSampleBuilder answers to, for [interop.initializer.args]. */
	type Initializers = { healthStore: HKHealthStore; quantityType: HKQuantityType; startDate: Date; device: HKDevice | null; };
}

/**
 * @since 12.0
 */
export class HKQuantitySeriesSampleQuery extends HKQuery {

	/**
	 * @since 13.0
	 */
	includeSample: boolean;

	/**
	 * @since 13.0
	 */
	orderByQuantitySampleStartDate: boolean;

	/**
	 * @since 13.0
	 */
	constructor(o: { quantityType: HKQuantityType; predicate: NSPredicate | null; quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: NSDateInterval | null, p4: HKQuantitySample | null, p5: boolean, p6: NSError | null) => void; });

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	constructor(o: { sample: HKQuantitySample; quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: Date | null, p4: boolean, p5: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKQuantitySeriesSampleQuery.Initializers>);

	/**
	 * @since 13.0
	 */
	initWithQuantityTypePredicateQuantityHandler(quantityType: HKQuantityType, predicate: NSPredicate | null, quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: NSDateInterval | null, p4: HKQuantitySample | null, p5: boolean, p6: NSError | null) => void): this;

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	initWithSampleQuantityHandler(quantitySample: HKQuantitySample, quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: Date | null, p4: boolean, p5: NSError | null) => void): this;
}

export namespace HKQuantitySeriesSampleQuery {
	/** The initializer token objects HKQuantitySeriesSampleQuery answers to, for [interop.initializer.args]. */
	type Initializers = { quantityType: HKQuantityType; predicate: NSPredicate | null; quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: NSDateInterval | null, p4: HKQuantitySample | null, p5: boolean, p6: NSError | null) => void; } | { sample: HKQuantitySample; quantityHandler: (p1: HKQuantitySeriesSampleQuery, p2: HKQuantity | null, p3: Date | null, p4: boolean, p5: NSError | null) => void; };
}

/**
 * @since 8.0
 */
export class HKQuantityType extends HKSampleType {

	readonly aggregationStyle: HKQuantityAggregationStyle;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKQuantityType.Initializers>);

	isCompatibleWithUnit(unit: HKUnit): boolean;
}

export namespace HKQuantityType {
	/** The initializer token objects HKQuantityType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierActiveEnergyBurned: string;

/**
 * @since 9.3
 */
export var HKQuantityTypeIdentifierAppleExerciseTime: string;

/**
 * @since 14.5
 */
export var HKQuantityTypeIdentifierAppleMoveTime: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierAppleSleepingBreathingDisturbances: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierAppleSleepingWristTemperature: string;

/**
 * @since 13.0
 */
export var HKQuantityTypeIdentifierAppleStandTime: string;

/**
 * @since 15.0
 */
export var HKQuantityTypeIdentifierAppleWalkingSteadiness: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierAtrialFibrillationBurden: string;

/**
 * @since 9.0
 */
export var HKQuantityTypeIdentifierBasalBodyTemperature: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBasalEnergyBurned: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBloodAlcoholContent: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBloodGlucose: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBloodPressureDiastolic: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBloodPressureSystolic: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBodyFatPercentage: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBodyMass: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBodyMassIndex: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierBodyTemperature: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierCrossCountrySkiingSpeed: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierCyclingCadence: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierCyclingFunctionalThresholdPower: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierCyclingPower: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierCyclingSpeed: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryBiotin: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryCaffeine: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryCalcium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryCarbohydrates: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryChloride: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryCholesterol: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryChromium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryCopper: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryEnergyConsumed: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFatMonounsaturated: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFatPolyunsaturated: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFatSaturated: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFatTotal: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFiber: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryFolate: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryIodine: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryIron: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryMagnesium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryManganese: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryMolybdenum: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryNiacin: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryPantothenicAcid: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryPhosphorus: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryPotassium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryProtein: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryRiboflavin: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietarySelenium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietarySodium: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietarySugar: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryThiamin: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminA: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminB12: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminB6: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminC: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminD: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminE: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryVitaminK: string;

/**
 * @since 9.0
 */
export var HKQuantityTypeIdentifierDietaryWater: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDietaryZinc: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierDistanceCrossCountrySkiing: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDistanceCycling: string;

/**
 * @since 11.2
 */
export var HKQuantityTypeIdentifierDistanceDownhillSnowSports: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierDistancePaddleSports: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierDistanceRowing: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierDistanceSkatingSports: string;

/**
 * @since 10.0
 */
export var HKQuantityTypeIdentifierDistanceSwimming: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierDistanceWalkingRunning: string;

/**
 * @since 10.0
 */
export var HKQuantityTypeIdentifierDistanceWheelchair: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierElectrodermalActivity: string;

/**
 * @since 13.0
 */
export var HKQuantityTypeIdentifierEnvironmentalAudioExposure: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierEnvironmentalSoundReduction: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierEstimatedWorkoutEffortScore: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierFlightsClimbed: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierForcedExpiratoryVolume1: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierForcedVitalCapacity: string;

/**
 * @since 13.0
 */
export var HKQuantityTypeIdentifierHeadphoneAudioExposure: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierHeartRate: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierHeartRateRecoveryOneMinute: string;

/**
 * @since 27.0
 */
export var HKQuantityTypeIdentifierHeartRateVariabilityRMSSD: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierHeartRateVariabilitySDNN: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierHeight: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierInhalerUsage: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierInsulinDelivery: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierLeanBodyMass: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierNikeFuel: string;

/**
 * @since 15.0
 */
export var HKQuantityTypeIdentifierNumberOfAlcoholicBeverages: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierNumberOfTimesFallen: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierOxygenSaturation: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierPaddleSportsSpeed: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierPeakExpiratoryFlowRate: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierPeripheralPerfusionIndex: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierPhysicalEffort: string;

/**
 * @since 10.0
 */
export var HKQuantityTypeIdentifierPushCount: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierRespiratoryRate: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierRestingHeartRate: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierRowingSpeed: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierRunningGroundContactTime: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierRunningPower: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierRunningSpeed: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierRunningStrideLength: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierRunningVerticalOscillation: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierSixMinuteWalkTestDistance: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierStairAscentSpeed: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierStairDescentSpeed: string;

/**
 * @since 8.0
 */
export var HKQuantityTypeIdentifierStepCount: string;

/**
 * @since 10.0
 */
export var HKQuantityTypeIdentifierSwimmingStrokeCount: string;

/**
 * @since 17.0
 */
export var HKQuantityTypeIdentifierTimeInDaylight: string;

/**
 * @since 9.0
 */
export var HKQuantityTypeIdentifierUVExposure: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierUnderwaterDepth: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierVO2Max: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierWaistCircumference: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierWalkingAsymmetryPercentage: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierWalkingDoubleSupportPercentage: string;

/**
 * @since 11.0
 */
export var HKQuantityTypeIdentifierWalkingHeartRateAverage: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierWalkingSpeed: string;

/**
 * @since 14.0
 */
export var HKQuantityTypeIdentifierWalkingStepLength: string;

/**
 * @since 16.0
 */
export var HKQuantityTypeIdentifierWaterTemperature: string;

/**
 * @since 18.0
 */
export var HKQuantityTypeIdentifierWorkoutEffortScore: string;

/**
 * @since 8.0
 */
export class HKQuery extends NSObject {

	/**
	 * @since 9.3
	 */
	static predicateForActivitySummariesBetweenStartDateComponentsEndDateComponents(startDateComponents: NSDateComponents, endDateComponents: NSDateComponents): NSPredicate;

	/**
	 * @since 9.3
	 */
	static predicateForActivitySummaryWithDateComponents(dateComponents: NSDateComponents): NSPredicate;

	static predicateForCategorySamplesEqualToValues(values: NSSet<number>): NSPredicate;

	static predicateForCategorySamplesWithOperatorTypeValue(operatorType: NSPredicateOperatorType, value: number): NSPredicate;

	/**
	 * @since 12.0
	 */
	static predicateForClinicalRecordsFromSourceFHIRResourceTypeIdentifier(source: HKSource, resourceType: string, identifier: string): NSPredicate;

	/**
	 * @since 12.0
	 */
	static predicateForClinicalRecordsWithFHIRResourceType(resourceType: string): NSPredicate;

	/**
	 * @since 14.0
	 */
	static predicateForElectrocardiogramsWithClassification(classification: HKElectrocardiogramClassification): NSPredicate;

	/**
	 * @since 14.0
	 */
	static predicateForElectrocardiogramsWithSymptomsStatus(symptomsStatus: HKElectrocardiogramSymptomsStatus): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithMedicationConceptIdentifier(medicationConceptIdentifier: HKHealthConceptIdentifier): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithMedicationConceptIdentifiers(medicationConceptIdentifiers: NSSet<HKHealthConceptIdentifier>): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithScheduledDate(scheduledDate: Date): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithScheduledDates(scheduledDates: NSSet<Date>): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithScheduledStartDateEndDate(startDate: Date | null, endDate: Date | null): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithStatus(status: HKMedicationDoseEventLogStatus): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForMedicationDoseEventWithStatuses(statuses: NSSet<number>): NSPredicate;

	static predicateForObjectWithUUID(UUID: NSUUID): NSPredicate;

	/**
	 * @since 14.0
	 */
	static predicateForObjectsAssociatedWithElectrocardiogram(electrocardiogram: HKElectrocardiogram): NSPredicate;

	/**
	 * @since 9.0
	 */
	static predicateForObjectsFromDevices(devices: NSSet<HKDevice>): NSPredicate;

	static predicateForObjectsFromSource(source: HKSource): NSPredicate;

	/**
	 * @since 9.0
	 */
	static predicateForObjectsFromSourceRevisions(sourceRevisions: NSSet<HKSourceRevision>): NSPredicate;

	static predicateForObjectsFromSources(sources: NSSet<HKSource>): NSPredicate;

	static predicateForObjectsFromWorkout(workout: HKWorkout): NSPredicate;

	/**
	 * @since 9.0
	 */
	static predicateForObjectsWithDevicePropertyAllowedValues(key: string, allowedValues: NSSet<string>): NSPredicate;

	static predicateForObjectsWithMetadataKey(key: string): NSPredicate;

	static predicateForObjectsWithMetadataKeyAllowedValues(key: string, allowedValues: NSArray<any> | any[]): NSPredicate;

	static predicateForObjectsWithMetadataKeyOperatorTypeValue(key: string, operatorType: NSPredicateOperatorType, value: any): NSPredicate;

	static predicateForObjectsWithNoCorrelation(): NSPredicate;

	static predicateForObjectsWithUUIDs(UUIDs: NSSet<NSUUID>): NSPredicate;

	static predicateForQuantitySamplesWithOperatorTypeQuantity(operatorType: NSPredicateOperatorType, quantity: HKQuantity): NSPredicate;

	static predicateForSamplesWithStartDateEndDateOptions(startDate: Date | null, endDate: Date | null, options: HKQueryOptions): NSPredicate;

	static predicateForStatesOfMindWithAssociation(association: HKStateOfMindAssociation): NSPredicate;

	static predicateForStatesOfMindWithKind(kind: HKStateOfMindKind): NSPredicate;

	static predicateForStatesOfMindWithLabel(label: HKStateOfMindLabel): NSPredicate;

	static predicateForStatesOfMindWithValenceOperatorType(valence: number, operatorType: NSPredicateOperatorType): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForUserAnnotatedMedicationsWithHasSchedule(hasSchedule: boolean): NSPredicate;

	/**
	 * @since 26.0
	 */
	static predicateForUserAnnotatedMedicationsWithIsArchived(isArchived: boolean): NSPredicate;

	/**
	 * @since 15.0
	 */
	static predicateForVerifiableClinicalRecordsWithRelevantDateWithinDateInterval(dateInterval: NSDateInterval): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithOperatorTypeDuration(operatorType: NSPredicateOperatorType, duration: number): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithOperatorTypeQuantityTypeAverageQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, averageQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithOperatorTypeQuantityTypeMaximumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, maximumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithOperatorTypeQuantityTypeMinimumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, minimumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithOperatorTypeQuantityTypeSumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, sumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithStartDateEndDateOptions(startDate: Date | null, endDate: Date | null, options: HKQueryOptions): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutActivitiesWithWorkoutActivityType(workoutActivityType: HKWorkoutActivityType): NSPredicate;

	/**
	 * @since 18.0
	 */
	static predicateForWorkoutEffortSamplesRelatedToWorkoutActivity(workout: HKWorkout, activity: HKWorkoutActivity | null): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutsWithActivityPredicate(activityPredicate: NSPredicate): NSPredicate;

	static predicateForWorkoutsWithOperatorTypeDuration(operatorType: NSPredicateOperatorType, duration: number): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutsWithOperatorTypeQuantityTypeAverageQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, averageQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutsWithOperatorTypeQuantityTypeMaximumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, maximumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutsWithOperatorTypeQuantityTypeMinimumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, minimumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 16.0
	 */
	static predicateForWorkoutsWithOperatorTypeQuantityTypeSumQuantity(operatorType: NSPredicateOperatorType, quantityType: HKQuantityType, sumQuantity: HKQuantity): NSPredicate;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	static predicateForWorkoutsWithOperatorTypeTotalDistance(operatorType: NSPredicateOperatorType, totalDistance: HKQuantity): NSPredicate;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	static predicateForWorkoutsWithOperatorTypeTotalEnergyBurned(operatorType: NSPredicateOperatorType, totalEnergyBurned: HKQuantity): NSPredicate;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	static predicateForWorkoutsWithOperatorTypeTotalFlightsClimbed(operatorType: NSPredicateOperatorType, totalFlightsClimbed: HKQuantity): NSPredicate;

	/**
	 * @since 10.0
	 * @deprecated 18.0
	 */
	static predicateForWorkoutsWithOperatorTypeTotalSwimmingStrokeCount(operatorType: NSPredicateOperatorType, totalSwimmingStrokeCount: HKQuantity): NSPredicate;

	static predicateForWorkoutsWithWorkoutActivityType(workoutActivityType: HKWorkoutActivityType): NSPredicate;

	/**
	 * @since 9.3
	 */
	readonly objectType: HKObjectType | null;

	readonly predicate: NSPredicate | null;

	/**
	 * @since 8.0
	 * @deprecated 9.3
	 */
	readonly sampleType: HKSampleType | null;
}

export namespace HKQuery {
	/** The initializer token objects HKQuery answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export class HKQueryAnchor extends NSObject implements NSCopying, NSSecureCoding {

	static anchorFromValue(value: number): HKQueryAnchor;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKQueryAnchor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKQueryAnchor {
	/** The initializer token objects HKQueryAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class HKQueryDescriptor extends NSObject implements NSCopying, NSSecureCoding {

	readonly predicate: NSPredicate | null;

	readonly sampleType: HKSampleType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sampleType: HKSampleType; predicate: NSPredicate | null; });

	constructor(args: interop.Args<{}, HKQueryDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSampleTypePredicate(sampleType: HKSampleType, predicate: NSPredicate | null): this;
}

export namespace HKQueryDescriptor {
	/** The initializer token objects HKQueryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sampleType: HKSampleType; predicate: NSPredicate | null; };
}

/**
 * @since 8.0
 */
export const enum HKQueryOptions {

	None = 0,

	StrictStartDate = 1,

	StrictEndDate = 2
}

/**
 * @since 8.0
 */
export class HKSample extends HKObject {

	readonly endDate: Date;

	/**
	 * @since 14.3
	 */
	readonly hasUndeterminedDuration: boolean;

	readonly sampleType: HKSampleType;

	readonly startDate: Date;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKSample.Initializers>);
}

export namespace HKSample {
	/** The initializer token objects HKSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKSampleQuery extends HKQuery {

	readonly limit: number;

	readonly sortDescriptors: NSArray<NSSortDescriptor> | null;

	/**
	 * @since 15.0
	 */
	constructor(o: { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; limit: number; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; });

	/**
	 * @since 15.0
	 */
	constructor(o: { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; });

	constructor(o: { sampleType: HKSampleType; predicate: NSPredicate | null; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKSampleQuery.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithQueryDescriptorsLimitResultsHandler(queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[], limit: number, resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void): this;

	/**
	 * @since 15.0
	 */
	initWithQueryDescriptorsLimitSortDescriptorsResultsHandler(queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[], limit: number, sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[], resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void): this;

	initWithSampleTypePredicateLimitSortDescriptorsResultsHandler(sampleType: HKSampleType, predicate: NSPredicate | null, limit: number, sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null, resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void): this;
}

export namespace HKSampleQuery {
	/** The initializer token objects HKSampleQuery answers to, for [interop.initializer.args]. */
	type Initializers = { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; limit: number; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; } | { queryDescriptors: NSArray<HKQueryDescriptor> | HKQueryDescriptor[]; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; } | { sampleType: HKSampleType; predicate: NSPredicate | null; limit: number; sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[] | null; resultsHandler: (p1: HKSampleQuery, p2: NSArray<HKSample> | null, p3: NSError | null) => void; };
}

/**
 * @since 8.0
 */
export var HKSampleSortIdentifierEndDate: string;

/**
 * @since 8.0
 */
export var HKSampleSortIdentifierStartDate: string;

/**
 * @since 8.0
 */
export class HKSampleType extends HKObjectType {

	/**
	 * @since 15.0
	 */
	readonly allowsRecalibrationForEstimates: boolean;

	/**
	 * @since 13.0
	 */
	readonly isMaximumDurationRestricted: boolean;

	/**
	 * @since 13.0
	 */
	readonly isMinimumDurationRestricted: boolean;

	/**
	 * @since 13.0
	 */
	readonly maximumAllowedDuration: number;

	/**
	 * @since 13.0
	 */
	readonly minimumAllowedDuration: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKSampleType.Initializers>);
}

export namespace HKSampleType {
	/** The initializer token objects HKSampleType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class HKScoredAssessment extends HKSample implements NSCopying, NSSecureCoding {

	readonly score: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKScoredAssessment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HKScoredAssessment {
	/** The initializer token objects HKScoredAssessment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class HKScoredAssessmentType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKScoredAssessmentType.Initializers>);
}

export namespace HKScoredAssessmentType {
	/** The initializer token objects HKScoredAssessmentType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export var HKScoredAssessmentTypeIdentifierGAD7: string;

/**
 * @since 18.0
 */
export var HKScoredAssessmentTypeIdentifierPHQ9: string;

export class HKSeriesBuilder extends NSObject {

	discard(): void;
}

export namespace HKSeriesBuilder {
	/** The initializer token objects HKSeriesBuilder answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export class HKSeriesSample extends HKSample {

	readonly count: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKSeriesSample.Initializers>);
}

export namespace HKSeriesSample {
	/** The initializer token objects HKSeriesSample answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class HKSeriesType extends HKSampleType {

	/**
	 * @since 13.0
	 */
	static heartbeatSeriesType(): HKSeriesType;

	static workoutRouteType(): HKSeriesType;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKSeriesType.Initializers>);
}

export namespace HKSeriesType {
	/** The initializer token objects HKSeriesType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKSource extends NSObject implements NSCopying, NSSecureCoding {

	static defaultSource(): HKSource;

	readonly bundleIdentifier: string;

	readonly name: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKSource.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKSource {
	/** The initializer token objects HKSource answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKSourceQuery extends HKQuery {

	constructor(o: { sampleType: HKSampleType; samplePredicate: NSPredicate | null; completionHandler: (p1: HKSourceQuery, p2: NSSet<HKSource> | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKSourceQuery.Initializers>);

	initWithSampleTypeSamplePredicateCompletionHandler(sampleType: HKSampleType, objectPredicate: NSPredicate | null, completionHandler: (p1: HKSourceQuery, p2: NSSet<HKSource> | null, p3: NSError | null) => void): this;
}

export namespace HKSourceQuery {
	/** The initializer token objects HKSourceQuery answers to, for [interop.initializer.args]. */
	type Initializers = { sampleType: HKSampleType; samplePredicate: NSPredicate | null; completionHandler: (p1: HKSourceQuery, p2: NSSet<HKSource> | null, p3: NSError | null) => void; };
}

/**
 * @since 9.0
 */
export class HKSourceRevision extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	readonly operatingSystemVersion: NSOperatingSystemVersion;

	/**
	 * @since 11.0
	 */
	readonly productType: string | null;

	readonly source: HKSource;

	readonly version: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { source: HKSource; version: string | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { source: HKSource; version: string | null; productType: string | null; operatingSystemVersion: NSOperatingSystemVersion; });

	constructor(args: interop.Args<{}, HKSourceRevision.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSourceVersion(source: HKSource, version: string | null): this;

	/**
	 * @since 11.0
	 */
	initWithSourceVersionProductTypeOperatingSystemVersion(source: HKSource, version: string | null, productType: string | null, operatingSystemVersion: NSOperatingSystemVersion): this;
}

export namespace HKSourceRevision {
	/** The initializer token objects HKSourceRevision answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { source: HKSource; version: string | null; } | { source: HKSource; version: string | null; productType: string | null; operatingSystemVersion: NSOperatingSystemVersion; };
}

/**
 * @since 11.0
 */
export var HKSourceRevisionAnyOperatingSystem: NSOperatingSystemVersion;

/**
 * @since 11.0
 */
export var HKSourceRevisionAnyProductType: string;

/**
 * @since 11.0
 */
export var HKSourceRevisionAnyVersion: string;

/**
 * @since 18.0
 */
export class HKStateOfMind extends HKSample implements NSCopying, NSSecureCoding {

	static stateOfMindWithDateKindValenceLabelsAssociations(date: Date, kind: HKStateOfMindKind, valence: number, labels: NSArray<number> | number[], associations: NSArray<number> | number[]): HKStateOfMind;

	static stateOfMindWithDateKindValenceLabelsAssociationsMetadata(date: Date, kind: HKStateOfMindKind, valence: number, labels: NSArray<number> | number[], associations: NSArray<number> | number[], metadata: NSDictionary<string, any> | null): HKStateOfMind;

	readonly associations: NSArray<number>;

	readonly kind: HKStateOfMindKind;

	readonly labels: NSArray<number>;

	readonly valence: number;

	readonly valenceClassification: HKStateOfMindValenceClassification;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKStateOfMind.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HKStateOfMind {
	/** The initializer token objects HKStateOfMind answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum HKStateOfMindAssociation {

	Community = 1,

	CurrentEvents = 2,

	Dating = 3,

	Education = 4,

	Family = 5,

	Fitness = 6,

	Friends = 7,

	Health = 8,

	Hobbies = 9,

	Identity = 10,

	Money = 11,

	Partner = 12,

	SelfCare = 13,

	Spirituality = 14,

	Tasks = 15,

	Travel = 16,

	Work = 17,

	Weather = 18
}

/**
 * @since 18.0
 */
export const enum HKStateOfMindKind {

	MomentaryEmotion = 1,

	DailyMood = 2
}

/**
 * @since 18.0
 */
export const enum HKStateOfMindLabel {

	Amazed = 1,

	Amused = 2,

	Angry = 3,

	Anxious = 4,

	Ashamed = 5,

	Brave = 6,

	Calm = 7,

	Content = 8,

	Disappointed = 9,

	Discouraged = 10,

	Disgusted = 11,

	Embarrassed = 12,

	Excited = 13,

	Frustrated = 14,

	Grateful = 15,

	Guilty = 16,

	Happy = 17,

	Hopeless = 18,

	Irritated = 19,

	Jealous = 20,

	Joyful = 21,

	Lonely = 22,

	Passionate = 23,

	Peaceful = 24,

	Proud = 25,

	Relieved = 26,

	Sad = 27,

	Scared = 28,

	Stressed = 29,

	Surprised = 30,

	Worried = 31,

	Annoyed = 32,

	Confident = 33,

	Drained = 34,

	Hopeful = 35,

	Indifferent = 36,

	Overwhelmed = 37,

	Satisfied = 38
}

/**
 * @since 18.0
 */
export class HKStateOfMindType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKStateOfMindType.Initializers>);
}

export namespace HKStateOfMindType {
	/** The initializer token objects HKStateOfMindType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum HKStateOfMindValenceClassification {

	VeryUnpleasant = 1,

	Unpleasant = 2,

	SlightlyUnpleasant = 3,

	Neutral = 4,

	SlightlyPleasant = 5,

	Pleasant = 6,

	VeryPleasant = 7
}

export function HKStateOfMindValenceClassificationForValence(valence: number): number | null;

/**
 * @since 8.0
 */
export class HKStatistics extends NSObject implements NSCopying, NSSecureCoding {

	readonly endDate: Date;

	readonly quantityType: HKQuantityType;

	readonly sources: NSArray<HKSource> | null;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKStatistics.Initializers>);

	averageQuantity(): HKQuantity | null;

	averageQuantityForSource(source: HKSource): HKQuantity | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 13.0
	 */
	duration(): HKQuantity | null;

	/**
	 * @since 13.0
	 */
	durationForSource(source: HKSource): HKQuantity | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	maximumQuantity(): HKQuantity | null;

	maximumQuantityForSource(source: HKSource): HKQuantity | null;

	minimumQuantity(): HKQuantity | null;

	minimumQuantityForSource(source: HKSource): HKQuantity | null;

	/**
	 * @since 12.0
	 */
	mostRecentQuantity(): HKQuantity | null;

	/**
	 * @since 12.0
	 */
	mostRecentQuantityDateInterval(): NSDateInterval | null;

	/**
	 * @since 12.0
	 */
	mostRecentQuantityDateIntervalForSource(source: HKSource): NSDateInterval | null;

	/**
	 * @since 12.0
	 */
	mostRecentQuantityForSource(source: HKSource): HKQuantity | null;

	sumQuantity(): HKQuantity | null;

	sumQuantityForSource(source: HKSource): HKQuantity | null;
}

export namespace HKStatistics {
	/** The initializer token objects HKStatistics answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKStatisticsCollection extends NSObject {

	enumerateStatisticsFromDateToDateWithBlock(startDate: Date, endDate: Date, block: (p1: HKStatistics, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	sources(): NSSet<HKSource>;

	statistics(): NSArray<HKStatistics>;

	statisticsForDate(date: Date): HKStatistics | null;
}

export namespace HKStatisticsCollection {
	/** The initializer token objects HKStatisticsCollection answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class HKStatisticsCollectionQuery extends HKQuery {

	readonly anchorDate: Date;

	initialResultsHandler: (p1: HKStatisticsCollectionQuery, p2: HKStatisticsCollection | null, p3: NSError | null) => void | null;

	readonly intervalComponents: NSDateComponents;

	readonly options: HKStatisticsOptions;

	statisticsUpdateHandler: (p1: HKStatisticsCollectionQuery, p2: HKStatistics | null, p3: HKStatisticsCollection | null, p4: NSError | null) => void | null;

	constructor(o: { quantityType: HKQuantityType; quantitySamplePredicate: NSPredicate | null; options: HKStatisticsOptions; anchorDate: Date; intervalComponents: NSDateComponents; });

	constructor(args: interop.Args<{}, HKStatisticsCollectionQuery.Initializers>);

	initWithQuantityTypeQuantitySamplePredicateOptionsAnchorDateIntervalComponents(quantityType: HKQuantityType, quantitySamplePredicate: NSPredicate | null, options: HKStatisticsOptions, anchorDate: Date, intervalComponents: NSDateComponents): this;
}

export namespace HKStatisticsCollectionQuery {
	/** The initializer token objects HKStatisticsCollectionQuery answers to, for [interop.initializer.args]. */
	type Initializers = { quantityType: HKQuantityType; quantitySamplePredicate: NSPredicate | null; options: HKStatisticsOptions; anchorDate: Date; intervalComponents: NSDateComponents; };
}

/**
 * @since 8.0
 */
export const enum HKStatisticsOptions {

	None = 0,

	SeparateBySource = 1,

	DiscreteAverage = 2,

	DiscreteMin = 4,

	DiscreteMax = 8,

	CumulativeSum = 16,

	MostRecent = 32,

	DiscreteMostRecent = 32,

	Duration = 64
}

/**
 * @since 8.0
 */
export class HKStatisticsQuery extends HKQuery {

	constructor(o: { quantityType: HKQuantityType; quantitySamplePredicate: NSPredicate | null; options: HKStatisticsOptions; completionHandler: (p1: HKStatisticsQuery, p2: HKStatistics | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKStatisticsQuery.Initializers>);

	initWithQuantityTypeQuantitySamplePredicateOptionsCompletionHandler(quantityType: HKQuantityType, quantitySamplePredicate: NSPredicate | null, options: HKStatisticsOptions, handler: (p1: HKStatisticsQuery, p2: HKStatistics | null, p3: NSError | null) => void): this;
}

export namespace HKStatisticsQuery {
	/** The initializer token objects HKStatisticsQuery answers to, for [interop.initializer.args]. */
	type Initializers = { quantityType: HKQuantityType; quantitySamplePredicate: NSPredicate | null; options: HKStatisticsOptions; completionHandler: (p1: HKStatisticsQuery, p2: HKStatistics | null, p3: NSError | null) => void; };
}

/**
 * @since 10.0
 */
export const enum HKSwimmingStrokeStyle {

	Unknown = 0,

	Mixed = 1,

	Freestyle = 2,

	Backstroke = 3,

	Breaststroke = 4,

	Butterfly = 5,

	Kickboard = 6
}

/**
 * @since 8.0
 */
export class HKUnit extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 18.0
	 */
	static appleEffortScoreUnit(): HKUnit;

	static atmosphereUnit(): HKUnit;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	static calorieUnit(): HKUnit;

	static centimeterOfWaterUnit(): HKUnit;

	static countUnit(): HKUnit;

	/**
	 * @since 9.0
	 */
	static cupImperialUnit(): HKUnit;

	/**
	 * @since 9.0
	 */
	static cupUSUnit(): HKUnit;

	static dayUnit(): HKUnit;

	/**
	 * @since 13.0
	 */
	static decibelAWeightedSoundPressureLevelUnit(): HKUnit;

	/**
	 * @since 13.0
	 */
	static decibelHearingLevelUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static degreeAngleUnit(): HKUnit;

	static degreeCelsiusUnit(): HKUnit;

	static degreeFahrenheitUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static diopterUnit(): HKUnit;

	static energyFormatterUnitFromUnit(unit: HKUnit): NSEnergyFormatterUnit;

	static fluidOunceImperialUnit(): HKUnit;

	static fluidOunceUSUnit(): HKUnit;

	static footUnit(): HKUnit;

	static gramUnit(): HKUnit;

	static gramUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	/**
	 * @since 13.0
	 */
	static hertzUnit(): HKUnit;

	/**
	 * @since 13.0
	 */
	static hertzUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static hourUnit(): HKUnit;

	static inchUnit(): HKUnit;

	/**
	 * @since 14.0
	 */
	static inchesOfMercuryUnit(): HKUnit;

	/**
	 * @since 11.0
	 */
	static internationalUnit(): HKUnit;

	static jouleUnit(): HKUnit;

	static jouleUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static kelvinUnit(): HKUnit;

	static kilocalorieUnit(): HKUnit;

	/**
	 * @since 11.0
	 */
	static largeCalorieUnit(): HKUnit;

	static lengthFormatterUnitFromUnit(unit: HKUnit): NSLengthFormatterUnit;

	static literUnit(): HKUnit;

	static literUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	/**
	 * @since 17.0
	 */
	static luxUnit(): HKUnit;

	/**
	 * @since 17.0
	 */
	static luxUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static massFormatterUnitFromUnit(unit: HKUnit): NSMassFormatterUnit;

	static meterUnit(): HKUnit;

	static meterUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static mileUnit(): HKUnit;

	static millimeterOfMercuryUnit(): HKUnit;

	static minuteUnit(): HKUnit;

	static moleUnitWithMetricPrefixMolarMass(prefix: HKMetricPrefix, gramsPerMole: number): HKUnit;

	static moleUnitWithMolarMass(gramsPerMole: number): HKUnit;

	static ounceUnit(): HKUnit;

	static pascalUnit(): HKUnit;

	static pascalUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static percentUnit(): HKUnit;

	static pintImperialUnit(): HKUnit;

	static pintUSUnit(): HKUnit;

	static poundUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static prismDiopterUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static radianAngleUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static radianAngleUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static secondUnit(): HKUnit;

	static secondUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	static siemenUnit(): HKUnit;

	static siemenUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	/**
	 * @since 11.0
	 */
	static smallCalorieUnit(): HKUnit;

	static stoneUnit(): HKUnit;

	static unitFromEnergyFormatterUnit(energyFormatterUnit: NSEnergyFormatterUnit): HKUnit;

	static unitFromLengthFormatterUnit(lengthFormatterUnit: NSLengthFormatterUnit): HKUnit;

	static unitFromMassFormatterUnit(massFormatterUnit: NSMassFormatterUnit): HKUnit;

	static unitFromString(string: string): HKUnit;

	/**
	 * @since 14.0
	 */
	static voltUnit(): HKUnit;

	/**
	 * @since 14.0
	 */
	static voltUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	/**
	 * @since 16.0
	 */
	static wattUnit(): HKUnit;

	/**
	 * @since 16.0
	 */
	static wattUnitWithMetricPrefix(prefix: HKMetricPrefix): HKUnit;

	/**
	 * @since 9.0
	 */
	static yardUnit(): HKUnit;

	readonly unitString: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKUnit.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isNull(): boolean;

	reciprocalUnit(): HKUnit;

	unitDividedByUnit(unit: HKUnit): HKUnit;

	unitMultipliedByUnit(unit: HKUnit): HKUnit;

	unitRaisedToPower(power: number): HKUnit;
}

export namespace HKUnit {
	/** The initializer token objects HKUnit answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum HKUpdateFrequency {

	Immediate = 1,

	Hourly = 2,

	Daily = 3,

	Weekly = 4
}

/**
 * @since 26.0
 */
export class HKUserAnnotatedMedication extends NSObject implements NSCopying, NSSecureCoding {

	readonly hasSchedule: boolean;

	readonly isArchived: boolean;

	readonly medication: HKMedicationConcept;

	readonly nickname: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKUserAnnotatedMedication.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKUserAnnotatedMedication {
	/** The initializer token objects HKUserAnnotatedMedication answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export var HKUserAnnotatedMedicationPredicateKeyPathHasSchedule: string;

/**
 * @since 26.0
 */
export var HKUserAnnotatedMedicationPredicateKeyPathIsArchived: string;

/**
 * @since 26.0
 */
export class HKUserAnnotatedMedicationQuery extends HKQuery {

	constructor(o: { predicate: NSPredicate | null; limit: number; resultsHandler: (p1: HKUserAnnotatedMedicationQuery, p2: HKUserAnnotatedMedication | null, p3: boolean, p4: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKUserAnnotatedMedicationQuery.Initializers>);

	initWithPredicateLimitResultsHandler(predicate: NSPredicate | null, limit: number, resultsHandler: (p1: HKUserAnnotatedMedicationQuery, p2: HKUserAnnotatedMedication | null, p3: boolean, p4: NSError | null) => void): this;
}

export namespace HKUserAnnotatedMedicationQuery {
	/** The initializer token objects HKUserAnnotatedMedicationQuery answers to, for [interop.initializer.args]. */
	type Initializers = { predicate: NSPredicate | null; limit: number; resultsHandler: (p1: HKUserAnnotatedMedicationQuery, p2: HKUserAnnotatedMedication | null, p3: boolean, p4: NSError | null) => void; };
}

/**
 * @since 26.0
 */
export class HKUserAnnotatedMedicationType extends HKObjectType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKUserAnnotatedMedicationType.Initializers>);
}

export namespace HKUserAnnotatedMedicationType {
	/** The initializer token objects HKUserAnnotatedMedicationType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum HKUserMotionContext {

	NotSet = 0,

	Stationary = 1,

	Active = 2
}

/**
 * @since 8.2
 */
export var HKUserPreferencesDidChangeNotification: string;

/**
 * @since 11.0
 */
export const enum HKVO2MaxTestType {

	MaxExercise = 1,

	PredictionSubMaxExercise = 2,

	PredictionNonExercise = 3,

	PredictionStepTest = 4
}

/**
 * @since 15.0
 */
export class HKVerifiableClinicalRecord extends HKSample {

	/**
	 * @since 15.0
	 * @deprecated 15.4
	 */
	readonly JWSRepresentation: NSData;

	/**
	 * @since 15.4
	 */
	readonly dataRepresentation: NSData;

	readonly expirationDate: Date | null;

	readonly issuedDate: Date;

	readonly issuerIdentifier: string;

	readonly itemNames: NSArray<string>;

	readonly recordTypes: NSArray<string>;

	readonly relevantDate: Date;

	/**
	 * @since 15.4
	 */
	readonly sourceType: string | null;

	readonly subject: HKVerifiableClinicalRecordSubject;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKVerifiableClinicalRecord.Initializers>);
}

export namespace HKVerifiableClinicalRecord {
	/** The initializer token objects HKVerifiableClinicalRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordCredentialTypeCOVID19: string;

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordCredentialTypeImmunization: string;

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordCredentialTypeLaboratory: string;

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordCredentialTypeRecovery: string;

/**
 * @since 15.0
 */
export class HKVerifiableClinicalRecordQuery extends HKQuery {

	readonly recordTypes: NSArray<string>;

	/**
	 * @since 15.4
	 */
	readonly sourceTypes: NSArray<string>;

	constructor(o: { recordTypes: NSArray<string> | string[]; predicate: NSPredicate | null; resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void; });

	/**
	 * @since 15.4
	 */
	constructor(o: { recordTypes: NSArray<string> | string[]; sourceTypes: NSArray<string> | string[]; predicate: NSPredicate | null; resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKVerifiableClinicalRecordQuery.Initializers>);

	initWithRecordTypesPredicateResultsHandler(recordTypes: NSArray<string> | string[], predicate: NSPredicate | null, resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void): this;

	/**
	 * @since 15.4
	 */
	initWithRecordTypesSourceTypesPredicateResultsHandler(recordTypes: NSArray<string> | string[], sourceTypes: NSArray<string> | string[], predicate: NSPredicate | null, resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void): this;
}

export namespace HKVerifiableClinicalRecordQuery {
	/** The initializer token objects HKVerifiableClinicalRecordQuery answers to, for [interop.initializer.args]. */
	type Initializers = { recordTypes: NSArray<string> | string[]; predicate: NSPredicate | null; resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void; } | { recordTypes: NSArray<string> | string[]; sourceTypes: NSArray<string> | string[]; predicate: NSPredicate | null; resultsHandler: (p1: HKVerifiableClinicalRecordQuery, p2: NSArray<HKVerifiableClinicalRecord> | null, p3: NSError | null) => void; };
}

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordSourceTypeEUDigitalCOVIDCertificate: string;

/**
 * @since 15.4
 */
export var HKVerifiableClinicalRecordSourceTypeSMARTHealthCard: string;

/**
 * @since 15.0
 */
export class HKVerifiableClinicalRecordSubject extends NSObject implements NSCopying, NSSecureCoding {

	readonly dateOfBirthComponents: NSDateComponents | null;

	readonly fullName: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKVerifiableClinicalRecordSubject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKVerifiableClinicalRecordSubject {
	/** The initializer token objects HKVerifiableClinicalRecordSubject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum HKVisionEye {

	Left = 1,

	Right = 2
}

/**
 * @since 16.0
 */
export class HKVisionPrescription extends HKSample implements NSCopying, NSSecureCoding {

	static prescriptionWithTypeDateIssuedExpirationDateDeviceMetadata(type: HKVisionPrescriptionType, dateIssued: Date, expirationDate: Date | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKVisionPrescription;

	readonly dateIssued: Date;

	readonly expirationDate: Date | null;

	readonly prescriptionType: HKVisionPrescriptionType;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKVisionPrescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace HKVisionPrescription {
	/** The initializer token objects HKVisionPrescription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum HKVisionPrescriptionType {

	Glasses = 1,

	Contacts = 2
}

/**
 * @since 16.0
 */
export var HKVisionPrescriptionTypeIdentifier: string;

/**
 * @since 16.0
 */
export class HKVisionPrism extends NSObject implements NSCopying, NSSecureCoding {

	readonly amount: HKQuantity;

	readonly angle: HKQuantity;

	readonly eye: HKVisionEye;

	readonly horizontalAmount: HKQuantity;

	readonly horizontalBase: HKPrismBase;

	readonly verticalAmount: HKQuantity;

	readonly verticalBase: HKPrismBase;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { amount: HKQuantity; angle: HKQuantity; eye: HKVisionEye; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { verticalAmount: HKQuantity; verticalBase: HKPrismBase; horizontalAmount: HKQuantity; horizontalBase: HKPrismBase; eye: HKVisionEye; });

	constructor(args: interop.Args<{}, HKVisionPrism.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAmountAngleEye(amount: HKQuantity, angle: HKQuantity, eye: HKVisionEye): this;

	initWithCoder(coder: NSCoder): this;

	initWithVerticalAmountVerticalBaseHorizontalAmountHorizontalBaseEye(verticalAmount: HKQuantity, verticalBase: HKPrismBase, horizontalAmount: HKQuantity, horizontalBase: HKPrismBase, eye: HKVisionEye): this;
}

export namespace HKVisionPrism {
	/** The initializer token objects HKVisionPrism answers to, for [interop.initializer.args]. */
	type Initializers = { amount: HKQuantity; angle: HKQuantity; eye: HKVisionEye; } | { coder: NSCoder; } | { verticalAmount: HKQuantity; verticalBase: HKPrismBase; horizontalAmount: HKQuantity; horizontalBase: HKPrismBase; eye: HKVisionEye; };
}

/**
 * @since 17.0
 */
export const enum HKWaterSalinity {

	FreshWater = 1,

	SaltWater = 2
}

/**
 * @since 10.0
 */
export const enum HKWeatherCondition {

	None = 0,

	Clear = 1,

	Fair = 2,

	PartlyCloudy = 3,

	MostlyCloudy = 4,

	Cloudy = 5,

	Foggy = 6,

	Haze = 7,

	Windy = 8,

	Blustery = 9,

	Smoky = 10,

	Dust = 11,

	Snow = 12,

	Hail = 13,

	Sleet = 14,

	FreezingDrizzle = 15,

	FreezingRain = 16,

	MixedRainAndHail = 17,

	MixedRainAndSnow = 18,

	MixedRainAndSleet = 19,

	MixedSnowAndSleet = 20,

	Drizzle = 21,

	ScatteredShowers = 22,

	Showers = 23,

	Thunderstorms = 24,

	TropicalStorm = 25,

	Hurricane = 26,

	Tornado = 27
}

/**
 * @since 10.0
 */
export const enum HKWheelchairUse {

	NotSet = 0,

	No = 1,

	Yes = 2
}

/**
 * @since 10.0
 */
export class HKWheelchairUseObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly wheelchairUse: HKWheelchairUse;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWheelchairUseObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKWheelchairUseObject {
	/** The initializer token objects HKWheelchairUseObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class HKWorkout extends HKSample {

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDate(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date): HKWorkout;

	/**
	 * @since 9.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateDurationTotalEnergyBurnedTotalDistanceDeviceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, duration: number, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateDurationTotalEnergyBurnedTotalDistanceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, duration: number, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 9.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateWorkoutEventsTotalEnergyBurnedTotalDistanceDeviceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, workoutEvents: NSArray<HKWorkoutEvent> | HKWorkoutEvent[] | null, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateWorkoutEventsTotalEnergyBurnedTotalDistanceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, workoutEvents: NSArray<HKWorkoutEvent> | HKWorkoutEvent[] | null, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 11.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateWorkoutEventsTotalEnergyBurnedTotalDistanceTotalFlightsClimbedDeviceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, workoutEvents: NSArray<HKWorkoutEvent> | HKWorkoutEvent[] | null, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, totalFlightsClimbed: HKQuantity | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	static workoutWithActivityTypeStartDateEndDateWorkoutEventsTotalEnergyBurnedTotalDistanceTotalSwimmingStrokeCountDeviceMetadata(workoutActivityType: HKWorkoutActivityType, startDate: Date, endDate: Date, workoutEvents: NSArray<HKWorkoutEvent> | HKWorkoutEvent[] | null, totalEnergyBurned: HKQuantity | null, totalDistance: HKQuantity | null, totalSwimmingStrokeCount: HKQuantity | null, device: HKDevice | null, metadata: NSDictionary<string, any> | null): HKWorkout;

	/**
	 * @since 16.0
	 */
	readonly allStatistics: NSDictionary<HKQuantityType, HKStatistics>;

	readonly duration: number;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	readonly totalDistance: HKQuantity | null;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	readonly totalEnergyBurned: HKQuantity | null;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	readonly totalFlightsClimbed: HKQuantity | null;

	/**
	 * @since 10.0
	 * @deprecated 18.0
	 */
	readonly totalSwimmingStrokeCount: HKQuantity | null;

	/**
	 * @since 16.0
	 */
	readonly workoutActivities: NSArray<HKWorkoutActivity>;

	readonly workoutActivityType: HKWorkoutActivityType;

	readonly workoutEvents: NSArray<HKWorkoutEvent> | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkout.Initializers>);

	/**
	 * @since 16.0
	 */
	statisticsForType(quantityType: HKQuantityType): HKStatistics | null;
}

export namespace HKWorkout {
	/** The initializer token objects HKWorkout answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class HKWorkoutActivity extends NSObject implements NSCopying, NSSecureCoding {

	readonly UUID: NSUUID;

	/**
	 * @since 16.0
	 */
	readonly allStatistics: NSDictionary<HKQuantityType, HKStatistics>;

	readonly duration: number;

	readonly endDate: Date | null;

	readonly metadata: NSDictionary<string, any> | null;

	readonly startDate: Date;

	readonly workoutConfiguration: HKWorkoutConfiguration;

	readonly workoutEvents: NSArray<HKWorkoutEvent>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutConfiguration: HKWorkoutConfiguration; startDate: Date; endDate: Date | null; metadata: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, HKWorkoutActivity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithWorkoutConfigurationStartDateEndDateMetadata(workoutConfiguration: HKWorkoutConfiguration, startDate: Date, endDate: Date | null, metadata: NSDictionary<string, any> | null): this;

	statisticsForType(quantityType: HKQuantityType): HKStatistics | null;
}

export namespace HKWorkoutActivity {
	/** The initializer token objects HKWorkoutActivity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { workoutConfiguration: HKWorkoutConfiguration; startDate: Date; endDate: Date | null; metadata: NSDictionary<string, any> | null; };
}

/**
 * @since 8.0
 */
export const enum HKWorkoutActivityType {

	AmericanFootball = 1,

	Archery = 2,

	AustralianFootball = 3,

	Badminton = 4,

	Baseball = 5,

	Basketball = 6,

	Bowling = 7,

	Boxing = 8,

	Climbing = 9,

	Cricket = 10,

	CrossTraining = 11,

	Curling = 12,

	Cycling = 13,

	Dance = 14,

	DanceInspiredTraining = 15,

	Elliptical = 16,

	EquestrianSports = 17,

	Fencing = 18,

	Fishing = 19,

	FunctionalStrengthTraining = 20,

	Golf = 21,

	Gymnastics = 22,

	Handball = 23,

	Hiking = 24,

	Hockey = 25,

	Hunting = 26,

	Lacrosse = 27,

	MartialArts = 28,

	MindAndBody = 29,

	MixedMetabolicCardioTraining = 30,

	PaddleSports = 31,

	Play = 32,

	PreparationAndRecovery = 33,

	Racquetball = 34,

	Rowing = 35,

	Rugby = 36,

	Running = 37,

	Sailing = 38,

	SkatingSports = 39,

	SnowSports = 40,

	Soccer = 41,

	Softball = 42,

	Squash = 43,

	StairClimbing = 44,

	SurfingSports = 45,

	Swimming = 46,

	TableTennis = 47,

	Tennis = 48,

	TrackAndField = 49,

	TraditionalStrengthTraining = 50,

	Volleyball = 51,

	Walking = 52,

	WaterFitness = 53,

	WaterPolo = 54,

	WaterSports = 55,

	Wrestling = 56,

	Yoga = 57,

	Barre = 58,

	CoreTraining = 59,

	CrossCountrySkiing = 60,

	DownhillSkiing = 61,

	Flexibility = 62,

	HighIntensityIntervalTraining = 63,

	JumpRope = 64,

	Kickboxing = 65,

	Pilates = 66,

	Snowboarding = 67,

	Stairs = 68,

	StepTraining = 69,

	WheelchairWalkPace = 70,

	WheelchairRunPace = 71,

	TaiChi = 72,

	MixedCardio = 73,

	HandCycling = 74,

	DiscSports = 75,

	FitnessGaming = 76,

	CardioDance = 77,

	SocialDance = 78,

	Pickleball = 79,

	Cooldown = 80,

	SwimBikeRun = 82,

	Transition = 83,

	UnderwaterDiving = 84,

	Rest = 2998,

	Group = 2999,

	Other = 3000
}

/**
 * @since 12.0
 */
export class HKWorkoutBuilder extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly allStatistics: NSDictionary<HKQuantityType, HKStatistics>;

	readonly device: HKDevice | null;

	readonly endDate: Date | null;

	readonly metadata: NSDictionary<string, any>;

	readonly startDate: Date | null;

	/**
	 * @since 16.0
	 */
	readonly workoutActivities: NSArray<HKWorkoutActivity>;

	readonly workoutConfiguration: HKWorkoutConfiguration;

	readonly workoutEvents: NSArray<HKWorkoutEvent>;

	constructor(o: { healthStore: HKHealthStore; configuration: HKWorkoutConfiguration; device: HKDevice | null; });

	constructor(args: interop.Args<{}, HKWorkoutBuilder.Initializers>);

	addMetadataCompletion(metadata: NSDictionary<string, any>, completion: (p1: boolean, p2: NSError | null) => void): void;

	addSamplesCompletion(samples: NSArray<HKSample> | HKSample[], completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	addWorkoutActivityCompletion(workoutActivity: HKWorkoutActivity, completion: (p1: boolean, p2: NSError | null) => void): void;

	addWorkoutEventsCompletion(workoutEvents: NSArray<HKWorkoutEvent> | HKWorkoutEvent[], completion: (p1: boolean, p2: NSError | null) => void): void;

	beginCollectionWithStartDateCompletion(startDate: Date, completion: (p1: boolean, p2: NSError | null) => void): void;

	discardWorkout(): void;

	elapsedTimeAtDate(date: Date): number;

	endCollectionWithEndDateCompletion(endDate: Date, completion: (p1: boolean, p2: NSError | null) => void): void;

	finishWorkoutWithCompletion(completion: (p1: HKWorkout, p2: NSError | null) => void): void;

	initWithHealthStoreConfigurationDevice(healthStore: HKHealthStore, configuration: HKWorkoutConfiguration, device: HKDevice | null): this;

	seriesBuilderForType(seriesType: HKSeriesType): HKSeriesBuilder | null;

	statisticsForType(quantityType: HKQuantityType): HKStatistics | null;

	/**
	 * @since 16.0
	 */
	updateActivityWithUUIDAddMedatataCompletion(UUID: NSUUID, metadata: NSDictionary<string, any>, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	updateActivityWithUUIDEndDateCompletion(UUID: NSUUID, endDate: Date, completion: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace HKWorkoutBuilder {
	/** The initializer token objects HKWorkoutBuilder answers to, for [interop.initializer.args]. */
	type Initializers = { healthStore: HKHealthStore; configuration: HKWorkoutConfiguration; device: HKDevice | null; };
}

/**
 * @since 10.0
 */
export class HKWorkoutConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	activityType: HKWorkoutActivityType;

	lapLength: HKQuantity | null;

	locationType: HKWorkoutSessionLocationType;

	swimmingLocationType: HKWorkoutSwimmingLocationType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkoutConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKWorkoutConfiguration {
	/** The initializer token objects HKWorkoutConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class HKWorkoutEffortRelationship extends NSObject implements NSCopying, NSSecureCoding {

	readonly activity: HKWorkoutActivity | null;

	readonly samples: NSArray<HKSample> | null;

	readonly workout: HKWorkout;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkoutEffortRelationship.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKWorkoutEffortRelationship {
	/** The initializer token objects HKWorkoutEffortRelationship answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class HKWorkoutEffortRelationshipQuery extends HKQuery {

	constructor(o: { predicate: NSPredicate | null; anchor: HKQueryAnchor | null; options: HKWorkoutEffortRelationshipQueryOptions; resultsHandler: (p1: HKWorkoutEffortRelationshipQuery, p2: NSArray<HKWorkoutEffortRelationship> | null, p3: HKQueryAnchor | null, p4: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKWorkoutEffortRelationshipQuery.Initializers>);

	initWithPredicateAnchorOptionsResultsHandler(predicate: NSPredicate | null, anchor: HKQueryAnchor | null, options: HKWorkoutEffortRelationshipQueryOptions, resultsHandler: (p1: HKWorkoutEffortRelationshipQuery, p2: NSArray<HKWorkoutEffortRelationship> | null, p3: HKQueryAnchor | null, p4: NSError | null) => void): this;
}

export namespace HKWorkoutEffortRelationshipQuery {
	/** The initializer token objects HKWorkoutEffortRelationshipQuery answers to, for [interop.initializer.args]. */
	type Initializers = { predicate: NSPredicate | null; anchor: HKQueryAnchor | null; options: HKWorkoutEffortRelationshipQueryOptions; resultsHandler: (p1: HKWorkoutEffortRelationshipQuery, p2: NSArray<HKWorkoutEffortRelationship> | null, p3: HKQueryAnchor | null, p4: NSError | null) => void; };
}

/**
 * @since 18.0
 */
export const enum HKWorkoutEffortRelationshipQueryOptions {

	Default = 0,

	MostRelevant = 1
}

/**
 * @since 8.0
 */
export class HKWorkoutEvent extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	static workoutEventWithTypeDate(type: HKWorkoutEventType, date: Date): HKWorkoutEvent;

	/**
	 * @since 11.0
	 */
	static workoutEventWithTypeDateIntervalMetadata(type: HKWorkoutEventType, dateInterval: NSDateInterval, metadata: NSDictionary<string, any> | null): HKWorkoutEvent;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static workoutEventWithTypeDateMetadata(type: HKWorkoutEventType, date: Date, metadata: NSDictionary<string, any>): HKWorkoutEvent;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	readonly date: Date;

	/**
	 * @since 11.0
	 */
	readonly dateInterval: NSDateInterval;

	/**
	 * @since 10.0
	 */
	readonly metadata: NSDictionary<string, any> | null;

	readonly type: HKWorkoutEventType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkoutEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace HKWorkoutEvent {
	/** The initializer token objects HKWorkoutEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum HKWorkoutEventType {

	Pause = 1,

	Resume = 2,

	Lap = 3,

	Marker = 4,

	MotionPaused = 5,

	MotionResumed = 6,

	Segment = 7,

	PauseOrResumeRequest = 8
}

/**
 * @since 11.0
 */
export class HKWorkoutRoute extends HKSeriesSample {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkoutRoute.Initializers>);
}

export namespace HKWorkoutRoute {
	/** The initializer token objects HKWorkoutRoute answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class HKWorkoutRouteBuilder extends HKSeriesBuilder {

	constructor(o: { healthStore: HKHealthStore; device: HKDevice | null; });

	constructor(args: interop.Args<{}, HKWorkoutRouteBuilder.Initializers>);

	addMetadataCompletion(metadata: NSDictionary<string, any>, completion: (p1: boolean, p2: NSError | null) => void): void;

	finishRouteWithWorkoutMetadataCompletion(workout: HKWorkout, metadata: NSDictionary<string, any> | null, completion: (p1: HKWorkoutRoute | null, p2: NSError | null) => void): void;

	initWithHealthStoreDevice(healthStore: HKHealthStore, device: HKDevice | null): this;

	insertRouteDataCompletion(routeData: NSArray<CLLocation> | CLLocation[], completion: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace HKWorkoutRouteBuilder {
	/** The initializer token objects HKWorkoutRouteBuilder answers to, for [interop.initializer.args]. */
	type Initializers = { healthStore: HKHealthStore; device: HKDevice | null; };
}

/**
 * @since 11.0
 */
export class HKWorkoutRouteQuery extends HKQuery {

	constructor(o: { route: HKWorkoutRoute; dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void; });

	/**
	 * @since 16.0
	 */
	constructor(o: { route: HKWorkoutRoute; dateInterval: NSDateInterval; dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void; });

	constructor(args: interop.Args<{}, HKWorkoutRouteQuery.Initializers>);

	initWithRouteDataHandler(workoutRoute: HKWorkoutRoute, dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void): this;

	/**
	 * @since 16.0
	 */
	initWithRouteDateIntervalDataHandler(workoutRoute: HKWorkoutRoute, dateInterval: NSDateInterval, dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void): this;
}

export namespace HKWorkoutRouteQuery {
	/** The initializer token objects HKWorkoutRouteQuery answers to, for [interop.initializer.args]. */
	type Initializers = { route: HKWorkoutRoute; dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void; } | { route: HKWorkoutRoute; dateInterval: NSDateInterval; dataHandler: (p1: HKWorkoutRouteQuery, p2: NSArray<CLLocation> | null, p3: boolean, p4: NSError | null) => void; };
}

/**
 * @since 11.0
 */
export var HKWorkoutRouteTypeIdentifier: string;

/**
 * @since 17.0
 */
export class HKWorkoutSession extends NSObject implements NSSecureCoding {

	readonly activityType: HKWorkoutActivityType;

	/**
	 * @since 17.0
	 */
	readonly currentActivity: HKWorkoutActivity;

	delegate: HKWorkoutSessionDelegate | null;

	readonly endDate: Date | null;

	readonly locationType: HKWorkoutSessionLocationType;

	readonly startDate: Date | null;

	readonly state: HKWorkoutSessionState;

	/**
	 * @since 17.0
	 */
	readonly type: HKWorkoutSessionType;

	/**
	 * @since 17.0
	 */
	readonly workoutConfiguration: HKWorkoutConfiguration;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.0
	 */
	constructor(o: { healthStore: HKHealthStore; configuration: HKWorkoutConfiguration; });

	constructor(args: interop.Args<{}, HKWorkoutSession.Initializers>);

	/**
	 * @since 26.0
	 */
	associatedWorkoutBuilder(): HKLiveWorkoutBuilder;

	/**
	 * @since 17.0
	 */
	beginNewActivityWithConfigurationDateMetadata(workoutConfiguration: HKWorkoutConfiguration, date: Date, metadata: NSDictionary<string, any> | null): void;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 17.0
	 */
	end(): void;

	/**
	 * @since 17.0
	 */
	endCurrentActivityOnDate(date: Date): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.0
	 */
	initWithHealthStoreConfigurationError(healthStore: HKHealthStore, workoutConfiguration: HKWorkoutConfiguration, error?: interop.Reference<NSError>): this;

	/**
	 * @since 17.0
	 */
	pause(): void;

	/**
	 * @since 17.0
	 */
	prepare(): void;

	/**
	 * @since 17.0
	 */
	resume(): void;

	/**
	 * @since 17.0
	 */
	sendDataToRemoteWorkoutSessionCompletion(data: NSData, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 17.0
	 */
	startActivityWithDate(date: Date | null): void;

	/**
	 * @since 17.0
	 */
	stopActivityWithDate(date: Date | null): void;
}

export namespace HKWorkoutSession {
	/** The initializer token objects HKWorkoutSession answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { healthStore: HKHealthStore; configuration: HKWorkoutConfiguration; };
}

/**
 * @since 17.0
 */
export interface HKWorkoutSessionDelegate extends NSObjectProtocol {

	/**
	 * @since 17.0
	 */
	workoutSessionDidBeginActivityWithConfigurationDate?(workoutSession: HKWorkoutSession, workoutConfiguration: HKWorkoutConfiguration, date: Date): void;

	workoutSessionDidChangeToStateFromStateDate(workoutSession: HKWorkoutSession, toState: HKWorkoutSessionState, fromState: HKWorkoutSessionState, date: Date): void;

	/**
	 * @since 17.0
	 */
	workoutSessionDidDisconnectFromRemoteDeviceWithError?(workoutSession: HKWorkoutSession, error: NSError | null): void;

	/**
	 * @since 17.0
	 */
	workoutSessionDidEndActivityWithConfigurationDate?(workoutSession: HKWorkoutSession, workoutConfiguration: HKWorkoutConfiguration, date: Date): void;

	workoutSessionDidFailWithError(workoutSession: HKWorkoutSession, error: NSError): void;

	/**
	 * @since 10.0
	 */
	workoutSessionDidGenerateEvent?(workoutSession: HKWorkoutSession, event: HKWorkoutEvent): void;

	/**
	 * @since 17.0
	 */
	workoutSessionDidReceiveDataFromRemoteWorkoutSession?(workoutSession: HKWorkoutSession, data: NSArray<NSData> | NSData[]): void;
}
export var HKWorkoutSessionDelegate: {

	prototype: HKWorkoutSessionDelegate;
};

/**
 * @since 10.0
 */
export const enum HKWorkoutSessionLocationType {

	Unknown = 1,

	Indoor = 2,

	Outdoor = 3
}

/**
 * @since 17.0
 */
export const enum HKWorkoutSessionState {

	NotStarted = 1,

	Running = 2,

	Ended = 3,

	Paused = 4,

	Prepared = 5,

	Stopped = 6
}

/**
 * @since 17.0
 */
export const enum HKWorkoutSessionType {

	Primary = 0,

	Mirrored = 1
}

/**
 * @since 8.0
 */
export var HKWorkoutSortIdentifierDuration: string;

/**
 * @since 8.0
 */
export var HKWorkoutSortIdentifierTotalDistance: string;

/**
 * @since 8.0
 */
export var HKWorkoutSortIdentifierTotalEnergyBurned: string;

/**
 * @since 11.0
 */
export var HKWorkoutSortIdentifierTotalFlightsClimbed: string;

/**
 * @since 10.0
 */
export var HKWorkoutSortIdentifierTotalSwimmingStrokeCount: string;

/**
 * @since 10.0
 */
export const enum HKWorkoutSwimmingLocationType {

	Unknown = 0,

	Pool = 1,

	OpenWater = 2
}

/**
 * @since 8.0
 */
export class HKWorkoutType extends HKSampleType {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, HKWorkoutType.Initializers>);
}

export namespace HKWorkoutType {
	/** The initializer token objects HKWorkoutType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var HKWorkoutTypeIdentifier: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/HealthKit": typeof import("ns:native/ios/HealthKit");
	}
}

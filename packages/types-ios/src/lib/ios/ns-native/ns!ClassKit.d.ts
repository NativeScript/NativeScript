/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ClassKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSError, NSPredicate, NSRange, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreGraphics";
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
 * @since 11.3
 */
export class CLSActivity extends CLSObject {

	readonly additionalActivityItems: NSArray<CLSActivityItem>;

	readonly duration: number;

	primaryActivityItem: CLSActivityItem | null;

	progress: number;

	readonly started: boolean;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLSActivity.Initializers>);

	addAdditionalActivityItem(activityItem: CLSActivityItem): void;

	addProgressRangeFromStartToEnd(start: number, end: number): void;

	/**
	 * @since 14.5
	 */
	removeAllActivityItems(): void;

	start(): void;

	stop(): void;
}

export namespace CLSActivity {
	/** The initializer token objects CLSActivity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.3
 */
export class CLSActivityItem extends CLSObject {

	readonly identifier: string;

	title: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLSActivityItem.Initializers>);
}

export namespace CLSActivityItem {
	/** The initializer token objects CLSActivityItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.3
 */
export class CLSBinaryItem extends CLSActivityItem {

	value: boolean;

	readonly valueType: CLSBinaryValueType;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; title: string; type: CLSBinaryValueType; });

	constructor(args: interop.Args<{}, CLSBinaryItem.Initializers>);

	initWithIdentifierTitleType(identifier: string, title: string, valueType: CLSBinaryValueType): this;
}

export namespace CLSBinaryItem {
	/** The initializer token objects CLSBinaryItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; title: string; type: CLSBinaryValueType; };
}

/**
 * @since 11.3
 */
export const enum CLSBinaryValueType {

	TrueFalse = 0,

	PassFail = 1,

	YesNo = 2,

	CorrectIncorrect = 3
}

/**
 * @since 11.3
 */
export class CLSContext extends CLSObject {

	readonly active: boolean;

	/**
	 * @since 14
	 */
	assignable: boolean;

	readonly currentActivity: CLSActivity | null;

	/**
	 * @since 13.4
	 */
	customTypeName: string | null;

	displayOrder: number;

	readonly identifier: string;

	/**
	 * @since 13.4
	 */
	readonly identifierPath: NSArray<string>;

	/**
	 * @since 14.5
	 */
	readonly navigationChildContexts: NSArray<CLSContext>;

	readonly parent: CLSContext | null;

	/**
	 * @since 14
	 */
	readonly progressReportingCapabilities: NSSet<CLSProgressReportingCapability>;

	/**
	 * @since 14
	 */
	suggestedAge: NSRange;

	/**
	 * @since 14
	 */
	suggestedCompletionTime: NSRange;

	/**
	 * @since 13.4
	 */
	summary: string | null;

	/**
	 * @since 13.4
	 */
	thumbnail: any | null;

	title: string;

	topic: string | null;

	readonly type: CLSContextType;

	/**
	 * @since 11.4
	 */
	universalLinkURL: NSURL | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: CLSContextType; identifier: string; title: string; });

	constructor(args: interop.Args<{}, CLSContext.Initializers>);

	addChildContext(child: CLSContext): void;

	/**
	 * @since 14.5
	 */
	addNavigationChildContext(child: CLSContext): void;

	/**
	 * @since 14
	 */
	addProgressReportingCapabilities(capabilities: NSSet<CLSProgressReportingCapability>): void;

	becomeActive(): void;

	createNewActivity(): CLSActivity;

	descendantMatchingIdentifierPathCompletion(identifierPath: NSArray<string> | string[], completion: (p1: CLSContext | null, p2: NSError | null) => void): void;

	initWithTypeIdentifierTitle(type: CLSContextType, identifier: string, title: string): this;

	removeFromParent(): void;

	/**
	 * @since 14.5
	 */
	removeNavigationChildContext(child: CLSContext): void;

	/**
	 * @since 14
	 */
	resetProgressReportingCapabilities(): void;

	resignActive(): void;

	/**
	 * @since 14
	 */
	setType(type: CLSContextType): void;
}

export namespace CLSContext {
	/** The initializer token objects CLSContext answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { type: CLSContextType; identifier: string; title: string; };
}

/**
 * @since 12.2
 */
export interface CLSContextProvider {

	updateDescendantsOfContextCompletion(context: CLSContext, completion: (p1: NSError | null) => void): void;
}
export var CLSContextProvider: {

	prototype: CLSContextProvider;
};

/**
 * @since 11.3
 */
export var CLSContextTopicArtsAndMusic: string;

/**
 * @since 11.3
 */
export var CLSContextTopicComputerScienceAndEngineering: string;

/**
 * @since 11.3
 */
export var CLSContextTopicHealthAndFitness: string;

/**
 * @since 11.3
 */
export var CLSContextTopicLiteracyAndWriting: string;

/**
 * @since 11.3
 */
export var CLSContextTopicMath: string;

/**
 * @since 11.3
 */
export var CLSContextTopicScience: string;

/**
 * @since 11.3
 */
export var CLSContextTopicSocialScience: string;

/**
 * @since 11.3
 */
export var CLSContextTopicWorldLanguage: string;

/**
 * @since 11.3
 */
export const enum CLSContextType {

	None = 0,

	App = 1,

	Chapter = 2,

	Section = 3,

	Level = 4,

	Page = 5,

	Task = 6,

	Challenge = 7,

	Quiz = 8,

	Exercise = 9,

	Lesson = 10,

	Book = 11,

	Game = 12,

	Document = 13,

	Audio = 14,

	Video = 15,

	Course = 16,

	Custom = 17
}

/**
 * @since 11.3
 */
export class CLSDataStore extends NSObject {

	readonly activeContext: CLSContext | null;

	delegate: CLSDataStoreDelegate | null;

	readonly mainAppContext: CLSContext;

	readonly runningActivity: CLSActivity | null;

	static readonly shared: CLSDataStore;

	/**
	 * @since 26.4
	 */
	checkIsAssignedDocumentCompletion(documentURL: NSURL, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 12.2
	 */
	completeAllAssignedActivitiesMatching(contextPath: NSArray<string> | string[]): void;

	contextsMatchingIdentifierPathCompletion(identifierPath: NSArray<string> | string[], completion: (p1: NSArray<CLSContext>, p2: NSError | null) => void): void;

	contextsMatchingPredicateCompletion(predicate: NSPredicate, completion: (p1: NSArray<CLSContext>, p2: NSError | null) => void): void;

	/**
	 * @since 14.5
	 */
	fetchActivityForURLCompletion(url: NSURL, completion: (p1: CLSActivity | null, p2: NSError | null) => void): void;

	removeContext(context: CLSContext): void;

	saveWithCompletion(completion: (p1: NSError | null) => void | null): void;
}

export namespace CLSDataStore {
	/** The initializer token objects CLSDataStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.3
 */
export interface CLSDataStoreDelegate extends NSObjectProtocol {

	createContextForIdentifierParentContextParentIdentifierPath(identifier: string, parentContext: CLSContext, parentIdentifierPath: NSArray<string> | string[]): CLSContext | null;
}
export var CLSDataStoreDelegate: {

	prototype: CLSDataStoreDelegate;
};

/**
 * @since 11.3
 */
export const enum CLSErrorCode {

	None = 0,

	ClassKitUnavailable = 1,

	InvalidArgument = 2,

	InvalidModification = 3,

	AuthorizationDenied = 4,

	DatabaseInaccessible = 5,

	Limits = 6,

	InvalidCreate = 7,

	InvalidUpdate = 8,

	PartialFailure = 9,

	InvalidAccountCredentials = 10
}

/**
 * @since 11.3
 */
export var CLSErrorCodeDomain: string;

/**
 * @since 11.3
 */
export var CLSErrorObjectKey: string;

/**
 * @since 15.0
 */
export var CLSErrorSuccessfulObjectsKey: string;

/**
 * @since 11.3
 */
export var CLSErrorUnderlyingErrorsKey: string;

/**
 * @since 11.3
 */
export class CLSObject extends NSObject implements NSSecureCoding {

	readonly dateCreated: Date;

	readonly dateLastModified: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLSObject.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLSObject {
	/** The initializer token objects CLSObject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathDateCreated: string;

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathIdentifier: string;

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathParent: string;

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathTitle: string;

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathTopic: string;

/**
 * @since 11.3
 */
export var CLSPredicateKeyPathUniversalLinkURL: string;

/**
 * @since 14
 */
export class CLSProgressReportingCapability extends CLSObject {

	readonly details: string | null;

	readonly kind: CLSProgressReportingCapabilityKind;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { kind: CLSProgressReportingCapabilityKind; details: string | null; });

	constructor(args: interop.Args<{}, CLSProgressReportingCapability.Initializers>);

	initWithKindDetails(kind: CLSProgressReportingCapabilityKind, details: string | null): this;
}

export namespace CLSProgressReportingCapability {
	/** The initializer token objects CLSProgressReportingCapability answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { kind: CLSProgressReportingCapabilityKind; details: string | null; };
}

/**
 * @since 14
 */
export const enum CLSProgressReportingCapabilityKind {

	Duration = 0,

	Percent = 1,

	Binary = 2,

	Quantity = 3,

	Score = 4
}

/**
 * @since 11.3
 */
export class CLSQuantityItem extends CLSActivityItem {

	quantity: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; title: string; });

	constructor(args: interop.Args<{}, CLSQuantityItem.Initializers>);

	initWithIdentifierTitle(identifier: string, title: string): this;
}

export namespace CLSQuantityItem {
	/** The initializer token objects CLSQuantityItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; title: string; };
}

/**
 * @since 11.3
 */
export class CLSScoreItem extends CLSActivityItem {

	maxScore: number;

	score: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; title: string; score: number; maxScore: number; });

	constructor(args: interop.Args<{}, CLSScoreItem.Initializers>);

	initWithIdentifierTitleScoreMaxScore(identifier: string, title: string, score: number, maxScore: number): this;
}

export namespace CLSScoreItem {
	/** The initializer token objects CLSScoreItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; title: string; score: number; maxScore: number; };
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSUserActivity {

	/**
	 * @since 11.3
	 */
	readonly contextIdentifierPath: NSArray<string> | null;

	/**
	 * @since 11.3
	 */
	readonly isClassKitDeepLink: boolean;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ClassKit": typeof import("ns:native/ios/ClassKit");
	}
}

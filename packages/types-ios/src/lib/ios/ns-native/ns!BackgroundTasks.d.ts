/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/BackgroundTasks" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCopying, NSError, NSProgress, NSProgressReporting } from "ns:native/ios/Foundation";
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
 * @since 13.0
 */
export class BGAppRefreshTask extends BGTask {
}

export namespace BGAppRefreshTask {
	/** The initializer token objects BGAppRefreshTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class BGAppRefreshTaskRequest extends BGTaskRequest {

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, BGAppRefreshTaskRequest.Initializers>);

	initWithIdentifier(identifier: string): this;
}

export namespace BGAppRefreshTaskRequest {
	/** The initializer token objects BGAppRefreshTaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; };
}

/**
 * @since 26.0
 */
export class BGContinuedProcessingTask extends BGTask implements NSProgressReporting {

	readonly subtitle: string;

	readonly title: string;

	readonly progress: NSProgress; // inherited from NSProgressReporting

	updateTitleSubtitle(title: string, subtitle: string): void;
}

export namespace BGContinuedProcessingTask {
	/** The initializer token objects BGContinuedProcessingTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class BGContinuedProcessingTaskRequest extends BGTaskRequest {

	requiredResources: BGContinuedProcessingTaskRequestResources;

	strategy: BGContinuedProcessingTaskRequestSubmissionStrategy;

	subtitle: string;

	title: string;

	constructor(o: { identifier: string; title: string; subtitle: string; });

	constructor(args: interop.Args<{}, BGContinuedProcessingTaskRequest.Initializers>);

	initWithIdentifierTitleSubtitle(identifier: string, title: string, subtitle: string): this;
}

export namespace BGContinuedProcessingTaskRequest {
	/** The initializer token objects BGContinuedProcessingTaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; title: string; subtitle: string; };
}

/**
 * @since 26.0
 */
export const enum BGContinuedProcessingTaskRequestResources {

	Default = 0,

	GPU = 1
}

/**
 * @since 26.0
 */
export const enum BGContinuedProcessingTaskRequestSubmissionStrategy {

	Fail = 0,

	Queue = 1
}

/**
 * @since 17.0
 */
export class BGHealthResearchTask extends BGProcessingTask {
}

export namespace BGHealthResearchTask {
	/** The initializer token objects BGHealthResearchTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class BGHealthResearchTaskRequest extends BGProcessingTaskRequest {

	protectionTypeOfRequiredData: string;

	constructor(o: { identifier: string; }); // inherited from BGProcessingTaskRequest

	constructor(args: interop.Args<{}, BGHealthResearchTaskRequest.Initializers>);
}

export namespace BGHealthResearchTaskRequest {
	/** The initializer token objects BGHealthResearchTaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; };
}

/**
 * @since 13.0
 */
export class BGProcessingTask extends BGTask {
}

export namespace BGProcessingTask {
	/** The initializer token objects BGProcessingTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class BGProcessingTaskRequest extends BGTaskRequest {

	requiresExternalPower: boolean;

	requiresNetworkConnectivity: boolean;

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, BGProcessingTaskRequest.Initializers>);

	initWithIdentifier(identifier: string): this;
}

export namespace BGProcessingTaskRequest {
	/** The initializer token objects BGProcessingTaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; };
}

/**
 * @since 13.0
 */
export class BGTask extends NSObject {

	expirationHandler: () => void | null;

	readonly identifier: string;

	setTaskCompletedWithSuccess(success: boolean): void;
}

export namespace BGTask {
	/** The initializer token objects BGTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class BGTaskRequest extends NSObject implements NSCopying {

	earliestBeginDate: Date | null;

	readonly identifier: string;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace BGTaskRequest {
	/** The initializer token objects BGTaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class BGTaskScheduler extends NSObject {

	static readonly sharedScheduler: BGTaskScheduler;

	/**
	 * @since 26.0
	 */
	static readonly supportedResources: BGContinuedProcessingTaskRequestResources;

	cancelAllTaskRequests(): void;

	cancelTaskRequestWithIdentifier(identifier: string): void;

	getPendingTaskRequestsWithCompletionHandler(completionHandler: (p1: NSArray<BGTaskRequest>) => void): void;

	registerForTaskWithIdentifierUsingQueueLaunchHandler(identifier: string, queue: NSObject & OS_dispatch_queue | null, launchHandler: (p1: BGTask) => void): boolean;

	/**
	 * @since 27.0
	 */
	submitTaskRequestCompletionHandler(taskRequest: BGTaskRequest, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 13.0
	 * @deprecated 27.0
	 */
	submitTaskRequestError(taskRequest: BGTaskRequest, error?: interop.Reference<NSError>): boolean;
}

export namespace BGTaskScheduler {
	/** The initializer token objects BGTaskScheduler answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum BGTaskSchedulerErrorCode {

	Unavailable = 1,

	TooManyPendingTaskRequests = 2,

	NotPermitted = 3,

	ImmediateRunIneligible = 4
}

/**
 * @since 13.0
 */
export var BGTaskSchedulerErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/BackgroundTasks": typeof import("ns:native/ios/BackgroundTasks");
	}
}

/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/GameSave" {
import type * as interop from "ns:interop";
import { NSArray, NSError, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIWindow } from "ns:native/ios/UIKit";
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

export const enum GSSyncState {

	Ready = 0,

	Offline = 1,

	Local = 2,

	Syncing = 3,

	Conflicted = 4,

	Error = 5,

	Closed = 6
}

export class GSSyncedDirectory extends NSObject {

	static openDirectoryForContainerIdentifier(containerIdentifier: string | null): GSSyncedDirectory;

	readonly directoryState: GSSyncedDirectoryState;

	close(): void;

	finishSyncingCompletionHandler(statusDisplay: UIWindow, completion: () => void): void;

	finishSyncingWithCompletionHandler(completion: () => void): void;

	resolveConflictsWithVersion(version: GSSyncedDirectoryVersion): void;

	triggerPendingUploadWithCompletionHandler(completion: (p1: boolean) => void): void;
}

export namespace GSSyncedDirectory {
	/** The initializer token objects GSSyncedDirectory answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export class GSSyncedDirectoryState extends NSObject {

	readonly conflictedVersions: NSArray<GSSyncedDirectoryVersion> | null;

	readonly error: NSError | null;

	readonly state: GSSyncState;

	readonly url: NSURL | null;
}

export namespace GSSyncedDirectoryState {
	/** The initializer token objects GSSyncedDirectoryState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export class GSSyncedDirectoryVersion extends NSObject {

	readonly isLocal: boolean;

	readonly localizedNameOfSavingComputer: string;

	readonly modifiedDate: Date;

	readonly url: NSURL;
}

export namespace GSSyncedDirectoryVersion {
	/** The initializer token objects GSSyncedDirectoryVersion answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export var GameSaveVersionNumber: number;

export var GameSaveVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/GameSave": typeof import("ns:native/ios/GameSave");
	}
}

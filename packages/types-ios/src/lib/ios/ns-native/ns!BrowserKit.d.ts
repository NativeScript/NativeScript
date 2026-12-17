/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/BrowserKit" {
import type * as interop from "ns:interop";
import { NSCoder, NSError, NSSecureCoding, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIWindowScene } from "ns:native/ios/UIKit";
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
 * @since 18.4
 */
export class BEAvailability extends NSObject {

	static isEligibleForContextCompletionHandler(context: BEEligibilityContext, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BEAvailability.Initializers>);
}

export namespace BEAvailability {
	/** The initializer token objects BEAvailability answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export class BEBrowserContentFilter extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BEBrowserContentFilter.Initializers>);

	evaluateURLCompletionHandler(url: NSURL, completionHandler: (p1: boolean) => void): void;
}

export namespace BEBrowserContentFilter {
	/** The initializer token objects BEBrowserContentFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.4
 */
export class BEBrowserData extends NSObject implements NSSecureCoding {

	readonly sourceApplicationBundleIdentifier: string | null;

	readonly sourceApplicationLocalizedName: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; });

	constructor(args: interop.Args<{}, BEBrowserData.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSourceApplicationBundleIdentifierSourceApplicationLocalizedName(sourceApplicationBundleIdentifier: string | null, sourceApplicationLocalizedName: string | null): this;
}

export namespace BEBrowserData {
	/** The initializer token objects BEBrowserData answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; };
}

/**
 * @since 26.4
 */
export class BEBrowserDataBookmark extends BEBrowserData {

	readonly identifier: string;

	readonly isFolder: boolean;

	readonly parentIdentifier: string | null;

	readonly title: string;

	readonly url: NSURL | null;

	constructor(o: { asFolder: boolean; title: string; identifier: string; url: NSURL | null; parentIdentifier: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; }); // inherited from BEBrowserData

	constructor(args: interop.Args<{}, BEBrowserDataBookmark.Initializers>);

	initAsFolderTitleIdentifierUrlParentIdentifier(isFolder: boolean, title: string, identifier: string, url: NSURL | null, parentIdentifier: string | null): this;
}

export namespace BEBrowserDataBookmark {
	/** The initializer token objects BEBrowserDataBookmark answers to, for [interop.initializer.args]. */
	type Initializers = { asFolder: boolean; title: string; identifier: string; url: NSURL | null; parentIdentifier: string | null; } | { coder: NSCoder; } | { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; };
}

/**
 * @since 26.4
 */
export const enum BEBrowserDataExchangeError {

	DataExchangeErrorUnknown = 0,

	DataExchangeErrorExport = 1,

	DataExchangeErrorImport = 2
}

export var BEBrowserDataExchangeErrorDomain: string;

/**
 * @since 26.4
 */
export var BEBrowserDataExchangeExportActivity: string;

/**
 * @since 26.4
 */
export var BEBrowserDataExchangeExportToken: string;

/**
 * @since 26.4
 */
export var BEBrowserDataExchangeImportActivity: string;

/**
 * @since 26.4
 */
export var BEBrowserDataExchangeImportToken: string;

/**
 * @since 26.4
 */
export class BEBrowserDataExportManager extends NSObject {

	constructor(o: { scene: UIWindowScene; });

	constructor(args: interop.Args<{}, BEBrowserDataExportManager.Initializers>);

	exportBrowserDataCompletionHandler(browserData: BEBrowserData, completionHandler: (p1: NSError | null) => void): void;

	exportFinishedWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	initWithScene(scene: UIWindowScene): this;

	requestExportForMetadataTokenCompletionHandler(metadata: BEExportMetadata, token: NSUUID | null, completionHandler: (p1: BEExportOptions | null, p2: NSError | null) => void): void;
}

export namespace BEBrowserDataExportManager {
	/** The initializer token objects BEBrowserDataExportManager answers to, for [interop.initializer.args]. */
	type Initializers = { scene: UIWindowScene; };
}

/**
 * @since 26.4
 */
export class BEBrowserDataExtension extends BEBrowserData {

	readonly developerName: string;

	readonly displayName: string;

	readonly identifier: string;

	readonly storeIdentifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { displayName: string; developerName: string; identifier: string; storeIdentifier: string; });

	constructor(o: { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; }); // inherited from BEBrowserData

	constructor(args: interop.Args<{}, BEBrowserDataExtension.Initializers>);

	initWithDisplayNameDeveloperNameIdentifierStoreIdentifier(displayName: string, developerName: string, identifier: string, storeIdentifier: string): this;
}

export namespace BEBrowserDataExtension {
	/** The initializer token objects BEBrowserDataExtension answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { displayName: string; developerName: string; identifier: string; storeIdentifier: string; } | { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; };
}

/**
 * @since 26.4
 */
export class BEBrowserDataHistoryVisit extends BEBrowserData {

	readonly dateOfLastVisit: Date;

	readonly httpGet: boolean;

	readonly loadedSuccessfully: boolean;

	readonly redirectDestinationDateOfVisit: Date | null;

	readonly redirectDestinationURL: NSURL | null;

	readonly redirectSourceDateOfVisit: Date | null;

	readonly redirectSourceURL: NSURL | null;

	readonly title: string | null;

	readonly url: NSURL;

	readonly visitCount: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; }); // inherited from BEBrowserData

	constructor(o: { URL: NSURL; dateOfLastVisit: Date; title: string | null; loadedSuccessfully: boolean; httpGet: boolean; redirectSourceURL: NSURL | null; redirectSourceDateOfVisit: Date | null; redirectDestinationURL: NSURL | null; redirectDestinationDateOfVisit: Date | null; visitCount: number; });

	constructor(args: interop.Args<{}, BEBrowserDataHistoryVisit.Initializers>);

	initWithURLDateOfLastVisitTitleLoadedSuccessfullyHttpGetRedirectSourceURLRedirectSourceDateOfVisitRedirectDestinationURLRedirectDestinationDateOfVisitVisitCount(url: NSURL, dateOfLastVisit: Date, title: string | null, loadedSuccessfully: boolean, httpGet: boolean, redirectSourceURL: NSURL | null, redirectSourceDateOfVisit: Date | null, redirectDestinationURL: NSURL | null, redirectDestinationDateOfVisit: Date | null, visitCount: number): this;
}

export namespace BEBrowserDataHistoryVisit {
	/** The initializer token objects BEBrowserDataHistoryVisit answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; } | { URL: NSURL; dateOfLastVisit: Date; title: string | null; loadedSuccessfully: boolean; httpGet: boolean; redirectSourceURL: NSURL | null; redirectSourceDateOfVisit: Date | null; redirectDestinationURL: NSURL | null; redirectDestinationDateOfVisit: Date | null; visitCount: number; };
}

/**
 * @since 26.4
 */
export class BEBrowserDataImportManager extends NSObject {

	constructor(); // inherited from NSObject

	constructor(o: { scene: UIWindowScene | null; });

	constructor(args: interop.Args<{}, BEBrowserDataImportManager.Initializers>);

	importBrowserDataWithTokenImportBlock(token: NSUUID, importBlock: (p1: BEBrowserData | null, p2: boolean, p3: NSError | null) => void): void;

	initWithScene(scene: UIWindowScene | null): this;

	requestImportForMetadataCompletionHandler(metadata: BEImportMetadata, completionHandler: (p1: BEImportOptions | null, p2: NSError | null) => void): void;
}

export namespace BEBrowserDataImportManager {
	/** The initializer token objects BEBrowserDataImportManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { scene: UIWindowScene | null; };
}

/**
 * @since 26.4
 */
export class BEBrowserDataReadingListItem extends BEBrowserData {

	readonly dateOfLastVisit: Date | null;

	readonly title: string;

	readonly url: NSURL;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; }); // inherited from BEBrowserData

	constructor(o: { title: string; url: NSURL; dateOfLastVisit: Date | null; });

	constructor(args: interop.Args<{}, BEBrowserDataReadingListItem.Initializers>);

	initWithTitleUrlDateOfLastVisit(title: string, url: NSURL, dateOfLastVisit: Date | null): this;
}

export namespace BEBrowserDataReadingListItem {
	/** The initializer token objects BEBrowserDataReadingListItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { sourceApplicationBundleIdentifier: string | null; sourceApplicationLocalizedName: string | null; } | { title: string; url: NSURL; dateOfLastVisit: Date | null; };
}

/**
 * @since 18.4
 */
export const enum BEEligibilityContext {

	WebBrowser = 0
}

/**
 * @since 26.4
 */
export const enum BEExportDataTypes {

	None = 0,

	Bookmarks = 1,

	ReadingList = 2,

	History = 4,

	Extensions = 8
}

/**
 * @since 26.4
 */
export class BEExportMetadata extends NSObject implements NSSecureCoding {

	readonly bookmarksCount: number;

	readonly extensionsCount: number;

	readonly historyCount: number;

	readonly readingListCount: number;

	readonly supportExportToFiles: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { supportForExportToFiles: boolean; bookmarksCount: number; readingListCount: number; historyCount: number; extensionsCount: number; });

	constructor(args: interop.Args<{}, BEExportMetadata.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSupportForExportToFilesBookmarksCountReadingListCountHistoryCountExtensionsCount(supportExportToFiles: boolean, bookmarksCount: number, readingListCount: number, historyCount: number, extensionsCount: number): this;
}

export namespace BEExportMetadata {
	/** The initializer token objects BEExportMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { supportForExportToFiles: boolean; bookmarksCount: number; readingListCount: number; historyCount: number; extensionsCount: number; };
}

/**
 * @since 26.4
 */
export class BEExportOptions extends NSObject implements NSSecureCoding {

	readonly dataTypes: BEExportDataTypes;

	readonly exportToFiles: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { exportToFiles: boolean; dataTypes: BEExportDataTypes; });

	constructor(args: interop.Args<{}, BEExportOptions.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithExportToFilesDataTypes(exportToFiles: boolean, dataTypes: BEExportDataTypes): this;
}

export namespace BEExportOptions {
	/** The initializer token objects BEExportOptions answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { exportToFiles: boolean; dataTypes: BEExportDataTypes; };
}

/**
 * @since 26.4
 */
export class BEImportMetadata extends NSObject implements NSSecureCoding {

	readonly supportImportFromFiles: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { supportForImportFromFiles: boolean; });

	constructor(args: interop.Args<{}, BEImportMetadata.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSupportForImportFromFiles(supportImportFromFiles: boolean): this;
}

export namespace BEImportMetadata {
	/** The initializer token objects BEImportMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { supportForImportFromFiles: boolean; };
}

/**
 * @since 26.4
 */
export class BEImportOptions extends NSObject implements NSSecureCoding {

	readonly importFromFiles: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { importFromFiles: boolean; });

	constructor(args: interop.Args<{}, BEImportOptions.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithImportFromFiles(importFromFiles: boolean): this;
}

export namespace BEImportOptions {
	/** The initializer token objects BEImportOptions answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { importFromFiles: boolean; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/BrowserKit": typeof import("ns:native/ios/BrowserKit");
	}
}

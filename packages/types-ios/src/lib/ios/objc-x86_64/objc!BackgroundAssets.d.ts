
/**
 * @since 16.1
 */
declare class BAAppExtensionInfo extends NSObject implements NSSecureCoding {

	static alloc(): BAAppExtensionInfo; // inherited from NSObject

	static new(): BAAppExtensionInfo; // inherited from NSObject

	readonly restrictedDownloadSizeRemaining: number | null;

	/**
	 * @since 16.4
	 */
	readonly restrictedEssentialDownloadSizeRemaining: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

/**
 * @since 26
 */
declare class BAAssetPack extends NSObject {

	static alloc(): BAAssetPack; // inherited from NSObject

	static new(): BAAssetPack; // inherited from NSObject

	readonly downloadSize: number;

	readonly identifier: string;

	/**
	 * @since 27
	 */
	readonly language: string | null;

	readonly userInfo: NSData | null;

	readonly version: number;

	download(): BADownload;

	downloadForContentRequest(contentRequest: BAContentRequest): BADownload;
}

/**
 * @since 26
 */
declare var BAAssetPackIdentifierErrorKey: string;

/**
 * @since 26
 */
declare class BAAssetPackManager extends NSObject {

	static alloc(): BAAssetPackManager; // inherited from NSObject

	static new(): BAAssetPackManager; // inherited from NSObject

	delegate: BAManagedAssetPackDownloadDelegate | null;

	/**
	 * @since 27
	 */
	resolvedLanguage: string | null;

	static readonly sharedManager: BAAssetPackManager;

	/**
	 * @since 27
	 */
	URLForPathAsLocalizedForLanguageError(path: string, languageIdentifier: string, error?: interop.Reference<NSError>): NSURL | null;

	URLForPathError(path: string, error?: interop.Reference<NSError>): NSURL | null;

	/**
	 * @since 26.4
	 */
	assetPackIsAvailableLocallyWithIdentifier(assetPackIdentifier: string): boolean;

	checkForUpdatesWithCompletionHandler(completionHandler: (p1: NSSet<string> | null, p2: NSSet<string> | null, p3: NSError | null) => void | null): void;

	/**
	 * @since 27
	 */
	contentsAtPathAsLocalizedForLanguageOptionsError(path: string, languageIdentifier: string, options: NSDataReadingOptions, error?: interop.Reference<NSError>): NSData | null;

	contentsAtPathSearchingInAssetPackWithIdentifierOptionsError(path: string, assetPackIdentifier: string | null, options: NSDataReadingOptions, error?: interop.Reference<NSError>): NSData | null;

	ensureLocalAvailabilityOfAssetPackCompletionHandler(assetPack: BAAssetPack, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 26.4
	 */
	ensureLocalAvailabilityOfAssetPackRequireLatestVersionCompletionHandler(assetPack: BAAssetPack, shouldUpdate: boolean, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 27
	 */
	ensureLocalAvailabilityOfAssetPacksCompletionHandler(assetPacks: NSSet<BAAssetPack>, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 27
	 */
	ensureLocalAvailabilityOfAssetPacksRequireLatestVersionsCompletionHandler(assetPacks: NSSet<BAAssetPack>, shouldUpdate: boolean, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 27
	 */
	fileDescriptorForPathAsLocalizedForLanguageError(path: string, languageIdentifier: string, error?: interop.Reference<NSError>): number;

	fileDescriptorForPathSearchingInAssetPackWithIdentifierError(path: string, assetPackIdentifier: string | null, error?: interop.Reference<NSError>): number;

	/**
	 * @since 26
	 * @deprecated 27
	 */
	getAllAssetPacksWithCompletionHandler(completionHandler: (p1: NSSet<BAAssetPack> | null, p2: NSError | null) => void): void;

	/**
	 * @since 26
	 * @deprecated 27
	 */
	getAssetPackWithIdentifierCompletionHandler(assetPackIdentifier: string, completionHandler: (p1: BAAssetPack | null, p2: NSError | null) => void): void;

	/**
	 * @since 27.2
	 */
	getLocalSizeOfAssetPackWithIdentifierCalculationMethodCompletionHandler(assetPackIdentifier: string, calculationMethod: BASizeCalculationMethod, completionHandler: (p1: number, p2: NSError | null) => void): void;

	/**
	 * @since 26.4
	 */
	getLocalStatusOfAssetPackWithIdentifierCompletionHandler(assetPackIdentifier: string, completionHandler: (p1: BAAssetPackStatus) => void): void;

	/**
	 * @since 27
	 */
	getLocallyAvailableLanguagesWithCompletionHandler(completionHandler: (p1: NSArray<string>) => void): void;

	/**
	 * @since 27
	 */
	getManifestWithCompletionHandler(completionHandler: (p1: BAAssetPackManifest | null, p2: NSError | null) => void): void;

	/**
	 * @since 26
	 * @deprecated 26.4
	 */
	getStatusOfAssetPackWithIdentifierCompletionHandler(assetPackIdentifier: string, completionHandler: (p1: BAAssetPackStatus, p2: NSError | null) => void): void;

	/**
	 * @since 26.4
	 */
	getStatusRelativeToAssetPackCompletionHandler(assetPack: BAAssetPack, completionHandler: (p1: BAAssetPackStatus, p2: NSError | null) => void): void;

	/**
	 * @since 27.2
	 */
	localVersionOfAssetPackWithIdentifierError(assetPackIdentifier: string, error?: interop.Reference<NSError>): number;

	/**
	 * @since 27
	 */
	reconcilePreferredLanguagesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	removeAssetPackWithIdentifierCompletionHandler(assetPackIdentifier: string, completionHandler: (p1: NSError | null) => void | null): void;
}

/**
 * @since 26
 */
declare class BAAssetPackManifest extends NSObject {

	static alloc(): BAAssetPackManifest; // inherited from NSObject

	static new(): BAAssetPackManifest; // inherited from NSObject

	readonly assetPacks: NSSet<BAAssetPack>;

	/**
	 * @since 27
	 */
	readonly availableLanguages: NSArray<string>;

	/**
	 * @since 27
	 */
	readonly localizedAssetPacks: NSSet<BAAssetPack>;

	/**
	 * @since 27
	 */
	readonly primaryLanguage: string | null;

	/**
	 * @since 27
	 */
	readonly resolvedLanguage: string | null;

	constructor(o: { fromData: NSData; applicationGroupIdentifier: string; });

	constructor(o: { contentsOfURL: NSURL; applicationGroupIdentifier: string; });

	allDownloads(): NSSet<BADownload>;

	allDownloadsForContentRequest(contentRequest: BAContentRequest): NSSet<BADownload>;

	/**
	 * @since 27
	 */
	assetPackWithIdentifier(assetPackIdentifier: string): BAAssetPack | null;

	initFromDataApplicationGroupIdentifierError(data: NSData, applicationGroupIdentifier: string, error?: interop.Reference<NSError>): this;

	initWithContentsOfURLApplicationGroupIdentifierError(URL: NSURL, applicationGroupIdentifier: string, error?: interop.Reference<NSError>): this;

	/**
	 * @since 27
	 */
	localizedAssetPacksForLanguage(languageIdentifier: string): NSSet<BAAssetPack>;
}

/**
 * @since 26
 */
declare const enum BAAssetPackStatus {

	DownloadAvailable = 1,

	UpdateAvailable = 2,

	UpToDate = 4,

	OutOfDate = 8,

	Obsolete = 16,

	Downloading = 32,

	Downloaded = 64
}

/**
 * @since 16.1
 */
declare const enum BAContentRequest {

	Install = 1,

	Update = 2,

	Periodic = 3,

	LanguageChange = 4
}

/**
 * @since 16.1
 */
declare class BADownload extends NSObject implements NSCoding, NSCopying, NSSecureCoding {

	static alloc(): BADownload; // inherited from NSObject

	static new(): BADownload; // inherited from NSObject

	/**
	 * @since 16.1
	 */
	readonly identifier: string;

	/**
	 * @since 16.4
	 */
	readonly isEssential: boolean;

	/**
	 * @since 16.1
	 */
	readonly priority: number;

	/**
	 * @since 16.1
	 */
	readonly state: BADownloadState;

	/**
	 * @since 16.1
	 */
	readonly uniqueIdentifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 16.4
	 */
	copyAsNonEssential(): this;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

/**
 * @since 16.1
 */
declare class BADownloadManager extends NSObject {

	static alloc(): BADownloadManager; // inherited from NSObject

	static new(): BADownloadManager; // inherited from NSObject

	/**
	 * @since 16.1
	 */
	delegate: BADownloadManagerDelegate | null;

	/**
	 * @since 16.1
	 */
	static readonly sharedManager: BADownloadManager;

	/**
	 * @since 16.1
	 */
	cancelDownloadError(download: BADownload, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 16.4
	 */
	fetchCurrentDownloads(error?: interop.Reference<NSError>): NSArray<BADownload> | null;

	/**
	 * @since 16.1
	 */
	fetchCurrentDownloadsWithCompletionHandler(completionHandler: (p1: NSArray<BADownload>, p2: NSError | null) => void): void;

	/**
	 * @since 16.1
	 */
	performWithExclusiveControl(performHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.1
	 */
	performWithExclusiveControlBeforeDatePerformHandler(date: Date, performHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.1
	 */
	scheduleDownloadError(download: BADownload, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 16.1
	 */
	startForegroundDownloadError(download: BADownload, error?: interop.Reference<NSError>): boolean;
}

/**
 * @since 16.1
 */
interface BADownloadManagerDelegate extends NSObjectProtocol {

	downloadDidBegin?(download: BADownload): void;

	downloadDidPause?(download: BADownload): void;

	downloadDidReceiveChallengeCompletionHandler?(download: BADownload, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;

	downloadDidWriteBytesTotalBytesWrittenTotalBytesExpectedToWrite?(download: BADownload, bytesWritten: number, totalBytesWritten: number, totalExpectedBytes: number): void;

	downloadFailedWithError?(download: BADownload, error: NSError): void;

	downloadFinishedWithFileURL?(download: BADownload, fileURL: NSURL): void;
}
declare var BADownloadManagerDelegate: {

	prototype: BADownloadManagerDelegate;
};

declare const enum BADownloadState {

	Failed = -1,

	Created = 0,

	Waiting = 1,

	Downloading = 2,

	Finished = 3
}

/**
 * @since 16.1
 */
interface BADownloaderExtension extends NSObjectProtocol {

	backgroundDownloadDidReceiveChallengeCompletionHandler?(download: BADownload, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;

	backgroundDownloadFailedWithError?(download: BADownload, error: NSError): void;

	backgroundDownloadFinishedWithFileURL?(download: BADownload, fileURL: NSURL): void;

	downloadsForRequestManifestURLExtensionInfo?(contentRequest: BAContentRequest, manifestURL: NSURL, extensionInfo: BAAppExtensionInfo): NSSet<BADownload>;

	/**
	 * @since 16.1
	 * @deprecated 16.4
	 */
	extensionWillTerminate?(): void;
}
declare var BADownloaderExtension: {

	prototype: BADownloaderExtension;
};

/**
 * @since 16.1
 */
declare var BADownloaderPriorityDefault: number;

/**
 * @since 16.1
 */
declare var BADownloaderPriorityMax: number;

/**
 * @since 16.1
 */
declare var BADownloaderPriorityMin: number;

/**
 * @since 17.0
 */
declare const enum BAErrorCode {

	DownloadInvalid = 0,

	CallFromExtensionNotAllowed = 50,

	CallFromInactiveProcessNotAllowed = 51,

	CallerConnectionNotAccepted = 55,

	CallerConnectionInvalid = 56,

	DownloadAlreadyScheduled = 100,

	DownloadNotScheduled = 101,

	DownloadFailedToStart = 102,

	DownloadAlreadyFailed = 103,

	DownloadEssentialDownloadNotPermitted = 109,

	DownloadBackgroundActivityProhibited = 111,

	DownloadWouldExceedAllowance = 112,

	DownloadDoesNotExist = 113,

	SessionDownloadDisallowedByDomain = 202,

	SessionDownloadDisallowedByAllowance = 203,

	SessionDownloadAllowanceExceeded = 204,

	SessionDownloadNotPermittedBeforeAppLaunch = 206
}

/**
 * @since 17.0
 */
declare var BAErrorDomain: string;

/**
 * @since 27
 */
declare var BAFailuresErrorKey: string;

/**
 * @since 26
 */
interface BAManagedAssetPackDownloadDelegate extends NSObjectProtocol {

	downloadOfAssetPackBegan?(assetPack: BAAssetPack): void;

	downloadOfAssetPackFailedWithError?(assetPack: BAAssetPack, error: NSError): void;

	downloadOfAssetPackFinished?(assetPack: BAAssetPack): void;

	downloadOfAssetPackHasProgress?(assetPack: BAAssetPack, progress: NSProgress): void;

	downloadOfAssetPackPaused?(assetPack: BAAssetPack): void;
}
declare var BAManagedAssetPackDownloadDelegate: {

	prototype: BAManagedAssetPackDownloadDelegate;
};

/**
 * @since 26
 */
interface BAManagedDownloaderExtension extends BADownloaderExtension {

	shouldDownloadAssetPack?(assetPack: BAAssetPack): boolean;
}
declare var BAManagedDownloaderExtension: {

	prototype: BAManagedDownloaderExtension;
};

/**
 * @since 26
 */
declare const enum BAManagedErrorCode {

	AssetPackNotFound = 0,

	FileNotFound = 1,

	LocalAvailabilityFailure = 2
}

/**
 * @since 26
 */
declare var BAManagedErrorDomain: string;

/**
 * @since 27.2
 */
declare const enum BASizeCalculationMethod {

	Logical = 0,

	Allocated = 1
}

/**
 * @since 27
 */
declare var BASuccessesErrorKey: string;

/**
 * @since 16.1
 */
declare class BAURLDownload extends BADownload implements NSCopying {

	static alloc(): BAURLDownload; // inherited from NSObject

	static new(): BAURLDownload; // inherited from NSObject

	/**
	 * @since 16.1
	 * @deprecated 16.4
	 */
	constructor(o: { identifier: string; request: NSURLRequest; applicationGroupIdentifier: string; });

	/**
	 * @since 16.1
	 * @deprecated 16.4
	 */
	constructor(o: { identifier: string; request: NSURLRequest; applicationGroupIdentifier: string; priority: number; });

	/**
	 * @since 16.4
	 */
	constructor(o: { identifier: string; request: NSURLRequest; essential: boolean; fileSize: number; applicationGroupIdentifier: string; priority: number; });

	/**
	 * @since 16.4
	 */
	constructor(o: { identifier: string; request: NSURLRequest; fileSize: number; applicationGroupIdentifier: string; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 16.1
	 * @deprecated 16.4
	 */
	initWithIdentifierRequestApplicationGroupIdentifier(identifier: string, request: NSURLRequest, applicationGroupIdentifier: string): this;

	/**
	 * @since 16.1
	 * @deprecated 16.4
	 */
	initWithIdentifierRequestApplicationGroupIdentifierPriority(identifier: string, request: NSURLRequest, applicationGroupIdentifier: string, priority: number): this;

	/**
	 * @since 16.4
	 */
	initWithIdentifierRequestEssentialFileSizeApplicationGroupIdentifierPriority(identifier: string, request: NSURLRequest, essential: boolean, fileSize: number, applicationGroupIdentifier: string, priority: number): this;

	/**
	 * @since 16.4
	 */
	initWithIdentifierRequestFileSizeApplicationGroupIdentifier(identifier: string, request: NSURLRequest, fileSize: number, applicationGroupIdentifier: string): this;
}

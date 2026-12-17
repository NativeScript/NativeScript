/// <reference path="./ns!BackgroundAssets.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var BAAppExtensionInfo: typeof import("ns:native/ios/BackgroundAssets").BAAppExtensionInfo;
type BAAppExtensionInfo = import("ns:native/ios/BackgroundAssets").BAAppExtensionInfo;
declare namespace BAAppExtensionInfo { type Initializers = import("ns:native/ios/BackgroundAssets").BAAppExtensionInfo.Initializers; }
declare var BAAssetPack: typeof import("ns:native/ios/BackgroundAssets").BAAssetPack;
type BAAssetPack = import("ns:native/ios/BackgroundAssets").BAAssetPack;
declare namespace BAAssetPack { type Initializers = import("ns:native/ios/BackgroundAssets").BAAssetPack.Initializers; }
declare var BAAssetPackIdentifierErrorKey: typeof import("ns:native/ios/BackgroundAssets").BAAssetPackIdentifierErrorKey;
declare var BAAssetPackManager: typeof import("ns:native/ios/BackgroundAssets").BAAssetPackManager;
type BAAssetPackManager = import("ns:native/ios/BackgroundAssets").BAAssetPackManager;
declare namespace BAAssetPackManager { type Initializers = import("ns:native/ios/BackgroundAssets").BAAssetPackManager.Initializers; }
declare var BAAssetPackManifest: typeof import("ns:native/ios/BackgroundAssets").BAAssetPackManifest;
type BAAssetPackManifest = import("ns:native/ios/BackgroundAssets").BAAssetPackManifest;
declare namespace BAAssetPackManifest { type Initializers = import("ns:native/ios/BackgroundAssets").BAAssetPackManifest.Initializers; }
declare var BAAssetPackStatus: typeof import("ns:native/ios/BackgroundAssets").BAAssetPackStatus;
type BAAssetPackStatus = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus;
declare namespace BAAssetPackStatus { type DownloadAvailable = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.DownloadAvailable; type UpdateAvailable = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.UpdateAvailable; type UpToDate = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.UpToDate; type OutOfDate = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.OutOfDate; type Obsolete = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.Obsolete; type Downloading = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.Downloading; type Downloaded = import("ns:native/ios/BackgroundAssets").BAAssetPackStatus.Downloaded; }
declare var BAContentRequest: typeof import("ns:native/ios/BackgroundAssets").BAContentRequest;
type BAContentRequest = import("ns:native/ios/BackgroundAssets").BAContentRequest;
declare namespace BAContentRequest { type Install = import("ns:native/ios/BackgroundAssets").BAContentRequest.Install; type Update = import("ns:native/ios/BackgroundAssets").BAContentRequest.Update; type Periodic = import("ns:native/ios/BackgroundAssets").BAContentRequest.Periodic; type LanguageChange = import("ns:native/ios/BackgroundAssets").BAContentRequest.LanguageChange; }
declare var BADownload: typeof import("ns:native/ios/BackgroundAssets").BADownload;
type BADownload = import("ns:native/ios/BackgroundAssets").BADownload;
declare namespace BADownload { type Initializers = import("ns:native/ios/BackgroundAssets").BADownload.Initializers; }
declare var BADownloadManager: typeof import("ns:native/ios/BackgroundAssets").BADownloadManager;
type BADownloadManager = import("ns:native/ios/BackgroundAssets").BADownloadManager;
declare namespace BADownloadManager { type Initializers = import("ns:native/ios/BackgroundAssets").BADownloadManager.Initializers; }
declare var BADownloadManagerDelegate: typeof import("ns:native/ios/BackgroundAssets").BADownloadManagerDelegate;
type BADownloadManagerDelegate = import("ns:native/ios/BackgroundAssets").BADownloadManagerDelegate;
declare var BADownloadState: typeof import("ns:native/ios/BackgroundAssets").BADownloadState;
type BADownloadState = import("ns:native/ios/BackgroundAssets").BADownloadState;
declare namespace BADownloadState { type Failed = import("ns:native/ios/BackgroundAssets").BADownloadState.Failed; type Created = import("ns:native/ios/BackgroundAssets").BADownloadState.Created; type Waiting = import("ns:native/ios/BackgroundAssets").BADownloadState.Waiting; type Downloading = import("ns:native/ios/BackgroundAssets").BADownloadState.Downloading; type Finished = import("ns:native/ios/BackgroundAssets").BADownloadState.Finished; }
declare var BADownloaderExtension: typeof import("ns:native/ios/BackgroundAssets").BADownloaderExtension;
type BADownloaderExtension = import("ns:native/ios/BackgroundAssets").BADownloaderExtension;
declare var BADownloaderPriorityDefault: typeof import("ns:native/ios/BackgroundAssets").BADownloaderPriorityDefault;
declare var BADownloaderPriorityMax: typeof import("ns:native/ios/BackgroundAssets").BADownloaderPriorityMax;
declare var BADownloaderPriorityMin: typeof import("ns:native/ios/BackgroundAssets").BADownloaderPriorityMin;
declare var BAErrorCode: typeof import("ns:native/ios/BackgroundAssets").BAErrorCode;
type BAErrorCode = import("ns:native/ios/BackgroundAssets").BAErrorCode;
declare namespace BAErrorCode { type DownloadInvalid = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadInvalid; type CallFromExtensionNotAllowed = import("ns:native/ios/BackgroundAssets").BAErrorCode.CallFromExtensionNotAllowed; type CallFromInactiveProcessNotAllowed = import("ns:native/ios/BackgroundAssets").BAErrorCode.CallFromInactiveProcessNotAllowed; type CallerConnectionNotAccepted = import("ns:native/ios/BackgroundAssets").BAErrorCode.CallerConnectionNotAccepted; type CallerConnectionInvalid = import("ns:native/ios/BackgroundAssets").BAErrorCode.CallerConnectionInvalid; type DownloadAlreadyScheduled = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadAlreadyScheduled; type DownloadNotScheduled = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadNotScheduled; type DownloadFailedToStart = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadFailedToStart; type DownloadAlreadyFailed = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadAlreadyFailed; type DownloadEssentialDownloadNotPermitted = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadEssentialDownloadNotPermitted; type DownloadBackgroundActivityProhibited = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadBackgroundActivityProhibited; type DownloadWouldExceedAllowance = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadWouldExceedAllowance; type DownloadDoesNotExist = import("ns:native/ios/BackgroundAssets").BAErrorCode.DownloadDoesNotExist; type SessionDownloadDisallowedByDomain = import("ns:native/ios/BackgroundAssets").BAErrorCode.SessionDownloadDisallowedByDomain; type SessionDownloadDisallowedByAllowance = import("ns:native/ios/BackgroundAssets").BAErrorCode.SessionDownloadDisallowedByAllowance; type SessionDownloadAllowanceExceeded = import("ns:native/ios/BackgroundAssets").BAErrorCode.SessionDownloadAllowanceExceeded; type SessionDownloadNotPermittedBeforeAppLaunch = import("ns:native/ios/BackgroundAssets").BAErrorCode.SessionDownloadNotPermittedBeforeAppLaunch; }
declare var BAErrorDomain: typeof import("ns:native/ios/BackgroundAssets").BAErrorDomain;
declare var BAFailuresErrorKey: typeof import("ns:native/ios/BackgroundAssets").BAFailuresErrorKey;
declare var BAManagedAssetPackDownloadDelegate: typeof import("ns:native/ios/BackgroundAssets").BAManagedAssetPackDownloadDelegate;
type BAManagedAssetPackDownloadDelegate = import("ns:native/ios/BackgroundAssets").BAManagedAssetPackDownloadDelegate;
declare var BAManagedDownloaderExtension: typeof import("ns:native/ios/BackgroundAssets").BAManagedDownloaderExtension;
type BAManagedDownloaderExtension = import("ns:native/ios/BackgroundAssets").BAManagedDownloaderExtension;
declare var BAManagedErrorCode: typeof import("ns:native/ios/BackgroundAssets").BAManagedErrorCode;
type BAManagedErrorCode = import("ns:native/ios/BackgroundAssets").BAManagedErrorCode;
declare namespace BAManagedErrorCode { type AssetPackNotFound = import("ns:native/ios/BackgroundAssets").BAManagedErrorCode.AssetPackNotFound; type FileNotFound = import("ns:native/ios/BackgroundAssets").BAManagedErrorCode.FileNotFound; type LocalAvailabilityFailure = import("ns:native/ios/BackgroundAssets").BAManagedErrorCode.LocalAvailabilityFailure; }
declare var BAManagedErrorDomain: typeof import("ns:native/ios/BackgroundAssets").BAManagedErrorDomain;
declare var BASizeCalculationMethod: typeof import("ns:native/ios/BackgroundAssets").BASizeCalculationMethod;
type BASizeCalculationMethod = import("ns:native/ios/BackgroundAssets").BASizeCalculationMethod;
declare namespace BASizeCalculationMethod { type Logical = import("ns:native/ios/BackgroundAssets").BASizeCalculationMethod.Logical; type Allocated = import("ns:native/ios/BackgroundAssets").BASizeCalculationMethod.Allocated; }
declare var BASuccessesErrorKey: typeof import("ns:native/ios/BackgroundAssets").BASuccessesErrorKey;
declare var BAURLDownload: typeof import("ns:native/ios/BackgroundAssets").BAURLDownload;
type BAURLDownload = import("ns:native/ios/BackgroundAssets").BAURLDownload;
declare namespace BAURLDownload { type Initializers = import("ns:native/ios/BackgroundAssets").BAURLDownload.Initializers; }

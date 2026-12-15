/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ImageCaptureCore" {
import type * as interop from "ns:interop";
import { NSArray, NSData, NSDictionary, NSError, NSMutableDictionary, NSProgress, NSURL } from "ns:native/ios/Foundation";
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
 * @since 14.0
 */
export var ICAuthorizationStatusAuthorized: string;

/**
 * @since 14.0
 */
export var ICAuthorizationStatusDenied: string;

/**
 * @since 14.0
 */
export var ICAuthorizationStatusNotDetermined: string;

/**
 * @since 14.0
 */
export var ICAuthorizationStatusRestricted: string;

/**
 * @since 13.0
 */
export class ICCameraDevice extends ICDevice {

	/**
	 * @since 13.0
	 */
	readonly accessRestrictedAppleDevice: boolean;

	readonly batteryLevel: number;

	readonly batteryLevelAvailable: boolean;

	/**
	 * @since 13.0
	 */
	readonly contentCatalogPercentCompleted: number;

	/**
	 * @since 13.0
	 */
	readonly contents: NSArray<ICCameraItem> | null;

	/**
	 * @since 13.0
	 */
	readonly ejectable: boolean;

	/**
	 * @since 13.0
	 */
	readonly iCloudPhotosEnabled: boolean;

	/**
	 * @since 13.0
	 */
	readonly locked: boolean;

	/**
	 * @since 13.0
	 */
	readonly mediaFiles: NSArray<ICCameraItem> | null;

	/**
	 * @since 14.0
	 */
	mediaPresentation: ICMediaPresentation;

	/**
	 * @since 13.0
	 */
	ptpEventHandler: (p1: NSData) => void;

	readonly tetheredCaptureEnabled: boolean;

	readonly timeOffset: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICCameraDevice.Initializers>);

	/**
	 * @since 13.0
	 */
	filesOfType(fileUTType: string): NSArray<string> | null;

	/**
	 * @since 13.0
	 */
	requestDeleteFiles(files: NSArray<ICCameraItem> | ICCameraItem[]): void;

	/**
	 * @since 13.0
	 */
	requestDeleteFilesDeleteFailedCompletion(files: NSArray<ICCameraItem> | ICCameraItem[], deleteFailed: (p1: NSDictionary<string, ICCameraItem>) => void, completion: (p1: NSDictionary<string, NSArray<ICCameraItem>>, p2: NSError | null) => void): NSProgress | null;

	/**
	 * @since 13.0
	 */
	requestDownloadFileOptionsDownloadDelegateDidDownloadSelectorContextInfo(file: ICCameraFile, options: NSDictionary<string, any>, downloadDelegate: ICCameraDeviceDownloadDelegate, selector: string, contextInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 15.2
	 */
	requestReadDataFromFileAtOffsetLengthReadDelegateDidReadDataSelectorContextInfo(file: ICCameraFile, offset: number, length: number, readDelegate: any, selector: string, contextInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 13.0
	 */
	requestSendPTPCommandOutDataCompletion(ptpCommand: NSData, ptpData: NSData | null, completion: (p1: NSData, p2: NSData, p3: NSError | null) => void): void;

	/**
	 * @since 15.2
	 */
	requestSendPTPCommandOutDataSendCommandDelegateDidSendCommandSelectorContextInfo(command: NSData, data: NSData | null, sendCommandDelegate: any, selector: string, contextInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;
}

export namespace ICCameraDevice {
	/** The initializer token objects ICCameraDevice answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var ICCameraDeviceCanAcceptPTPCommands: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanDeleteAllFiles: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanDeleteOneFile: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanReceiveFile: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanSyncClock: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanTakePicture: string;

/**
 * @since 13.0
 */
export var ICCameraDeviceCanTakePictureUsingShutterReleaseOnCamera: string;

export interface ICCameraDeviceDelegate extends ICDeviceDelegate {

	cameraDeviceDidAddItem?(camera: ICCameraDevice, item: ICCameraItem): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidAddItems(camera: ICCameraDevice, items: NSArray<ICCameraItem> | ICCameraItem[]): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidChangeCapability(camera: ICCameraDevice): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidCompleteDeleteFilesWithError?(camera: ICCameraDevice, error: NSError | null): void;

	cameraDeviceDidEnableAccessRestriction(device: ICDevice): void;

	cameraDeviceDidReceiveMetadataForItem?(camera: ICCameraDevice, item: ICCameraItem): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidReceiveMetadataForItemError(camera: ICCameraDevice, metadata: NSDictionary<any, any> | null, item: ICCameraItem, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidReceivePTPEvent(camera: ICCameraDevice, eventData: NSData): void;

	cameraDeviceDidReceiveThumbnailForItem?(camera: ICCameraDevice, item: ICCameraItem): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidReceiveThumbnailForItemError(camera: ICCameraDevice, thumbnail: any | null, item: ICCameraItem, error: NSError | null): void;

	cameraDeviceDidRemoveAccessRestriction(device: ICDevice): void;

	cameraDeviceDidRemoveItem?(camera: ICCameraDevice, item: ICCameraItem): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidRemoveItems(camera: ICCameraDevice, items: NSArray<ICCameraItem> | ICCameraItem[]): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceDidRenameItems(camera: ICCameraDevice, items: NSArray<ICCameraItem> | ICCameraItem[]): void;

	/**
	 * @since 13.0
	 */
	cameraDeviceShouldGetMetadataOfItem?(cameraDevice: ICCameraDevice, item: ICCameraItem): boolean;

	/**
	 * @since 13.0
	 */
	cameraDeviceShouldGetThumbnailOfItem?(cameraDevice: ICCameraDevice, item: ICCameraItem): boolean;

	/**
	 * @since 13.0
	 */
	deviceDidBecomeReadyWithCompleteContentCatalog(device: ICCameraDevice): void;
}
export var ICCameraDeviceDelegate: {

	prototype: ICCameraDeviceDelegate;
};

export interface ICCameraDeviceDownloadDelegate extends NSObjectProtocol {

	didDownloadFileErrorOptionsContextInfo?(file: ICCameraFile, error: NSError | null, options: NSDictionary<string, any>, contextInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 13.0
	 */
	didReceiveDownloadProgressForFileDownloadedBytesMaxBytes?(file: ICCameraFile, downloadedBytes: number, maxBytes: number): void;
}
export var ICCameraDeviceDownloadDelegate: {

	prototype: ICCameraDeviceDownloadDelegate;
};

/**
 * @since 14.0
 */
export var ICCameraDeviceSupportsHEIF: string;

/**
 * @since 13.0
 */
export class ICCameraFile extends ICCameraItem {

	static fingerprintForFileAtURL(url: NSURL): string | null;

	/**
	 * @since 13.0
	 */
	readonly burstFavorite: boolean;

	/**
	 * @since 13.0
	 */
	readonly burstPicked: boolean;

	/**
	 * @since 13.0
	 */
	readonly burstUUID: string | null;

	/**
	 * @since 13.0
	 */
	readonly createdFilename: string | null;

	/**
	 * @since 13.0
	 */
	readonly duration: number;

	/**
	 * @since 13.0
	 */
	readonly exifCreationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly exifModificationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly fileCreationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly fileModificationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly fileSize: number;

	readonly fingerprint: string | null;

	/**
	 * @since 13.0
	 */
	readonly firstPicked: boolean;

	/**
	 * @since 13.0
	 */
	readonly gpsString: string | null;

	/**
	 * @since 13.0
	 */
	readonly groupUUID: string | null;

	/**
	 * @since 13.0
	 */
	readonly height: number;

	/**
	 * @since 13.0
	 */
	readonly highFramerate: boolean;

	/**
	 * @since 13.0
	 */
	orientation: ICEXIFOrientationType;

	/**
	 * @since 13.0
	 */
	readonly originalFilename: string | null;

	/**
	 * @since 13.0
	 */
	readonly originatingAssetID: string | null;

	/**
	 * @since 13.0
	 */
	readonly pairedRawImage: ICCameraFile | null;

	/**
	 * @since 13.0
	 */
	readonly relatedUUID: string | null;

	/**
	 * @since 13.0
	 */
	readonly sidecarFiles: NSArray<ICCameraItem> | null;

	/**
	 * @since 13.0
	 */
	readonly timeLapse: boolean;

	/**
	 * @since 13.0
	 */
	readonly width: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICCameraFile.Initializers>);

	/**
	 * @since 13.0
	 */
	requestDownloadWithOptionsCompletion(options: NSDictionary<string, any> | null, completion: (p1: string | null, p2: NSError | null) => void): NSProgress | null;

	/**
	 * @since 18.0
	 */
	requestFingerprintWithCompletion(completion: (p1: string | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	requestMetadataDictionaryWithOptionsCompletion(options: NSDictionary<string, any> | null, completion: (p1: NSDictionary<any, any> | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	requestReadDataAtOffsetLengthCompletion(offset: number, length: number, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 17.0
	 */
	requestSecurityScopedURLWithCompletion(completion: (p1: NSURL | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	requestThumbnailDataWithOptionsCompletion(options: NSDictionary<string, any> | null, completion: (p1: NSData | null, p2: NSError | null) => void): void;
}

export namespace ICCameraFile {
	/** The initializer token objects ICCameraFile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ICCameraFolder extends ICCameraItem {

	/**
	 * @since 13.0
	 */
	readonly contents: NSArray<ICCameraItem> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICCameraFolder.Initializers>);
}

export namespace ICCameraFolder {
	/** The initializer token objects ICCameraFolder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ICCameraItem extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly UTI: string | null;

	/**
	 * @since 13.0
	 */
	readonly addedAfterContentCatalogCompleted: boolean;

	/**
	 * @since 13.0
	 */
	readonly creationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly device: ICCameraDevice | null;

	/**
	 * @since 13.0
	 */
	readonly inTemporaryStore: boolean;

	readonly largeThumbnailIfAvailable: any | null;

	/**
	 * @since 13.0
	 */
	readonly locked: boolean;

	/**
	 * @since 13.0
	 */
	readonly metadata: NSDictionary<any, any> | null;

	readonly metadataIfAvailable: NSDictionary<string, any> | null;

	/**
	 * @since 13.0
	 */
	readonly modificationDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly name: string | null;

	/**
	 * @since 13.0
	 */
	readonly parentFolder: ICCameraFolder | null;

	/**
	 * @since 13.0
	 */
	readonly ptpObjectHandle: number;

	/**
	 * @since 13.0
	 */
	readonly raw: boolean;

	/**
	 * @since 13.0
	 */
	readonly thumbnail: any | null;

	readonly thumbnailIfAvailable: any | null;

	/**
	 * @since 13.0
	 */
	readonly userData: NSMutableDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICCameraItem.Initializers>);

	/**
	 * @since 13.0
	 */
	flushMetadataCache(): void;

	/**
	 * @since 13.0
	 */
	flushThumbnailCache(): void;

	/**
	 * @since 13.0
	 */
	requestMetadata(): void;

	/**
	 * @since 13.0
	 */
	requestThumbnail(): void;
}

export namespace ICCameraItem {
	/** The initializer token objects ICCameraItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var ICDeleteAfterSuccessfulDownload: string;

/**
 * @since 13.0
 */
export var ICDeleteCanceled: string;

/**
 * @since 13.0
 */
export var ICDeleteErrorCanceled: string;

/**
 * @since 13.0
 */
export var ICDeleteErrorDeviceMissing: string;

/**
 * @since 13.0
 */
export var ICDeleteErrorFileMissing: string;

/**
 * @since 13.0
 */
export var ICDeleteErrorReadOnly: string;

/**
 * @since 13.0
 */
export var ICDeleteFailed: string;

/**
 * @since 13.0
 */
export var ICDeleteSuccessful: string;

/**
 * @since 13.0
 */
export class ICDevice extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly UUIDString: string | null;

	/**
	 * @since 13.0
	 */
	readonly capabilities: NSArray<string>;

	/**
	 * @since 13.0
	 */
	delegate: ICDeviceDelegate | null;

	/**
	 * @since 13.0
	 */
	readonly hasOpenSession: boolean;

	/**
	 * @since 13.0
	 */
	readonly icon: any | null;

	/**
	 * @since 13.0
	 */
	readonly name: string | null;

	/**
	 * @since 13.0
	 */
	readonly productKind: string | null;

	/**
	 * @since 15.2
	 */
	readonly systemSymbolName: string | null;

	/**
	 * @since 13.0
	 */
	readonly transportType: string | null;

	/**
	 * @since 13.0
	 */
	readonly type: ICDeviceType;

	/**
	 * @since 13.0
	 */
	readonly usbLocationID: number;

	/**
	 * @since 13.0
	 */
	readonly usbProductID: number;

	/**
	 * @since 13.0
	 */
	readonly usbVendorID: number;

	/**
	 * @since 13.0
	 */
	readonly userData: NSMutableDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICDevice.Initializers>);

	/**
	 * @since 13.0
	 */
	requestCloseSession(): void;

	/**
	 * @since 13.0
	 */
	requestCloseSessionWithOptionsCompletion(options: NSDictionary<string, any> | null, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	requestEject(): void;

	/**
	 * @since 13.0
	 */
	requestEjectWithCompletion(completion: (p1: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	requestOpenSession(): void;

	/**
	 * @since 13.0
	 */
	requestOpenSessionWithOptionsCompletion(options: NSDictionary<string, any> | null, completion: (p1: NSError | null) => void): void;
}

export namespace ICDevice {
	/** The initializer token objects ICDevice answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ICDeviceBrowser extends NSObject {

	/**
	 * @since 15.2
	 */
	browsedDeviceTypeMask: ICDeviceTypeMask;

	readonly browsing: boolean;

	/**
	 * @since 14.0
	 */
	readonly contentsAuthorizationStatus: string;

	/**
	 * @since 14.0
	 */
	readonly controlAuthorizationStatus: string;

	delegate: ICDeviceBrowserDelegate | null;

	/**
	 * @since 13.0
	 */
	readonly devices: NSArray<ICDevice> | null;

	/**
	 * @since 14.0
	 */
	readonly suspended: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ICDeviceBrowser.Initializers>);

	/**
	 * @since 14.0
	 */
	requestContentsAuthorizationWithCompletion(completion: (p1: string) => void): void;

	/**
	 * @since 14.0
	 */
	requestControlAuthorizationWithCompletion(completion: (p1: string) => void): void;

	/**
	 * @since 15.0
	 */
	resetContentsAuthorizationWithCompletion(completion: (p1: string) => void): void;

	/**
	 * @since 15.0
	 */
	resetControlAuthorizationWithCompletion(completion: (p1: string) => void): void;

	/**
	 * @since 13.0
	 */
	start(): void;

	/**
	 * @since 13.0
	 */
	stop(): void;
}

export namespace ICDeviceBrowser {
	/** The initializer token objects ICDeviceBrowser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface ICDeviceBrowserDelegate extends NSObjectProtocol {

	/**
	 * @since 13.0
	 */
	deviceBrowserDeviceDidChangeName?(browser: ICDeviceBrowser, device: ICDevice): void;

	deviceBrowserDeviceDidChangeSharingState?(browser: ICDeviceBrowser, device: ICDevice): void;

	/**
	 * @since 13.0
	 */
	deviceBrowserDidAddDeviceMoreComing(browser: ICDeviceBrowser, device: ICDevice, moreComing: boolean): void;

	/**
	 * @since 14.0
	 */
	deviceBrowserDidCancelSuspendOperations?(browser: ICDeviceBrowser): void;

	/**
	 * @since 13.0
	 */
	deviceBrowserDidRemoveDeviceMoreGoing(browser: ICDeviceBrowser, device: ICDevice, moreGoing: boolean): void;

	/**
	 * @since 14.0
	 */
	deviceBrowserDidResumeOperations?(browser: ICDeviceBrowser): void;

	/**
	 * @since 14.0
	 */
	deviceBrowserDidSuspendOperations?(browser: ICDeviceBrowser): void;

	/**
	 * @since 14.0
	 */
	deviceBrowserWillSuspendOperations?(browser: ICDeviceBrowser): void;
}
export var ICDeviceBrowserDelegate: {

	prototype: ICDeviceBrowserDelegate;
};

/**
 * @since 13.0
 */
export var ICDeviceCanEjectOrDisconnect: string;

export interface ICDeviceDelegate extends NSObjectProtocol {

	/**
	 * @since 13.0
	 */
	deviceDidBecomeReady?(device: ICDevice): void;

	/**
	 * @since 13.0
	 */
	deviceDidCloseSessionWithError(device: ICDevice, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	deviceDidEjectWithError?(device: ICDevice, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	deviceDidEncounterError?(device: ICDevice, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	deviceDidOpenSessionWithError(device: ICDevice, error: NSError | null): void;

	/**
	 * @since 13.0
	 */
	deviceDidReceiveStatusInformation?(device: ICDevice, status: NSDictionary<string, any>): void;

	/**
	 * @since 13.0
	 */
	didRemoveDevice(device: ICDevice): void;
}
export var ICDeviceDelegate: {

	prototype: ICDeviceDelegate;
};

/**
 * @since 16.0
 */
export var ICDeviceLocationDescriptionBluetooth: string;

/**
 * @since 16.0
 */
export var ICDeviceLocationDescriptionFireWire: string;

/**
 * @since 16.0
 */
export var ICDeviceLocationDescriptionMassStorage: string;

/**
 * @since 16.0
 */
export var ICDeviceLocationDescriptionUSB: string;

/**
 * @since 16.0
 */
export const enum ICDeviceLocationType {

	Local = 256,

	Shared = 512,

	Bonjour = 1024,

	Bluetooth = 2048
}

/**
 * @since 15.2
 */
export const enum ICDeviceLocationTypeMask {

	Local = 256,

	Shared = 512,

	Bonjour = 1024,

	Bluetooth = 2048,

	Remote = 65024
}

/**
 * @since 13.0
 */
export const enum ICDeviceType {

	Camera = 1,

	Scanner = 2
}

/**
 * @since 15.2
 */
export const enum ICDeviceTypeMask {

	Camera = 1,

	Scanner = 2
}

/**
 * @since 13.0
 */
export var ICDownloadSidecarFiles: string;

/**
 * @since 13.0
 */
export var ICDownloadsDirectoryURL: string;

export const enum ICEXIFOrientationType {

	Orientation1 = 1,

	Orientation2 = 2,

	Orientation3 = 3,

	Orientation4 = 4,

	Orientation5 = 5,

	Orientation6 = 6,

	Orientation7 = 7,

	Orientation8 = 8
}

/**
 * @since 13.0
 */
export var ICEnumerationChronologicalOrder: string;

/**
 * @since 13.0
 */
export var ICErrorDomain: string;

/**
 * @since 13.0
 */
export var ICImageSourceShouldCache: string;

/**
 * @since 13.0
 */
export var ICImageSourceThumbnailMaxPixelSize: string;

export const enum ICLegacyReturnCode {

	CommunicationErr = -9900,

	DeviceNotFoundErr = -9901,

	DeviceNotOpenErr = -9902,

	FileCorruptedErr = -9903,

	IOPendingErr = -9904,

	InvalidObjectErr = -9905,

	InvalidPropertyErr = -9906,

	IndexOutOfRangeErr = -9907,

	PropertyTypeNotFoundErr = -9908,

	CannotYieldDevice = -9909,

	DataTypeNotFoundErr = -9910,

	DeviceMemoryAllocationErr = -9911,

	DeviceInternalErr = -9912,

	DeviceInvalidParamErr = -9913,

	DeviceAlreadyOpenErr = -9914,

	DeviceLocationIDNotFoundErr = -9915,

	DeviceGUIDNotFoundErr = -9916,

	DeviceIOServicePathNotFoundErr = -9917,

	DeviceUnsupportedErr = -9918,

	FrameworkInternalErr = -9919,

	ExtensionInternalErr = -9920,

	InvalidSessionErr = -9921
}

/**
 * @since 14.0
 */
export const enum ICMediaPresentation {

	ConvertedAssets = 1,

	OriginalAssets = 2
}

/**
 * @since 13.0
 */
export var ICOverwrite: string;

export const enum ICReturnCode {

	Success = 0,

	InvalidParam = -9922,

	CommunicationTimedOut = -9923,

	ScanOperationCanceled = -9924,

	ScannerInUseByLocalUser = -9925,

	ScannerInUseByRemoteUser = -9926,

	DeviceFailedToOpenSession = -9927,

	DeviceFailedToCloseSession = -9928,

	ScannerFailedToSelectFunctionalUnit = -9929,

	ScannerFailedToCompleteOverviewScan = -9930,

	ScannerFailedToCompleteScan = -9931,

	ReceivedUnsolicitedScannerStatusInfo = -9932,

	ReceivedUnsolicitedScannerErrorInfo = -9933,

	DownloadFailed = -9934,

	UploadFailed = -9935,

	FailedToCompletePassThroughCommand = -9936,

	DownloadCanceled = -9937,

	FailedToEnabeTethering = -9938,

	FailedToDisabeTethering = -9939,

	FailedToCompleteSendMessageRequest = -9940,

	DeleteFilesFailed = -9941,

	DeleteFilesCanceled = -9942,

	DeviceIsPasscodeLocked = -9943,

	DeviceFailedToTakePicture = -9944,

	DeviceSoftwareNotInstalled = -9945,

	DeviceSoftwareIsBeingInstalled = -9946,

	DeviceSoftwareInstallationCompleted = -9947,

	DeviceSoftwareInstallationCanceled = -9948,

	DeviceSoftwareInstallationFailed = -9949,

	DeviceSoftwareNotAvailable = -9950,

	DeviceCouldNotPair = -9951,

	DeviceCouldNotUnpair = -9952,

	DeviceNeedsCredentials = -9953,

	DeviceIsBusyEnumerating = -9954,

	DeviceCommandGeneralFailure = -9955,

	DeviceFailedToCompleteTransfer = -9956,

	DeviceFailedToSendData = -9957,

	SessionNotOpened = -9958,

	ExFATVolumeInvalid = 21200,

	MultiErrorDictionary = -30000
}

export const enum ICReturnCodeOffset {

	ThumbnailOffset = -21000,

	MetadataOffset = -21050,

	DownloadOffset = -21100,

	DeleteOffset = -21150,

	ExFATOffset = -21200,

	PTPOffset = -21250,

	SystemOffset = -21300,

	DeviceOffset = -21350,

	DeviceConnection = -21400,

	ObjectOffset = -21450
}

export const enum ICReturnConnectionErrorCode {

	DriverExited = -21350,

	ClosedSessionSuddenly = -21349,

	EjectedSuddenly = -21348,

	SessionAlreadyOpen = -21347,

	EjectFailed = -21346,

	FailedToOpen = -21345,

	FailedToOpenDevice = -21344,

	NotAuthorizedToOpenDevice = -21343
}

export const enum ICReturnDownloadErrorCode {

	PathInvalid = -21100,

	FileWritable = -21099
}

export const enum ICReturnMetadataErrorCode {

	NotAvailable = -20150,

	AlreadyFetching = -20149,

	Canceled = -20148,

	Invalid = -20147
}

export const enum ICReturnObjectErrorCode {

	CodeObjectDoesNotExist = -21450,

	CodeObjectDataOffsetInvalid = -21449,

	CodeObjectCouldNotBeRead = -21448,

	CodeObjectDataEmpty = -21447,

	CodeObjectDataRequestTooLarge = -21446
}

export const enum ICReturnPTPDeviceErrorCode {

	FailedToSendCommand = -21250,

	NotAuthorizedToSendCommand = -21249
}

export const enum ICReturnThumbnailErrorCode {

	NotAvailable = -21000,

	AlreadyFetching = -20999,

	Canceled = -20098,

	Invalid = -20097
}

/**
 * @since 13.0
 */
export var ICSaveAsFilename: string;

/**
 * @since 13.0
 */
export var ICSavedAncillaryFiles: string;

/**
 * @since 13.0
 */
export var ICSavedFilename: string;

/**
 * @since 13.0
 */
export var ICStatusNotificationKey: string;

/**
 * @since 10.0
 */
export var ICTransportTypeExFAT: string;

/**
 * @since 13.0
 */
export var ICTransportTypeMassStorage: string;

/**
 * @since 17.0
 */
export var ICTransportTypeProximity: string;

/**
 * @since 13.0
 */
export var ICTransportTypeTCPIP: string;

/**
 * @since 13.0
 */
export var ICTransportTypeUSB: string;

/**
 * @since 14.0
 */
export var ICTruncateAfterSuccessfulDownload: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ImageCaptureCore": typeof import("ns:native/ios/ImageCaptureCore");
	}
}

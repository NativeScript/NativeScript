/// <reference path="./ns!BackgroundAssets.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/StoreKit" {
import type * as interop from "ns:interop";
import { BAManagedDownloaderExtension } from "ns:native/ios/BackgroundAssets";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDecimalNumber, NSDictionary, NSError, NSLocale, NSMutableCopying, NSSet, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIViewController, UIWindowScene } from "ns:native/ios/UIKit";
export * from "ns:native/ios/BackgroundAssets";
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
 * @since 15.4
 */
export const enum SKANError {

	ImpressionMissingRequiredValue = 0,

	Unsupported = 1,

	AdNetworkIdMissing = 2,

	MismatchedSourceAppId = 3,

	ImpressionNotFound = 4,

	InvalidCampaignId = 5,

	InvalidConversionValue = 6,

	InvalidSourceAppId = 7,

	InvalidAdvertisedAppId = 8,

	InvalidVersion = 9,

	Unknown = 10,

	ImpressionTooShort = 11
}

/**
 * @since 15.4
 */
export var SKANErrorDomain: string;

/**
 * @since 14.5
 */
export class SKAdImpression extends NSObject {

	adCampaignIdentifier: number;

	adDescription: string | null;

	adImpressionIdentifier: string;

	adNetworkIdentifier: string;

	adPurchaserName: string | null;

	adType: string | null;

	advertisedAppStoreItemIdentifier: number;

	signature: string;

	sourceAppStoreItemIdentifier: number;

	/**
	 * @since 16.1
	 */
	sourceIdentifier: number;

	timestamp: number;

	version: string;

	constructor(); // inherited from NSObject

	/**
	 * @since 16.0
	 */
	constructor(o: { sourceAppStoreItemIdentifier: number; advertisedAppStoreItemIdentifier: number; adNetworkIdentifier: string; adCampaignIdentifier: number; adImpressionIdentifier: string; timestamp: number; signature: string; version: string; });

	constructor(args: interop.Args<{}, SKAdImpression.Initializers>);

	/**
	 * @since 16.0
	 */
	initWithSourceAppStoreItemIdentifierAdvertisedAppStoreItemIdentifierAdNetworkIdentifierAdCampaignIdentifierAdImpressionIdentifierTimestampSignatureVersion(sourceAppStoreItemIdentifier: number, advertisedAppStoreItemIdentifier: number, adNetworkIdentifier: string, adCampaignIdentifier: number, adImpressionIdentifier: string, timestamp: number, signature: string, version: string): this;
}

export namespace SKAdImpression {
	/** The initializer token objects SKAdImpression answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { sourceAppStoreItemIdentifier: number; advertisedAppStoreItemIdentifier: number; adNetworkIdentifier: string; adCampaignIdentifier: number; adImpressionIdentifier: string; timestamp: number; signature: string; version: string; };
}

/**
 * @since 11.3
 */
export class SKAdNetwork extends NSObject {

	/**
	 * @since 14.5
	 */
	static endImpressionCompletionHandler(impression: SKAdImpression, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.3
	 * @deprecated 15.4
	 */
	static registerAppForAdNetworkAttribution(): void;

	/**
	 * @since 14.5
	 */
	static startImpressionCompletionHandler(impression: SKAdImpression, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 * @deprecated 15.4
	 */
	static updateConversionValue(conversionValue: number): void;

	/**
	 * @since 16.1
	 */
	static updatePostbackConversionValueCoarseValueCompletionHandler(fineValue: number, coarseValue: string, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 16.1
	 */
	static updatePostbackConversionValueCoarseValueLockWindowCompletionHandler(fineValue: number, coarseValue: string, lockWindow: boolean, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 15.4
	 */
	static updatePostbackConversionValueCompletionHandler(conversionValue: number, completion: (p1: NSError | null) => void | null): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKAdNetwork.Initializers>);
}

export namespace SKAdNetwork {
	/** The initializer token objects SKAdNetwork answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.1
 */
export var SKAdNetworkCoarseConversionValueHigh: string;

/**
 * @since 16.1
 */
export var SKAdNetworkCoarseConversionValueLow: string;

/**
 * @since 16.1
 */
export var SKAdNetworkCoarseConversionValueMedium: string;

/**
 * @since 13.0
 */
export class SKArcadeService extends NSObject {

	/**
	 * @since 13.0
	 */
	static arcadeSubscriptionStatusWithNonceResultHandler(nonce: number, resultHandler: (p1: NSData | null, p2: number, p3: NSData | null, p4: number, p5: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	static registerArcadeAppWithRandomFromLibRandomFromLibLengthResultHandler(randomFromLib: NSData, randomFromLibLength: number, resultHandler: (p1: NSData | null, p2: number, p3: NSData | null, p4: number, p5: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	static repairArcadeApp(): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKArcadeService.Initializers>);
}

export namespace SKArcadeService {
	/** The initializer token objects SKArcadeService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.3
 * @deprecated 18.0
 */
export const enum SKCloudServiceAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Restricted = 2,

	Authorized = 3
}

/**
 * @since 9.3
 * @deprecated 18.0
 */
export var SKCloudServiceCapabilitiesDidChangeNotification: string;

/**
 * @since 9.3
 * @deprecated 18.0
 */
export const enum SKCloudServiceCapability {

	None = 0,

	MusicCatalogPlayback = 1,

	MusicCatalogSubscriptionEligible = 2,

	AddToCloudMusicLibrary = 256
}

/**
 * @since 9.3
 * @deprecated 18.0
 */
export class SKCloudServiceController extends NSObject {

	/**
	 * @since 9.3
	 * @deprecated 18.0
	 */
	static authorizationStatus(): SKCloudServiceAuthorizationStatus;

	/**
	 * @since 9.3
	 * @deprecated 18.0
	 */
	static requestAuthorization(completionHandler: (p1: SKCloudServiceAuthorizationStatus) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKCloudServiceController.Initializers>);

	/**
	 * @since 9.3
	 * @deprecated 18.0
	 */
	requestCapabilitiesWithCompletionHandler(completionHandler: (p1: SKCloudServiceCapability, p2: NSError | null) => void): void;

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	requestPersonalizationTokenForClientTokenWithCompletionHandler(clientToken: string, completionHandler: (p1: string | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	requestStorefrontCountryCodeWithCompletionHandler(completionHandler: (p1: string | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.3
	 * @deprecated 18.0
	 */
	requestStorefrontIdentifierWithCompletionHandler(completionHandler: (p1: string | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	requestUserTokenForDeveloperTokenCompletionHandler(developerToken: string, completionHandler: (p1: string | null, p2: NSError | null) => void): void;
}

export namespace SKCloudServiceController {
	/** The initializer token objects SKCloudServiceController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.1
 * @deprecated 18.0
 */
export var SKCloudServiceSetupActionSubscribe: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKCloudServiceSetupMessageIdentifierAddMusic: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKCloudServiceSetupMessageIdentifierConnect: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKCloudServiceSetupMessageIdentifierJoin: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKCloudServiceSetupMessageIdentifierPlayMusic: string;

/**
 * @since 10.1
 * @deprecated 18.0
 */
export var SKCloudServiceSetupOptionsActionKey: string;

/**
 * @since 10.3
 * @deprecated 18.0
 */
export var SKCloudServiceSetupOptionsAffiliateTokenKey: string;

/**
 * @since 10.3
 * @deprecated 18.0
 */
export var SKCloudServiceSetupOptionsCampaignTokenKey: string;

/**
 * @since 10.1
 * @deprecated 18.0
 */
export var SKCloudServiceSetupOptionsITunesItemIdentifierKey: string;

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKCloudServiceSetupOptionsMessageIdentifierKey: string;

/**
 * @since 10.1
 * @deprecated 18.0
 */
export class SKCloudServiceSetupViewController extends UIViewController {

	delegate: SKCloudServiceSetupViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, SKCloudServiceSetupViewController.Initializers>);

	loadWithOptionsCompletionHandler(options: NSDictionary<string, any>, completionHandler: (p1: boolean, p2: NSError | null) => void | null): void;
}

export namespace SKCloudServiceSetupViewController {
	/** The initializer token objects SKCloudServiceSetupViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 10.1
 * @deprecated 18.0
 */
export interface SKCloudServiceSetupViewControllerDelegate extends NSObjectProtocol {

	cloudServiceSetupViewControllerDidDismiss?(cloudServiceSetupViewController: SKCloudServiceSetupViewController): void;
}
export var SKCloudServiceSetupViewControllerDelegate: {

	prototype: SKCloudServiceSetupViewControllerDelegate;
};

/**
 * @since 6.0
 * @deprecated 16.0
 */
export class SKDownload extends NSObject {

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly contentIdentifier: string;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	readonly contentLength: number;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly contentURL: NSURL | null;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly contentVersion: string;

	/**
	 * @since 6.0
	 * @deprecated 12.0
	 */
	readonly downloadState: SKDownloadState;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly error: NSError | null;

	/**
	 * @since 13.0
	 * @deprecated 16.0
	 */
	readonly expectedContentLength: number;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly progress: number;

	/**
	 * @since 12.0
	 * @deprecated 16.0
	 */
	readonly state: SKDownloadState;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly timeRemaining: number;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly transaction: SKPaymentTransaction;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKDownload.Initializers>);
}

export namespace SKDownload {
	/** The initializer token objects SKDownload answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 * @deprecated 16.0
 */
export const enum SKDownloadState {

	Waiting = 0,

	Active = 1,

	Paused = 2,

	Finished = 3,

	Failed = 4,

	Cancelled = 5
}

/**
 * @since 6.0
 * @deprecated 16.0
 */
export var SKDownloadTimeRemainingUnknown: number;

/**
 * @since 26.0
 */
export interface SKDownloaderExtension extends BAManagedDownloaderExtension {
}
export var SKDownloaderExtension: {

	prototype: SKDownloaderExtension;
};

/**
 * @since 3.0
 */
export const enum SKErrorCode {

	Unknown = 0,

	ClientInvalid = 1,

	PaymentCancelled = 2,

	PaymentInvalid = 3,

	PaymentNotAllowed = 4,

	StoreProductNotAvailable = 5,

	CloudServicePermissionDenied = 6,

	CloudServiceNetworkConnectionFailed = 7,

	CloudServiceRevoked = 8,

	PrivacyAcknowledgementRequired = 9,

	UnauthorizedRequestData = 10,

	InvalidOfferIdentifier = 11,

	InvalidSignature = 12,

	MissingOfferParams = 13,

	InvalidOfferPrice = 14,

	OverlayCancelled = 15,

	OverlayInvalidConfiguration = 16,

	OverlayTimeout = 17,

	IneligibleForOffer = 18,

	UnsupportedPlatform = 19,

	OverlayPresentedInBackgroundScene = 20,

	PaymentMethodBindingConfigurationRequired = 21
}

/**
 * @since 3.0
 */
export var SKErrorDomain: string;

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKMutablePayment extends SKPayment {

	static paymentWithProduct(product: SKProduct): SKMutablePayment; // inherited from SKPayment

	/**
	 * @since 7.0
	 * @deprecated 18.0
	 */
	applicationUsername: string | null;

	/**
	 * @since 12.2
	 * @deprecated 18.0
	 */
	paymentDiscount: SKPaymentDiscount | null;

	productIdentifier: string;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	quantity: number;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	requestData: NSData | null;

	/**
	 * @since 8.3
	 * @deprecated 18.0
	 */
	simulatesAskToBuyInSandbox: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKMutablePayment.Initializers>);
}

export namespace SKMutablePayment {
	/** The initializer token objects SKMutablePayment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class SKOverlay extends NSObject {

	/**
	 * @since 14.0
	 */
	static dismissOverlayInScene(scene: UIWindowScene): void;

	readonly configuration: SKOverlayConfiguration;

	delegate: SKOverlayDelegate | null;

	constructor(o: { configuration: SKOverlayConfiguration; });

	constructor(args: interop.Args<{}, SKOverlay.Initializers>);

	initWithConfiguration(configuration: SKOverlayConfiguration): this;

	/**
	 * @since 14.0
	 */
	presentInScene(scene: UIWindowScene): void;
}

export namespace SKOverlay {
	/** The initializer token objects SKOverlay answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: SKOverlayConfiguration; };
}

/**
 * @since 14.0
 */
export class SKOverlayAppClipConfiguration extends SKOverlayConfiguration {

	campaignToken: string | null;

	/**
	 * @since 15.0
	 */
	customProductPageIdentifier: string | null;

	/**
	 * @since 15.0
	 */
	latestReleaseID: string | null;

	position: SKOverlayPosition;

	providerToken: string | null;

	constructor(o: { position: SKOverlayPosition; });

	constructor(args: interop.Args<{}, SKOverlayAppClipConfiguration.Initializers>);

	additionalValueForKey(key: string): any | null;

	initWithPosition(position: SKOverlayPosition): this;

	setAdditionalValueForKey(value: any | null, key: string): void;
}

export namespace SKOverlayAppClipConfiguration {
	/** The initializer token objects SKOverlayAppClipConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { position: SKOverlayPosition; };
}

/**
 * @since 14.0
 */
export class SKOverlayAppConfiguration extends SKOverlayConfiguration {

	appIdentifier: string;

	campaignToken: string | null;

	/**
	 * @since 15.0
	 */
	customProductPageIdentifier: string | null;

	/**
	 * @since 15.0
	 */
	latestReleaseID: string | null;

	position: SKOverlayPosition;

	providerToken: string | null;

	userDismissible: boolean;

	constructor(o: { appIdentifier: string; position: SKOverlayPosition; });

	constructor(args: interop.Args<{}, SKOverlayAppConfiguration.Initializers>);

	additionalValueForKey(key: string): any | null;

	initWithAppIdentifierPosition(appIdentifier: string, position: SKOverlayPosition): this;

	/**
	 * @since 16.0
	 */
	setAdImpression(impression: SKAdImpression): void;

	setAdditionalValueForKey(value: any | null, key: string): void;
}

export namespace SKOverlayAppConfiguration {
	/** The initializer token objects SKOverlayAppConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { appIdentifier: string; position: SKOverlayPosition; };
}

/**
 * @since 14.0
 */
export class SKOverlayConfiguration extends NSObject {
}

export namespace SKOverlayConfiguration {
	/** The initializer token objects SKOverlayConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export interface SKOverlayDelegate extends NSObjectProtocol {

	storeOverlayDidFailToLoadWithError?(overlay: SKOverlay, error: NSError): void;

	storeOverlayDidFinishDismissal?(overlay: SKOverlay, transitionContext: SKOverlayTransitionContext): void;

	storeOverlayDidFinishPresentation?(overlay: SKOverlay, transitionContext: SKOverlayTransitionContext): void;

	storeOverlayWillStartDismissal?(overlay: SKOverlay, transitionContext: SKOverlayTransitionContext): void;

	storeOverlayWillStartPresentation?(overlay: SKOverlay, transitionContext: SKOverlayTransitionContext): void;
}
export var SKOverlayDelegate: {

	prototype: SKOverlayDelegate;
};

/**
 * @since 14.0
 */
export const enum SKOverlayPosition {

	Bottom = 0,

	BottomRaised = 1
}

/**
 * @since 14.0
 */
export class SKOverlayTransitionContext extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly endFrame: CGRect;

	/**
	 * @since 14.0
	 */
	readonly startFrame: CGRect;

	/**
	 * @since 14.0
	 */
	addAnimationBlock(block: () => void): void;
}

export namespace SKOverlayTransitionContext {
	/** The initializer token objects SKOverlayTransitionContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKPayment extends NSObject implements NSCopying, NSMutableCopying {

	static paymentWithProduct(product: SKProduct): SKPayment;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	static paymentWithProductIdentifier(identifier: string): any;

	/**
	 * @since 7.0
	 * @deprecated 18.0
	 */
	readonly applicationUsername: string | null;

	/**
	 * @since 12.2
	 * @deprecated 18.0
	 */
	readonly paymentDiscount: SKPaymentDiscount | null;

	readonly productIdentifier: string;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly quantity: number;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly requestData: NSData | null;

	/**
	 * @since 8.3
	 * @deprecated 18.0
	 */
	readonly simulatesAskToBuyInSandbox: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKPayment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace SKPayment {
	/** The initializer token objects SKPayment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.2
 * @deprecated 18.0
 */
export class SKPaymentDiscount extends NSObject {

	readonly identifier: string;

	readonly keyIdentifier: string;

	readonly nonce: NSUUID;

	readonly signature: string;

	readonly timestamp: number;

	constructor(); // inherited from NSObject

	constructor(o: { identifier: string; keyIdentifier: string; nonce: NSUUID; signature: string; timestamp: number; });

	constructor(args: interop.Args<{}, SKPaymentDiscount.Initializers>);

	initWithIdentifierKeyIdentifierNonceSignatureTimestamp(identifier: string, keyIdentifier: string, nonce: NSUUID, signature: string, timestamp: number): this;
}

export namespace SKPaymentDiscount {
	/** The initializer token objects SKPaymentDiscount answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; keyIdentifier: string; nonce: NSUUID; signature: string; timestamp: number; };
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKPaymentQueue extends NSObject {

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	static canMakePayments(): boolean;

	static defaultQueue(): SKPaymentQueue;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	delegate: SKPaymentQueueDelegate | null;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	readonly storefront: SKStorefront | null;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	readonly transactionObservers: NSArray<SKPaymentTransactionObserver>;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly transactions: NSArray<SKPaymentTransaction>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKPaymentQueue.Initializers>);

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	addPayment(payment: SKPayment): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	addTransactionObserver(observer: SKPaymentTransactionObserver): void;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	cancelDownloads(downloads: NSArray<SKDownload> | SKDownload[]): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	finishTransaction(transaction: SKPaymentTransaction): void;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	pauseDownloads(downloads: NSArray<SKDownload> | SKDownload[]): void;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	presentCodeRedemptionSheet(): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	removeTransactionObserver(observer: SKPaymentTransactionObserver): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	restoreCompletedTransactions(): void;

	/**
	 * @since 7.0
	 * @deprecated 18.0
	 */
	restoreCompletedTransactionsWithApplicationUsername(username: string | null): void;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	resumeDownloads(downloads: NSArray<SKDownload> | SKDownload[]): void;

	/**
	 * @since 13.4
	 * @deprecated 18.0
	 */
	showPriceConsentIfNeeded(): void;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	startDownloads(downloads: NSArray<SKDownload> | SKDownload[]): void;
}

export namespace SKPaymentQueue {
	/** The initializer token objects SKPaymentQueue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 * @deprecated 18.0
 */
export interface SKPaymentQueueDelegate extends NSObjectProtocol {

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	paymentQueueShouldContinueTransactionInStorefront?(paymentQueue: SKPaymentQueue, transaction: SKPaymentTransaction, newStorefront: SKStorefront): boolean;

	/**
	 * @since 13.4
	 * @deprecated 18.0
	 */
	paymentQueueShouldShowPriceConsent?(paymentQueue: SKPaymentQueue): boolean;
}
export var SKPaymentQueueDelegate: {

	prototype: SKPaymentQueueDelegate;
};

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKPaymentTransaction extends NSObject {

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly downloads: NSArray<SKDownload>;

	readonly error: NSError | null;

	readonly originalTransaction: SKPaymentTransaction | null;

	readonly payment: SKPayment;

	readonly transactionDate: Date | null;

	readonly transactionIdentifier: string | null;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	readonly transactionReceipt: NSData | null;

	readonly transactionState: SKPaymentTransactionState;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKPaymentTransaction.Initializers>);
}

export namespace SKPaymentTransaction {
	/** The initializer token objects SKPaymentTransaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export interface SKPaymentTransactionObserver extends NSObjectProtocol {

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	paymentQueueDidChangeStorefront?(queue: SKPaymentQueue): void;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	paymentQueueDidRevokeEntitlementsForProductIdentifiers?(queue: SKPaymentQueue, productIdentifiers: NSArray<string> | string[]): void;

	paymentQueueRemovedTransactions?(queue: SKPaymentQueue, transactions: NSArray<SKPaymentTransaction> | SKPaymentTransaction[]): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	paymentQueueRestoreCompletedTransactionsFailedWithError?(queue: SKPaymentQueue, error: NSError): void;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	paymentQueueRestoreCompletedTransactionsFinished?(queue: SKPaymentQueue): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	paymentQueueShouldAddStorePaymentForProduct?(queue: SKPaymentQueue, payment: SKPayment, product: SKProduct): boolean;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	paymentQueueUpdatedDownloads?(queue: SKPaymentQueue, downloads: NSArray<SKDownload> | SKDownload[]): void;

	paymentQueueUpdatedTransactions(queue: SKPaymentQueue, transactions: NSArray<SKPaymentTransaction> | SKPaymentTransaction[]): void;
}
export var SKPaymentTransactionObserver: {

	prototype: SKPaymentTransactionObserver;
};

/**
 * @since 3.0
 * @deprecated 18.0
 */
export const enum SKPaymentTransactionState {

	Purchasing = 0,

	Purchased = 1,

	Failed = 2,

	Restored = 3,

	Deferred = 4
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKProduct extends NSObject {

	readonly contentVersion: string;

	/**
	 * @since 12.2
	 * @deprecated 18.0
	 */
	readonly discounts: NSArray<SKProductDiscount>;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly downloadContentLengths: NSArray<number>;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly downloadContentVersion: string;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly introductoryPrice: SKProductDiscount | null;

	/**
	 * @since 6.0
	 * @deprecated 16.0
	 */
	readonly isDownloadable: boolean;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	readonly isFamilyShareable: boolean;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly localizedDescription: string;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly localizedTitle: string;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly price: NSDecimalNumber;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly priceLocale: NSLocale;

	/**
	 * @since 3.0
	 * @deprecated 18.0
	 */
	readonly productIdentifier: string;

	/**
	 * @since 12.0
	 * @deprecated 18.0
	 */
	readonly subscriptionGroupIdentifier: string | null;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly subscriptionPeriod: SKProductSubscriptionPeriod | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKProduct.Initializers>);
}

export namespace SKProduct {
	/** The initializer token objects SKProduct answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.2
 * @deprecated 18.0
 */
export class SKProductDiscount extends NSObject {

	/**
	 * @since 12.2
	 * @deprecated 18.0
	 */
	readonly identifier: string | null;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly numberOfPeriods: number;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly paymentMode: SKProductDiscountPaymentMode;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly price: NSDecimalNumber;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly priceLocale: NSLocale;

	/**
	 * @since 11.2
	 * @deprecated 18.0
	 */
	readonly subscriptionPeriod: SKProductSubscriptionPeriod;

	/**
	 * @since 12.2
	 * @deprecated 18.0
	 */
	readonly type: SKProductDiscountType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKProductDiscount.Initializers>);
}

export namespace SKProductDiscount {
	/** The initializer token objects SKProductDiscount answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.2
 * @deprecated 18.0
 */
export const enum SKProductDiscountPaymentMode {

	PayAsYouGo = 0,

	PayUpFront = 1,

	FreeTrial = 2
}

/**
 * @since 12.2
 * @deprecated 18.0
 */
export const enum SKProductDiscountType {

	Introductory = 0,

	Subscription = 1
}

/**
 * @since 11.2
 * @deprecated 18.0
 */
export const enum SKProductPeriodUnit {

	Day = 0,

	Week = 1,

	Month = 2,

	Year = 3
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export class SKProductStorePromotionController extends NSObject {

	static defaultController(): SKProductStorePromotionController;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKProductStorePromotionController.Initializers>);

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	fetchStorePromotionOrderWithCompletionHandler(completionHandler: (p1: NSArray<SKProduct>, p2: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	fetchStorePromotionVisibilityForProductCompletionHandler(product: SKProduct, completionHandler: (p1: SKProductStorePromotionVisibility, p2: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	updateStorePromotionOrderCompletionHandler(promotionOrder: NSArray<SKProduct> | SKProduct[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	updateStorePromotionVisibilityForProductCompletionHandler(promotionVisibility: SKProductStorePromotionVisibility, product: SKProduct, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace SKProductStorePromotionController {
	/** The initializer token objects SKProductStorePromotionController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export const enum SKProductStorePromotionVisibility {

	Default = 0,

	Show = 1,

	Hide = 2
}

/**
 * @since 11.2
 * @deprecated 18.0
 */
export class SKProductSubscriptionPeriod extends NSObject {

	readonly numberOfUnits: number;

	readonly unit: SKProductPeriodUnit;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKProductSubscriptionPeriod.Initializers>);
}

export namespace SKProductSubscriptionPeriod {
	/** The initializer token objects SKProductSubscriptionPeriod answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKProductsRequest extends SKRequest {

	delegate: SKProductsRequestDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { productIdentifiers: NSSet<string>; });

	constructor(args: interop.Args<{}, SKProductsRequest.Initializers>);

	initWithProductIdentifiers(productIdentifiers: NSSet<string>): this;
}

export namespace SKProductsRequest {
	/** The initializer token objects SKProductsRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { productIdentifiers: NSSet<string>; };
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export interface SKProductsRequestDelegate extends SKRequestDelegate {

	productsRequestDidReceiveResponse(request: SKProductsRequest, response: SKProductsResponse): void;
}
export var SKProductsRequestDelegate: {

	prototype: SKProductsRequestDelegate;
};

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKProductsResponse extends NSObject {

	readonly invalidProductIdentifiers: NSArray<string>;

	readonly products: NSArray<SKProduct>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKProductsResponse.Initializers>);
}

export namespace SKProductsResponse {
	/** The initializer token objects SKProductsResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 * @deprecated 18.0
 */
export var SKReceiptPropertyIsExpired: string;

/**
 * @since 7.0
 * @deprecated 18.0
 */
export var SKReceiptPropertyIsRevoked: string;

/**
 * @since 7.0
 * @deprecated 18.0
 */
export var SKReceiptPropertyIsVolumePurchase: string;

/**
 * @since 7.0
 * @deprecated 18.0
 */
export class SKReceiptRefreshRequest extends SKRequest {

	readonly receiptProperties: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { receiptProperties: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, SKReceiptRefreshRequest.Initializers>);

	initWithReceiptProperties(properties: NSDictionary<string, any> | null): this;
}

export namespace SKReceiptRefreshRequest {
	/** The initializer token objects SKReceiptRefreshRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { receiptProperties: NSDictionary<string, any> | null; };
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export class SKRequest extends NSObject {

	delegate: SKRequestDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKRequest.Initializers>);

	cancel(): void;

	start(): void;
}

export namespace SKRequest {
	/** The initializer token objects SKRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 18.0
 */
export interface SKRequestDelegate extends NSObjectProtocol {

	requestDidFailWithError?(request: SKRequest, error: NSError): void;

	requestDidFinish?(request: SKRequest): void;
}
export var SKRequestDelegate: {

	prototype: SKRequestDelegate;
};

/**
 * @since 11.3
 */
export var SKStoreProductParameterAdNetworkAttributionSignature: string;

/**
 * @since 11.3
 */
export var SKStoreProductParameterAdNetworkCampaignIdentifier: string;

/**
 * @since 11.3
 */
export var SKStoreProductParameterAdNetworkIdentifier: string;

/**
 * @since 11.3
 */
export var SKStoreProductParameterAdNetworkNonce: string;

/**
 * @since 14.0
 */
export var SKStoreProductParameterAdNetworkSourceAppStoreIdentifier: string;

/**
 * @since 16.1
 */
export var SKStoreProductParameterAdNetworkSourceIdentifier: string;

/**
 * @since 11.3
 */
export var SKStoreProductParameterAdNetworkTimestamp: string;

/**
 * @since 14.0
 */
export var SKStoreProductParameterAdNetworkVersion: string;

/**
 * @since 9.3
 */
export var SKStoreProductParameterAdvertisingPartnerToken: string;

/**
 * @since 8.0
 */
export var SKStoreProductParameterAffiliateToken: string;

/**
 * @since 8.0
 */
export var SKStoreProductParameterCampaignToken: string;

/**
 * @since 15.0
 */
export var SKStoreProductParameterCustomProductPageIdentifier: string;

/**
 * @since 6.0
 */
export var SKStoreProductParameterITunesItemIdentifier: string;

/**
 * @since 11.0
 */
export var SKStoreProductParameterProductIdentifier: string;

/**
 * @since 8.3
 */
export var SKStoreProductParameterProviderToken: string;

/**
 * @since 6.0
 */
export class SKStoreProductViewController extends UIViewController {

	/**
	 * @since 6.0
	 */
	delegate: SKStoreProductViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, SKStoreProductViewController.Initializers>);

	/**
	 * @since 6.0
	 */
	loadProductWithParametersCompletionBlock(parameters: NSDictionary<string, any>, block: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 16.0
	 */
	loadProductWithParametersImpressionCompletionBlock(parameters: NSDictionary<string, any>, impression: SKAdImpression, block: (p1: boolean, p2: NSError | null) => void | null): void;
}

export namespace SKStoreProductViewController {
	/** The initializer token objects SKStoreProductViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 6.0
 */
export interface SKStoreProductViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 6.0
	 */
	productViewControllerDidFinish?(viewController: SKStoreProductViewController): void;
}
export var SKStoreProductViewControllerDelegate: {

	prototype: SKStoreProductViewControllerDelegate;
};

/**
 * @since 10.3
 * @deprecated 18.0
 */
export class SKStoreReviewController extends NSObject {

	/**
	 * @since 10.3
	 * @deprecated 14.0
	 */
	static requestReview(): void;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	static requestReviewInScene(windowScene: UIWindowScene): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKStoreReviewController.Initializers>);
}

export namespace SKStoreReviewController {
	/** The initializer token objects SKStoreReviewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 * @deprecated 18.0
 */
export class SKStorefront extends NSObject {

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	readonly countryCode: string;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	readonly identifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKStorefront.Initializers>);
}

export namespace SKStorefront {
	/** The initializer token objects SKStorefront answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export var SKStorefrontCountryCodeDidChangeNotification: string;

/**
 * @since 9.3
 * @deprecated 18.0
 */
export var SKStorefrontIdentifierDidChangeNotification: string;

/**
 * @since 7.1
 */
export function SKTerminateForInvalidReceipt(): void;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/StoreKit": typeof import("ns:native/ios/StoreKit");
	}
}

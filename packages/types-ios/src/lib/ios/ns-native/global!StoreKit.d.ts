/// <reference path="./ns!StoreKit.d.ts" />
/// <reference path="./global!BackgroundAssets.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var SKANError: typeof import("ns:native/ios/StoreKit").SKANError;
type SKANError = import("ns:native/ios/StoreKit").SKANError;
declare namespace SKANError { type ImpressionMissingRequiredValue = import("ns:native/ios/StoreKit").SKANError.ImpressionMissingRequiredValue; type Unsupported = import("ns:native/ios/StoreKit").SKANError.Unsupported; type AdNetworkIdMissing = import("ns:native/ios/StoreKit").SKANError.AdNetworkIdMissing; type MismatchedSourceAppId = import("ns:native/ios/StoreKit").SKANError.MismatchedSourceAppId; type ImpressionNotFound = import("ns:native/ios/StoreKit").SKANError.ImpressionNotFound; type InvalidCampaignId = import("ns:native/ios/StoreKit").SKANError.InvalidCampaignId; type InvalidConversionValue = import("ns:native/ios/StoreKit").SKANError.InvalidConversionValue; type InvalidSourceAppId = import("ns:native/ios/StoreKit").SKANError.InvalidSourceAppId; type InvalidAdvertisedAppId = import("ns:native/ios/StoreKit").SKANError.InvalidAdvertisedAppId; type InvalidVersion = import("ns:native/ios/StoreKit").SKANError.InvalidVersion; type Unknown = import("ns:native/ios/StoreKit").SKANError.Unknown; type ImpressionTooShort = import("ns:native/ios/StoreKit").SKANError.ImpressionTooShort; }
declare var SKANErrorDomain: typeof import("ns:native/ios/StoreKit").SKANErrorDomain;
declare var SKAdImpression: typeof import("ns:native/ios/StoreKit").SKAdImpression;
type SKAdImpression = import("ns:native/ios/StoreKit").SKAdImpression;
declare namespace SKAdImpression { type Initializers = import("ns:native/ios/StoreKit").SKAdImpression.Initializers; }
declare var SKAdNetwork: typeof import("ns:native/ios/StoreKit").SKAdNetwork;
type SKAdNetwork = import("ns:native/ios/StoreKit").SKAdNetwork;
declare namespace SKAdNetwork { type Initializers = import("ns:native/ios/StoreKit").SKAdNetwork.Initializers; }
declare var SKAdNetworkCoarseConversionValueHigh: typeof import("ns:native/ios/StoreKit").SKAdNetworkCoarseConversionValueHigh;
declare var SKAdNetworkCoarseConversionValueLow: typeof import("ns:native/ios/StoreKit").SKAdNetworkCoarseConversionValueLow;
declare var SKAdNetworkCoarseConversionValueMedium: typeof import("ns:native/ios/StoreKit").SKAdNetworkCoarseConversionValueMedium;
declare var SKArcadeService: typeof import("ns:native/ios/StoreKit").SKArcadeService;
type SKArcadeService = import("ns:native/ios/StoreKit").SKArcadeService;
declare namespace SKArcadeService { type Initializers = import("ns:native/ios/StoreKit").SKArcadeService.Initializers; }
declare var SKCloudServiceAuthorizationStatus: typeof import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus;
type SKCloudServiceAuthorizationStatus = import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus;
declare namespace SKCloudServiceAuthorizationStatus { type NotDetermined = import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus.NotDetermined; type Denied = import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus.Denied; type Restricted = import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus.Restricted; type Authorized = import("ns:native/ios/StoreKit").SKCloudServiceAuthorizationStatus.Authorized; }
declare var SKCloudServiceCapabilitiesDidChangeNotification: typeof import("ns:native/ios/StoreKit").SKCloudServiceCapabilitiesDidChangeNotification;
declare var SKCloudServiceCapability: typeof import("ns:native/ios/StoreKit").SKCloudServiceCapability;
type SKCloudServiceCapability = import("ns:native/ios/StoreKit").SKCloudServiceCapability;
declare namespace SKCloudServiceCapability { type None = import("ns:native/ios/StoreKit").SKCloudServiceCapability.None; type MusicCatalogPlayback = import("ns:native/ios/StoreKit").SKCloudServiceCapability.MusicCatalogPlayback; type MusicCatalogSubscriptionEligible = import("ns:native/ios/StoreKit").SKCloudServiceCapability.MusicCatalogSubscriptionEligible; type AddToCloudMusicLibrary = import("ns:native/ios/StoreKit").SKCloudServiceCapability.AddToCloudMusicLibrary; }
declare var SKCloudServiceController: typeof import("ns:native/ios/StoreKit").SKCloudServiceController;
type SKCloudServiceController = import("ns:native/ios/StoreKit").SKCloudServiceController;
declare namespace SKCloudServiceController { type Initializers = import("ns:native/ios/StoreKit").SKCloudServiceController.Initializers; }
declare var SKCloudServiceSetupActionSubscribe: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupActionSubscribe;
declare var SKCloudServiceSetupMessageIdentifierAddMusic: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupMessageIdentifierAddMusic;
declare var SKCloudServiceSetupMessageIdentifierConnect: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupMessageIdentifierConnect;
declare var SKCloudServiceSetupMessageIdentifierJoin: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupMessageIdentifierJoin;
declare var SKCloudServiceSetupMessageIdentifierPlayMusic: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupMessageIdentifierPlayMusic;
declare var SKCloudServiceSetupOptionsActionKey: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupOptionsActionKey;
declare var SKCloudServiceSetupOptionsAffiliateTokenKey: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupOptionsAffiliateTokenKey;
declare var SKCloudServiceSetupOptionsCampaignTokenKey: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupOptionsCampaignTokenKey;
declare var SKCloudServiceSetupOptionsITunesItemIdentifierKey: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupOptionsITunesItemIdentifierKey;
declare var SKCloudServiceSetupOptionsMessageIdentifierKey: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupOptionsMessageIdentifierKey;
declare var SKCloudServiceSetupViewController: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupViewController;
type SKCloudServiceSetupViewController = import("ns:native/ios/StoreKit").SKCloudServiceSetupViewController;
declare namespace SKCloudServiceSetupViewController { type Initializers = import("ns:native/ios/StoreKit").SKCloudServiceSetupViewController.Initializers; }
declare var SKCloudServiceSetupViewControllerDelegate: typeof import("ns:native/ios/StoreKit").SKCloudServiceSetupViewControllerDelegate;
type SKCloudServiceSetupViewControllerDelegate = import("ns:native/ios/StoreKit").SKCloudServiceSetupViewControllerDelegate;
declare var SKDownload: typeof import("ns:native/ios/StoreKit").SKDownload;
type SKDownload = import("ns:native/ios/StoreKit").SKDownload;
declare namespace SKDownload { type Initializers = import("ns:native/ios/StoreKit").SKDownload.Initializers; }
declare var SKDownloadState: typeof import("ns:native/ios/StoreKit").SKDownloadState;
type SKDownloadState = import("ns:native/ios/StoreKit").SKDownloadState;
declare namespace SKDownloadState { type Waiting = import("ns:native/ios/StoreKit").SKDownloadState.Waiting; type Active = import("ns:native/ios/StoreKit").SKDownloadState.Active; type Paused = import("ns:native/ios/StoreKit").SKDownloadState.Paused; type Finished = import("ns:native/ios/StoreKit").SKDownloadState.Finished; type Failed = import("ns:native/ios/StoreKit").SKDownloadState.Failed; type Cancelled = import("ns:native/ios/StoreKit").SKDownloadState.Cancelled; }
declare var SKDownloadTimeRemainingUnknown: typeof import("ns:native/ios/StoreKit").SKDownloadTimeRemainingUnknown;
declare var SKDownloaderExtension: typeof import("ns:native/ios/StoreKit").SKDownloaderExtension;
type SKDownloaderExtension = import("ns:native/ios/StoreKit").SKDownloaderExtension;
declare var SKErrorCode: typeof import("ns:native/ios/StoreKit").SKErrorCode;
type SKErrorCode = import("ns:native/ios/StoreKit").SKErrorCode;
declare namespace SKErrorCode { type Unknown = import("ns:native/ios/StoreKit").SKErrorCode.Unknown; type ClientInvalid = import("ns:native/ios/StoreKit").SKErrorCode.ClientInvalid; type PaymentCancelled = import("ns:native/ios/StoreKit").SKErrorCode.PaymentCancelled; type PaymentInvalid = import("ns:native/ios/StoreKit").SKErrorCode.PaymentInvalid; type PaymentNotAllowed = import("ns:native/ios/StoreKit").SKErrorCode.PaymentNotAllowed; type StoreProductNotAvailable = import("ns:native/ios/StoreKit").SKErrorCode.StoreProductNotAvailable; type CloudServicePermissionDenied = import("ns:native/ios/StoreKit").SKErrorCode.CloudServicePermissionDenied; type CloudServiceNetworkConnectionFailed = import("ns:native/ios/StoreKit").SKErrorCode.CloudServiceNetworkConnectionFailed; type CloudServiceRevoked = import("ns:native/ios/StoreKit").SKErrorCode.CloudServiceRevoked; type PrivacyAcknowledgementRequired = import("ns:native/ios/StoreKit").SKErrorCode.PrivacyAcknowledgementRequired; type UnauthorizedRequestData = import("ns:native/ios/StoreKit").SKErrorCode.UnauthorizedRequestData; type InvalidOfferIdentifier = import("ns:native/ios/StoreKit").SKErrorCode.InvalidOfferIdentifier; type InvalidSignature = import("ns:native/ios/StoreKit").SKErrorCode.InvalidSignature; type MissingOfferParams = import("ns:native/ios/StoreKit").SKErrorCode.MissingOfferParams; type InvalidOfferPrice = import("ns:native/ios/StoreKit").SKErrorCode.InvalidOfferPrice; type OverlayCancelled = import("ns:native/ios/StoreKit").SKErrorCode.OverlayCancelled; type OverlayInvalidConfiguration = import("ns:native/ios/StoreKit").SKErrorCode.OverlayInvalidConfiguration; type OverlayTimeout = import("ns:native/ios/StoreKit").SKErrorCode.OverlayTimeout; type IneligibleForOffer = import("ns:native/ios/StoreKit").SKErrorCode.IneligibleForOffer; type UnsupportedPlatform = import("ns:native/ios/StoreKit").SKErrorCode.UnsupportedPlatform; type OverlayPresentedInBackgroundScene = import("ns:native/ios/StoreKit").SKErrorCode.OverlayPresentedInBackgroundScene; type PaymentMethodBindingConfigurationRequired = import("ns:native/ios/StoreKit").SKErrorCode.PaymentMethodBindingConfigurationRequired; }
declare var SKErrorDomain: typeof import("ns:native/ios/StoreKit").SKErrorDomain;
declare var SKMutablePayment: typeof import("ns:native/ios/StoreKit").SKMutablePayment;
type SKMutablePayment = import("ns:native/ios/StoreKit").SKMutablePayment;
declare namespace SKMutablePayment { type Initializers = import("ns:native/ios/StoreKit").SKMutablePayment.Initializers; }
declare var SKOverlay: typeof import("ns:native/ios/StoreKit").SKOverlay;
type SKOverlay = import("ns:native/ios/StoreKit").SKOverlay;
declare namespace SKOverlay { type Initializers = import("ns:native/ios/StoreKit").SKOverlay.Initializers; }
declare var SKOverlayAppClipConfiguration: typeof import("ns:native/ios/StoreKit").SKOverlayAppClipConfiguration;
type SKOverlayAppClipConfiguration = import("ns:native/ios/StoreKit").SKOverlayAppClipConfiguration;
declare namespace SKOverlayAppClipConfiguration { type Initializers = import("ns:native/ios/StoreKit").SKOverlayAppClipConfiguration.Initializers; }
declare var SKOverlayAppConfiguration: typeof import("ns:native/ios/StoreKit").SKOverlayAppConfiguration;
type SKOverlayAppConfiguration = import("ns:native/ios/StoreKit").SKOverlayAppConfiguration;
declare namespace SKOverlayAppConfiguration { type Initializers = import("ns:native/ios/StoreKit").SKOverlayAppConfiguration.Initializers; }
declare var SKOverlayConfiguration: typeof import("ns:native/ios/StoreKit").SKOverlayConfiguration;
type SKOverlayConfiguration = import("ns:native/ios/StoreKit").SKOverlayConfiguration;
declare namespace SKOverlayConfiguration { type Initializers = import("ns:native/ios/StoreKit").SKOverlayConfiguration.Initializers; }
declare var SKOverlayDelegate: typeof import("ns:native/ios/StoreKit").SKOverlayDelegate;
type SKOverlayDelegate = import("ns:native/ios/StoreKit").SKOverlayDelegate;
declare var SKOverlayPosition: typeof import("ns:native/ios/StoreKit").SKOverlayPosition;
type SKOverlayPosition = import("ns:native/ios/StoreKit").SKOverlayPosition;
declare namespace SKOverlayPosition { type Bottom = import("ns:native/ios/StoreKit").SKOverlayPosition.Bottom; type BottomRaised = import("ns:native/ios/StoreKit").SKOverlayPosition.BottomRaised; }
declare var SKOverlayTransitionContext: typeof import("ns:native/ios/StoreKit").SKOverlayTransitionContext;
type SKOverlayTransitionContext = import("ns:native/ios/StoreKit").SKOverlayTransitionContext;
declare namespace SKOverlayTransitionContext { type Initializers = import("ns:native/ios/StoreKit").SKOverlayTransitionContext.Initializers; }
declare var SKPayment: typeof import("ns:native/ios/StoreKit").SKPayment;
type SKPayment = import("ns:native/ios/StoreKit").SKPayment;
declare namespace SKPayment { type Initializers = import("ns:native/ios/StoreKit").SKPayment.Initializers; }
declare var SKPaymentDiscount: typeof import("ns:native/ios/StoreKit").SKPaymentDiscount;
type SKPaymentDiscount = import("ns:native/ios/StoreKit").SKPaymentDiscount;
declare namespace SKPaymentDiscount { type Initializers = import("ns:native/ios/StoreKit").SKPaymentDiscount.Initializers; }
declare var SKPaymentQueue: typeof import("ns:native/ios/StoreKit").SKPaymentQueue;
type SKPaymentQueue = import("ns:native/ios/StoreKit").SKPaymentQueue;
declare namespace SKPaymentQueue { type Initializers = import("ns:native/ios/StoreKit").SKPaymentQueue.Initializers; }
declare var SKPaymentQueueDelegate: typeof import("ns:native/ios/StoreKit").SKPaymentQueueDelegate;
type SKPaymentQueueDelegate = import("ns:native/ios/StoreKit").SKPaymentQueueDelegate;
declare var SKPaymentTransaction: typeof import("ns:native/ios/StoreKit").SKPaymentTransaction;
type SKPaymentTransaction = import("ns:native/ios/StoreKit").SKPaymentTransaction;
declare namespace SKPaymentTransaction { type Initializers = import("ns:native/ios/StoreKit").SKPaymentTransaction.Initializers; }
declare var SKPaymentTransactionObserver: typeof import("ns:native/ios/StoreKit").SKPaymentTransactionObserver;
type SKPaymentTransactionObserver = import("ns:native/ios/StoreKit").SKPaymentTransactionObserver;
declare var SKPaymentTransactionState: typeof import("ns:native/ios/StoreKit").SKPaymentTransactionState;
type SKPaymentTransactionState = import("ns:native/ios/StoreKit").SKPaymentTransactionState;
declare namespace SKPaymentTransactionState { type Purchasing = import("ns:native/ios/StoreKit").SKPaymentTransactionState.Purchasing; type Purchased = import("ns:native/ios/StoreKit").SKPaymentTransactionState.Purchased; type Failed = import("ns:native/ios/StoreKit").SKPaymentTransactionState.Failed; type Restored = import("ns:native/ios/StoreKit").SKPaymentTransactionState.Restored; type Deferred = import("ns:native/ios/StoreKit").SKPaymentTransactionState.Deferred; }
declare var SKProduct: typeof import("ns:native/ios/StoreKit").SKProduct;
type SKProduct = import("ns:native/ios/StoreKit").SKProduct;
declare namespace SKProduct { type Initializers = import("ns:native/ios/StoreKit").SKProduct.Initializers; }
declare var SKProductDiscount: typeof import("ns:native/ios/StoreKit").SKProductDiscount;
type SKProductDiscount = import("ns:native/ios/StoreKit").SKProductDiscount;
declare namespace SKProductDiscount { type Initializers = import("ns:native/ios/StoreKit").SKProductDiscount.Initializers; }
declare var SKProductDiscountPaymentMode: typeof import("ns:native/ios/StoreKit").SKProductDiscountPaymentMode;
type SKProductDiscountPaymentMode = import("ns:native/ios/StoreKit").SKProductDiscountPaymentMode;
declare namespace SKProductDiscountPaymentMode { type PayAsYouGo = import("ns:native/ios/StoreKit").SKProductDiscountPaymentMode.PayAsYouGo; type PayUpFront = import("ns:native/ios/StoreKit").SKProductDiscountPaymentMode.PayUpFront; type FreeTrial = import("ns:native/ios/StoreKit").SKProductDiscountPaymentMode.FreeTrial; }
declare var SKProductDiscountType: typeof import("ns:native/ios/StoreKit").SKProductDiscountType;
type SKProductDiscountType = import("ns:native/ios/StoreKit").SKProductDiscountType;
declare namespace SKProductDiscountType { type Introductory = import("ns:native/ios/StoreKit").SKProductDiscountType.Introductory; type Subscription = import("ns:native/ios/StoreKit").SKProductDiscountType.Subscription; }
declare var SKProductPeriodUnit: typeof import("ns:native/ios/StoreKit").SKProductPeriodUnit;
type SKProductPeriodUnit = import("ns:native/ios/StoreKit").SKProductPeriodUnit;
declare namespace SKProductPeriodUnit { type Day = import("ns:native/ios/StoreKit").SKProductPeriodUnit.Day; type Week = import("ns:native/ios/StoreKit").SKProductPeriodUnit.Week; type Month = import("ns:native/ios/StoreKit").SKProductPeriodUnit.Month; type Year = import("ns:native/ios/StoreKit").SKProductPeriodUnit.Year; }
declare var SKProductStorePromotionController: typeof import("ns:native/ios/StoreKit").SKProductStorePromotionController;
type SKProductStorePromotionController = import("ns:native/ios/StoreKit").SKProductStorePromotionController;
declare namespace SKProductStorePromotionController { type Initializers = import("ns:native/ios/StoreKit").SKProductStorePromotionController.Initializers; }
declare var SKProductStorePromotionVisibility: typeof import("ns:native/ios/StoreKit").SKProductStorePromotionVisibility;
type SKProductStorePromotionVisibility = import("ns:native/ios/StoreKit").SKProductStorePromotionVisibility;
declare namespace SKProductStorePromotionVisibility { type Default = import("ns:native/ios/StoreKit").SKProductStorePromotionVisibility.Default; type Show = import("ns:native/ios/StoreKit").SKProductStorePromotionVisibility.Show; type Hide = import("ns:native/ios/StoreKit").SKProductStorePromotionVisibility.Hide; }
declare var SKProductSubscriptionPeriod: typeof import("ns:native/ios/StoreKit").SKProductSubscriptionPeriod;
type SKProductSubscriptionPeriod = import("ns:native/ios/StoreKit").SKProductSubscriptionPeriod;
declare namespace SKProductSubscriptionPeriod { type Initializers = import("ns:native/ios/StoreKit").SKProductSubscriptionPeriod.Initializers; }
declare var SKProductsRequest: typeof import("ns:native/ios/StoreKit").SKProductsRequest;
type SKProductsRequest = import("ns:native/ios/StoreKit").SKProductsRequest;
declare namespace SKProductsRequest { type Initializers = import("ns:native/ios/StoreKit").SKProductsRequest.Initializers; }
declare var SKProductsRequestDelegate: typeof import("ns:native/ios/StoreKit").SKProductsRequestDelegate;
type SKProductsRequestDelegate = import("ns:native/ios/StoreKit").SKProductsRequestDelegate;
declare var SKProductsResponse: typeof import("ns:native/ios/StoreKit").SKProductsResponse;
type SKProductsResponse = import("ns:native/ios/StoreKit").SKProductsResponse;
declare namespace SKProductsResponse { type Initializers = import("ns:native/ios/StoreKit").SKProductsResponse.Initializers; }
declare var SKReceiptPropertyIsExpired: typeof import("ns:native/ios/StoreKit").SKReceiptPropertyIsExpired;
declare var SKReceiptPropertyIsRevoked: typeof import("ns:native/ios/StoreKit").SKReceiptPropertyIsRevoked;
declare var SKReceiptPropertyIsVolumePurchase: typeof import("ns:native/ios/StoreKit").SKReceiptPropertyIsVolumePurchase;
declare var SKReceiptRefreshRequest: typeof import("ns:native/ios/StoreKit").SKReceiptRefreshRequest;
type SKReceiptRefreshRequest = import("ns:native/ios/StoreKit").SKReceiptRefreshRequest;
declare namespace SKReceiptRefreshRequest { type Initializers = import("ns:native/ios/StoreKit").SKReceiptRefreshRequest.Initializers; }
declare var SKRequest: typeof import("ns:native/ios/StoreKit").SKRequest;
type SKRequest = import("ns:native/ios/StoreKit").SKRequest;
declare namespace SKRequest { type Initializers = import("ns:native/ios/StoreKit").SKRequest.Initializers; }
declare var SKRequestDelegate: typeof import("ns:native/ios/StoreKit").SKRequestDelegate;
type SKRequestDelegate = import("ns:native/ios/StoreKit").SKRequestDelegate;
declare var SKStoreProductParameterAdNetworkAttributionSignature: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkAttributionSignature;
declare var SKStoreProductParameterAdNetworkCampaignIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkCampaignIdentifier;
declare var SKStoreProductParameterAdNetworkIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkIdentifier;
declare var SKStoreProductParameterAdNetworkNonce: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkNonce;
declare var SKStoreProductParameterAdNetworkSourceAppStoreIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkSourceAppStoreIdentifier;
declare var SKStoreProductParameterAdNetworkSourceIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkSourceIdentifier;
declare var SKStoreProductParameterAdNetworkTimestamp: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkTimestamp;
declare var SKStoreProductParameterAdNetworkVersion: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdNetworkVersion;
declare var SKStoreProductParameterAdvertisingPartnerToken: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAdvertisingPartnerToken;
declare var SKStoreProductParameterAffiliateToken: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterAffiliateToken;
declare var SKStoreProductParameterCampaignToken: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterCampaignToken;
declare var SKStoreProductParameterCustomProductPageIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterCustomProductPageIdentifier;
declare var SKStoreProductParameterITunesItemIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterITunesItemIdentifier;
declare var SKStoreProductParameterProductIdentifier: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterProductIdentifier;
declare var SKStoreProductParameterProviderToken: typeof import("ns:native/ios/StoreKit").SKStoreProductParameterProviderToken;
declare var SKStoreProductViewController: typeof import("ns:native/ios/StoreKit").SKStoreProductViewController;
type SKStoreProductViewController = import("ns:native/ios/StoreKit").SKStoreProductViewController;
declare namespace SKStoreProductViewController { type Initializers = import("ns:native/ios/StoreKit").SKStoreProductViewController.Initializers; }
declare var SKStoreProductViewControllerDelegate: typeof import("ns:native/ios/StoreKit").SKStoreProductViewControllerDelegate;
type SKStoreProductViewControllerDelegate = import("ns:native/ios/StoreKit").SKStoreProductViewControllerDelegate;
declare var SKStoreReviewController: typeof import("ns:native/ios/StoreKit").SKStoreReviewController;
type SKStoreReviewController = import("ns:native/ios/StoreKit").SKStoreReviewController;
declare namespace SKStoreReviewController { type Initializers = import("ns:native/ios/StoreKit").SKStoreReviewController.Initializers; }
declare var SKStorefront: typeof import("ns:native/ios/StoreKit").SKStorefront;
type SKStorefront = import("ns:native/ios/StoreKit").SKStorefront;
declare namespace SKStorefront { type Initializers = import("ns:native/ios/StoreKit").SKStorefront.Initializers; }
declare var SKStorefrontCountryCodeDidChangeNotification: typeof import("ns:native/ios/StoreKit").SKStorefrontCountryCodeDidChangeNotification;
declare var SKStorefrontIdentifierDidChangeNotification: typeof import("ns:native/ios/StoreKit").SKStorefrontIdentifierDidChangeNotification;
declare function SKTerminateForInvalidReceipt(...args: Parameters<typeof import("ns:native/ios/StoreKit").SKTerminateForInvalidReceipt>): ReturnType<typeof import("ns:native/ios/StoreKit").SKTerminateForInvalidReceipt>;

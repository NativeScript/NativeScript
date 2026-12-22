/// <reference path="./ns!VideoSubscriberAccount.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var VSAccountAccessStatus: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus;
type VSAccountAccessStatus = import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus;
declare namespace VSAccountAccessStatus { type NotDetermined = import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus.NotDetermined; type Restricted = import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus.Restricted; type Denied = import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus.Denied; type Granted = import("ns:native/ios/VideoSubscriberAccount").VSAccountAccessStatus.Granted; }
declare var VSAccountApplicationProvider: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountApplicationProvider;
type VSAccountApplicationProvider = import("ns:native/ios/VideoSubscriberAccount").VSAccountApplicationProvider;
declare namespace VSAccountApplicationProvider { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountApplicationProvider.Initializers; }
declare var VSAccountManager: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountManager;
type VSAccountManager = import("ns:native/ios/VideoSubscriberAccount").VSAccountManager;
declare namespace VSAccountManager { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountManager.Initializers; }
declare var VSAccountManagerDelegate: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountManagerDelegate;
type VSAccountManagerDelegate = import("ns:native/ios/VideoSubscriberAccount").VSAccountManagerDelegate;
declare var VSAccountManagerResult: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountManagerResult;
type VSAccountManagerResult = import("ns:native/ios/VideoSubscriberAccount").VSAccountManagerResult;
declare namespace VSAccountManagerResult { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountManagerResult.Initializers; }
declare var VSAccountMetadata: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadata;
type VSAccountMetadata = import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadata;
declare namespace VSAccountMetadata { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadata.Initializers; }
declare var VSAccountMetadataRequest: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadataRequest;
type VSAccountMetadataRequest = import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadataRequest;
declare namespace VSAccountMetadataRequest { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountMetadataRequest.Initializers; }
declare var VSAccountProviderAuthenticationSchemeAPI: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountProviderAuthenticationSchemeAPI;
declare var VSAccountProviderAuthenticationSchemeSAML: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountProviderAuthenticationSchemeSAML;
declare var VSAccountProviderResponse: typeof import("ns:native/ios/VideoSubscriberAccount").VSAccountProviderResponse;
type VSAccountProviderResponse = import("ns:native/ios/VideoSubscriberAccount").VSAccountProviderResponse;
declare namespace VSAccountProviderResponse { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAccountProviderResponse.Initializers; }
declare var VSAppleSubscription: typeof import("ns:native/ios/VideoSubscriberAccount").VSAppleSubscription;
type VSAppleSubscription = import("ns:native/ios/VideoSubscriberAccount").VSAppleSubscription;
declare namespace VSAppleSubscription { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAppleSubscription.Initializers; }
declare var VSAutoSignInAuthorization: typeof import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInAuthorization;
type VSAutoSignInAuthorization = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInAuthorization;
declare namespace VSAutoSignInAuthorization { type NotDetermined = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInAuthorization.NotDetermined; type Granted = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInAuthorization.Granted; type Denied = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInAuthorization.Denied; }
declare var VSAutoSignInToken: typeof import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInToken;
type VSAutoSignInToken = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInToken;
declare namespace VSAutoSignInToken { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInToken.Initializers; }
declare var VSAutoSignInTokenUpdateContext: typeof import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInTokenUpdateContext;
type VSAutoSignInTokenUpdateContext = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInTokenUpdateContext;
declare namespace VSAutoSignInTokenUpdateContext { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSAutoSignInTokenUpdateContext.Initializers; }
declare var VSCheckAccessOptionPrompt: typeof import("ns:native/ios/VideoSubscriberAccount").VSCheckAccessOptionPrompt;
declare var VSErrorCode: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorCode;
type VSErrorCode = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode;
declare namespace VSErrorCode { type AccessNotGranted = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.AccessNotGranted; type UnsupportedProvider = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.UnsupportedProvider; type UserCancelled = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.UserCancelled; type ServiceTemporarilyUnavailable = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.ServiceTemporarilyUnavailable; type ProviderRejected = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.ProviderRejected; type InvalidVerificationToken = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.InvalidVerificationToken; type Rejected = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.Rejected; type Unsupported = import("ns:native/ios/VideoSubscriberAccount").VSErrorCode.Unsupported; }
declare var VSErrorDomain: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorDomain;
declare var VSErrorInfoKeyAccountProviderResponse: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorInfoKeyAccountProviderResponse;
declare var VSErrorInfoKeySAMLResponse: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorInfoKeySAMLResponse;
declare var VSErrorInfoKeySAMLResponseStatus: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorInfoKeySAMLResponseStatus;
declare var VSErrorInfoKeyUnsupportedProviderIdentifier: typeof import("ns:native/ios/VideoSubscriberAccount").VSErrorInfoKeyUnsupportedProviderIdentifier;
declare var VSOpenTVProviderSettingsURLString: typeof import("ns:native/ios/VideoSubscriberAccount").VSOpenTVProviderSettingsURLString;
declare var VSOriginatingDeviceCategory: typeof import("ns:native/ios/VideoSubscriberAccount").VSOriginatingDeviceCategory;
type VSOriginatingDeviceCategory = import("ns:native/ios/VideoSubscriberAccount").VSOriginatingDeviceCategory;
declare namespace VSOriginatingDeviceCategory { type Mobile = import("ns:native/ios/VideoSubscriberAccount").VSOriginatingDeviceCategory.Mobile; type Other = import("ns:native/ios/VideoSubscriberAccount").VSOriginatingDeviceCategory.Other; }
declare var VSSubscription: typeof import("ns:native/ios/VideoSubscriberAccount").VSSubscription;
type VSSubscription = import("ns:native/ios/VideoSubscriberAccount").VSSubscription;
declare namespace VSSubscription { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSSubscription.Initializers; }
declare var VSSubscriptionAccessLevel: typeof import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionAccessLevel;
type VSSubscriptionAccessLevel = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionAccessLevel;
declare namespace VSSubscriptionAccessLevel { type Unknown = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionAccessLevel.Unknown; type FreeWithAccount = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionAccessLevel.FreeWithAccount; type Paid = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionAccessLevel.Paid; }
declare var VSSubscriptionRegistrationCenter: typeof import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionRegistrationCenter;
type VSSubscriptionRegistrationCenter = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionRegistrationCenter;
declare namespace VSSubscriptionRegistrationCenter { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSSubscriptionRegistrationCenter.Initializers; }
declare var VSUserAccount: typeof import("ns:native/ios/VideoSubscriberAccount").VSUserAccount;
type VSUserAccount = import("ns:native/ios/VideoSubscriberAccount").VSUserAccount;
declare namespace VSUserAccount { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSUserAccount.Initializers; }
declare var VSUserAccountManager: typeof import("ns:native/ios/VideoSubscriberAccount").VSUserAccountManager;
type VSUserAccountManager = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountManager;
declare namespace VSUserAccountManager { type Initializers = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountManager.Initializers; }
declare var VSUserAccountQueryOptions: typeof import("ns:native/ios/VideoSubscriberAccount").VSUserAccountQueryOptions;
type VSUserAccountQueryOptions = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountQueryOptions;
declare namespace VSUserAccountQueryOptions { type None = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountQueryOptions.None; type AllDevices = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountQueryOptions.AllDevices; }
declare var VSUserAccountType: typeof import("ns:native/ios/VideoSubscriberAccount").VSUserAccountType;
type VSUserAccountType = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountType;
declare namespace VSUserAccountType { type Free = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountType.Free; type Paid = import("ns:native/ios/VideoSubscriberAccount").VSUserAccountType.Paid; }

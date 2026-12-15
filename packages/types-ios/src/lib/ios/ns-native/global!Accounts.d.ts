/// <reference path="./ns!Accounts.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var ACAccount: typeof import("ns:native/ios/Accounts").ACAccount;
type ACAccount = import("ns:native/ios/Accounts").ACAccount;
declare namespace ACAccount { type Initializers = import("ns:native/ios/Accounts").ACAccount.Initializers; }
declare var ACAccountCredential: typeof import("ns:native/ios/Accounts").ACAccountCredential;
type ACAccountCredential = import("ns:native/ios/Accounts").ACAccountCredential;
declare namespace ACAccountCredential { type Initializers = import("ns:native/ios/Accounts").ACAccountCredential.Initializers; }
declare var ACAccountCredentialRenewResult: typeof import("ns:native/ios/Accounts").ACAccountCredentialRenewResult;
type ACAccountCredentialRenewResult = import("ns:native/ios/Accounts").ACAccountCredentialRenewResult;
declare namespace ACAccountCredentialRenewResult { type Renewed = import("ns:native/ios/Accounts").ACAccountCredentialRenewResult.Renewed; type Rejected = import("ns:native/ios/Accounts").ACAccountCredentialRenewResult.Rejected; type Failed = import("ns:native/ios/Accounts").ACAccountCredentialRenewResult.Failed; }
declare var ACAccountStore: typeof import("ns:native/ios/Accounts").ACAccountStore;
type ACAccountStore = import("ns:native/ios/Accounts").ACAccountStore;
declare namespace ACAccountStore { type Initializers = import("ns:native/ios/Accounts").ACAccountStore.Initializers; }
declare var ACAccountStoreDidChangeNotification: typeof import("ns:native/ios/Accounts").ACAccountStoreDidChangeNotification;
declare var ACAccountType: typeof import("ns:native/ios/Accounts").ACAccountType;
type ACAccountType = import("ns:native/ios/Accounts").ACAccountType;
declare namespace ACAccountType { type Initializers = import("ns:native/ios/Accounts").ACAccountType.Initializers; }
declare var ACAccountTypeIdentifierFacebook: typeof import("ns:native/ios/Accounts").ACAccountTypeIdentifierFacebook;
declare var ACAccountTypeIdentifierSinaWeibo: typeof import("ns:native/ios/Accounts").ACAccountTypeIdentifierSinaWeibo;
declare var ACAccountTypeIdentifierTencentWeibo: typeof import("ns:native/ios/Accounts").ACAccountTypeIdentifierTencentWeibo;
declare var ACAccountTypeIdentifierTwitter: typeof import("ns:native/ios/Accounts").ACAccountTypeIdentifierTwitter;
declare var ACErrorCode: typeof import("ns:native/ios/Accounts").ACErrorCode;
type ACErrorCode = import("ns:native/ios/Accounts").ACErrorCode;
declare namespace ACErrorCode { type Unknown = import("ns:native/ios/Accounts").ACErrorCode.Unknown; type AccountMissingRequiredProperty = import("ns:native/ios/Accounts").ACErrorCode.AccountMissingRequiredProperty; type AccountAuthenticationFailed = import("ns:native/ios/Accounts").ACErrorCode.AccountAuthenticationFailed; type AccountTypeInvalid = import("ns:native/ios/Accounts").ACErrorCode.AccountTypeInvalid; type AccountAlreadyExists = import("ns:native/ios/Accounts").ACErrorCode.AccountAlreadyExists; type AccountNotFound = import("ns:native/ios/Accounts").ACErrorCode.AccountNotFound; type PermissionDenied = import("ns:native/ios/Accounts").ACErrorCode.PermissionDenied; type AccessInfoInvalid = import("ns:native/ios/Accounts").ACErrorCode.AccessInfoInvalid; type ClientPermissionDenied = import("ns:native/ios/Accounts").ACErrorCode.ClientPermissionDenied; type AccessDeniedByProtectionPolicy = import("ns:native/ios/Accounts").ACErrorCode.AccessDeniedByProtectionPolicy; type CredentialNotFound = import("ns:native/ios/Accounts").ACErrorCode.CredentialNotFound; type FetchCredentialFailed = import("ns:native/ios/Accounts").ACErrorCode.FetchCredentialFailed; type StoreCredentialFailed = import("ns:native/ios/Accounts").ACErrorCode.StoreCredentialFailed; type RemoveCredentialFailed = import("ns:native/ios/Accounts").ACErrorCode.RemoveCredentialFailed; type UpdatingNonexistentAccount = import("ns:native/ios/Accounts").ACErrorCode.UpdatingNonexistentAccount; type InvalidClientBundleID = import("ns:native/ios/Accounts").ACErrorCode.InvalidClientBundleID; type DeniedByPlugin = import("ns:native/ios/Accounts").ACErrorCode.DeniedByPlugin; type CoreDataSaveFailed = import("ns:native/ios/Accounts").ACErrorCode.CoreDataSaveFailed; type FailedSerializingAccountInfo = import("ns:native/ios/Accounts").ACErrorCode.FailedSerializingAccountInfo; type InvalidCommand = import("ns:native/ios/Accounts").ACErrorCode.InvalidCommand; type MissingTransportMessageID = import("ns:native/ios/Accounts").ACErrorCode.MissingTransportMessageID; type CredentialItemNotFound = import("ns:native/ios/Accounts").ACErrorCode.CredentialItemNotFound; type CredentialItemNotExpired = import("ns:native/ios/Accounts").ACErrorCode.CredentialItemNotExpired; }
declare var ACErrorDomain: typeof import("ns:native/ios/Accounts").ACErrorDomain;
declare var ACFacebookAppIdKey: typeof import("ns:native/ios/Accounts").ACFacebookAppIdKey;
declare var ACFacebookAudienceEveryone: typeof import("ns:native/ios/Accounts").ACFacebookAudienceEveryone;
declare var ACFacebookAudienceFriends: typeof import("ns:native/ios/Accounts").ACFacebookAudienceFriends;
declare var ACFacebookAudienceKey: typeof import("ns:native/ios/Accounts").ACFacebookAudienceKey;
declare var ACFacebookAudienceOnlyMe: typeof import("ns:native/ios/Accounts").ACFacebookAudienceOnlyMe;
declare var ACFacebookPermissionsKey: typeof import("ns:native/ios/Accounts").ACFacebookPermissionsKey;
declare var ACTencentWeiboAppIdKey: typeof import("ns:native/ios/Accounts").ACTencentWeiboAppIdKey;

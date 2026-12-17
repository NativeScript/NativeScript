/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Accounts" {
import type * as interop from "ns:interop";
import { NSArray, NSDictionary, NSError } from "ns:native/ios/Foundation";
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
 * @since 6.0
 * @deprecated 15.0
 */
export class ACAccount extends NSObject {

	accountDescription: string;

	accountType: ACAccountType;

	credential: ACAccountCredential;

	readonly identifier: string;

	/**
	 * @since 7.0
	 */
	readonly userFullName: string;

	username: string;

	constructor(); // inherited from NSObject

	constructor(o: { accountType: ACAccountType; });

	constructor(args: interop.Args<{}, ACAccount.Initializers>);

	initWithAccountType(type: ACAccountType): this;
}

export namespace ACAccount {
	/** The initializer token objects ACAccount answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { accountType: ACAccountType; };
}

/**
 * @since 6.0
 * @deprecated 15.0
 */
export class ACAccountCredential extends NSObject {

	oauthToken: string;

	constructor(); // inherited from NSObject

	constructor(o: { OAuth2Token: string; refreshToken: string; expiryDate: Date; });

	constructor(o: { OAuthToken: string; tokenSecret: string; });

	constructor(args: interop.Args<{}, ACAccountCredential.Initializers>);

	initWithOAuth2TokenRefreshTokenExpiryDate(token: string, refreshToken: string, expiryDate: Date): this;

	initWithOAuthTokenTokenSecret(token: string, secret: string): this;
}

export namespace ACAccountCredential {
	/** The initializer token objects ACAccountCredential answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { OAuth2Token: string; refreshToken: string; expiryDate: Date; } | { OAuthToken: string; tokenSecret: string; };
}

export const enum ACAccountCredentialRenewResult {

	Renewed = 0,

	Rejected = 1,

	Failed = 2
}

/**
 * @since 6.0
 * @deprecated 15.0
 */
export class ACAccountStore extends NSObject {

	readonly accounts: NSArray<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ACAccountStore.Initializers>);

	accountTypeWithAccountTypeIdentifier(typeIdentifier: string): ACAccountType;

	accountWithIdentifier(identifier: string): ACAccount;

	accountsWithAccountType(accountType: ACAccountType): NSArray<any>;

	removeAccountWithCompletionHandler(account: ACAccount, completionHandler: (p1: boolean, p2: NSError) => void): void;

	renewCredentialsForAccountCompletion(account: ACAccount, completionHandler: (p1: ACAccountCredentialRenewResult, p2: NSError) => void): void;

	requestAccessToAccountsWithTypeOptionsCompletion(accountType: ACAccountType, options: NSDictionary<any, any>, completion: (p1: boolean, p2: NSError) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	requestAccessToAccountsWithTypeWithCompletionHandler(accountType: ACAccountType, handler: (p1: boolean, p2: NSError) => void): void;

	saveAccountWithCompletionHandler(account: ACAccount, completionHandler: (p1: boolean, p2: NSError) => void): void;
}

export namespace ACAccountStore {
	/** The initializer token objects ACAccountStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 14.0
 */
export var ACAccountStoreDidChangeNotification: string;

/**
 * @since 6.0
 * @deprecated 15.0
 */
export class ACAccountType extends NSObject {

	readonly accessGranted: boolean;

	readonly accountTypeDescription: string;

	readonly identifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ACAccountType.Initializers>);
}

export namespace ACAccountType {
	/** The initializer token objects ACAccountType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACAccountTypeIdentifierFacebook: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACAccountTypeIdentifierSinaWeibo: string;

/**
 * @since 7.0
 * @deprecated 11.0
 */
export var ACAccountTypeIdentifierTencentWeibo: string;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var ACAccountTypeIdentifierTwitter: string;

export const enum ACErrorCode {

	Unknown = 1,

	AccountMissingRequiredProperty = 2,

	AccountAuthenticationFailed = 3,

	AccountTypeInvalid = 4,

	AccountAlreadyExists = 5,

	AccountNotFound = 6,

	PermissionDenied = 7,

	AccessInfoInvalid = 8,

	ClientPermissionDenied = 9,

	AccessDeniedByProtectionPolicy = 10,

	CredentialNotFound = 11,

	FetchCredentialFailed = 12,

	StoreCredentialFailed = 13,

	RemoveCredentialFailed = 14,

	UpdatingNonexistentAccount = 15,

	InvalidClientBundleID = 16,

	DeniedByPlugin = 17,

	CoreDataSaveFailed = 18,

	FailedSerializingAccountInfo = 19,

	InvalidCommand = 20,

	MissingTransportMessageID = 21,

	CredentialItemNotFound = 22,

	CredentialItemNotExpired = 23
}

/**
 * @since 5.0
 */
export var ACErrorDomain: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookAppIdKey: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookAudienceEveryone: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookAudienceFriends: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookAudienceKey: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookAudienceOnlyMe: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var ACFacebookPermissionsKey: string;

/**
 * @since 7.0
 * @deprecated 11.0
 */
export var ACTencentWeiboAppIdKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Accounts": typeof import("ns:native/ios/Accounts");
	}
}

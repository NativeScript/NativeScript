/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/VideoSubscriberAccount" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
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
 * @since 10.0
 */
export const enum VSAccountAccessStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Granted = 3
}

/**
 * @since 14.2
 */
export class VSAccountApplicationProvider extends NSObject {

	readonly identifier: string;

	readonly localizedDisplayName: string;

	constructor(o: { localizedDisplayName: string; identifier: string; });

	constructor(args: interop.Args<{}, VSAccountApplicationProvider.Initializers>);

	initWithLocalizedDisplayNameIdentifier(localizedDisplayName: string, identifier: string): this;
}

export namespace VSAccountApplicationProvider {
	/** The initializer token objects VSAccountApplicationProvider answers to, for [interop.initializer.args]. */
	type Initializers = { localizedDisplayName: string; identifier: string; };
}

/**
 * @since 10.0
 */
export class VSAccountManager extends NSObject {

	delegate: VSAccountManagerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSAccountManager.Initializers>);

	checkAccessStatusWithOptionsCompletionHandler(options: NSDictionary<string, any>, completionHandler: (p1: VSAccountAccessStatus, p2: NSError | null) => void): void;

	enqueueAccountMetadataRequestCompletionHandler(request: VSAccountMetadataRequest, completionHandler: (p1: VSAccountMetadata | null, p2: NSError | null) => void): VSAccountManagerResult;
}

export namespace VSAccountManager {
	/** The initializer token objects VSAccountManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface VSAccountManagerDelegate extends NSObjectProtocol {

	accountManagerDismissViewController(accountManager: VSAccountManager, viewController: UIViewController): void;

	accountManagerPresentViewController(accountManager: VSAccountManager, viewController: UIViewController): void;

	accountManagerShouldAuthenticateAccountProviderWithIdentifier?(accountManager: VSAccountManager, accountProviderIdentifier: string): boolean;
}
export var VSAccountManagerDelegate: {

	prototype: VSAccountManagerDelegate;
};

/**
 * @since 10.0
 */
export class VSAccountManagerResult extends NSObject {

	cancel(): void;
}

export namespace VSAccountManagerResult {
	/** The initializer token objects VSAccountManagerResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class VSAccountMetadata extends NSObject {

	readonly SAMLAttributeQueryResponse: string | null;

	readonly accountProviderIdentifier: string | null;

	/**
	 * @since 10.2
	 */
	readonly accountProviderResponse: VSAccountProviderResponse | null;

	readonly authenticationExpirationDate: Date | null;

	readonly verificationData: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSAccountMetadata.Initializers>);
}

export namespace VSAccountMetadata {
	/** The initializer token objects VSAccountMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class VSAccountMetadataRequest extends NSObject {

	/**
	 * @since 13.0
	 */
	accountProviderAuthenticationToken: string | null;

	/**
	 * @since 14.2
	 */
	applicationAccountProviders: NSArray<VSAccountApplicationProvider> | null;

	attributeNames: NSArray<string>;

	channelIdentifier: string | null;

	/**
	 * @since 11.0
	 */
	featuredAccountProviderIdentifiers: NSArray<string>;

	forceAuthentication: boolean;

	includeAccountProviderIdentifier: boolean;

	includeAuthenticationExpirationDate: boolean;

	interruptionAllowed: boolean;

	localizedVideoTitle: string | null;

	supportedAccountProviderIdentifiers: NSArray<string>;

	/**
	 * @since 10.2
	 */
	supportedAuthenticationSchemes: NSArray<string>;

	verificationToken: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSAccountMetadataRequest.Initializers>);
}

export namespace VSAccountMetadataRequest {
	/** The initializer token objects VSAccountMetadataRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var VSAccountProviderAuthenticationSchemeAPI: string;

/**
 * @since 10.2
 */
export var VSAccountProviderAuthenticationSchemeSAML: string;

/**
 * @since 10.2
 */
export class VSAccountProviderResponse extends NSObject {

	readonly authenticationScheme: string;

	readonly body: string | null;

	readonly status: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSAccountProviderResponse.Initializers>);
}

export namespace VSAccountProviderResponse {
	/** The initializer token objects VSAccountProviderResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export class VSAppleSubscription extends NSObject {

	customerID: string;

	productCodes: NSArray<string>;

	constructor(o: { customerID: string; productCodes: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, VSAppleSubscription.Initializers>);

	initWithCustomerIDProductCodes(customerID: string, productCodes: NSArray<string> | string[]): this;
}

export namespace VSAppleSubscription {
	/** The initializer token objects VSAppleSubscription answers to, for [interop.initializer.args]. */
	type Initializers = { customerID: string; productCodes: NSArray<string> | string[]; };
}

/**
 * @since 26.0
 */
export const enum VSAutoSignInAuthorization {

	NotDetermined = 0,

	Granted = 1,

	Denied = 2
}

/**
 * @since 26.0
 */
export class VSAutoSignInToken extends NSObject implements NSSecureCoding {

	readonly authorization: VSAutoSignInAuthorization;

	readonly value: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VSAutoSignInToken.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace VSAutoSignInToken {
	/** The initializer token objects VSAutoSignInToken answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class VSAutoSignInTokenUpdateContext extends NSObject {

	readonly authorization: VSAutoSignInAuthorization;
}

export namespace VSAutoSignInTokenUpdateContext {
	/** The initializer token objects VSAutoSignInTokenUpdateContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export var VSCheckAccessOptionPrompt: string;

/**
 * @since 10.0
 */
export const enum VSErrorCode {

	AccessNotGranted = 0,

	UnsupportedProvider = 1,

	UserCancelled = 2,

	ServiceTemporarilyUnavailable = 3,

	ProviderRejected = 4,

	InvalidVerificationToken = 5,

	Rejected = 6,

	Unsupported = 7
}

/**
 * @since 10.0
 */
export var VSErrorDomain: string;

/**
 * @since 10.2
 */
export var VSErrorInfoKeyAccountProviderResponse: string;

/**
 * @since 10.0
 */
export var VSErrorInfoKeySAMLResponse: string;

/**
 * @since 10.0
 */
export var VSErrorInfoKeySAMLResponseStatus: string;

/**
 * @since 10.2
 */
export var VSErrorInfoKeyUnsupportedProviderIdentifier: string;

/**
 * @since 13.0
 */
export var VSOpenTVProviderSettingsURLString: string;

/**
 * @since 16.4
 */
export const enum VSOriginatingDeviceCategory {

	Mobile = 0,

	Other = 1
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export class VSSubscription extends NSObject {

	accessLevel: VSSubscriptionAccessLevel;

	/**
	 * @since 11.3
	 */
	billingIdentifier: string | null;

	expirationDate: Date;

	tierIdentifiers: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSSubscription.Initializers>);
}

export namespace VSSubscription {
	/** The initializer token objects VSSubscription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export const enum VSSubscriptionAccessLevel {

	Unknown = 0,

	FreeWithAccount = 1,

	Paid = 2
}

/**
 * @since 11.0
 * @deprecated 18.0
 */
export class VSSubscriptionRegistrationCenter extends NSObject {

	static defaultSubscriptionRegistrationCenter(): VSSubscriptionRegistrationCenter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSSubscriptionRegistrationCenter.Initializers>);

	setCurrentSubscription(currentSubscription: VSSubscription | null): void;
}

export namespace VSSubscriptionRegistrationCenter {
	/** The initializer token objects VSSubscriptionRegistrationCenter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.4
 */
export class VSUserAccount extends NSObject {

	accountProviderIdentifier: string | null;

	accountType: VSUserAccountType;

	/**
	 * @since 17.4
	 */
	appleSubscription: VSAppleSubscription | null;

	authenticationData: string | null;

	billingIdentifier: string | null;

	readonly deviceCategory: VSOriginatingDeviceCategory;

	readonly fromCurrentDevice: boolean;

	identifier: string | null;

	requiresSystemTrust: boolean;

	signedOut: boolean;

	subscriptionBillingCycleEndDate: Date | null;

	tierIdentifiers: NSArray<string> | null;

	updateURL: NSURL | null;

	constructor(o: { accountType: VSUserAccountType; updateURL: NSURL | null; });

	constructor(args: interop.Args<{}, VSUserAccount.Initializers>);

	initWithAccountTypeUpdateURL(accountType: VSUserAccountType, url: NSURL | null): this;
}

export namespace VSUserAccount {
	/** The initializer token objects VSUserAccount answers to, for [interop.initializer.args]. */
	type Initializers = { accountType: VSUserAccountType; updateURL: NSURL | null; };
}

/**
 * @since 16.4
 */
export class VSUserAccountManager extends NSObject {

	static readonly sharedUserAccountManager: VSUserAccountManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VSUserAccountManager.Initializers>);

	/**
	 * @since 26.0
	 */
	deleteAutoSignInTokenWithCompletionHandler(completion: (p1: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	queryAutoSignInTokenWithCompletionHandler(completion: (p1: VSAutoSignInToken | null, p2: NSError | null) => void): void;

	queryUserAccountsWithOptionsCompletion(options: VSUserAccountQueryOptions, completion: (p1: NSArray<VSUserAccount> | null, p2: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	requestAutoSignInAuthorizationWithCompletionHandler(completion: (p1: VSAutoSignInTokenUpdateContext | null, p2: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	updateAutoSignInTokenUpdateContextCompletionHandler(autoSignInToken: string, context: VSAutoSignInTokenUpdateContext, completion: (p1: NSError | null) => void): void;

	updateUserAccountCompletion(account: VSUserAccount, completion: (p1: NSError | null) => void | null): void;
}

export namespace VSUserAccountManager {
	/** The initializer token objects VSUserAccountManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.4
 */
export const enum VSUserAccountQueryOptions {

	None = 0,

	AllDevices = 1
}

/**
 * @since 16.4
 */
export const enum VSUserAccountType {

	Free = 0,

	Paid = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/VideoSubscriberAccount": typeof import("ns:native/ios/VideoSubscriberAccount");
	}
}

/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/CloudKit" {
import type * as interop from "ns:interop";
import { CNContact } from "ns:native/ios/Contacts";
import { NSArray, NSCoder, NSComparisonResult, NSCopying, NSData, NSDictionary, NSError, NSOperation, NSPersonNameComponents, NSPredicate, NSQualityOfService, NSSecureCoding, NSSet, NSSortDescriptor, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/CoreLocation";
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
export class CKAcceptSharesOperation extends CKOperation {

	acceptSharesCompletionBlock: (p1: NSError | null) => void | null;

	perShareCompletionBlock: (p1: CKShareMetadata, p2: CKShare | null, p3: NSError | null) => void | null;

	shareMetadatas: NSArray<CKShareMetadata> | null;

	constructor(); // inherited from NSObject

	constructor(o: { shareMetadatas: NSArray<CKShareMetadata> | CKShareMetadata[]; });

	constructor(args: interop.Args<{}, CKAcceptSharesOperation.Initializers>);

	initWithShareMetadatas(shareMetadatas: NSArray<CKShareMetadata> | CKShareMetadata[]): this;
}

export namespace CKAcceptSharesOperation {
	/** The initializer token objects CKAcceptSharesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { shareMetadatas: NSArray<CKShareMetadata> | CKShareMetadata[]; };
}

/**
 * @since 9.0
 */
export var CKAccountChangedNotification: string;

/**
 * @since 8.0
 */
export const enum CKAccountStatus {

	CouldNotDetermine = 0,

	Available = 1,

	Restricted = 2,

	NoAccount = 3,

	TemporarilyUnavailable = 4
}

/**
 * @since 16.0
 */
export class CKAllowedSharingOptions extends NSObject implements NSCopying, NSSecureCoding {

	allowedParticipantAccessOptions: CKSharingParticipantAccessOption;

	allowedParticipantPermissionOptions: CKSharingParticipantPermissionOption;

	/**
	 * @since 26.0
	 */
	allowsAccessRequests: boolean;

	/**
	 * @since 26.0
	 */
	allowsParticipantsToInviteOthers: boolean;

	static readonly standardOptions: CKAllowedSharingOptions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { allowedParticipantPermissionOptions: CKSharingParticipantPermissionOption; allowedParticipantAccessOptions: CKSharingParticipantAccessOption; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKAllowedSharingOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAllowedParticipantPermissionOptionsAllowedParticipantAccessOptions(allowedParticipantPermissionOptions: CKSharingParticipantPermissionOption, allowedParticipantAccessOptions: CKSharingParticipantAccessOption): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKAllowedSharingOptions {
	/** The initializer token objects CKAllowedSharingOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { allowedParticipantPermissionOptions: CKSharingParticipantPermissionOption; allowedParticipantAccessOptions: CKSharingParticipantAccessOption; } | { coder: NSCoder; };
}

/**
 * @since 8.0
 * @deprecated 17.0
 */
export const enum CKApplicationPermissionStatus {

	InitialState = 0,

	CouldNotComplete = 1,

	Denied = 2,

	Granted = 3
}

/**
 * @since 8.0
 */
export const enum CKApplicationPermissions {

	UserDiscoverability = 1
}

/**
 * @since 8.0
 */
export class CKAsset extends NSObject implements CKRecordValue {

	readonly fileURL: NSURL | null;

	constructor(o: { fileURL: NSURL; });

	constructor(args: interop.Args<{}, CKAsset.Initializers>);

	initWithFileURL(fileURL: NSURL): this;
}

export namespace CKAsset {
	/** The initializer token objects CKAsset answers to, for [interop.initializer.args]. */
	type Initializers = { fileURL: NSURL; };
}

/**
 * @since 8.0
 */
export class CKContainer extends NSObject {

	static containerWithIdentifier(containerIdentifier: string): CKContainer;

	static defaultContainer(): CKContainer;

	readonly containerIdentifier: string | null;

	readonly privateCloudDatabase: CKDatabase;

	readonly publicCloudDatabase: CKDatabase;

	/**
	 * @since 10.0
	 */
	readonly sharedCloudDatabase: CKDatabase;

	/**
	 * @since 10.0
	 */
	acceptShareMetadataCompletionHandler(metadata: CKShareMetadata, completionHandler: (p1: CKShare | null, p2: NSError | null) => void): void;

	accountStatusWithCompletionHandler(completionHandler: (p1: CKAccountStatus, p2: NSError | null) => void): void;

	addOperation(operation: CKOperation): void;

	/**
	 * @since 10.0
	 */
	databaseWithDatabaseScope(databaseScope: CKDatabaseScope): CKDatabase;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	discoverAllIdentitiesWithCompletionHandler(completionHandler: (p1: NSArray<CKUserIdentity> | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	discoverUserIdentityWithEmailAddressCompletionHandler(email: string, completionHandler: (p1: CKUserIdentity, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	discoverUserIdentityWithPhoneNumberCompletionHandler(phoneNumber: string, completionHandler: (p1: CKUserIdentity, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	discoverUserIdentityWithUserRecordIDCompletionHandler(userRecordID: CKRecordID, completionHandler: (p1: CKUserIdentity, p2: NSError | null) => void): void;

	/**
	 * @since 9.3
	 */
	fetchAllLongLivedOperationIDsWithCompletionHandler(completionHandler: (p1: NSArray<string> | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.3
	 */
	fetchLongLivedOperationWithIDCompletionHandler(operationID: string, completionHandler: (p1: CKOperation, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	fetchShareMetadataWithURLCompletionHandler(url: NSURL, completionHandler: (p1: CKShareMetadata | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	fetchShareParticipantWithEmailAddressCompletionHandler(emailAddress: string, completionHandler: (p1: CKShareParticipant | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	fetchShareParticipantWithPhoneNumberCompletionHandler(phoneNumber: string, completionHandler: (p1: CKShareParticipant | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	fetchShareParticipantWithUserRecordIDCompletionHandler(userRecordID: CKRecordID, completionHandler: (p1: CKShareParticipant | null, p2: NSError | null) => void): void;

	fetchUserRecordIDWithCompletionHandler(completionHandler: (p1: CKRecordID | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	requestApplicationPermissionCompletionHandler(applicationPermission: CKApplicationPermissions, completionHandler: (p1: CKApplicationPermissionStatus, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	statusForApplicationPermissionCompletionHandler(applicationPermission: CKApplicationPermissions, completionHandler: (p1: CKApplicationPermissionStatus, p2: NSError | null) => void): void;
}

export namespace CKContainer {
	/** The initializer token objects CKContainer answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export var CKCurrentUserDefaultName: string;

/**
 * @since 8.0
 */
export class CKDatabase extends NSObject {

	/**
	 * @since 10.0
	 */
	readonly databaseScope: CKDatabaseScope;

	addOperation(operation: CKDatabaseOperation): void;

	deleteRecordWithIDCompletionHandler(recordID: CKRecordID, completionHandler: (p1: CKRecordID | null, p2: NSError | null) => void): void;

	deleteRecordZoneWithIDCompletionHandler(zoneID: CKRecordZoneID, completionHandler: (p1: CKRecordZoneID | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	deleteSubscriptionWithIDCompletionHandler(subscriptionID: string, completionHandler: (p1: string | null, p2: NSError | null) => void): void;

	fetchAllRecordZonesWithCompletionHandler(completionHandler: (p1: NSArray<CKRecordZone> | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	fetchAllSubscriptionsWithCompletionHandler(completionHandler: (p1: NSArray<CKSubscription> | null, p2: NSError | null) => void): void;

	fetchRecordWithIDCompletionHandler(recordID: CKRecordID, completionHandler: (p1: CKRecord | null, p2: NSError | null) => void): void;

	fetchRecordZoneWithIDCompletionHandler(zoneID: CKRecordZoneID, completionHandler: (p1: CKRecordZone | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	fetchSubscriptionWithIDCompletionHandler(subscriptionID: string, completionHandler: (p1: CKSubscription | null, p2: NSError | null) => void): void;

	performQueryInZoneWithIDCompletionHandler(query: CKQuery, zoneID: CKRecordZoneID | null, completionHandler: (p1: NSArray<CKRecord> | null, p2: NSError | null) => void): void;

	saveRecordCompletionHandler(record: CKRecord, completionHandler: (p1: CKRecord | null, p2: NSError | null) => void): void;

	saveRecordZoneCompletionHandler(zone: CKRecordZone, completionHandler: (p1: CKRecordZone | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	saveSubscriptionCompletionHandler(subscription: CKSubscription, completionHandler: (p1: CKSubscription | null, p2: NSError | null) => void): void;
}

export namespace CKDatabase {
	/** The initializer token objects CKDatabase answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class CKDatabaseNotification extends CKNotification {

	static notificationFromRemoteNotificationDictionary(notificationDictionary: NSDictionary<any, any>): CKDatabaseNotification; // inherited from CKNotification

	readonly databaseScope: CKDatabaseScope;
}

export namespace CKDatabaseNotification {
	/** The initializer token objects CKDatabaseNotification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class CKDatabaseOperation extends CKOperation {

	database: CKDatabase | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CKDatabaseOperation.Initializers>);
}

export namespace CKDatabaseOperation {
	/** The initializer token objects CKDatabaseOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum CKDatabaseScope {

	Public = 1,

	Private = 2,

	Shared = 3
}

/**
 * @since 10.0
 */
export class CKDatabaseSubscription extends CKSubscription implements NSCopying, NSSecureCoding {

	recordType: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { subscriptionID: string; });

	constructor(args: interop.Args<{}, CKDatabaseSubscription.Initializers>);

	initWithSubscriptionID(subscriptionID: string): this;
}

export namespace CKDatabaseSubscription {
	/** The initializer token objects CKDatabaseSubscription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { subscriptionID: string; };
}

/**
 * @since 10.0
 * @deprecated 17.0
 */
export class CKDiscoverAllUserIdentitiesOperation extends CKOperation {

	discoverAllUserIdentitiesCompletionBlock: (p1: NSError | null) => void | null;

	userIdentityDiscoveredBlock: (p1: CKUserIdentity) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CKDiscoverAllUserIdentitiesOperation.Initializers>);
}

export namespace CKDiscoverAllUserIdentitiesOperation {
	/** The initializer token objects CKDiscoverAllUserIdentitiesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 17.0
 */
export class CKDiscoverUserIdentitiesOperation extends CKOperation {

	discoverUserIdentitiesCompletionBlock: (p1: NSError | null) => void | null;

	userIdentityDiscoveredBlock: (p1: CKUserIdentity, p2: CKUserIdentityLookupInfo) => void | null;

	userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo>;

	constructor(); // inherited from NSObject

	constructor(o: { userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]; });

	constructor(args: interop.Args<{}, CKDiscoverUserIdentitiesOperation.Initializers>);

	initWithUserIdentityLookupInfos(userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]): this;
}

export namespace CKDiscoverUserIdentitiesOperation {
	/** The initializer token objects CKDiscoverUserIdentitiesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]; };
}

/**
 * @since 8.0
 */
export const enum CKErrorCode {

	InternalError = 1,

	PartialFailure = 2,

	NetworkUnavailable = 3,

	NetworkFailure = 4,

	BadContainer = 5,

	ServiceUnavailable = 6,

	RequestRateLimited = 7,

	MissingEntitlement = 8,

	NotAuthenticated = 9,

	PermissionFailure = 10,

	UnknownItem = 11,

	InvalidArguments = 12,

	ResultsTruncated = 13,

	ServerRecordChanged = 14,

	ServerRejectedRequest = 15,

	AssetFileNotFound = 16,

	AssetFileModified = 17,

	IncompatibleVersion = 18,

	ConstraintViolation = 19,

	OperationCancelled = 20,

	ChangeTokenExpired = 21,

	BatchRequestFailed = 22,

	ZoneBusy = 23,

	BadDatabase = 24,

	QuotaExceeded = 25,

	ZoneNotFound = 26,

	LimitExceeded = 27,

	UserDeletedZone = 28,

	TooManyParticipants = 29,

	AlreadyShared = 30,

	ReferenceViolation = 31,

	ManagedAccountRestricted = 32,

	ParticipantMayNeedVerification = 33,

	ServerResponseLost = 34,

	AssetNotAvailable = 35,

	AccountTemporarilyUnavailable = 36,

	ParticipantAlreadyInvited = 37
}

/**
 * @since 8.0
 */
export var CKErrorDomain: string;

/**
 * @since 8.0
 */
export var CKErrorRetryAfterKey: string;

/**
 * @since 15.0
 */
export var CKErrorUserDidResetEncryptedDataKey: string;

/**
 * @since 10.0
 */
export class CKFetchDatabaseChangesOperation extends CKDatabaseOperation {

	changeTokenUpdatedBlock: (p1: CKServerChangeToken) => void | null;

	fetchAllChanges: boolean;

	fetchDatabaseChangesCompletionBlock: (p1: CKServerChangeToken | null, p2: boolean, p3: NSError | null) => void | null;

	previousServerChangeToken: CKServerChangeToken | null;

	recordZoneWithIDChangedBlock: (p1: CKRecordZoneID) => void | null;

	recordZoneWithIDWasDeletedBlock: (p1: CKRecordZoneID) => void | null;

	/**
	 * @since 15.0
	 */
	recordZoneWithIDWasDeletedDueToUserEncryptedDataResetBlock: (p1: CKRecordZoneID) => void | null;

	/**
	 * @since 11.0
	 */
	recordZoneWithIDWasPurgedBlock: (p1: CKRecordZoneID) => void | null;

	resultsLimit: number;

	constructor(); // inherited from NSObject

	constructor(o: { previousServerChangeToken: CKServerChangeToken | null; });

	constructor(args: interop.Args<{}, CKFetchDatabaseChangesOperation.Initializers>);

	initWithPreviousServerChangeToken(previousServerChangeToken: CKServerChangeToken | null): this;
}

export namespace CKFetchDatabaseChangesOperation {
	/** The initializer token objects CKFetchDatabaseChangesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { previousServerChangeToken: CKServerChangeToken | null; };
}

/**
 * @since 8.0
 * @deprecated 10.0
 */
export class CKFetchRecordChangesOperation extends CKDatabaseOperation {

	desiredKeys: NSArray<string> | null;

	fetchRecordChangesCompletionBlock: (p1: CKServerChangeToken | null, p2: NSData | null, p3: NSError | null) => void | null;

	readonly moreComing: boolean;

	previousServerChangeToken: CKServerChangeToken | null;

	recordChangedBlock: (p1: CKRecord) => void | null;

	recordWithIDWasDeletedBlock: (p1: CKRecordID) => void | null;

	recordZoneID: CKRecordZoneID | null;

	resultsLimit: number;

	constructor(); // inherited from NSObject

	constructor(o: { recordZoneID: CKRecordZoneID; previousServerChangeToken: CKServerChangeToken | null; });

	constructor(args: interop.Args<{}, CKFetchRecordChangesOperation.Initializers>);

	initWithRecordZoneIDPreviousServerChangeToken(recordZoneID: CKRecordZoneID, previousServerChangeToken: CKServerChangeToken | null): this;
}

export namespace CKFetchRecordChangesOperation {
	/** The initializer token objects CKFetchRecordChangesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordZoneID: CKRecordZoneID; previousServerChangeToken: CKServerChangeToken | null; };
}

/**
 * @since 12.0
 */
export class CKFetchRecordZoneChangesConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	desiredKeys: NSArray<string> | null;

	previousServerChangeToken: CKServerChangeToken | null;

	resultsLimit: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKFetchRecordZoneChangesConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKFetchRecordZoneChangesConfiguration {
	/** The initializer token objects CKFetchRecordZoneChangesConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CKFetchRecordZoneChangesOperation extends CKDatabaseOperation {

	/**
	 * @since 12.0
	 */
	configurationsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesConfiguration> | null;

	fetchAllChanges: boolean;

	fetchRecordZoneChangesCompletionBlock: (p1: NSError | null) => void | null;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	optionsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesOptions> | null;

	/**
	 * @since 10.0
	 * @deprecated 15.0
	 */
	recordChangedBlock: (p1: CKRecord) => void | null;

	/**
	 * @since 15.0
	 */
	recordWasChangedBlock: (p1: CKRecordID, p2: CKRecord | null, p3: NSError | null) => void | null;

	recordWithIDWasDeletedBlock: (p1: CKRecordID, p2: string) => void | null;

	recordZoneChangeTokensUpdatedBlock: (p1: CKRecordZoneID, p2: CKServerChangeToken | null, p3: NSData | null) => void | null;

	recordZoneFetchCompletionBlock: (p1: CKRecordZoneID, p2: CKServerChangeToken | null, p3: NSData | null, p4: boolean, p5: NSError | null) => void | null;

	recordZoneIDs: NSArray<CKRecordZoneID> | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 12.0
	 */
	constructor(o: { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; configurationsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesConfiguration> | null; });

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	constructor(o: { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; optionsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesOptions> | null; });

	constructor(args: interop.Args<{}, CKFetchRecordZoneChangesOperation.Initializers>);

	/**
	 * @since 12.0
	 */
	initWithRecordZoneIDsConfigurationsByRecordZoneID(recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[], configurationsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesConfiguration> | null): this;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	initWithRecordZoneIDsOptionsByRecordZoneID(recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[], optionsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesOptions> | null): this;
}

export namespace CKFetchRecordZoneChangesOperation {
	/** The initializer token objects CKFetchRecordZoneChangesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; configurationsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesConfiguration> | null; } | { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; optionsByRecordZoneID: NSDictionary<CKRecordZoneID, CKFetchRecordZoneChangesOptions> | null; };
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export class CKFetchRecordZoneChangesOptions extends NSObject implements NSCopying, NSSecureCoding {

	desiredKeys: NSArray<string> | null;

	previousServerChangeToken: CKServerChangeToken | null;

	resultsLimit: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKFetchRecordZoneChangesOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKFetchRecordZoneChangesOptions {
	/** The initializer token objects CKFetchRecordZoneChangesOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class CKFetchRecordZonesOperation extends CKDatabaseOperation {

	static fetchAllRecordZonesOperation(): CKFetchRecordZonesOperation;

	fetchRecordZonesCompletionBlock: (p1: NSDictionary<CKRecordZoneID, CKRecordZone> | null, p2: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perRecordZoneCompletionBlock: (p1: CKRecordZoneID, p2: CKRecordZone | null, p3: NSError | null) => void | null;

	recordZoneIDs: NSArray<CKRecordZoneID> | null;

	constructor(); // inherited from NSObject

	constructor(o: { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; });

	constructor(args: interop.Args<{}, CKFetchRecordZonesOperation.Initializers>);

	initWithRecordZoneIDs(zoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]): this;
}

export namespace CKFetchRecordZonesOperation {
	/** The initializer token objects CKFetchRecordZonesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordZoneIDs: NSArray<CKRecordZoneID> | CKRecordZoneID[]; };
}

/**
 * @since 8.0
 */
export class CKFetchRecordsOperation extends CKDatabaseOperation {

	static fetchCurrentUserRecordOperation(): CKFetchRecordsOperation;

	desiredKeys: NSArray<string> | null;

	fetchRecordsCompletionBlock: (p1: NSDictionary<CKRecordID, CKRecord> | null, p2: NSError | null) => void | null;

	perRecordCompletionBlock: (p1: CKRecord | null, p2: CKRecordID | null, p3: NSError | null) => void | null;

	perRecordProgressBlock: (p1: CKRecordID, p2: number) => void | null;

	recordIDs: NSArray<CKRecordID> | null;

	constructor(); // inherited from NSObject

	constructor(o: { recordIDs: NSArray<CKRecordID> | CKRecordID[]; });

	constructor(args: interop.Args<{}, CKFetchRecordsOperation.Initializers>);

	initWithRecordIDs(recordIDs: NSArray<CKRecordID> | CKRecordID[]): this;
}

export namespace CKFetchRecordsOperation {
	/** The initializer token objects CKFetchRecordsOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordIDs: NSArray<CKRecordID> | CKRecordID[]; };
}

/**
 * @since 10.0
 */
export class CKFetchShareMetadataOperation extends CKOperation {

	fetchShareMetadataCompletionBlock: (p1: NSError | null) => void | null;

	perShareMetadataBlock: (p1: NSURL, p2: CKShareMetadata | null, p3: NSError | null) => void | null;

	rootRecordDesiredKeys: NSArray<string> | null;

	shareURLs: NSArray<NSURL> | null;

	shouldFetchRootRecord: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { shareURLs: NSArray<NSURL> | NSURL[]; });

	constructor(args: interop.Args<{}, CKFetchShareMetadataOperation.Initializers>);

	initWithShareURLs(shareURLs: NSArray<NSURL> | NSURL[]): this;
}

export namespace CKFetchShareMetadataOperation {
	/** The initializer token objects CKFetchShareMetadataOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { shareURLs: NSArray<NSURL> | NSURL[]; };
}

/**
 * @since 10.0
 */
export class CKFetchShareParticipantsOperation extends CKOperation {

	fetchShareParticipantsCompletionBlock: (p1: NSError | null) => void | null;

	perShareParticipantCompletionBlock: (p1: CKUserIdentityLookupInfo, p2: CKShareParticipant | null, p3: NSError | null) => void | null;

	/**
	 * @since 10.0
	 * @deprecated 15.0
	 */
	shareParticipantFetchedBlock: (p1: CKShareParticipant) => void | null;

	userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | null;

	constructor(); // inherited from NSObject

	constructor(o: { userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]; });

	constructor(args: interop.Args<{}, CKFetchShareParticipantsOperation.Initializers>);

	initWithUserIdentityLookupInfos(userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]): this;
}

export namespace CKFetchShareParticipantsOperation {
	/** The initializer token objects CKFetchShareParticipantsOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { userIdentityLookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[]; };
}

/**
 * @since 8.0
 */
export class CKFetchSubscriptionsOperation extends CKDatabaseOperation {

	static fetchAllSubscriptionsOperation(): CKFetchSubscriptionsOperation;

	fetchSubscriptionCompletionBlock: (p1: NSDictionary<string, CKSubscription> | null, p2: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perSubscriptionCompletionBlock: (p1: string, p2: CKSubscription | null, p3: NSError | null) => void | null;

	subscriptionIDs: NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { subscriptionIDs: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, CKFetchSubscriptionsOperation.Initializers>);

	initWithSubscriptionIDs(subscriptionIDs: NSArray<string> | string[]): this;
}

export namespace CKFetchSubscriptionsOperation {
	/** The initializer token objects CKFetchSubscriptionsOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { subscriptionIDs: NSArray<string> | string[]; };
}

/**
 * @since 9.2
 */
export class CKFetchWebAuthTokenOperation extends CKDatabaseOperation {

	APIToken: string | null;

	fetchWebAuthTokenCompletionBlock: (p1: string | null, p2: NSError | null) => void | null;

	constructor(); // inherited from NSObject

	constructor(o: { APIToken: string; });

	constructor(args: interop.Args<{}, CKFetchWebAuthTokenOperation.Initializers>);

	initWithAPIToken(APIToken: string): this;
}

export namespace CKFetchWebAuthTokenOperation {
	/** The initializer token objects CKFetchWebAuthTokenOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { APIToken: string; };
}

/**
 * @since 8.0
 */
export class CKLocationSortDescriptor extends NSSortDescriptor implements NSSecureCoding {

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscending(key: string | null, ascending: boolean): CKLocationSortDescriptor; // inherited from NSSortDescriptor

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscendingComparator(key: string | null, ascending: boolean, cmptr: (p1: any, p2: any) => NSComparisonResult): CKLocationSortDescriptor; // inherited from NSSortDescriptor

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscendingSelector(key: string | null, ascending: boolean, selector: string | null): CKLocationSortDescriptor; // inherited from NSSortDescriptor

	readonly relativeLocation: CLLocation;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { key: string | null; ascending: boolean; }); // inherited from NSSortDescriptor

	/**
	 * @since 4.0
	 */
	constructor(o: { key: string | null; ascending: boolean; comparator: (p1: any, p2: any) => NSComparisonResult; }); // inherited from NSSortDescriptor

	constructor(o: { key: string | null; ascending: boolean; selector: string | null; }); // inherited from NSSortDescriptor

	constructor(o: { key: string; relativeLocation: CLLocation; });

	constructor(args: interop.Args<{}, CKLocationSortDescriptor.Initializers>);

	initWithKeyRelativeLocation(key: string, relativeLocation: CLLocation): this;
}

export namespace CKLocationSortDescriptor {
	/** The initializer token objects CKLocationSortDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { key: string | null; ascending: boolean; } | { key: string | null; ascending: boolean; comparator: (p1: any, p2: any) => NSComparisonResult; } | { key: string | null; ascending: boolean; selector: string | null; } | { key: string; relativeLocation: CLLocation; };
}

/**
 * @since 8.0
 */
export class CKModifyRecordZonesOperation extends CKDatabaseOperation {

	modifyRecordZonesCompletionBlock: (p1: NSArray<CKRecordZone> | null, p2: NSArray<CKRecordZoneID> | null, p3: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perRecordZoneDeleteBlock: (p1: CKRecordZoneID, p2: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perRecordZoneSaveBlock: (p1: CKRecordZoneID, p2: CKRecordZone | null, p3: NSError | null) => void | null;

	recordZoneIDsToDelete: NSArray<CKRecordZoneID> | null;

	recordZonesToSave: NSArray<CKRecordZone> | null;

	constructor(); // inherited from NSObject

	constructor(o: { recordZonesToSave: NSArray<CKRecordZone> | CKRecordZone[] | null; recordZoneIDsToDelete: NSArray<CKRecordZoneID> | CKRecordZoneID[] | null; });

	constructor(args: interop.Args<{}, CKModifyRecordZonesOperation.Initializers>);

	initWithRecordZonesToSaveRecordZoneIDsToDelete(recordZonesToSave: NSArray<CKRecordZone> | CKRecordZone[] | null, recordZoneIDsToDelete: NSArray<CKRecordZoneID> | CKRecordZoneID[] | null): this;
}

export namespace CKModifyRecordZonesOperation {
	/** The initializer token objects CKModifyRecordZonesOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordZonesToSave: NSArray<CKRecordZone> | CKRecordZone[] | null; recordZoneIDsToDelete: NSArray<CKRecordZoneID> | CKRecordZoneID[] | null; };
}

/**
 * @since 8.0
 */
export class CKModifyRecordsOperation extends CKDatabaseOperation {

	atomic: boolean;

	clientChangeTokenData: NSData | null;

	modifyRecordsCompletionBlock: (p1: NSArray<CKRecord> | null, p2: NSArray<CKRecordID> | null, p3: NSError | null) => void | null;

	/**
	 * @since 8.0
	 * @deprecated 15.0
	 */
	perRecordCompletionBlock: (p1: CKRecord, p2: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perRecordDeleteBlock: (p1: CKRecordID, p2: NSError | null) => void | null;

	perRecordProgressBlock: (p1: CKRecord, p2: number) => void | null;

	/**
	 * @since 15.0
	 */
	perRecordSaveBlock: (p1: CKRecordID, p2: CKRecord | null, p3: NSError | null) => void | null;

	recordIDsToDelete: NSArray<CKRecordID> | null;

	recordsToSave: NSArray<CKRecord> | null;

	savePolicy: CKRecordSavePolicy;

	constructor(); // inherited from NSObject

	constructor(o: { recordsToSave: NSArray<CKRecord> | CKRecord[] | null; recordIDsToDelete: NSArray<CKRecordID> | CKRecordID[] | null; });

	constructor(args: interop.Args<{}, CKModifyRecordsOperation.Initializers>);

	initWithRecordsToSaveRecordIDsToDelete(records: NSArray<CKRecord> | CKRecord[] | null, recordIDs: NSArray<CKRecordID> | CKRecordID[] | null): this;
}

export namespace CKModifyRecordsOperation {
	/** The initializer token objects CKModifyRecordsOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recordsToSave: NSArray<CKRecord> | CKRecord[] | null; recordIDsToDelete: NSArray<CKRecordID> | CKRecordID[] | null; };
}

/**
 * @since 8.0
 */
export class CKModifySubscriptionsOperation extends CKDatabaseOperation {

	modifySubscriptionsCompletionBlock: (p1: NSArray<CKSubscription> | null, p2: NSArray<string> | null, p3: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perSubscriptionDeleteBlock: (p1: string, p2: NSError | null) => void | null;

	/**
	 * @since 15.0
	 */
	perSubscriptionSaveBlock: (p1: string, p2: CKSubscription | null, p3: NSError | null) => void | null;

	subscriptionIDsToDelete: NSArray<string> | null;

	subscriptionsToSave: NSArray<CKSubscription> | null;

	constructor(); // inherited from NSObject

	constructor(o: { subscriptionsToSave: NSArray<CKSubscription> | CKSubscription[] | null; subscriptionIDsToDelete: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, CKModifySubscriptionsOperation.Initializers>);

	initWithSubscriptionsToSaveSubscriptionIDsToDelete(subscriptionsToSave: NSArray<CKSubscription> | CKSubscription[] | null, subscriptionIDsToDelete: NSArray<string> | string[] | null): this;
}

export namespace CKModifySubscriptionsOperation {
	/** The initializer token objects CKModifySubscriptionsOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { subscriptionsToSave: NSArray<CKSubscription> | CKSubscription[] | null; subscriptionIDsToDelete: NSArray<string> | string[] | null; };
}

/**
 * @since 8.0
 */
export class CKNotification extends NSObject {

	static notificationFromRemoteNotificationDictionary(notificationDictionary: NSDictionary<any, any>): CKNotification;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly alertActionLocalizationKey: string | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly alertBody: string | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly alertLaunchImage: string | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly alertLocalizationArgs: NSArray<string> | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly alertLocalizationKey: string | null;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly badge: number | null;

	/**
	 * @since 9.0
	 */
	readonly category: string | null;

	readonly containerIdentifier: string | null;

	readonly isPruned: boolean;

	readonly notificationID: CKNotificationID | null;

	readonly notificationType: CKNotificationType;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	readonly soundName: string | null;

	/**
	 * @since 9.0
	 */
	readonly subscriptionID: string | null;

	/**
	 * @since 13.0
	 */
	readonly subscriptionOwnerUserRecordID: CKRecordID | null;

	/**
	 * @since 11.0
	 */
	readonly subtitle: string | null;

	/**
	 * @since 11.0
	 */
	readonly subtitleLocalizationArgs: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	readonly subtitleLocalizationKey: string | null;

	/**
	 * @since 11.0
	 */
	readonly title: string | null;

	/**
	 * @since 11.0
	 */
	readonly titleLocalizationArgs: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	readonly titleLocalizationKey: string | null;
}

export namespace CKNotification {
	/** The initializer token objects CKNotification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class CKNotificationID extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKNotificationID.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKNotificationID {
	/** The initializer token objects CKNotificationID answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class CKNotificationInfo extends NSObject implements NSCopying, NSSecureCoding {

	alertActionLocalizationKey: string | null;

	alertBody: string | null;

	alertLaunchImage: string | null;

	alertLocalizationArgs: NSArray<string> | null;

	alertLocalizationKey: string | null;

	/**
	 * @since 9.0
	 */
	category: string | null;

	/**
	 * @since 11.0
	 */
	collapseIDKey: string | null;

	desiredKeys: NSArray<string> | null;

	shouldBadge: boolean;

	shouldSendContentAvailable: boolean;

	/**
	 * @since 11.0
	 */
	shouldSendMutableContent: boolean;

	soundName: string | null;

	/**
	 * @since 11.0
	 */
	subtitle: string | null;

	/**
	 * @since 11.0
	 */
	subtitleLocalizationArgs: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	subtitleLocalizationKey: string | null;

	/**
	 * @since 11.0
	 */
	title: string | null;

	/**
	 * @since 11.0
	 */
	titleLocalizationArgs: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	titleLocalizationKey: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKNotificationInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKNotificationInfo {
	/** The initializer token objects CKNotificationInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum CKNotificationType {

	Query = 1,

	RecordZone = 2,

	ReadNotification = 3,

	Database = 4
}

/**
 * @since 8.0
 */
export class CKOperation extends NSOperation {

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	allowsCellularAccess: boolean;

	/**
	 * @since 11.0
	 */
	configuration: CKOperationConfiguration;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	container: CKContainer | null;

	/**
	 * @since 11.0
	 */
	group: CKOperationGroup | null;

	/**
	 * @since 9.3
	 * @deprecated 11.0
	 */
	longLived: boolean;

	/**
	 * @since 9.3
	 */
	longLivedOperationWasPersistedBlock: () => void | null;

	/**
	 * @since 9.3
	 */
	readonly operationID: string;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	timeoutIntervalForRequest: number;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	timeoutIntervalForResource: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CKOperation.Initializers>);
}

export namespace CKOperation {
	/** The initializer token objects CKOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class CKOperationConfiguration extends NSObject {

	allowsCellularAccess: boolean;

	container: CKContainer | null;

	longLived: boolean;

	qualityOfService: NSQualityOfService;

	timeoutIntervalForRequest: number;

	timeoutIntervalForResource: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CKOperationConfiguration.Initializers>);
}

export namespace CKOperationConfiguration {
	/** The initializer token objects CKOperationConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class CKOperationGroup extends NSObject implements NSCopying, NSSecureCoding {

	defaultConfiguration: CKOperationConfiguration;

	expectedReceiveSize: CKOperationGroupTransferSize;

	expectedSendSize: CKOperationGroupTransferSize;

	name: string | null;

	readonly operationGroupID: string;

	quantity: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKOperationGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKOperationGroup {
	/** The initializer token objects CKOperationGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum CKOperationGroupTransferSize {

	Unknown = 0,

	Kilobytes = 1,

	Megabytes = 2,

	TensOfMegabytes = 3,

	HundredsOfMegabytes = 4,

	Gigabytes = 5,

	TensOfGigabytes = 6,

	HundredsOfGigabytes = 7
}

/**
 * @since 8.0
 * @deprecated 10.0
 */
export var CKOwnerDefaultName: string;

/**
 * @since 8.0
 */
export var CKPartialErrorsByItemIDKey: string;

/**
 * @since 8.0
 */
export class CKQuery extends NSObject implements NSCopying, NSSecureCoding {

	readonly predicate: NSPredicate;

	readonly recordType: string;

	sortDescriptors: NSArray<NSSortDescriptor> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { recordType: string; predicate: NSPredicate; });

	constructor(args: interop.Args<{}, CKQuery.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRecordTypePredicate(recordType: string, predicate: NSPredicate): this;
}

export namespace CKQuery {
	/** The initializer token objects CKQuery answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { recordType: string; predicate: NSPredicate; };
}

/**
 * @since 8.0
 */
export class CKQueryCursor extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKQueryCursor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKQueryCursor {
	/** The initializer token objects CKQueryCursor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class CKQueryNotification extends CKNotification {

	static notificationFromRemoteNotificationDictionary(notificationDictionary: NSDictionary<any, any>): CKQueryNotification; // inherited from CKNotification

	/**
	 * @since 10.0
	 */
	readonly databaseScope: CKDatabaseScope;

	readonly queryNotificationReason: CKQueryNotificationReason;

	readonly recordFields: NSDictionary<string, any> | null;

	readonly recordID: CKRecordID | null;
}

export namespace CKQueryNotification {
	/** The initializer token objects CKQueryNotification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export const enum CKQueryNotificationReason {

	RecordCreated = 1,

	RecordUpdated = 2,

	RecordDeleted = 3
}

/**
 * @since 8.0
 */
export class CKQueryOperation extends CKDatabaseOperation {

	cursor: CKQueryCursor | null;

	desiredKeys: NSArray<string> | null;

	query: CKQuery | null;

	queryCompletionBlock: (p1: CKQueryCursor | null, p2: NSError | null) => void | null;

	/**
	 * @since 8.0
	 * @deprecated 15.0
	 */
	recordFetchedBlock: (p1: CKRecord) => void | null;

	/**
	 * @since 15.0
	 */
	recordMatchedBlock: (p1: CKRecordID, p2: CKRecord | null, p3: NSError | null) => void | null;

	resultsLimit: number;

	zoneID: CKRecordZoneID | null;

	constructor(); // inherited from NSObject

	constructor(o: { cursor: CKQueryCursor; });

	constructor(o: { query: CKQuery; });

	constructor(args: interop.Args<{}, CKQueryOperation.Initializers>);

	initWithCursor(cursor: CKQueryCursor): this;

	initWithQuery(query: CKQuery): this;
}

export namespace CKQueryOperation {
	/** The initializer token objects CKQueryOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { cursor: CKQueryCursor; } | { query: CKQuery; };
}

/**
 * @since 8.0
 */
export var CKQueryOperationMaximumResults: number;

/**
 * @since 10.0
 */
export class CKQuerySubscription extends CKSubscription implements NSCopying, NSSecureCoding {

	readonly predicate: NSPredicate;

	readonly querySubscriptionOptions: CKQuerySubscriptionOptions;

	readonly recordType: string;

	zoneID: CKRecordZoneID | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { recordType: string; predicate: NSPredicate; options: CKQuerySubscriptionOptions; });

	constructor(o: { recordType: string; predicate: NSPredicate; subscriptionID: string; options: CKQuerySubscriptionOptions; });

	constructor(args: interop.Args<{}, CKQuerySubscription.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithRecordTypePredicateOptions(recordType: string, predicate: NSPredicate, querySubscriptionOptions: CKQuerySubscriptionOptions): this;

	initWithRecordTypePredicateSubscriptionIDOptions(recordType: string, predicate: NSPredicate, subscriptionID: string, querySubscriptionOptions: CKQuerySubscriptionOptions): this;
}

export namespace CKQuerySubscription {
	/** The initializer token objects CKQuerySubscription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { recordType: string; predicate: NSPredicate; options: CKQuerySubscriptionOptions; } | { recordType: string; predicate: NSPredicate; subscriptionID: string; options: CKQuerySubscriptionOptions; };
}

/**
 * @since 10.0
 */
export const enum CKQuerySubscriptionOptions {

	FiresOnRecordCreation = 1,

	FiresOnRecordUpdate = 2,

	FiresOnRecordDeletion = 4,

	FiresOnce = 8
}

/**
 * @since 8.0
 */
export class CKRecord extends NSObject implements CKRecordKeyValueSetting, NSCopying, NSSecureCoding {

	readonly creationDate: Date | null;

	readonly creatorUserRecordID: CKRecordID | null;

	/**
	 * @since 15.0
	 */
	readonly encryptedValues: CKRecordKeyValueSetting;

	readonly lastModifiedUserRecordID: CKRecordID | null;

	readonly modificationDate: Date | null;

	/**
	 * @since 10.0
	 */
	parent: CKReference | null;

	readonly recordChangeTag: string | null;

	readonly recordID: CKRecordID;

	readonly recordType: string;

	/**
	 * @since 10.0
	 */
	readonly share: CKReference | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { recordType: string; });

	constructor(o: { recordType: string; recordID: CKRecordID; });

	constructor(o: { recordType: string; zoneID: CKRecordZoneID; });

	constructor(args: interop.Args<{}, CKRecord.Initializers>);

	allKeys(): NSArray<string>;

	allTokens(): NSArray<string>;

	changedKeys(): NSArray<string>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeSystemFieldsWithCoder(coder: NSCoder): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRecordType(recordType: string): this;

	initWithRecordTypeRecordID(recordType: string, recordID: CKRecordID): this;

	initWithRecordTypeZoneID(recordType: string, zoneID: CKRecordZoneID): this;

	objectForKey(key: string): CKRecordValue | null;

	objectForKeyedSubscript(key: string): CKRecordValue | null;

	setObjectForKey(object: CKRecordValue | null, key: string): void;

	setObjectForKeyedSubscript(object: CKRecordValue | null, key: string): void;

	/**
	 * @since 10.0
	 */
	setParentReferenceFromRecord(parentRecord: CKRecord | null): void;

	/**
	 * @since 10.0
	 */
	setParentReferenceFromRecordID(parentRecordID: CKRecordID | null): void;
}

export namespace CKRecord {
	/** The initializer token objects CKRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { recordType: string; } | { recordType: string; recordID: CKRecordID; } | { recordType: string; zoneID: CKRecordZoneID; };
}

/**
 * @since 8.0
 */
export var CKRecordChangedErrorAncestorRecordKey: string;

/**
 * @since 8.0
 */
export var CKRecordChangedErrorClientRecordKey: string;

/**
 * @since 8.0
 */
export var CKRecordChangedErrorServerRecordKey: string;

/**
 * @since 8.0
 */
export var CKRecordCreationDateKey: string;

/**
 * @since 8.0
 */
export var CKRecordCreatorUserRecordIDKey: string;

/**
 * @since 8.0
 */
export class CKRecordID extends NSObject implements NSCopying, NSSecureCoding {

	readonly recordName: string;

	readonly zoneID: CKRecordZoneID;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { recordName: string; });

	constructor(o: { recordName: string; zoneID: CKRecordZoneID; });

	constructor(args: interop.Args<{}, CKRecordID.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRecordName(recordName: string): this;

	initWithRecordNameZoneID(recordName: string, zoneID: CKRecordZoneID): this;
}

export namespace CKRecordID {
	/** The initializer token objects CKRecordID answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { recordName: string; } | { recordName: string; zoneID: CKRecordZoneID; };
}

/**
 * @since 9.0
 */
export interface CKRecordKeyValueSetting extends NSObjectProtocol {

	allKeys(): NSArray<string>;

	changedKeys(): NSArray<string>;

	objectForKey(key: string): CKRecordValue | null;

	objectForKeyedSubscript(key: string): CKRecordValue | null;

	setObjectForKey(object: CKRecordValue | null, key: string): void;

	setObjectForKeyedSubscript(object: CKRecordValue | null, key: string): void;
}
export var CKRecordKeyValueSetting: {

	prototype: CKRecordKeyValueSetting;
};

/**
 * @since 8.0
 */
export var CKRecordLastModifiedUserRecordIDKey: string;

/**
 * @since 8.0
 */
export var CKRecordModificationDateKey: string;

/**
 * @since 15.0
 */
export var CKRecordNameZoneWideShare: string;

/**
 * @since 10.0
 */
export var CKRecordParentKey: string;

/**
 * @since 8.0
 */
export var CKRecordRecordIDKey: string;

/**
 * @since 8.0
 */
export const enum CKRecordSavePolicy {

	IfServerRecordUnchanged = 0,

	ChangedKeys = 1,

	AllKeys = 2
}

/**
 * @since 10.0
 */
export var CKRecordShareKey: string;

/**
 * @since 10.0
 */
export var CKRecordTypeShare: string;

/**
 * @since 8.0
 */
export var CKRecordTypeUserRecord: string;

export interface CKRecordValue extends NSObjectProtocol {
}
export var CKRecordValue: {

	prototype: CKRecordValue;
};

/**
 * @since 8.0
 */
export class CKRecordZone extends NSObject implements NSCopying, NSSecureCoding {

	static defaultRecordZone(): CKRecordZone;

	readonly capabilities: CKRecordZoneCapabilities;

	/**
	 * @since 26.0
	 */
	encryptionScope: CKRecordZoneEncryptionScope;

	/**
	 * @since 15.0
	 */
	readonly share: CKReference | null;

	readonly zoneID: CKRecordZoneID;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { zoneID: CKRecordZoneID; });

	constructor(o: { zoneName: string; });

	constructor(args: interop.Args<{}, CKRecordZone.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithZoneID(zoneID: CKRecordZoneID): this;

	initWithZoneName(zoneName: string): this;
}

export namespace CKRecordZone {
	/** The initializer token objects CKRecordZone answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { zoneID: CKRecordZoneID; } | { zoneName: string; };
}

/**
 * @since 8.0
 */
export const enum CKRecordZoneCapabilities {

	CapabilityFetchChanges = 1,

	CapabilityAtomic = 2,

	CapabilitySharing = 4,

	CapabilityZoneWideSharing = 8
}

/**
 * @since 8.0
 */
export var CKRecordZoneDefaultName: string;

export const enum CKRecordZoneEncryptionScope {

	PerRecord = 0,

	PerZone = 1
}

/**
 * @since 8.0
 */
export class CKRecordZoneID extends NSObject implements NSCopying, NSSecureCoding {

	readonly ownerName: string;

	readonly zoneName: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { zoneName: string; ownerName: string; });

	constructor(args: interop.Args<{}, CKRecordZoneID.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithZoneNameOwnerName(zoneName: string, ownerName: string): this;
}

export namespace CKRecordZoneID {
	/** The initializer token objects CKRecordZoneID answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { zoneName: string; ownerName: string; };
}

/**
 * @since 8.0
 */
export class CKRecordZoneNotification extends CKNotification {

	static notificationFromRemoteNotificationDictionary(notificationDictionary: NSDictionary<any, any>): CKRecordZoneNotification; // inherited from CKNotification

	/**
	 * @since 10.0
	 */
	readonly databaseScope: CKDatabaseScope;

	readonly recordZoneID: CKRecordZoneID | null;
}

export namespace CKRecordZoneNotification {
	/** The initializer token objects CKRecordZoneNotification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class CKRecordZoneSubscription extends CKSubscription implements NSCopying, NSSecureCoding {

	recordType: string | null;

	readonly zoneID: CKRecordZoneID;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { zoneID: CKRecordZoneID; });

	constructor(o: { zoneID: CKRecordZoneID; subscriptionID: string; });

	constructor(args: interop.Args<{}, CKRecordZoneSubscription.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithZoneID(zoneID: CKRecordZoneID): this;

	initWithZoneIDSubscriptionID(zoneID: CKRecordZoneID, subscriptionID: string): this;
}

export namespace CKRecordZoneSubscription {
	/** The initializer token objects CKRecordZoneSubscription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { zoneID: CKRecordZoneID; } | { zoneID: CKRecordZoneID; subscriptionID: string; };
}

/**
 * @since 8.0
 */
export class CKReference extends NSObject implements CKRecordValue, NSCopying, NSSecureCoding {

	readonly recordID: CKRecordID;

	readonly referenceAction: CKReferenceAction;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { record: CKRecord; action: CKReferenceAction; });

	constructor(o: { recordID: CKRecordID; action: CKReferenceAction; });

	constructor(args: interop.Args<{}, CKReference.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRecordAction(record: CKRecord, action: CKReferenceAction): this;

	initWithRecordIDAction(recordID: CKRecordID, action: CKReferenceAction): this;
}

export namespace CKReference {
	/** The initializer token objects CKReference answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { record: CKRecord; action: CKReferenceAction; } | { recordID: CKRecordID; action: CKReferenceAction; };
}

/**
 * @since 8.0
 */
export const enum CKReferenceAction {

	None = 0,

	DeleteSelf = 1
}

/**
 * @since 8.0
 */
export class CKServerChangeToken extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKServerChangeToken.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKServerChangeToken {
	/** The initializer token objects CKServerChangeToken answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CKShare extends CKRecord implements NSCopying, NSSecureCoding {

	readonly URL: NSURL | null;

	/**
	 * @since 26.0
	 */
	allowsAccessRequests: boolean;

	/**
	 * @since 26.0
	 */
	readonly blockedIdentities: NSArray<CKShareBlockedIdentity>;

	readonly currentUserParticipant: CKShareParticipant | null;

	readonly owner: CKShareParticipant;

	readonly participants: NSArray<CKShareParticipant>;

	publicPermission: CKShareParticipantPermission;

	/**
	 * @since 26.0
	 */
	readonly requesters: NSArray<CKShareAccessRequester>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 15.0
	 */
	constructor(o: { recordZoneID: CKRecordZoneID; });

	constructor(o: { rootRecord: CKRecord; });

	constructor(o: { rootRecord: CKRecord; shareID: CKRecordID; });

	constructor(args: interop.Args<{}, CKShare.Initializers>);

	addParticipant(participant: CKShareParticipant): void;

	/**
	 * @since 26.0
	 */
	blockRequesters(requesters: NSArray<CKShareAccessRequester> | CKShareAccessRequester[]): void;

	/**
	 * @since 26.0
	 */
	denyRequesters(requesters: NSArray<CKShareAccessRequester> | CKShareAccessRequester[]): void;

	/**
	 * @since 15.0
	 */
	initWithRecordZoneID(recordZoneID: CKRecordZoneID): this;

	initWithRootRecord(rootRecord: CKRecord): this;

	initWithRootRecordShareID(rootRecord: CKRecord, shareID: CKRecordID): this;

	/**
	 * @since 18.0
	 */
	oneTimeURLForParticipantID(participantID: string): NSURL | null;

	removeParticipant(participant: CKShareParticipant): void;

	/**
	 * @since 26.0
	 */
	unblockIdentities(blockedIdentities: NSArray<CKShareBlockedIdentity> | CKShareBlockedIdentity[]): void;
}

export namespace CKShare {
	/** The initializer token objects CKShare answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { recordZoneID: CKRecordZoneID; } | { rootRecord: CKRecord; } | { rootRecord: CKRecord; shareID: CKRecordID; };
}

/**
 * @since 26.0
 */
export class CKShareAccessRequester extends NSObject implements NSCopying, NSSecureCoding {

	readonly contact: CNContact;

	readonly participantLookupInfo: CKUserIdentityLookupInfo;

	readonly userIdentity: CKUserIdentity;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKShareAccessRequester.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKShareAccessRequester {
	/** The initializer token objects CKShareAccessRequester answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class CKShareBlockedIdentity extends NSObject implements NSCopying, NSSecureCoding {

	readonly contact: CNContact;

	readonly userIdentity: CKUserIdentity;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKShareBlockedIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKShareBlockedIdentity {
	/** The initializer token objects CKShareBlockedIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CKShareMetadata extends NSObject implements NSCopying, NSSecureCoding {

	readonly containerIdentifier: string;

	/**
	 * @since 15.0
	 */
	readonly hierarchicalRootRecordID: CKRecordID | null;

	readonly ownerIdentity: CKUserIdentity;

	readonly participantPermission: CKShareParticipantPermission;

	/**
	 * @since 12.0
	 */
	readonly participantRole: CKShareParticipantRole;

	readonly participantStatus: CKShareParticipantAcceptanceStatus;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	readonly participantType: CKShareParticipantType;

	readonly rootRecord: CKRecord | null;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	readonly rootRecordID: CKRecordID;

	readonly share: CKShare;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKShareMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKShareMetadata {
	/** The initializer token objects CKShareMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CKShareParticipant extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 18.0
	 */
	static oneTimeURLParticipant(): CKShareParticipant;

	readonly acceptanceStatus: CKShareParticipantAcceptanceStatus;

	/**
	 * @since 26.0
	 */
	readonly dateAddedToShare: Date | null;

	/**
	 * @since 26.0
	 */
	readonly isApprovedRequester: boolean;

	/**
	 * @since 10.0
	 */
	readonly participantID: string;

	permission: CKShareParticipantPermission;

	/**
	 * @since 12.0
	 */
	role: CKShareParticipantRole;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	type: CKShareParticipantType;

	readonly userIdentity: CKUserIdentity;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKShareParticipant.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKShareParticipant {
	/** The initializer token objects CKShareParticipant answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum CKShareParticipantAcceptanceStatus {

	Unknown = 0,

	Pending = 1,

	Accepted = 2,

	Removed = 3
}

/**
 * @since 10.0
 */
export const enum CKShareParticipantPermission {

	Unknown = 0,

	None = 1,

	ReadOnly = 2,

	ReadWrite = 3
}

/**
 * @since 12.0
 */
export const enum CKShareParticipantRole {

	Unknown = 0,

	Owner = 1,

	PrivateUser = 3,

	PublicUser = 4,

	Administrator = 2
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export const enum CKShareParticipantType {

	Unknown = 0,

	Owner = 1,

	PrivateUser = 3,

	PublicUser = 4
}

/**
 * @since 26.0
 */
export class CKShareRequestAccessOperation extends CKOperation {

	perShareAccessRequestCompletionBlock: (p1: NSURL, p2: NSError | null) => void | null;

	shareRequestAccessCompletionBlock: (p1: NSError | null) => void | null;

	shareURLs: NSArray<NSURL> | null;

	constructor(); // inherited from NSObject

	constructor(o: { shareURLs: NSArray<NSURL> | NSURL[]; });

	constructor(args: interop.Args<{}, CKShareRequestAccessOperation.Initializers>);

	initWithShareURLs(shareURLs: NSArray<NSURL> | NSURL[]): this;
}

export namespace CKShareRequestAccessOperation {
	/** The initializer token objects CKShareRequestAccessOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { shareURLs: NSArray<NSURL> | NSURL[]; };
}

/**
 * @since 10.0
 */
export var CKShareThumbnailImageDataKey: string;

/**
 * @since 10.0
 */
export var CKShareTitleKey: string;

/**
 * @since 10.0
 */
export var CKShareTypeKey: string;

/**
 * @since 16.0
 */
export const enum CKSharingParticipantAccessOption {

	AnyoneWithLink = 1,

	SpecifiedRecipientsOnly = 2,

	Any = 3
}

/**
 * @since 16.0
 */
export const enum CKSharingParticipantPermissionOption {

	ReadOnly = 1,

	ReadWrite = 2,

	Any = 3
}

/**
 * @since 8.0
 */
export class CKSubscription extends NSObject implements NSCopying, NSSecureCoding {

	notificationInfo: CKNotificationInfo | null;

	readonly subscriptionID: string;

	readonly subscriptionType: CKSubscriptionType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKSubscription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKSubscription {
	/** The initializer token objects CKSubscription answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum CKSubscriptionType {

	Query = 1,

	RecordZone = 2,

	Database = 3
}

/**
 * @since 17.0
 */
export class CKSyncEngine extends NSObject {

	readonly database: CKDatabase;

	readonly state: CKSyncEngineState;

	constructor(o: { configuration: CKSyncEngineConfiguration; });

	constructor(args: interop.Args<{}, CKSyncEngine.Initializers>);

	cancelOperationsWithCompletionHandler(completionHandler: () => void | null): void;

	fetchChangesWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	fetchChangesWithOptionsCompletionHandler(options: CKSyncEngineFetchChangesOptions, completionHandler: (p1: NSError | null) => void | null): void;

	initWithConfiguration(configuration: CKSyncEngineConfiguration): this;

	sendChangesWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	sendChangesWithOptionsCompletionHandler(options: CKSyncEngineSendChangesOptions, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace CKSyncEngine {
	/** The initializer token objects CKSyncEngine answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: CKSyncEngineConfiguration; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineAccountChangeEvent extends CKSyncEngineEvent {

	readonly changeType: CKSyncEngineAccountChangeType;

	readonly currentUser: CKRecordID | null;

	readonly previousUser: CKRecordID | null;
}

export namespace CKSyncEngineAccountChangeEvent {
	/** The initializer token objects CKSyncEngineAccountChangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CKSyncEngineAccountChangeType {

	SignIn = 0,

	SignOut = 1,

	SwitchAccounts = 2
}

/**
 * @since 17.0
 */
export class CKSyncEngineConfiguration extends NSObject {

	automaticallySync: boolean;

	database: CKDatabase;

	delegate: CKSyncEngineDelegate | null;

	stateSerialization: CKSyncEngineStateSerialization | null;

	subscriptionID: string | null;

	constructor(o: { database: CKDatabase; stateSerialization: CKSyncEngineStateSerialization | null; delegate: CKSyncEngineDelegate; });

	constructor(args: interop.Args<{}, CKSyncEngineConfiguration.Initializers>);

	initWithDatabaseStateSerializationDelegate(database: CKDatabase, stateSerialization: CKSyncEngineStateSerialization | null, delegate: CKSyncEngineDelegate): this;
}

export namespace CKSyncEngineConfiguration {
	/** The initializer token objects CKSyncEngineConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { database: CKDatabase; stateSerialization: CKSyncEngineStateSerialization | null; delegate: CKSyncEngineDelegate; };
}

/**
 * @since 17.0
 */
export interface CKSyncEngineDelegate extends NSObjectProtocol {

	syncEngineHandleEvent(syncEngine: CKSyncEngine, event: CKSyncEngineEvent): void;

	syncEngineNextFetchChangesOptionsForContext?(syncEngine: CKSyncEngine, context: CKSyncEngineFetchChangesContext): CKSyncEngineFetchChangesOptions;

	syncEngineNextRecordZoneChangeBatchForContext(syncEngine: CKSyncEngine, context: CKSyncEngineSendChangesContext): CKSyncEngineRecordZoneChangeBatch | null;
}
export var CKSyncEngineDelegate: {

	prototype: CKSyncEngineDelegate;
};

/**
 * @since 17.0
 */
export class CKSyncEngineDidFetchChangesEvent extends CKSyncEngineEvent {

	/**
	 * @since 17.2
	 */
	readonly context: CKSyncEngineFetchChangesContext;
}

export namespace CKSyncEngineDidFetchChangesEvent {
	/** The initializer token objects CKSyncEngineDidFetchChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineDidFetchRecordZoneChangesEvent extends CKSyncEngineEvent {

	readonly error: NSError | null;

	readonly zoneID: CKRecordZoneID;
}

export namespace CKSyncEngineDidFetchRecordZoneChangesEvent {
	/** The initializer token objects CKSyncEngineDidFetchRecordZoneChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineDidSendChangesEvent extends CKSyncEngineEvent {

	readonly context: CKSyncEngineSendChangesContext;
}

export namespace CKSyncEngineDidSendChangesEvent {
	/** The initializer token objects CKSyncEngineDidSendChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineEvent extends NSObject {

	readonly accountChangeEvent: CKSyncEngineAccountChangeEvent;

	readonly didFetchChangesEvent: CKSyncEngineDidFetchChangesEvent;

	readonly didFetchRecordZoneChangesEvent: CKSyncEngineDidFetchRecordZoneChangesEvent;

	readonly didSendChangesEvent: CKSyncEngineDidSendChangesEvent;

	readonly fetchedDatabaseChangesEvent: CKSyncEngineFetchedDatabaseChangesEvent;

	readonly fetchedRecordZoneChangesEvent: CKSyncEngineFetchedRecordZoneChangesEvent;

	readonly sentDatabaseChangesEvent: CKSyncEngineSentDatabaseChangesEvent;

	readonly sentRecordZoneChangesEvent: CKSyncEngineSentRecordZoneChangesEvent;

	readonly stateUpdateEvent: CKSyncEngineStateUpdateEvent;

	readonly type: CKSyncEngineEventType;

	readonly willFetchChangesEvent: CKSyncEngineWillFetchChangesEvent;

	readonly willFetchRecordZoneChangesEvent: CKSyncEngineWillFetchRecordZoneChangesEvent;

	readonly willSendChangesEvent: CKSyncEngineWillSendChangesEvent;
}

export namespace CKSyncEngineEvent {
	/** The initializer token objects CKSyncEngineEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CKSyncEngineEventType {

	StateUpdate = 0,

	AccountChange = 1,

	FetchedDatabaseChanges = 2,

	FetchedRecordZoneChanges = 3,

	SentDatabaseChanges = 4,

	SentRecordZoneChanges = 5,

	WillFetchChanges = 6,

	WillFetchRecordZoneChanges = 7,

	DidFetchRecordZoneChanges = 8,

	DidFetchChanges = 9,

	WillSendChanges = 10,

	DidSendChanges = 11
}

/**
 * @since 17.0
 */
export class CKSyncEngineFailedRecordSave extends NSObject {

	readonly error: NSError;

	readonly record: CKRecord;
}

export namespace CKSyncEngineFailedRecordSave {
	/** The initializer token objects CKSyncEngineFailedRecordSave answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFailedZoneSave extends NSObject {

	readonly error: NSError;

	readonly recordZone: CKRecordZone;
}

export namespace CKSyncEngineFailedZoneSave {
	/** The initializer token objects CKSyncEngineFailedZoneSave answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchChangesContext extends NSObject {

	readonly options: CKSyncEngineFetchChangesOptions;

	readonly reason: CKSyncEngineSyncReason;
}

export namespace CKSyncEngineFetchChangesContext {
	/** The initializer token objects CKSyncEngineFetchChangesContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchChangesOptions extends NSObject implements NSCopying {

	operationGroup: CKOperationGroup;

	prioritizedZoneIDs: NSArray<CKRecordZoneID>;

	scope: CKSyncEngineFetchChangesScope;

	constructor(); // inherited from NSObject

	constructor(o: { scope: CKSyncEngineFetchChangesScope | null; });

	constructor(args: interop.Args<{}, CKSyncEngineFetchChangesOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithScope(scope: CKSyncEngineFetchChangesScope | null): this;
}

export namespace CKSyncEngineFetchChangesOptions {
	/** The initializer token objects CKSyncEngineFetchChangesOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { scope: CKSyncEngineFetchChangesScope | null; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchChangesScope extends NSObject implements NSCopying {

	readonly excludedZoneIDs: NSSet<CKRecordZoneID>;

	readonly zoneIDs: NSSet<CKRecordZoneID> | null;

	constructor(); // inherited from NSObject

	constructor(o: { excludedZoneIDs: NSSet<CKRecordZoneID>; });

	constructor(o: { zoneIDs: NSSet<CKRecordZoneID> | null; });

	constructor(args: interop.Args<{}, CKSyncEngineFetchChangesScope.Initializers>);

	/**
	 * @since 17.2
	 */
	containsZoneID(zoneID: CKRecordZoneID): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithExcludedZoneIDs(zoneIDs: NSSet<CKRecordZoneID>): this;

	initWithZoneIDs(zoneIDs: NSSet<CKRecordZoneID> | null): this;
}

export namespace CKSyncEngineFetchChangesScope {
	/** The initializer token objects CKSyncEngineFetchChangesScope answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { excludedZoneIDs: NSSet<CKRecordZoneID>; } | { zoneIDs: NSSet<CKRecordZoneID> | null; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchedDatabaseChangesEvent extends CKSyncEngineEvent {

	readonly deletions: NSArray<CKSyncEngineFetchedZoneDeletion>;

	readonly modifications: NSArray<CKRecordZone>;
}

export namespace CKSyncEngineFetchedDatabaseChangesEvent {
	/** The initializer token objects CKSyncEngineFetchedDatabaseChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchedRecordDeletion extends NSObject {

	readonly recordID: CKRecordID;

	readonly recordType: string;
}

export namespace CKSyncEngineFetchedRecordDeletion {
	/** The initializer token objects CKSyncEngineFetchedRecordDeletion answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchedRecordZoneChangesEvent extends CKSyncEngineEvent {

	readonly deletions: NSArray<CKSyncEngineFetchedRecordDeletion>;

	readonly modifications: NSArray<CKRecord>;
}

export namespace CKSyncEngineFetchedRecordZoneChangesEvent {
	/** The initializer token objects CKSyncEngineFetchedRecordZoneChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineFetchedZoneDeletion extends NSObject {

	readonly reason: CKSyncEngineZoneDeletionReason;

	readonly zoneID: CKRecordZoneID;
}

export namespace CKSyncEngineFetchedZoneDeletion {
	/** The initializer token objects CKSyncEngineFetchedZoneDeletion answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEnginePendingDatabaseChange extends NSObject {

	readonly type: CKSyncEnginePendingDatabaseChangeType;

	readonly zoneID: CKRecordZoneID;
}

export namespace CKSyncEnginePendingDatabaseChange {
	/** The initializer token objects CKSyncEnginePendingDatabaseChange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CKSyncEnginePendingDatabaseChangeType {

	SaveZone = 0,

	DeleteZone = 1
}

/**
 * @since 17.0
 */
export class CKSyncEnginePendingRecordZoneChange extends NSObject {

	readonly recordID: CKRecordID;

	readonly type: CKSyncEnginePendingRecordZoneChangeType;

	constructor(o: { recordID: CKRecordID; type: CKSyncEnginePendingRecordZoneChangeType; });

	constructor(args: interop.Args<{}, CKSyncEnginePendingRecordZoneChange.Initializers>);

	initWithRecordIDType(recordID: CKRecordID, type: CKSyncEnginePendingRecordZoneChangeType): this;
}

export namespace CKSyncEnginePendingRecordZoneChange {
	/** The initializer token objects CKSyncEnginePendingRecordZoneChange answers to, for [interop.initializer.args]. */
	type Initializers = { recordID: CKRecordID; type: CKSyncEnginePendingRecordZoneChangeType; };
}

export const enum CKSyncEnginePendingRecordZoneChangeType {

	SaveRecord = 0,

	DeleteRecord = 1
}

/**
 * @since 17.0
 */
export class CKSyncEnginePendingZoneDelete extends CKSyncEnginePendingDatabaseChange {

	constructor(o: { zoneID: CKRecordZoneID; });

	constructor(args: interop.Args<{}, CKSyncEnginePendingZoneDelete.Initializers>);

	initWithZoneID(zoneID: CKRecordZoneID): this;
}

export namespace CKSyncEnginePendingZoneDelete {
	/** The initializer token objects CKSyncEnginePendingZoneDelete answers to, for [interop.initializer.args]. */
	type Initializers = { zoneID: CKRecordZoneID; };
}

/**
 * @since 17.0
 */
export class CKSyncEnginePendingZoneSave extends CKSyncEnginePendingDatabaseChange {

	constructor(o: { zone: CKRecordZone; });

	constructor(args: interop.Args<{}, CKSyncEnginePendingZoneSave.Initializers>);

	initWithZone(zone: CKRecordZone): this;
}

export namespace CKSyncEnginePendingZoneSave {
	/** The initializer token objects CKSyncEnginePendingZoneSave answers to, for [interop.initializer.args]. */
	type Initializers = { zone: CKRecordZone; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineRecordZoneChangeBatch extends NSObject {

	atomicByZone: boolean;

	readonly recordIDsToDelete: NSArray<CKRecordID>;

	readonly recordsToSave: NSArray<CKRecord>;

	constructor(o: { pendingChanges: NSArray<CKSyncEnginePendingRecordZoneChange> | CKSyncEnginePendingRecordZoneChange[]; recordProvider: (p1: CKRecordID) => CKRecord | null; });

	constructor(o: { recordsToSave: NSArray<CKRecord> | CKRecord[] | null; recordIDsToDelete: NSArray<CKRecordID> | CKRecordID[] | null; atomicByZone: boolean; });

	constructor(args: interop.Args<{}, CKSyncEngineRecordZoneChangeBatch.Initializers>);

	initWithPendingChangesRecordProvider(pendingChanges: NSArray<CKSyncEnginePendingRecordZoneChange> | CKSyncEnginePendingRecordZoneChange[], recordProvider: (p1: CKRecordID) => CKRecord | null): this;

	initWithRecordsToSaveRecordIDsToDeleteAtomicByZone(recordsToSave: NSArray<CKRecord> | CKRecord[] | null, recordIDsToDelete: NSArray<CKRecordID> | CKRecordID[] | null, atomicByZone: boolean): this;
}

export namespace CKSyncEngineRecordZoneChangeBatch {
	/** The initializer token objects CKSyncEngineRecordZoneChangeBatch answers to, for [interop.initializer.args]. */
	type Initializers = { pendingChanges: NSArray<CKSyncEnginePendingRecordZoneChange> | CKSyncEnginePendingRecordZoneChange[]; recordProvider: (p1: CKRecordID) => CKRecord | null; } | { recordsToSave: NSArray<CKRecord> | CKRecord[] | null; recordIDsToDelete: NSArray<CKRecordID> | CKRecordID[] | null; atomicByZone: boolean; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineSendChangesContext extends NSObject {

	readonly options: CKSyncEngineSendChangesOptions;

	readonly reason: CKSyncEngineSyncReason;
}

export namespace CKSyncEngineSendChangesContext {
	/** The initializer token objects CKSyncEngineSendChangesContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineSendChangesOptions extends NSObject implements NSCopying {

	operationGroup: CKOperationGroup;

	scope: CKSyncEngineSendChangesScope;

	constructor(); // inherited from NSObject

	constructor(o: { scope: CKSyncEngineSendChangesScope | null; });

	constructor(args: interop.Args<{}, CKSyncEngineSendChangesOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithScope(scope: CKSyncEngineSendChangesScope | null): this;
}

export namespace CKSyncEngineSendChangesOptions {
	/** The initializer token objects CKSyncEngineSendChangesOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { scope: CKSyncEngineSendChangesScope | null; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineSendChangesScope extends NSObject implements NSCopying {

	readonly excludedZoneIDs: NSSet<CKRecordZoneID>;

	readonly recordIDs: NSSet<CKRecordID> | null;

	readonly zoneIDs: NSSet<CKRecordZoneID> | null;

	constructor(); // inherited from NSObject

	constructor(o: { excludedZoneIDs: NSSet<CKRecordZoneID>; });

	constructor(o: { recordIDs: NSSet<CKRecordID> | null; });

	constructor(o: { zoneIDs: NSSet<CKRecordZoneID> | null; });

	constructor(args: interop.Args<{}, CKSyncEngineSendChangesScope.Initializers>);

	containsPendingRecordZoneChange(pendingRecordZoneChange: CKSyncEnginePendingRecordZoneChange): boolean;

	containsRecordID(recordID: CKRecordID): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithExcludedZoneIDs(excludedZoneIDs: NSSet<CKRecordZoneID>): this;

	initWithRecordIDs(recordIDs: NSSet<CKRecordID> | null): this;

	initWithZoneIDs(zoneIDs: NSSet<CKRecordZoneID> | null): this;
}

export namespace CKSyncEngineSendChangesScope {
	/** The initializer token objects CKSyncEngineSendChangesScope answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { excludedZoneIDs: NSSet<CKRecordZoneID>; } | { recordIDs: NSSet<CKRecordID> | null; } | { zoneIDs: NSSet<CKRecordZoneID> | null; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineSentDatabaseChangesEvent extends CKSyncEngineEvent {

	readonly deletedZoneIDs: NSArray<CKRecordZoneID>;

	readonly failedZoneDeletes: NSDictionary<CKRecordZoneID, NSError>;

	readonly failedZoneSaves: NSArray<CKSyncEngineFailedZoneSave>;

	readonly savedZones: NSArray<CKRecordZone>;
}

export namespace CKSyncEngineSentDatabaseChangesEvent {
	/** The initializer token objects CKSyncEngineSentDatabaseChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineSentRecordZoneChangesEvent extends CKSyncEngineEvent {

	readonly deletedRecordIDs: NSArray<CKRecordID>;

	readonly failedRecordDeletes: NSDictionary<CKRecordID, NSError>;

	readonly failedRecordSaves: NSArray<CKSyncEngineFailedRecordSave>;

	readonly savedRecords: NSArray<CKRecord>;
}

export namespace CKSyncEngineSentRecordZoneChangesEvent {
	/** The initializer token objects CKSyncEngineSentRecordZoneChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineState extends NSObject {

	hasPendingUntrackedChanges: boolean;

	readonly pendingDatabaseChanges: NSArray<CKSyncEnginePendingDatabaseChange>;

	readonly pendingRecordZoneChanges: NSArray<CKSyncEnginePendingRecordZoneChange>;

	readonly zoneIDsWithUnfetchedServerChanges: NSArray<CKRecordZoneID>;

	addPendingDatabaseChanges(changes: NSArray<CKSyncEnginePendingDatabaseChange> | CKSyncEnginePendingDatabaseChange[]): void;

	addPendingRecordZoneChanges(changes: NSArray<CKSyncEnginePendingRecordZoneChange> | CKSyncEnginePendingRecordZoneChange[]): void;

	removePendingDatabaseChanges(changes: NSArray<CKSyncEnginePendingDatabaseChange> | CKSyncEnginePendingDatabaseChange[]): void;

	removePendingRecordZoneChanges(changes: NSArray<CKSyncEnginePendingRecordZoneChange> | CKSyncEnginePendingRecordZoneChange[]): void;
}

export namespace CKSyncEngineState {
	/** The initializer token objects CKSyncEngineState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineStateSerialization extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKSyncEngineStateSerialization.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKSyncEngineStateSerialization {
	/** The initializer token objects CKSyncEngineStateSerialization answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class CKSyncEngineStateUpdateEvent extends CKSyncEngineEvent {

	readonly stateSerialization: CKSyncEngineStateSerialization;
}

export namespace CKSyncEngineStateUpdateEvent {
	/** The initializer token objects CKSyncEngineStateUpdateEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CKSyncEngineSyncReason {

	Scheduled = 0,

	Manual = 1
}

/**
 * @since 17.0
 */
export class CKSyncEngineWillFetchChangesEvent extends CKSyncEngineEvent {

	/**
	 * @since 17.2
	 */
	readonly context: CKSyncEngineFetchChangesContext;
}

export namespace CKSyncEngineWillFetchChangesEvent {
	/** The initializer token objects CKSyncEngineWillFetchChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineWillFetchRecordZoneChangesEvent extends CKSyncEngineEvent {

	readonly zoneID: CKRecordZoneID;
}

export namespace CKSyncEngineWillFetchRecordZoneChangesEvent {
	/** The initializer token objects CKSyncEngineWillFetchRecordZoneChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CKSyncEngineWillSendChangesEvent extends CKSyncEngineEvent {

	readonly context: CKSyncEngineSendChangesContext;
}

export namespace CKSyncEngineWillSendChangesEvent {
	/** The initializer token objects CKSyncEngineWillSendChangesEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CKSyncEngineZoneDeletionReason {

	Deleted = 0,

	Purged = 1,

	EncryptedDataReset = 2
}

/**
 * @since 16.0
 */
export class CKSystemSharingUIObserver extends NSObject {

	systemSharingUIDidSaveShareBlock: (p1: CKRecordID, p2: CKShare | null, p3: NSError | null) => void | null;

	systemSharingUIDidStopSharingBlock: (p1: CKRecordID, p2: NSError | null) => void | null;

	constructor(o: { container: CKContainer; });

	constructor(args: interop.Args<{}, CKSystemSharingUIObserver.Initializers>);

	initWithContainer(container: CKContainer): this;
}

export namespace CKSystemSharingUIObserver {
	/** The initializer token objects CKSystemSharingUIObserver answers to, for [interop.initializer.args]. */
	type Initializers = { container: CKContainer; };
}

/**
 * @since 10.0
 */
export class CKUserIdentity extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	readonly contactIdentifiers: NSArray<string>;

	readonly hasiCloudAccount: boolean;

	readonly lookupInfo: CKUserIdentityLookupInfo | null;

	readonly nameComponents: NSPersonNameComponents | null;

	readonly userRecordID: CKRecordID | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CKUserIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CKUserIdentity {
	/** The initializer token objects CKUserIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CKUserIdentityLookupInfo extends NSObject implements NSCopying, NSSecureCoding {

	static lookupInfosWithEmails(emails: NSArray<string> | string[]): NSArray<CKUserIdentityLookupInfo>;

	static lookupInfosWithPhoneNumbers(phoneNumbers: NSArray<string> | string[]): NSArray<CKUserIdentityLookupInfo>;

	static lookupInfosWithRecordIDs(recordIDs: NSArray<CKRecordID> | CKRecordID[]): NSArray<CKUserIdentityLookupInfo>;

	readonly emailAddress: string | null;

	readonly phoneNumber: string | null;

	readonly userRecordID: CKRecordID | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { emailAddress: string; });

	constructor(o: { phoneNumber: string; });

	constructor(o: { userRecordID: CKRecordID; });

	constructor(args: interop.Args<{}, CKUserIdentityLookupInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithEmailAddress(emailAddress: string): this;

	initWithPhoneNumber(phoneNumber: string): this;

	initWithUserRecordID(userRecordID: CKRecordID): this;
}

export namespace CKUserIdentityLookupInfo {
	/** The initializer token objects CKUserIdentityLookupInfo answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { emailAddress: string; } | { phoneNumber: string; } | { userRecordID: CKRecordID; };
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CKAllowedSharingOptions, CKContainer, CKShare } from "ns:native/ios/CloudKit";

export interface NSItemProvider {

	/**
	 * @since 16.0
	 */
	registerCKShareContainerAllowedSharingOptions(share: CKShare, container: CKContainer, allowedOptions: CKAllowedSharingOptions): void;

	/**
	 * @since 16.0
	 */
	registerCKShareWithContainerAllowedSharingOptionsPreparationHandler(container: CKContainer, allowedOptions: CKAllowedSharingOptions, preparationHandler: (p1: (p1: CKShare | null, p2: NSError | null) => void) => void): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CloudKit": typeof import("ns:native/ios/CloudKit");
	}
}

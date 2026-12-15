/// <reference path="./ns!CloudKit.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
declare var CKAcceptSharesOperation: typeof import("ns:native/ios/CloudKit").CKAcceptSharesOperation;
type CKAcceptSharesOperation = import("ns:native/ios/CloudKit").CKAcceptSharesOperation;
declare namespace CKAcceptSharesOperation { type Initializers = import("ns:native/ios/CloudKit").CKAcceptSharesOperation.Initializers; }
declare var CKAccountChangedNotification: typeof import("ns:native/ios/CloudKit").CKAccountChangedNotification;
declare var CKAccountStatus: typeof import("ns:native/ios/CloudKit").CKAccountStatus;
type CKAccountStatus = import("ns:native/ios/CloudKit").CKAccountStatus;
declare namespace CKAccountStatus { type CouldNotDetermine = import("ns:native/ios/CloudKit").CKAccountStatus.CouldNotDetermine; type Available = import("ns:native/ios/CloudKit").CKAccountStatus.Available; type Restricted = import("ns:native/ios/CloudKit").CKAccountStatus.Restricted; type NoAccount = import("ns:native/ios/CloudKit").CKAccountStatus.NoAccount; type TemporarilyUnavailable = import("ns:native/ios/CloudKit").CKAccountStatus.TemporarilyUnavailable; }
declare var CKAllowedSharingOptions: typeof import("ns:native/ios/CloudKit").CKAllowedSharingOptions;
type CKAllowedSharingOptions = import("ns:native/ios/CloudKit").CKAllowedSharingOptions;
declare namespace CKAllowedSharingOptions { type Initializers = import("ns:native/ios/CloudKit").CKAllowedSharingOptions.Initializers; }
declare var CKApplicationPermissionStatus: typeof import("ns:native/ios/CloudKit").CKApplicationPermissionStatus;
type CKApplicationPermissionStatus = import("ns:native/ios/CloudKit").CKApplicationPermissionStatus;
declare namespace CKApplicationPermissionStatus { type InitialState = import("ns:native/ios/CloudKit").CKApplicationPermissionStatus.InitialState; type CouldNotComplete = import("ns:native/ios/CloudKit").CKApplicationPermissionStatus.CouldNotComplete; type Denied = import("ns:native/ios/CloudKit").CKApplicationPermissionStatus.Denied; type Granted = import("ns:native/ios/CloudKit").CKApplicationPermissionStatus.Granted; }
declare var CKApplicationPermissions: typeof import("ns:native/ios/CloudKit").CKApplicationPermissions;
type CKApplicationPermissions = import("ns:native/ios/CloudKit").CKApplicationPermissions;
declare namespace CKApplicationPermissions { type UserDiscoverability = import("ns:native/ios/CloudKit").CKApplicationPermissions.UserDiscoverability; }
declare var CKAsset: typeof import("ns:native/ios/CloudKit").CKAsset;
type CKAsset = import("ns:native/ios/CloudKit").CKAsset;
declare namespace CKAsset { type Initializers = import("ns:native/ios/CloudKit").CKAsset.Initializers; }
declare var CKContainer: typeof import("ns:native/ios/CloudKit").CKContainer;
type CKContainer = import("ns:native/ios/CloudKit").CKContainer;
declare namespace CKContainer { type Initializers = import("ns:native/ios/CloudKit").CKContainer.Initializers; }
declare var CKCurrentUserDefaultName: typeof import("ns:native/ios/CloudKit").CKCurrentUserDefaultName;
declare var CKDatabase: typeof import("ns:native/ios/CloudKit").CKDatabase;
type CKDatabase = import("ns:native/ios/CloudKit").CKDatabase;
declare namespace CKDatabase { type Initializers = import("ns:native/ios/CloudKit").CKDatabase.Initializers; }
declare var CKDatabaseNotification: typeof import("ns:native/ios/CloudKit").CKDatabaseNotification;
type CKDatabaseNotification = import("ns:native/ios/CloudKit").CKDatabaseNotification;
declare namespace CKDatabaseNotification { type Initializers = import("ns:native/ios/CloudKit").CKDatabaseNotification.Initializers; }
declare var CKDatabaseOperation: typeof import("ns:native/ios/CloudKit").CKDatabaseOperation;
type CKDatabaseOperation = import("ns:native/ios/CloudKit").CKDatabaseOperation;
declare namespace CKDatabaseOperation { type Initializers = import("ns:native/ios/CloudKit").CKDatabaseOperation.Initializers; }
declare var CKDatabaseScope: typeof import("ns:native/ios/CloudKit").CKDatabaseScope;
type CKDatabaseScope = import("ns:native/ios/CloudKit").CKDatabaseScope;
declare namespace CKDatabaseScope { type Public = import("ns:native/ios/CloudKit").CKDatabaseScope.Public; type Private = import("ns:native/ios/CloudKit").CKDatabaseScope.Private; type Shared = import("ns:native/ios/CloudKit").CKDatabaseScope.Shared; }
declare var CKDatabaseSubscription: typeof import("ns:native/ios/CloudKit").CKDatabaseSubscription;
type CKDatabaseSubscription = import("ns:native/ios/CloudKit").CKDatabaseSubscription;
declare namespace CKDatabaseSubscription { type Initializers = import("ns:native/ios/CloudKit").CKDatabaseSubscription.Initializers; }
declare var CKDiscoverAllUserIdentitiesOperation: typeof import("ns:native/ios/CloudKit").CKDiscoverAllUserIdentitiesOperation;
type CKDiscoverAllUserIdentitiesOperation = import("ns:native/ios/CloudKit").CKDiscoverAllUserIdentitiesOperation;
declare namespace CKDiscoverAllUserIdentitiesOperation { type Initializers = import("ns:native/ios/CloudKit").CKDiscoverAllUserIdentitiesOperation.Initializers; }
declare var CKDiscoverUserIdentitiesOperation: typeof import("ns:native/ios/CloudKit").CKDiscoverUserIdentitiesOperation;
type CKDiscoverUserIdentitiesOperation = import("ns:native/ios/CloudKit").CKDiscoverUserIdentitiesOperation;
declare namespace CKDiscoverUserIdentitiesOperation { type Initializers = import("ns:native/ios/CloudKit").CKDiscoverUserIdentitiesOperation.Initializers; }
declare var CKErrorCode: typeof import("ns:native/ios/CloudKit").CKErrorCode;
type CKErrorCode = import("ns:native/ios/CloudKit").CKErrorCode;
declare namespace CKErrorCode { type InternalError = import("ns:native/ios/CloudKit").CKErrorCode.InternalError; type PartialFailure = import("ns:native/ios/CloudKit").CKErrorCode.PartialFailure; type NetworkUnavailable = import("ns:native/ios/CloudKit").CKErrorCode.NetworkUnavailable; type NetworkFailure = import("ns:native/ios/CloudKit").CKErrorCode.NetworkFailure; type BadContainer = import("ns:native/ios/CloudKit").CKErrorCode.BadContainer; type ServiceUnavailable = import("ns:native/ios/CloudKit").CKErrorCode.ServiceUnavailable; type RequestRateLimited = import("ns:native/ios/CloudKit").CKErrorCode.RequestRateLimited; type MissingEntitlement = import("ns:native/ios/CloudKit").CKErrorCode.MissingEntitlement; type NotAuthenticated = import("ns:native/ios/CloudKit").CKErrorCode.NotAuthenticated; type PermissionFailure = import("ns:native/ios/CloudKit").CKErrorCode.PermissionFailure; type UnknownItem = import("ns:native/ios/CloudKit").CKErrorCode.UnknownItem; type InvalidArguments = import("ns:native/ios/CloudKit").CKErrorCode.InvalidArguments; type ResultsTruncated = import("ns:native/ios/CloudKit").CKErrorCode.ResultsTruncated; type ServerRecordChanged = import("ns:native/ios/CloudKit").CKErrorCode.ServerRecordChanged; type ServerRejectedRequest = import("ns:native/ios/CloudKit").CKErrorCode.ServerRejectedRequest; type AssetFileNotFound = import("ns:native/ios/CloudKit").CKErrorCode.AssetFileNotFound; type AssetFileModified = import("ns:native/ios/CloudKit").CKErrorCode.AssetFileModified; type IncompatibleVersion = import("ns:native/ios/CloudKit").CKErrorCode.IncompatibleVersion; type ConstraintViolation = import("ns:native/ios/CloudKit").CKErrorCode.ConstraintViolation; type OperationCancelled = import("ns:native/ios/CloudKit").CKErrorCode.OperationCancelled; type ChangeTokenExpired = import("ns:native/ios/CloudKit").CKErrorCode.ChangeTokenExpired; type BatchRequestFailed = import("ns:native/ios/CloudKit").CKErrorCode.BatchRequestFailed; type ZoneBusy = import("ns:native/ios/CloudKit").CKErrorCode.ZoneBusy; type BadDatabase = import("ns:native/ios/CloudKit").CKErrorCode.BadDatabase; type QuotaExceeded = import("ns:native/ios/CloudKit").CKErrorCode.QuotaExceeded; type ZoneNotFound = import("ns:native/ios/CloudKit").CKErrorCode.ZoneNotFound; type LimitExceeded = import("ns:native/ios/CloudKit").CKErrorCode.LimitExceeded; type UserDeletedZone = import("ns:native/ios/CloudKit").CKErrorCode.UserDeletedZone; type TooManyParticipants = import("ns:native/ios/CloudKit").CKErrorCode.TooManyParticipants; type AlreadyShared = import("ns:native/ios/CloudKit").CKErrorCode.AlreadyShared; type ReferenceViolation = import("ns:native/ios/CloudKit").CKErrorCode.ReferenceViolation; type ManagedAccountRestricted = import("ns:native/ios/CloudKit").CKErrorCode.ManagedAccountRestricted; type ParticipantMayNeedVerification = import("ns:native/ios/CloudKit").CKErrorCode.ParticipantMayNeedVerification; type ServerResponseLost = import("ns:native/ios/CloudKit").CKErrorCode.ServerResponseLost; type AssetNotAvailable = import("ns:native/ios/CloudKit").CKErrorCode.AssetNotAvailable; type AccountTemporarilyUnavailable = import("ns:native/ios/CloudKit").CKErrorCode.AccountTemporarilyUnavailable; type ParticipantAlreadyInvited = import("ns:native/ios/CloudKit").CKErrorCode.ParticipantAlreadyInvited; }
declare var CKErrorDomain: typeof import("ns:native/ios/CloudKit").CKErrorDomain;
declare var CKErrorRetryAfterKey: typeof import("ns:native/ios/CloudKit").CKErrorRetryAfterKey;
declare var CKErrorUserDidResetEncryptedDataKey: typeof import("ns:native/ios/CloudKit").CKErrorUserDidResetEncryptedDataKey;
declare var CKFetchDatabaseChangesOperation: typeof import("ns:native/ios/CloudKit").CKFetchDatabaseChangesOperation;
type CKFetchDatabaseChangesOperation = import("ns:native/ios/CloudKit").CKFetchDatabaseChangesOperation;
declare namespace CKFetchDatabaseChangesOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchDatabaseChangesOperation.Initializers; }
declare var CKFetchRecordChangesOperation: typeof import("ns:native/ios/CloudKit").CKFetchRecordChangesOperation;
type CKFetchRecordChangesOperation = import("ns:native/ios/CloudKit").CKFetchRecordChangesOperation;
declare namespace CKFetchRecordChangesOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordChangesOperation.Initializers; }
declare var CKFetchRecordZoneChangesConfiguration: typeof import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesConfiguration;
type CKFetchRecordZoneChangesConfiguration = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesConfiguration;
declare namespace CKFetchRecordZoneChangesConfiguration { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesConfiguration.Initializers; }
declare var CKFetchRecordZoneChangesOperation: typeof import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOperation;
type CKFetchRecordZoneChangesOperation = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOperation;
declare namespace CKFetchRecordZoneChangesOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOperation.Initializers; }
declare var CKFetchRecordZoneChangesOptions: typeof import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOptions;
type CKFetchRecordZoneChangesOptions = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOptions;
declare namespace CKFetchRecordZoneChangesOptions { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordZoneChangesOptions.Initializers; }
declare var CKFetchRecordZonesOperation: typeof import("ns:native/ios/CloudKit").CKFetchRecordZonesOperation;
type CKFetchRecordZonesOperation = import("ns:native/ios/CloudKit").CKFetchRecordZonesOperation;
declare namespace CKFetchRecordZonesOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordZonesOperation.Initializers; }
declare var CKFetchRecordsOperation: typeof import("ns:native/ios/CloudKit").CKFetchRecordsOperation;
type CKFetchRecordsOperation = import("ns:native/ios/CloudKit").CKFetchRecordsOperation;
declare namespace CKFetchRecordsOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchRecordsOperation.Initializers; }
declare var CKFetchShareMetadataOperation: typeof import("ns:native/ios/CloudKit").CKFetchShareMetadataOperation;
type CKFetchShareMetadataOperation = import("ns:native/ios/CloudKit").CKFetchShareMetadataOperation;
declare namespace CKFetchShareMetadataOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchShareMetadataOperation.Initializers; }
declare var CKFetchShareParticipantsOperation: typeof import("ns:native/ios/CloudKit").CKFetchShareParticipantsOperation;
type CKFetchShareParticipantsOperation = import("ns:native/ios/CloudKit").CKFetchShareParticipantsOperation;
declare namespace CKFetchShareParticipantsOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchShareParticipantsOperation.Initializers; }
declare var CKFetchSubscriptionsOperation: typeof import("ns:native/ios/CloudKit").CKFetchSubscriptionsOperation;
type CKFetchSubscriptionsOperation = import("ns:native/ios/CloudKit").CKFetchSubscriptionsOperation;
declare namespace CKFetchSubscriptionsOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchSubscriptionsOperation.Initializers; }
declare var CKFetchWebAuthTokenOperation: typeof import("ns:native/ios/CloudKit").CKFetchWebAuthTokenOperation;
type CKFetchWebAuthTokenOperation = import("ns:native/ios/CloudKit").CKFetchWebAuthTokenOperation;
declare namespace CKFetchWebAuthTokenOperation { type Initializers = import("ns:native/ios/CloudKit").CKFetchWebAuthTokenOperation.Initializers; }
declare var CKLocationSortDescriptor: typeof import("ns:native/ios/CloudKit").CKLocationSortDescriptor;
type CKLocationSortDescriptor = import("ns:native/ios/CloudKit").CKLocationSortDescriptor;
declare namespace CKLocationSortDescriptor { type Initializers = import("ns:native/ios/CloudKit").CKLocationSortDescriptor.Initializers; }
declare var CKModifyRecordZonesOperation: typeof import("ns:native/ios/CloudKit").CKModifyRecordZonesOperation;
type CKModifyRecordZonesOperation = import("ns:native/ios/CloudKit").CKModifyRecordZonesOperation;
declare namespace CKModifyRecordZonesOperation { type Initializers = import("ns:native/ios/CloudKit").CKModifyRecordZonesOperation.Initializers; }
declare var CKModifyRecordsOperation: typeof import("ns:native/ios/CloudKit").CKModifyRecordsOperation;
type CKModifyRecordsOperation = import("ns:native/ios/CloudKit").CKModifyRecordsOperation;
declare namespace CKModifyRecordsOperation { type Initializers = import("ns:native/ios/CloudKit").CKModifyRecordsOperation.Initializers; }
declare var CKModifySubscriptionsOperation: typeof import("ns:native/ios/CloudKit").CKModifySubscriptionsOperation;
type CKModifySubscriptionsOperation = import("ns:native/ios/CloudKit").CKModifySubscriptionsOperation;
declare namespace CKModifySubscriptionsOperation { type Initializers = import("ns:native/ios/CloudKit").CKModifySubscriptionsOperation.Initializers; }
declare var CKNotification: typeof import("ns:native/ios/CloudKit").CKNotification;
type CKNotification = import("ns:native/ios/CloudKit").CKNotification;
declare namespace CKNotification { type Initializers = import("ns:native/ios/CloudKit").CKNotification.Initializers; }
declare var CKNotificationID: typeof import("ns:native/ios/CloudKit").CKNotificationID;
type CKNotificationID = import("ns:native/ios/CloudKit").CKNotificationID;
declare namespace CKNotificationID { type Initializers = import("ns:native/ios/CloudKit").CKNotificationID.Initializers; }
declare var CKNotificationInfo: typeof import("ns:native/ios/CloudKit").CKNotificationInfo;
type CKNotificationInfo = import("ns:native/ios/CloudKit").CKNotificationInfo;
declare namespace CKNotificationInfo { type Initializers = import("ns:native/ios/CloudKit").CKNotificationInfo.Initializers; }
declare var CKNotificationType: typeof import("ns:native/ios/CloudKit").CKNotificationType;
type CKNotificationType = import("ns:native/ios/CloudKit").CKNotificationType;
declare namespace CKNotificationType { type Query = import("ns:native/ios/CloudKit").CKNotificationType.Query; type RecordZone = import("ns:native/ios/CloudKit").CKNotificationType.RecordZone; type ReadNotification = import("ns:native/ios/CloudKit").CKNotificationType.ReadNotification; type Database = import("ns:native/ios/CloudKit").CKNotificationType.Database; }
declare var CKOperation: typeof import("ns:native/ios/CloudKit").CKOperation;
type CKOperation = import("ns:native/ios/CloudKit").CKOperation;
declare namespace CKOperation { type Initializers = import("ns:native/ios/CloudKit").CKOperation.Initializers; }
declare var CKOperationConfiguration: typeof import("ns:native/ios/CloudKit").CKOperationConfiguration;
type CKOperationConfiguration = import("ns:native/ios/CloudKit").CKOperationConfiguration;
declare namespace CKOperationConfiguration { type Initializers = import("ns:native/ios/CloudKit").CKOperationConfiguration.Initializers; }
declare var CKOperationGroup: typeof import("ns:native/ios/CloudKit").CKOperationGroup;
type CKOperationGroup = import("ns:native/ios/CloudKit").CKOperationGroup;
declare namespace CKOperationGroup { type Initializers = import("ns:native/ios/CloudKit").CKOperationGroup.Initializers; }
declare var CKOperationGroupTransferSize: typeof import("ns:native/ios/CloudKit").CKOperationGroupTransferSize;
type CKOperationGroupTransferSize = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize;
declare namespace CKOperationGroupTransferSize { type Unknown = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.Unknown; type Kilobytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.Kilobytes; type Megabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.Megabytes; type TensOfMegabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.TensOfMegabytes; type HundredsOfMegabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.HundredsOfMegabytes; type Gigabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.Gigabytes; type TensOfGigabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.TensOfGigabytes; type HundredsOfGigabytes = import("ns:native/ios/CloudKit").CKOperationGroupTransferSize.HundredsOfGigabytes; }
declare var CKOwnerDefaultName: typeof import("ns:native/ios/CloudKit").CKOwnerDefaultName;
declare var CKPartialErrorsByItemIDKey: typeof import("ns:native/ios/CloudKit").CKPartialErrorsByItemIDKey;
declare var CKQuery: typeof import("ns:native/ios/CloudKit").CKQuery;
type CKQuery = import("ns:native/ios/CloudKit").CKQuery;
declare namespace CKQuery { type Initializers = import("ns:native/ios/CloudKit").CKQuery.Initializers; }
declare var CKQueryCursor: typeof import("ns:native/ios/CloudKit").CKQueryCursor;
type CKQueryCursor = import("ns:native/ios/CloudKit").CKQueryCursor;
declare namespace CKQueryCursor { type Initializers = import("ns:native/ios/CloudKit").CKQueryCursor.Initializers; }
declare var CKQueryNotification: typeof import("ns:native/ios/CloudKit").CKQueryNotification;
type CKQueryNotification = import("ns:native/ios/CloudKit").CKQueryNotification;
declare namespace CKQueryNotification { type Initializers = import("ns:native/ios/CloudKit").CKQueryNotification.Initializers; }
declare var CKQueryNotificationReason: typeof import("ns:native/ios/CloudKit").CKQueryNotificationReason;
type CKQueryNotificationReason = import("ns:native/ios/CloudKit").CKQueryNotificationReason;
declare namespace CKQueryNotificationReason { type RecordCreated = import("ns:native/ios/CloudKit").CKQueryNotificationReason.RecordCreated; type RecordUpdated = import("ns:native/ios/CloudKit").CKQueryNotificationReason.RecordUpdated; type RecordDeleted = import("ns:native/ios/CloudKit").CKQueryNotificationReason.RecordDeleted; }
declare var CKQueryOperation: typeof import("ns:native/ios/CloudKit").CKQueryOperation;
type CKQueryOperation = import("ns:native/ios/CloudKit").CKQueryOperation;
declare namespace CKQueryOperation { type Initializers = import("ns:native/ios/CloudKit").CKQueryOperation.Initializers; }
declare var CKQueryOperationMaximumResults: typeof import("ns:native/ios/CloudKit").CKQueryOperationMaximumResults;
declare var CKQuerySubscription: typeof import("ns:native/ios/CloudKit").CKQuerySubscription;
type CKQuerySubscription = import("ns:native/ios/CloudKit").CKQuerySubscription;
declare namespace CKQuerySubscription { type Initializers = import("ns:native/ios/CloudKit").CKQuerySubscription.Initializers; }
declare var CKQuerySubscriptionOptions: typeof import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions;
type CKQuerySubscriptionOptions = import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions;
declare namespace CKQuerySubscriptionOptions { type FiresOnRecordCreation = import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions.FiresOnRecordCreation; type FiresOnRecordUpdate = import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions.FiresOnRecordUpdate; type FiresOnRecordDeletion = import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions.FiresOnRecordDeletion; type FiresOnce = import("ns:native/ios/CloudKit").CKQuerySubscriptionOptions.FiresOnce; }
declare var CKRecord: typeof import("ns:native/ios/CloudKit").CKRecord;
type CKRecord = import("ns:native/ios/CloudKit").CKRecord;
declare namespace CKRecord { type Initializers = import("ns:native/ios/CloudKit").CKRecord.Initializers; }
declare var CKRecordChangedErrorAncestorRecordKey: typeof import("ns:native/ios/CloudKit").CKRecordChangedErrorAncestorRecordKey;
declare var CKRecordChangedErrorClientRecordKey: typeof import("ns:native/ios/CloudKit").CKRecordChangedErrorClientRecordKey;
declare var CKRecordChangedErrorServerRecordKey: typeof import("ns:native/ios/CloudKit").CKRecordChangedErrorServerRecordKey;
declare var CKRecordCreationDateKey: typeof import("ns:native/ios/CloudKit").CKRecordCreationDateKey;
declare var CKRecordCreatorUserRecordIDKey: typeof import("ns:native/ios/CloudKit").CKRecordCreatorUserRecordIDKey;
declare var CKRecordID: typeof import("ns:native/ios/CloudKit").CKRecordID;
type CKRecordID = import("ns:native/ios/CloudKit").CKRecordID;
declare namespace CKRecordID { type Initializers = import("ns:native/ios/CloudKit").CKRecordID.Initializers; }
declare var CKRecordKeyValueSetting: typeof import("ns:native/ios/CloudKit").CKRecordKeyValueSetting;
type CKRecordKeyValueSetting = import("ns:native/ios/CloudKit").CKRecordKeyValueSetting;
declare var CKRecordLastModifiedUserRecordIDKey: typeof import("ns:native/ios/CloudKit").CKRecordLastModifiedUserRecordIDKey;
declare var CKRecordModificationDateKey: typeof import("ns:native/ios/CloudKit").CKRecordModificationDateKey;
declare var CKRecordNameZoneWideShare: typeof import("ns:native/ios/CloudKit").CKRecordNameZoneWideShare;
declare var CKRecordParentKey: typeof import("ns:native/ios/CloudKit").CKRecordParentKey;
declare var CKRecordRecordIDKey: typeof import("ns:native/ios/CloudKit").CKRecordRecordIDKey;
declare var CKRecordSavePolicy: typeof import("ns:native/ios/CloudKit").CKRecordSavePolicy;
type CKRecordSavePolicy = import("ns:native/ios/CloudKit").CKRecordSavePolicy;
declare namespace CKRecordSavePolicy { type IfServerRecordUnchanged = import("ns:native/ios/CloudKit").CKRecordSavePolicy.IfServerRecordUnchanged; type ChangedKeys = import("ns:native/ios/CloudKit").CKRecordSavePolicy.ChangedKeys; type AllKeys = import("ns:native/ios/CloudKit").CKRecordSavePolicy.AllKeys; }
declare var CKRecordShareKey: typeof import("ns:native/ios/CloudKit").CKRecordShareKey;
declare var CKRecordTypeShare: typeof import("ns:native/ios/CloudKit").CKRecordTypeShare;
declare var CKRecordTypeUserRecord: typeof import("ns:native/ios/CloudKit").CKRecordTypeUserRecord;
declare var CKRecordValue: typeof import("ns:native/ios/CloudKit").CKRecordValue;
type CKRecordValue = import("ns:native/ios/CloudKit").CKRecordValue;
declare var CKRecordZone: typeof import("ns:native/ios/CloudKit").CKRecordZone;
type CKRecordZone = import("ns:native/ios/CloudKit").CKRecordZone;
declare namespace CKRecordZone { type Initializers = import("ns:native/ios/CloudKit").CKRecordZone.Initializers; }
declare var CKRecordZoneCapabilities: typeof import("ns:native/ios/CloudKit").CKRecordZoneCapabilities;
type CKRecordZoneCapabilities = import("ns:native/ios/CloudKit").CKRecordZoneCapabilities;
declare namespace CKRecordZoneCapabilities { type CapabilityFetchChanges = import("ns:native/ios/CloudKit").CKRecordZoneCapabilities.CapabilityFetchChanges; type CapabilityAtomic = import("ns:native/ios/CloudKit").CKRecordZoneCapabilities.CapabilityAtomic; type CapabilitySharing = import("ns:native/ios/CloudKit").CKRecordZoneCapabilities.CapabilitySharing; type CapabilityZoneWideSharing = import("ns:native/ios/CloudKit").CKRecordZoneCapabilities.CapabilityZoneWideSharing; }
declare var CKRecordZoneDefaultName: typeof import("ns:native/ios/CloudKit").CKRecordZoneDefaultName;
declare var CKRecordZoneEncryptionScope: typeof import("ns:native/ios/CloudKit").CKRecordZoneEncryptionScope;
type CKRecordZoneEncryptionScope = import("ns:native/ios/CloudKit").CKRecordZoneEncryptionScope;
declare namespace CKRecordZoneEncryptionScope { type PerRecord = import("ns:native/ios/CloudKit").CKRecordZoneEncryptionScope.PerRecord; type PerZone = import("ns:native/ios/CloudKit").CKRecordZoneEncryptionScope.PerZone; }
declare var CKRecordZoneID: typeof import("ns:native/ios/CloudKit").CKRecordZoneID;
type CKRecordZoneID = import("ns:native/ios/CloudKit").CKRecordZoneID;
declare namespace CKRecordZoneID { type Initializers = import("ns:native/ios/CloudKit").CKRecordZoneID.Initializers; }
declare var CKRecordZoneNotification: typeof import("ns:native/ios/CloudKit").CKRecordZoneNotification;
type CKRecordZoneNotification = import("ns:native/ios/CloudKit").CKRecordZoneNotification;
declare namespace CKRecordZoneNotification { type Initializers = import("ns:native/ios/CloudKit").CKRecordZoneNotification.Initializers; }
declare var CKRecordZoneSubscription: typeof import("ns:native/ios/CloudKit").CKRecordZoneSubscription;
type CKRecordZoneSubscription = import("ns:native/ios/CloudKit").CKRecordZoneSubscription;
declare namespace CKRecordZoneSubscription { type Initializers = import("ns:native/ios/CloudKit").CKRecordZoneSubscription.Initializers; }
declare var CKReference: typeof import("ns:native/ios/CloudKit").CKReference;
type CKReference = import("ns:native/ios/CloudKit").CKReference;
declare namespace CKReference { type Initializers = import("ns:native/ios/CloudKit").CKReference.Initializers; }
declare var CKReferenceAction: typeof import("ns:native/ios/CloudKit").CKReferenceAction;
type CKReferenceAction = import("ns:native/ios/CloudKit").CKReferenceAction;
declare namespace CKReferenceAction { type None = import("ns:native/ios/CloudKit").CKReferenceAction.None; type DeleteSelf = import("ns:native/ios/CloudKit").CKReferenceAction.DeleteSelf; }
declare var CKServerChangeToken: typeof import("ns:native/ios/CloudKit").CKServerChangeToken;
type CKServerChangeToken = import("ns:native/ios/CloudKit").CKServerChangeToken;
declare namespace CKServerChangeToken { type Initializers = import("ns:native/ios/CloudKit").CKServerChangeToken.Initializers; }
declare var CKShare: typeof import("ns:native/ios/CloudKit").CKShare;
type CKShare = import("ns:native/ios/CloudKit").CKShare;
declare namespace CKShare { type Initializers = import("ns:native/ios/CloudKit").CKShare.Initializers; }
declare var CKShareAccessRequester: typeof import("ns:native/ios/CloudKit").CKShareAccessRequester;
type CKShareAccessRequester = import("ns:native/ios/CloudKit").CKShareAccessRequester;
declare namespace CKShareAccessRequester { type Initializers = import("ns:native/ios/CloudKit").CKShareAccessRequester.Initializers; }
declare var CKShareBlockedIdentity: typeof import("ns:native/ios/CloudKit").CKShareBlockedIdentity;
type CKShareBlockedIdentity = import("ns:native/ios/CloudKit").CKShareBlockedIdentity;
declare namespace CKShareBlockedIdentity { type Initializers = import("ns:native/ios/CloudKit").CKShareBlockedIdentity.Initializers; }
declare var CKShareMetadata: typeof import("ns:native/ios/CloudKit").CKShareMetadata;
type CKShareMetadata = import("ns:native/ios/CloudKit").CKShareMetadata;
declare namespace CKShareMetadata { type Initializers = import("ns:native/ios/CloudKit").CKShareMetadata.Initializers; }
declare var CKShareParticipant: typeof import("ns:native/ios/CloudKit").CKShareParticipant;
type CKShareParticipant = import("ns:native/ios/CloudKit").CKShareParticipant;
declare namespace CKShareParticipant { type Initializers = import("ns:native/ios/CloudKit").CKShareParticipant.Initializers; }
declare var CKShareParticipantAcceptanceStatus: typeof import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus;
type CKShareParticipantAcceptanceStatus = import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus;
declare namespace CKShareParticipantAcceptanceStatus { type Unknown = import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus.Unknown; type Pending = import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus.Pending; type Accepted = import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus.Accepted; type Removed = import("ns:native/ios/CloudKit").CKShareParticipantAcceptanceStatus.Removed; }
declare var CKShareParticipantPermission: typeof import("ns:native/ios/CloudKit").CKShareParticipantPermission;
type CKShareParticipantPermission = import("ns:native/ios/CloudKit").CKShareParticipantPermission;
declare namespace CKShareParticipantPermission { type Unknown = import("ns:native/ios/CloudKit").CKShareParticipantPermission.Unknown; type None = import("ns:native/ios/CloudKit").CKShareParticipantPermission.None; type ReadOnly = import("ns:native/ios/CloudKit").CKShareParticipantPermission.ReadOnly; type ReadWrite = import("ns:native/ios/CloudKit").CKShareParticipantPermission.ReadWrite; }
declare var CKShareParticipantRole: typeof import("ns:native/ios/CloudKit").CKShareParticipantRole;
type CKShareParticipantRole = import("ns:native/ios/CloudKit").CKShareParticipantRole;
declare namespace CKShareParticipantRole { type Unknown = import("ns:native/ios/CloudKit").CKShareParticipantRole.Unknown; type Owner = import("ns:native/ios/CloudKit").CKShareParticipantRole.Owner; type PrivateUser = import("ns:native/ios/CloudKit").CKShareParticipantRole.PrivateUser; type PublicUser = import("ns:native/ios/CloudKit").CKShareParticipantRole.PublicUser; type Administrator = import("ns:native/ios/CloudKit").CKShareParticipantRole.Administrator; }
declare var CKShareParticipantType: typeof import("ns:native/ios/CloudKit").CKShareParticipantType;
type CKShareParticipantType = import("ns:native/ios/CloudKit").CKShareParticipantType;
declare namespace CKShareParticipantType { type Unknown = import("ns:native/ios/CloudKit").CKShareParticipantType.Unknown; type Owner = import("ns:native/ios/CloudKit").CKShareParticipantType.Owner; type PrivateUser = import("ns:native/ios/CloudKit").CKShareParticipantType.PrivateUser; type PublicUser = import("ns:native/ios/CloudKit").CKShareParticipantType.PublicUser; }
declare var CKShareRequestAccessOperation: typeof import("ns:native/ios/CloudKit").CKShareRequestAccessOperation;
type CKShareRequestAccessOperation = import("ns:native/ios/CloudKit").CKShareRequestAccessOperation;
declare namespace CKShareRequestAccessOperation { type Initializers = import("ns:native/ios/CloudKit").CKShareRequestAccessOperation.Initializers; }
declare var CKShareThumbnailImageDataKey: typeof import("ns:native/ios/CloudKit").CKShareThumbnailImageDataKey;
declare var CKShareTitleKey: typeof import("ns:native/ios/CloudKit").CKShareTitleKey;
declare var CKShareTypeKey: typeof import("ns:native/ios/CloudKit").CKShareTypeKey;
declare var CKSharingParticipantAccessOption: typeof import("ns:native/ios/CloudKit").CKSharingParticipantAccessOption;
type CKSharingParticipantAccessOption = import("ns:native/ios/CloudKit").CKSharingParticipantAccessOption;
declare namespace CKSharingParticipantAccessOption { type AnyoneWithLink = import("ns:native/ios/CloudKit").CKSharingParticipantAccessOption.AnyoneWithLink; type SpecifiedRecipientsOnly = import("ns:native/ios/CloudKit").CKSharingParticipantAccessOption.SpecifiedRecipientsOnly; type Any = import("ns:native/ios/CloudKit").CKSharingParticipantAccessOption.Any; }
declare var CKSharingParticipantPermissionOption: typeof import("ns:native/ios/CloudKit").CKSharingParticipantPermissionOption;
type CKSharingParticipantPermissionOption = import("ns:native/ios/CloudKit").CKSharingParticipantPermissionOption;
declare namespace CKSharingParticipantPermissionOption { type ReadOnly = import("ns:native/ios/CloudKit").CKSharingParticipantPermissionOption.ReadOnly; type ReadWrite = import("ns:native/ios/CloudKit").CKSharingParticipantPermissionOption.ReadWrite; type Any = import("ns:native/ios/CloudKit").CKSharingParticipantPermissionOption.Any; }
declare var CKSubscription: typeof import("ns:native/ios/CloudKit").CKSubscription;
type CKSubscription = import("ns:native/ios/CloudKit").CKSubscription;
declare namespace CKSubscription { type Initializers = import("ns:native/ios/CloudKit").CKSubscription.Initializers; }
declare var CKSubscriptionType: typeof import("ns:native/ios/CloudKit").CKSubscriptionType;
type CKSubscriptionType = import("ns:native/ios/CloudKit").CKSubscriptionType;
declare namespace CKSubscriptionType { type Query = import("ns:native/ios/CloudKit").CKSubscriptionType.Query; type RecordZone = import("ns:native/ios/CloudKit").CKSubscriptionType.RecordZone; type Database = import("ns:native/ios/CloudKit").CKSubscriptionType.Database; }
declare var CKSyncEngine: typeof import("ns:native/ios/CloudKit").CKSyncEngine;
type CKSyncEngine = import("ns:native/ios/CloudKit").CKSyncEngine;
declare namespace CKSyncEngine { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngine.Initializers; }
declare var CKSyncEngineAccountChangeEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeEvent;
type CKSyncEngineAccountChangeEvent = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeEvent;
declare namespace CKSyncEngineAccountChangeEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeEvent.Initializers; }
declare var CKSyncEngineAccountChangeType: typeof import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeType;
type CKSyncEngineAccountChangeType = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeType;
declare namespace CKSyncEngineAccountChangeType { type SignIn = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeType.SignIn; type SignOut = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeType.SignOut; type SwitchAccounts = import("ns:native/ios/CloudKit").CKSyncEngineAccountChangeType.SwitchAccounts; }
declare var CKSyncEngineConfiguration: typeof import("ns:native/ios/CloudKit").CKSyncEngineConfiguration;
type CKSyncEngineConfiguration = import("ns:native/ios/CloudKit").CKSyncEngineConfiguration;
declare namespace CKSyncEngineConfiguration { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineConfiguration.Initializers; }
declare var CKSyncEngineDelegate: typeof import("ns:native/ios/CloudKit").CKSyncEngineDelegate;
type CKSyncEngineDelegate = import("ns:native/ios/CloudKit").CKSyncEngineDelegate;
declare var CKSyncEngineDidFetchChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineDidFetchChangesEvent;
type CKSyncEngineDidFetchChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineDidFetchChangesEvent;
declare namespace CKSyncEngineDidFetchChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineDidFetchChangesEvent.Initializers; }
declare var CKSyncEngineDidFetchRecordZoneChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineDidFetchRecordZoneChangesEvent;
type CKSyncEngineDidFetchRecordZoneChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineDidFetchRecordZoneChangesEvent;
declare namespace CKSyncEngineDidFetchRecordZoneChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineDidFetchRecordZoneChangesEvent.Initializers; }
declare var CKSyncEngineDidSendChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineDidSendChangesEvent;
type CKSyncEngineDidSendChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineDidSendChangesEvent;
declare namespace CKSyncEngineDidSendChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineDidSendChangesEvent.Initializers; }
declare var CKSyncEngineEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineEvent;
type CKSyncEngineEvent = import("ns:native/ios/CloudKit").CKSyncEngineEvent;
declare namespace CKSyncEngineEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineEvent.Initializers; }
declare var CKSyncEngineEventType: typeof import("ns:native/ios/CloudKit").CKSyncEngineEventType;
type CKSyncEngineEventType = import("ns:native/ios/CloudKit").CKSyncEngineEventType;
declare namespace CKSyncEngineEventType { type StateUpdate = import("ns:native/ios/CloudKit").CKSyncEngineEventType.StateUpdate; type AccountChange = import("ns:native/ios/CloudKit").CKSyncEngineEventType.AccountChange; type FetchedDatabaseChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.FetchedDatabaseChanges; type FetchedRecordZoneChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.FetchedRecordZoneChanges; type SentDatabaseChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.SentDatabaseChanges; type SentRecordZoneChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.SentRecordZoneChanges; type WillFetchChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.WillFetchChanges; type WillFetchRecordZoneChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.WillFetchRecordZoneChanges; type DidFetchRecordZoneChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.DidFetchRecordZoneChanges; type DidFetchChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.DidFetchChanges; type WillSendChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.WillSendChanges; type DidSendChanges = import("ns:native/ios/CloudKit").CKSyncEngineEventType.DidSendChanges; }
declare var CKSyncEngineFailedRecordSave: typeof import("ns:native/ios/CloudKit").CKSyncEngineFailedRecordSave;
type CKSyncEngineFailedRecordSave = import("ns:native/ios/CloudKit").CKSyncEngineFailedRecordSave;
declare namespace CKSyncEngineFailedRecordSave { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFailedRecordSave.Initializers; }
declare var CKSyncEngineFailedZoneSave: typeof import("ns:native/ios/CloudKit").CKSyncEngineFailedZoneSave;
type CKSyncEngineFailedZoneSave = import("ns:native/ios/CloudKit").CKSyncEngineFailedZoneSave;
declare namespace CKSyncEngineFailedZoneSave { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFailedZoneSave.Initializers; }
declare var CKSyncEngineFetchChangesContext: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesContext;
type CKSyncEngineFetchChangesContext = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesContext;
declare namespace CKSyncEngineFetchChangesContext { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesContext.Initializers; }
declare var CKSyncEngineFetchChangesOptions: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesOptions;
type CKSyncEngineFetchChangesOptions = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesOptions;
declare namespace CKSyncEngineFetchChangesOptions { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesOptions.Initializers; }
declare var CKSyncEngineFetchChangesScope: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesScope;
type CKSyncEngineFetchChangesScope = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesScope;
declare namespace CKSyncEngineFetchChangesScope { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchChangesScope.Initializers; }
declare var CKSyncEngineFetchedDatabaseChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchedDatabaseChangesEvent;
type CKSyncEngineFetchedDatabaseChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineFetchedDatabaseChangesEvent;
declare namespace CKSyncEngineFetchedDatabaseChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchedDatabaseChangesEvent.Initializers; }
declare var CKSyncEngineFetchedRecordDeletion: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordDeletion;
type CKSyncEngineFetchedRecordDeletion = import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordDeletion;
declare namespace CKSyncEngineFetchedRecordDeletion { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordDeletion.Initializers; }
declare var CKSyncEngineFetchedRecordZoneChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordZoneChangesEvent;
type CKSyncEngineFetchedRecordZoneChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordZoneChangesEvent;
declare namespace CKSyncEngineFetchedRecordZoneChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchedRecordZoneChangesEvent.Initializers; }
declare var CKSyncEngineFetchedZoneDeletion: typeof import("ns:native/ios/CloudKit").CKSyncEngineFetchedZoneDeletion;
type CKSyncEngineFetchedZoneDeletion = import("ns:native/ios/CloudKit").CKSyncEngineFetchedZoneDeletion;
declare namespace CKSyncEngineFetchedZoneDeletion { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineFetchedZoneDeletion.Initializers; }
declare var CKSyncEnginePendingDatabaseChange: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChange;
type CKSyncEnginePendingDatabaseChange = import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChange;
declare namespace CKSyncEnginePendingDatabaseChange { type Initializers = import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChange.Initializers; }
declare var CKSyncEnginePendingDatabaseChangeType: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChangeType;
type CKSyncEnginePendingDatabaseChangeType = import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChangeType;
declare namespace CKSyncEnginePendingDatabaseChangeType { type SaveZone = import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChangeType.SaveZone; type DeleteZone = import("ns:native/ios/CloudKit").CKSyncEnginePendingDatabaseChangeType.DeleteZone; }
declare var CKSyncEnginePendingRecordZoneChange: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChange;
type CKSyncEnginePendingRecordZoneChange = import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChange;
declare namespace CKSyncEnginePendingRecordZoneChange { type Initializers = import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChange.Initializers; }
declare var CKSyncEnginePendingRecordZoneChangeType: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChangeType;
type CKSyncEnginePendingRecordZoneChangeType = import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChangeType;
declare namespace CKSyncEnginePendingRecordZoneChangeType { type SaveRecord = import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChangeType.SaveRecord; type DeleteRecord = import("ns:native/ios/CloudKit").CKSyncEnginePendingRecordZoneChangeType.DeleteRecord; }
declare var CKSyncEnginePendingZoneDelete: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneDelete;
type CKSyncEnginePendingZoneDelete = import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneDelete;
declare namespace CKSyncEnginePendingZoneDelete { type Initializers = import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneDelete.Initializers; }
declare var CKSyncEnginePendingZoneSave: typeof import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneSave;
type CKSyncEnginePendingZoneSave = import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneSave;
declare namespace CKSyncEnginePendingZoneSave { type Initializers = import("ns:native/ios/CloudKit").CKSyncEnginePendingZoneSave.Initializers; }
declare var CKSyncEngineRecordZoneChangeBatch: typeof import("ns:native/ios/CloudKit").CKSyncEngineRecordZoneChangeBatch;
type CKSyncEngineRecordZoneChangeBatch = import("ns:native/ios/CloudKit").CKSyncEngineRecordZoneChangeBatch;
declare namespace CKSyncEngineRecordZoneChangeBatch { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineRecordZoneChangeBatch.Initializers; }
declare var CKSyncEngineSendChangesContext: typeof import("ns:native/ios/CloudKit").CKSyncEngineSendChangesContext;
type CKSyncEngineSendChangesContext = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesContext;
declare namespace CKSyncEngineSendChangesContext { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesContext.Initializers; }
declare var CKSyncEngineSendChangesOptions: typeof import("ns:native/ios/CloudKit").CKSyncEngineSendChangesOptions;
type CKSyncEngineSendChangesOptions = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesOptions;
declare namespace CKSyncEngineSendChangesOptions { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesOptions.Initializers; }
declare var CKSyncEngineSendChangesScope: typeof import("ns:native/ios/CloudKit").CKSyncEngineSendChangesScope;
type CKSyncEngineSendChangesScope = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesScope;
declare namespace CKSyncEngineSendChangesScope { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineSendChangesScope.Initializers; }
declare var CKSyncEngineSentDatabaseChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineSentDatabaseChangesEvent;
type CKSyncEngineSentDatabaseChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineSentDatabaseChangesEvent;
declare namespace CKSyncEngineSentDatabaseChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineSentDatabaseChangesEvent.Initializers; }
declare var CKSyncEngineSentRecordZoneChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineSentRecordZoneChangesEvent;
type CKSyncEngineSentRecordZoneChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineSentRecordZoneChangesEvent;
declare namespace CKSyncEngineSentRecordZoneChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineSentRecordZoneChangesEvent.Initializers; }
declare var CKSyncEngineState: typeof import("ns:native/ios/CloudKit").CKSyncEngineState;
type CKSyncEngineState = import("ns:native/ios/CloudKit").CKSyncEngineState;
declare namespace CKSyncEngineState { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineState.Initializers; }
declare var CKSyncEngineStateSerialization: typeof import("ns:native/ios/CloudKit").CKSyncEngineStateSerialization;
type CKSyncEngineStateSerialization = import("ns:native/ios/CloudKit").CKSyncEngineStateSerialization;
declare namespace CKSyncEngineStateSerialization { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineStateSerialization.Initializers; }
declare var CKSyncEngineStateUpdateEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineStateUpdateEvent;
type CKSyncEngineStateUpdateEvent = import("ns:native/ios/CloudKit").CKSyncEngineStateUpdateEvent;
declare namespace CKSyncEngineStateUpdateEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineStateUpdateEvent.Initializers; }
declare var CKSyncEngineSyncReason: typeof import("ns:native/ios/CloudKit").CKSyncEngineSyncReason;
type CKSyncEngineSyncReason = import("ns:native/ios/CloudKit").CKSyncEngineSyncReason;
declare namespace CKSyncEngineSyncReason { type Scheduled = import("ns:native/ios/CloudKit").CKSyncEngineSyncReason.Scheduled; type Manual = import("ns:native/ios/CloudKit").CKSyncEngineSyncReason.Manual; }
declare var CKSyncEngineWillFetchChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineWillFetchChangesEvent;
type CKSyncEngineWillFetchChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineWillFetchChangesEvent;
declare namespace CKSyncEngineWillFetchChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineWillFetchChangesEvent.Initializers; }
declare var CKSyncEngineWillFetchRecordZoneChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineWillFetchRecordZoneChangesEvent;
type CKSyncEngineWillFetchRecordZoneChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineWillFetchRecordZoneChangesEvent;
declare namespace CKSyncEngineWillFetchRecordZoneChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineWillFetchRecordZoneChangesEvent.Initializers; }
declare var CKSyncEngineWillSendChangesEvent: typeof import("ns:native/ios/CloudKit").CKSyncEngineWillSendChangesEvent;
type CKSyncEngineWillSendChangesEvent = import("ns:native/ios/CloudKit").CKSyncEngineWillSendChangesEvent;
declare namespace CKSyncEngineWillSendChangesEvent { type Initializers = import("ns:native/ios/CloudKit").CKSyncEngineWillSendChangesEvent.Initializers; }
declare var CKSyncEngineZoneDeletionReason: typeof import("ns:native/ios/CloudKit").CKSyncEngineZoneDeletionReason;
type CKSyncEngineZoneDeletionReason = import("ns:native/ios/CloudKit").CKSyncEngineZoneDeletionReason;
declare namespace CKSyncEngineZoneDeletionReason { type Deleted = import("ns:native/ios/CloudKit").CKSyncEngineZoneDeletionReason.Deleted; type Purged = import("ns:native/ios/CloudKit").CKSyncEngineZoneDeletionReason.Purged; type EncryptedDataReset = import("ns:native/ios/CloudKit").CKSyncEngineZoneDeletionReason.EncryptedDataReset; }
declare var CKSystemSharingUIObserver: typeof import("ns:native/ios/CloudKit").CKSystemSharingUIObserver;
type CKSystemSharingUIObserver = import("ns:native/ios/CloudKit").CKSystemSharingUIObserver;
declare namespace CKSystemSharingUIObserver { type Initializers = import("ns:native/ios/CloudKit").CKSystemSharingUIObserver.Initializers; }
declare var CKUserIdentity: typeof import("ns:native/ios/CloudKit").CKUserIdentity;
type CKUserIdentity = import("ns:native/ios/CloudKit").CKUserIdentity;
declare namespace CKUserIdentity { type Initializers = import("ns:native/ios/CloudKit").CKUserIdentity.Initializers; }
declare var CKUserIdentityLookupInfo: typeof import("ns:native/ios/CloudKit").CKUserIdentityLookupInfo;
type CKUserIdentityLookupInfo = import("ns:native/ios/CloudKit").CKUserIdentityLookupInfo;
declare namespace CKUserIdentityLookupInfo { type Initializers = import("ns:native/ios/CloudKit").CKUserIdentityLookupInfo.Initializers; }

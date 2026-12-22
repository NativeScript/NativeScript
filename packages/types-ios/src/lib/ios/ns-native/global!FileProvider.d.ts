/// <reference path="./ns!FileProvider.d.ts" />
/// <reference path="./global!CoreGraphics.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var NSFileProviderChangeObserver: typeof import("ns:native/ios/FileProvider").NSFileProviderChangeObserver;
type NSFileProviderChangeObserver = import("ns:native/ios/FileProvider").NSFileProviderChangeObserver;
declare var NSFileProviderContentPolicy: typeof import("ns:native/ios/FileProvider").NSFileProviderContentPolicy;
type NSFileProviderContentPolicy = import("ns:native/ios/FileProvider").NSFileProviderContentPolicy;
declare namespace NSFileProviderContentPolicy { type Inherited = import("ns:native/ios/FileProvider").NSFileProviderContentPolicy.Inherited; type DownloadLazily = import("ns:native/ios/FileProvider").NSFileProviderContentPolicy.DownloadLazily; type DownloadLazilyAndEvictOnRemoteUpdate = import("ns:native/ios/FileProvider").NSFileProviderContentPolicy.DownloadLazilyAndEvictOnRemoteUpdate; type DownloadEagerlyAndKeepDownloaded = import("ns:native/ios/FileProvider").NSFileProviderContentPolicy.DownloadEagerlyAndKeepDownloaded; }
declare var NSFileProviderCreateItemOptions: typeof import("ns:native/ios/FileProvider").NSFileProviderCreateItemOptions;
type NSFileProviderCreateItemOptions = import("ns:native/ios/FileProvider").NSFileProviderCreateItemOptions;
declare namespace NSFileProviderCreateItemOptions { type MayAlreadyExist = import("ns:native/ios/FileProvider").NSFileProviderCreateItemOptions.MayAlreadyExist; type DeletionConflicted = import("ns:native/ios/FileProvider").NSFileProviderCreateItemOptions.DeletionConflicted; }
declare var NSFileProviderCustomAction: typeof import("ns:native/ios/FileProvider").NSFileProviderCustomAction;
type NSFileProviderCustomAction = import("ns:native/ios/FileProvider").NSFileProviderCustomAction;
declare var NSFileProviderDeleteItemOptions: typeof import("ns:native/ios/FileProvider").NSFileProviderDeleteItemOptions;
type NSFileProviderDeleteItemOptions = import("ns:native/ios/FileProvider").NSFileProviderDeleteItemOptions;
declare namespace NSFileProviderDeleteItemOptions { type Recursive = import("ns:native/ios/FileProvider").NSFileProviderDeleteItemOptions.Recursive; }
declare var NSFileProviderDomain: typeof import("ns:native/ios/FileProvider").NSFileProviderDomain;
type NSFileProviderDomain = import("ns:native/ios/FileProvider").NSFileProviderDomain;
declare namespace NSFileProviderDomain { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderDomain.Initializers; }
declare var NSFileProviderDomainDidChange: typeof import("ns:native/ios/FileProvider").NSFileProviderDomainDidChange;
declare var NSFileProviderDomainRemovalMode: typeof import("ns:native/ios/FileProvider").NSFileProviderDomainRemovalMode;
type NSFileProviderDomainRemovalMode = import("ns:native/ios/FileProvider").NSFileProviderDomainRemovalMode;
declare namespace NSFileProviderDomainRemovalMode { type RemoveAll = import("ns:native/ios/FileProvider").NSFileProviderDomainRemovalMode.RemoveAll; type PreserveDirtyUserData = import("ns:native/ios/FileProvider").NSFileProviderDomainRemovalMode.PreserveDirtyUserData; type PreserveDownloadedUserData = import("ns:native/ios/FileProvider").NSFileProviderDomainRemovalMode.PreserveDownloadedUserData; }
declare var NSFileProviderDomainState: typeof import("ns:native/ios/FileProvider").NSFileProviderDomainState;
type NSFileProviderDomainState = import("ns:native/ios/FileProvider").NSFileProviderDomainState;
declare var NSFileProviderDomainTestingModes: typeof import("ns:native/ios/FileProvider").NSFileProviderDomainTestingModes;
type NSFileProviderDomainTestingModes = import("ns:native/ios/FileProvider").NSFileProviderDomainTestingModes;
declare namespace NSFileProviderDomainTestingModes { type AlwaysEnabled = import("ns:native/ios/FileProvider").NSFileProviderDomainTestingModes.AlwaysEnabled; type Interactive = import("ns:native/ios/FileProvider").NSFileProviderDomainTestingModes.Interactive; }
declare var NSFileProviderDomainVersion: typeof import("ns:native/ios/FileProvider").NSFileProviderDomainVersion;
type NSFileProviderDomainVersion = import("ns:native/ios/FileProvider").NSFileProviderDomainVersion;
declare namespace NSFileProviderDomainVersion { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderDomainVersion.Initializers; }
declare var NSFileProviderEnumerating: typeof import("ns:native/ios/FileProvider").NSFileProviderEnumerating;
type NSFileProviderEnumerating = import("ns:native/ios/FileProvider").NSFileProviderEnumerating;
declare var NSFileProviderEnumerationObserver: typeof import("ns:native/ios/FileProvider").NSFileProviderEnumerationObserver;
type NSFileProviderEnumerationObserver = import("ns:native/ios/FileProvider").NSFileProviderEnumerationObserver;
declare var NSFileProviderEnumerator: typeof import("ns:native/ios/FileProvider").NSFileProviderEnumerator;
type NSFileProviderEnumerator = import("ns:native/ios/FileProvider").NSFileProviderEnumerator;
declare var NSFileProviderErrorCode: typeof import("ns:native/ios/FileProvider").NSFileProviderErrorCode;
type NSFileProviderErrorCode = import("ns:native/ios/FileProvider").NSFileProviderErrorCode;
declare namespace NSFileProviderErrorCode { type NotAuthenticated = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.NotAuthenticated; type FilenameCollision = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.FilenameCollision; type SyncAnchorExpired = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.SyncAnchorExpired; type PageExpired = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.PageExpired; type InsufficientQuota = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.InsufficientQuota; type ServerUnreachable = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ServerUnreachable; type NoSuchItem = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.NoSuchItem; type DeletionRejected = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.DeletionRejected; type DirectoryNotEmpty = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.DirectoryNotEmpty; type ProviderNotFound = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ProviderNotFound; type ProviderTranslocated = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ProviderTranslocated; type OlderExtensionVersionRunning = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.OlderExtensionVersionRunning; type NewerExtensionVersionFound = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.NewerExtensionVersionFound; type CannotSynchronize = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.CannotSynchronize; type NonEvictableChildren = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.NonEvictableChildren; type UnsyncedEdits = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.UnsyncedEdits; type NonEvictable = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.NonEvictable; type VersionNoLongerAvailable = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.VersionNoLongerAvailable; type ExcludedFromSync = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ExcludedFromSync; type DomainDisabled = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.DomainDisabled; type ProviderDomainTemporarilyUnavailable = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ProviderDomainTemporarilyUnavailable; type ProviderDomainNotFound = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ProviderDomainNotFound; type ApplicationExtensionNotFound = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.ApplicationExtensionNotFound; type LocalVersionConflictingWithServer = import("ns:native/ios/FileProvider").NSFileProviderErrorCode.LocalVersionConflictingWithServer; }
declare var NSFileProviderErrorCollidingItemKey: typeof import("ns:native/ios/FileProvider").NSFileProviderErrorCollidingItemKey;
declare var NSFileProviderErrorDomain: typeof import("ns:native/ios/FileProvider").NSFileProviderErrorDomain;
declare var NSFileProviderErrorItemKey: typeof import("ns:native/ios/FileProvider").NSFileProviderErrorItemKey;
declare var NSFileProviderErrorNonExistentItemIdentifierKey: typeof import("ns:native/ios/FileProvider").NSFileProviderErrorNonExistentItemIdentifierKey;
declare var NSFileProviderExtension: typeof import("ns:native/ios/FileProvider").NSFileProviderExtension;
type NSFileProviderExtension = import("ns:native/ios/FileProvider").NSFileProviderExtension;
declare namespace NSFileProviderExtension { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderExtension.Initializers; }
declare var NSFileProviderFavoriteRankUnranked: typeof import("ns:native/ios/FileProvider").NSFileProviderFavoriteRankUnranked;
declare var NSFileProviderFileSystemFlags: typeof import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags;
type NSFileProviderFileSystemFlags = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags;
declare namespace NSFileProviderFileSystemFlags { type UserExecutable = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags.UserExecutable; type UserReadable = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags.UserReadable; type UserWritable = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags.UserWritable; type Hidden = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags.Hidden; type PathExtensionHidden = import("ns:native/ios/FileProvider").NSFileProviderFileSystemFlags.PathExtensionHidden; }
declare var NSFileProviderIncrementalContentFetching: typeof import("ns:native/ios/FileProvider").NSFileProviderIncrementalContentFetching;
type NSFileProviderIncrementalContentFetching = import("ns:native/ios/FileProvider").NSFileProviderIncrementalContentFetching;
declare var NSFileProviderInitialPageSortedByDate: typeof import("ns:native/ios/FileProvider").NSFileProviderInitialPageSortedByDate;
declare var NSFileProviderInitialPageSortedByName: typeof import("ns:native/ios/FileProvider").NSFileProviderInitialPageSortedByName;
declare var NSFileProviderItem: typeof import("ns:native/ios/FileProvider").NSFileProviderItem;
type NSFileProviderItem = import("ns:native/ios/FileProvider").NSFileProviderItem;
declare var NSFileProviderItemCapabilities: typeof import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities;
type NSFileProviderItemCapabilities = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities;
declare namespace NSFileProviderItemCapabilities { type AllowsReading = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsReading; type AllowsWriting = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsWriting; type AllowsReparenting = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsReparenting; type AllowsRenaming = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsRenaming; type AllowsTrashing = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsTrashing; type AllowsDeleting = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsDeleting; type AllowsEvicting = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsEvicting; type AllowsExcludingFromSync = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsExcludingFromSync; type AllowsAddingSubItems = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsAddingSubItems; type AllowsContentEnumerating = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsContentEnumerating; type AllowsAll = import("ns:native/ios/FileProvider").NSFileProviderItemCapabilities.AllowsAll; }
declare var NSFileProviderItemDecorating: typeof import("ns:native/ios/FileProvider").NSFileProviderItemDecorating;
type NSFileProviderItemDecorating = import("ns:native/ios/FileProvider").NSFileProviderItemDecorating;
declare var NSFileProviderItemFields: typeof import("ns:native/ios/FileProvider").NSFileProviderItemFields;
type NSFileProviderItemFields = import("ns:native/ios/FileProvider").NSFileProviderItemFields;
declare namespace NSFileProviderItemFields { type Contents = import("ns:native/ios/FileProvider").NSFileProviderItemFields.Contents; type Filename = import("ns:native/ios/FileProvider").NSFileProviderItemFields.Filename; type ParentItemIdentifier = import("ns:native/ios/FileProvider").NSFileProviderItemFields.ParentItemIdentifier; type LastUsedDate = import("ns:native/ios/FileProvider").NSFileProviderItemFields.LastUsedDate; type TagData = import("ns:native/ios/FileProvider").NSFileProviderItemFields.TagData; type FavoriteRank = import("ns:native/ios/FileProvider").NSFileProviderItemFields.FavoriteRank; type CreationDate = import("ns:native/ios/FileProvider").NSFileProviderItemFields.CreationDate; type ContentModificationDate = import("ns:native/ios/FileProvider").NSFileProviderItemFields.ContentModificationDate; type FileSystemFlags = import("ns:native/ios/FileProvider").NSFileProviderItemFields.FileSystemFlags; type ExtendedAttributes = import("ns:native/ios/FileProvider").NSFileProviderItemFields.ExtendedAttributes; type TypeAndCreator = import("ns:native/ios/FileProvider").NSFileProviderItemFields.TypeAndCreator; }
declare var NSFileProviderItemVersion: typeof import("ns:native/ios/FileProvider").NSFileProviderItemVersion;
type NSFileProviderItemVersion = import("ns:native/ios/FileProvider").NSFileProviderItemVersion;
declare namespace NSFileProviderItemVersion { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderItemVersion.Initializers; }
declare var NSFileProviderKnownFolders: typeof import("ns:native/ios/FileProvider").NSFileProviderKnownFolders;
type NSFileProviderKnownFolders = import("ns:native/ios/FileProvider").NSFileProviderKnownFolders;
declare namespace NSFileProviderKnownFolders { type Desktop = import("ns:native/ios/FileProvider").NSFileProviderKnownFolders.Desktop; type Documents = import("ns:native/ios/FileProvider").NSFileProviderKnownFolders.Documents; }
declare var NSFileProviderManager: typeof import("ns:native/ios/FileProvider").NSFileProviderManager;
type NSFileProviderManager = import("ns:native/ios/FileProvider").NSFileProviderManager;
declare namespace NSFileProviderManager { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderManager.Initializers; }
declare var NSFileProviderMaterializedSetDidChange: typeof import("ns:native/ios/FileProvider").NSFileProviderMaterializedSetDidChange;
declare var NSFileProviderModifyItemOptions: typeof import("ns:native/ios/FileProvider").NSFileProviderModifyItemOptions;
type NSFileProviderModifyItemOptions = import("ns:native/ios/FileProvider").NSFileProviderModifyItemOptions;
declare namespace NSFileProviderModifyItemOptions { type MayAlreadyExist = import("ns:native/ios/FileProvider").NSFileProviderModifyItemOptions.MayAlreadyExist; type FailOnConflict = import("ns:native/ios/FileProvider").NSFileProviderModifyItemOptions.FailOnConflict; type IsImmediateUploadRequestByPresentingApplication = import("ns:native/ios/FileProvider").NSFileProviderModifyItemOptions.IsImmediateUploadRequestByPresentingApplication; }
declare var NSFileProviderNamespacePolicy: typeof import("ns:native/ios/FileProvider").NSFileProviderNamespacePolicy;
type NSFileProviderNamespacePolicy = import("ns:native/ios/FileProvider").NSFileProviderNamespacePolicy;
declare namespace NSFileProviderNamespacePolicy { type Inherited = import("ns:native/ios/FileProvider").NSFileProviderNamespacePolicy.Inherited; type MaterializeLazily = import("ns:native/ios/FileProvider").NSFileProviderNamespacePolicy.MaterializeLazily; type MaterializeEagerly = import("ns:native/ios/FileProvider").NSFileProviderNamespacePolicy.MaterializeEagerly; }
declare var NSFileProviderPendingSetDidChange: typeof import("ns:native/ios/FileProvider").NSFileProviderPendingSetDidChange;
declare var NSFileProviderPendingSetEnumerator: typeof import("ns:native/ios/FileProvider").NSFileProviderPendingSetEnumerator;
type NSFileProviderPendingSetEnumerator = import("ns:native/ios/FileProvider").NSFileProviderPendingSetEnumerator;
declare var NSFileProviderReplicatedExtension: typeof import("ns:native/ios/FileProvider").NSFileProviderReplicatedExtension;
type NSFileProviderReplicatedExtension = import("ns:native/ios/FileProvider").NSFileProviderReplicatedExtension;
declare var NSFileProviderRequest: typeof import("ns:native/ios/FileProvider").NSFileProviderRequest;
type NSFileProviderRequest = import("ns:native/ios/FileProvider").NSFileProviderRequest;
declare namespace NSFileProviderRequest { type Initializers = import("ns:native/ios/FileProvider").NSFileProviderRequest.Initializers; }
declare var NSFileProviderRootContainerItemIdentifier: typeof import("ns:native/ios/FileProvider").NSFileProviderRootContainerItemIdentifier;
declare var NSFileProviderServiceSource: typeof import("ns:native/ios/FileProvider").NSFileProviderServiceSource;
type NSFileProviderServiceSource = import("ns:native/ios/FileProvider").NSFileProviderServiceSource;
declare var NSFileProviderServicing: typeof import("ns:native/ios/FileProvider").NSFileProviderServicing;
type NSFileProviderServicing = import("ns:native/ios/FileProvider").NSFileProviderServicing;
declare var NSFileProviderTestingChildrenEnumeration: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingChildrenEnumeration;
type NSFileProviderTestingChildrenEnumeration = import("ns:native/ios/FileProvider").NSFileProviderTestingChildrenEnumeration;
declare var NSFileProviderTestingCollisionResolution: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingCollisionResolution;
type NSFileProviderTestingCollisionResolution = import("ns:native/ios/FileProvider").NSFileProviderTestingCollisionResolution;
declare var NSFileProviderTestingContentFetch: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingContentFetch;
type NSFileProviderTestingContentFetch = import("ns:native/ios/FileProvider").NSFileProviderTestingContentFetch;
declare var NSFileProviderTestingCreation: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingCreation;
type NSFileProviderTestingCreation = import("ns:native/ios/FileProvider").NSFileProviderTestingCreation;
declare var NSFileProviderTestingDeletion: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingDeletion;
type NSFileProviderTestingDeletion = import("ns:native/ios/FileProvider").NSFileProviderTestingDeletion;
declare var NSFileProviderTestingIngestion: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingIngestion;
type NSFileProviderTestingIngestion = import("ns:native/ios/FileProvider").NSFileProviderTestingIngestion;
declare var NSFileProviderTestingLookup: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingLookup;
type NSFileProviderTestingLookup = import("ns:native/ios/FileProvider").NSFileProviderTestingLookup;
declare var NSFileProviderTestingModification: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingModification;
type NSFileProviderTestingModification = import("ns:native/ios/FileProvider").NSFileProviderTestingModification;
declare var NSFileProviderTestingOperation: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingOperation;
type NSFileProviderTestingOperation = import("ns:native/ios/FileProvider").NSFileProviderTestingOperation;
declare var NSFileProviderTestingOperationSide: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingOperationSide;
type NSFileProviderTestingOperationSide = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationSide;
declare namespace NSFileProviderTestingOperationSide { type Disk = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationSide.Disk; type FileProvider = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationSide.FileProvider; }
declare var NSFileProviderTestingOperationType: typeof import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType;
type NSFileProviderTestingOperationType = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType;
declare namespace NSFileProviderTestingOperationType { type Ingestion = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.Ingestion; type Lookup = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.Lookup; type Creation = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.Creation; type Modification = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.Modification; type Deletion = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.Deletion; type ContentFetch = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.ContentFetch; type ChildrenEnumeration = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.ChildrenEnumeration; type CollisionResolution = import("ns:native/ios/FileProvider").NSFileProviderTestingOperationType.CollisionResolution; }
declare var NSFileProviderThumbnailing: typeof import("ns:native/ios/FileProvider").NSFileProviderThumbnailing;
type NSFileProviderThumbnailing = import("ns:native/ios/FileProvider").NSFileProviderThumbnailing;
declare var NSFileProviderTrashContainerItemIdentifier: typeof import("ns:native/ios/FileProvider").NSFileProviderTrashContainerItemIdentifier;
declare var NSFileProviderTypeAndCreator: typeof import("ns:native/ios/FileProvider").NSFileProviderTypeAndCreator;
type NSFileProviderTypeAndCreator = import("ns:native/ios/FileProvider").NSFileProviderTypeAndCreator;
declare var NSFileProviderUserInfoExperimentIDKey: typeof import("ns:native/ios/FileProvider").NSFileProviderUserInfoExperimentIDKey;
declare var NSFileProviderWorkingSetContainerItemIdentifier: typeof import("ns:native/ios/FileProvider").NSFileProviderWorkingSetContainerItemIdentifier;

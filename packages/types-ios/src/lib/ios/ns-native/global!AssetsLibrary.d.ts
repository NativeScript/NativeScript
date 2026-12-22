/// <reference path="./ns!AssetsLibrary.d.ts" />
/// <reference path="./global!CoreGraphics.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var ALAsset: typeof import("ns:native/ios/AssetsLibrary").ALAsset;
type ALAsset = import("ns:native/ios/AssetsLibrary").ALAsset;
declare namespace ALAsset { type Initializers = import("ns:native/ios/AssetsLibrary").ALAsset.Initializers; }
declare var ALAssetLibraryDeletedAssetGroupsKey: typeof import("ns:native/ios/AssetsLibrary").ALAssetLibraryDeletedAssetGroupsKey;
declare var ALAssetLibraryInsertedAssetGroupsKey: typeof import("ns:native/ios/AssetsLibrary").ALAssetLibraryInsertedAssetGroupsKey;
declare var ALAssetLibraryUpdatedAssetGroupsKey: typeof import("ns:native/ios/AssetsLibrary").ALAssetLibraryUpdatedAssetGroupsKey;
declare var ALAssetLibraryUpdatedAssetsKey: typeof import("ns:native/ios/AssetsLibrary").ALAssetLibraryUpdatedAssetsKey;
declare var ALAssetOrientation: typeof import("ns:native/ios/AssetsLibrary").ALAssetOrientation;
type ALAssetOrientation = import("ns:native/ios/AssetsLibrary").ALAssetOrientation;
declare namespace ALAssetOrientation { type Up = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.Up; type Down = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.Down; type Left = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.Left; type Right = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.Right; type UpMirrored = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.UpMirrored; type DownMirrored = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.DownMirrored; type LeftMirrored = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.LeftMirrored; type RightMirrored = import("ns:native/ios/AssetsLibrary").ALAssetOrientation.RightMirrored; }
declare var ALAssetPropertyAssetURL: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyAssetURL;
declare var ALAssetPropertyDate: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyDate;
declare var ALAssetPropertyDuration: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyDuration;
declare var ALAssetPropertyLocation: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyLocation;
declare var ALAssetPropertyOrientation: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyOrientation;
declare var ALAssetPropertyRepresentations: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyRepresentations;
declare var ALAssetPropertyType: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyType;
declare var ALAssetPropertyURLs: typeof import("ns:native/ios/AssetsLibrary").ALAssetPropertyURLs;
declare var ALAssetRepresentation: typeof import("ns:native/ios/AssetsLibrary").ALAssetRepresentation;
type ALAssetRepresentation = import("ns:native/ios/AssetsLibrary").ALAssetRepresentation;
declare namespace ALAssetRepresentation { type Initializers = import("ns:native/ios/AssetsLibrary").ALAssetRepresentation.Initializers; }
declare var ALAssetTypePhoto: typeof import("ns:native/ios/AssetsLibrary").ALAssetTypePhoto;
declare var ALAssetTypeUnknown: typeof import("ns:native/ios/AssetsLibrary").ALAssetTypeUnknown;
declare var ALAssetTypeVideo: typeof import("ns:native/ios/AssetsLibrary").ALAssetTypeVideo;
declare var ALAssetsFilter: typeof import("ns:native/ios/AssetsLibrary").ALAssetsFilter;
type ALAssetsFilter = import("ns:native/ios/AssetsLibrary").ALAssetsFilter;
declare namespace ALAssetsFilter { type Initializers = import("ns:native/ios/AssetsLibrary").ALAssetsFilter.Initializers; }
declare var ALAssetsGroup: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroup;
type ALAssetsGroup = import("ns:native/ios/AssetsLibrary").ALAssetsGroup;
declare namespace ALAssetsGroup { type Initializers = import("ns:native/ios/AssetsLibrary").ALAssetsGroup.Initializers; }
declare var ALAssetsGroupAlbum: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupAlbum;
declare var ALAssetsGroupAll: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupAll;
declare var ALAssetsGroupEvent: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupEvent;
declare var ALAssetsGroupFaces: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupFaces;
declare var ALAssetsGroupLibrary: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupLibrary;
declare var ALAssetsGroupPhotoStream: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupPhotoStream;
declare var ALAssetsGroupPropertyName: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupPropertyName;
declare var ALAssetsGroupPropertyPersistentID: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupPropertyPersistentID;
declare var ALAssetsGroupPropertyType: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupPropertyType;
declare var ALAssetsGroupPropertyURL: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupPropertyURL;
declare var ALAssetsGroupSavedPhotos: typeof import("ns:native/ios/AssetsLibrary").ALAssetsGroupSavedPhotos;
declare var ALAssetsLibrary: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibrary;
type ALAssetsLibrary = import("ns:native/ios/AssetsLibrary").ALAssetsLibrary;
declare namespace ALAssetsLibrary { type Initializers = import("ns:native/ios/AssetsLibrary").ALAssetsLibrary.Initializers; }
declare var ALAssetsLibraryAccessGloballyDeniedError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryAccessGloballyDeniedError;
declare var ALAssetsLibraryAccessUserDeniedError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryAccessUserDeniedError;
declare var ALAssetsLibraryChangedNotification: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryChangedNotification;
declare var ALAssetsLibraryDataUnavailableError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryDataUnavailableError;
declare var ALAssetsLibraryErrorDomain: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryErrorDomain;
declare var ALAssetsLibraryUnknownError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryUnknownError;
declare var ALAssetsLibraryWriteBusyError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteBusyError;
declare var ALAssetsLibraryWriteDataEncodingError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteDataEncodingError;
declare var ALAssetsLibraryWriteDiskSpaceError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteDiskSpaceError;
declare var ALAssetsLibraryWriteFailedError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteFailedError;
declare var ALAssetsLibraryWriteIncompatibleDataError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteIncompatibleDataError;
declare var ALAssetsLibraryWriteInvalidDataError: typeof import("ns:native/ios/AssetsLibrary").ALAssetsLibraryWriteInvalidDataError;
declare var ALAuthorizationStatus: typeof import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus;
type ALAuthorizationStatus = import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus;
declare namespace ALAuthorizationStatus { type NotDetermined = import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/AssetsLibrary").ALAuthorizationStatus.Authorized; }
declare var ALErrorInvalidProperty: typeof import("ns:native/ios/AssetsLibrary").ALErrorInvalidProperty;

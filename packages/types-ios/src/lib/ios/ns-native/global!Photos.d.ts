/// <reference path="./ns!Photos.d.ts" />
/// <reference path="./global!AVFoundation.d.ts" />
/// <reference path="./global!CoreImage.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
declare var PHAccessLevel: typeof import("ns:native/ios/Photos").PHAccessLevel;
type PHAccessLevel = import("ns:native/ios/Photos").PHAccessLevel;
declare namespace PHAccessLevel { type AddOnly = import("ns:native/ios/Photos").PHAccessLevel.AddOnly; type ReadWrite = import("ns:native/ios/Photos").PHAccessLevel.ReadWrite; }
declare var PHAdjustmentData: typeof import("ns:native/ios/Photos").PHAdjustmentData;
type PHAdjustmentData = import("ns:native/ios/Photos").PHAdjustmentData;
declare namespace PHAdjustmentData { type Initializers = import("ns:native/ios/Photos").PHAdjustmentData.Initializers; }
declare var PHAsset: typeof import("ns:native/ios/Photos").PHAsset;
type PHAsset = import("ns:native/ios/Photos").PHAsset;
declare namespace PHAsset { type Initializers = import("ns:native/ios/Photos").PHAsset.Initializers; }
declare var PHAssetAdjustmentsState: typeof import("ns:native/ios/Photos").PHAssetAdjustmentsState;
type PHAssetAdjustmentsState = import("ns:native/ios/Photos").PHAssetAdjustmentsState;
declare namespace PHAssetAdjustmentsState { type None = import("ns:native/ios/Photos").PHAssetAdjustmentsState.None; type UserAdjusted = import("ns:native/ios/Photos").PHAssetAdjustmentsState.UserAdjusted; type CameraAutoAdjusted = import("ns:native/ios/Photos").PHAssetAdjustmentsState.CameraAutoAdjusted; }
declare var PHAssetBurstSelectionType: typeof import("ns:native/ios/Photos").PHAssetBurstSelectionType;
type PHAssetBurstSelectionType = import("ns:native/ios/Photos").PHAssetBurstSelectionType;
declare namespace PHAssetBurstSelectionType { type None = import("ns:native/ios/Photos").PHAssetBurstSelectionType.None; type AutoPick = import("ns:native/ios/Photos").PHAssetBurstSelectionType.AutoPick; type UserPick = import("ns:native/ios/Photos").PHAssetBurstSelectionType.UserPick; }
declare var PHAssetChangeRequest: typeof import("ns:native/ios/Photos").PHAssetChangeRequest;
type PHAssetChangeRequest = import("ns:native/ios/Photos").PHAssetChangeRequest;
declare namespace PHAssetChangeRequest { type Initializers = import("ns:native/ios/Photos").PHAssetChangeRequest.Initializers; }
declare var PHAssetCollection: typeof import("ns:native/ios/Photos").PHAssetCollection;
type PHAssetCollection = import("ns:native/ios/Photos").PHAssetCollection;
declare namespace PHAssetCollection { type Initializers = import("ns:native/ios/Photos").PHAssetCollection.Initializers; }
declare var PHAssetCollectionChangeRequest: typeof import("ns:native/ios/Photos").PHAssetCollectionChangeRequest;
type PHAssetCollectionChangeRequest = import("ns:native/ios/Photos").PHAssetCollectionChangeRequest;
declare namespace PHAssetCollectionChangeRequest { type Initializers = import("ns:native/ios/Photos").PHAssetCollectionChangeRequest.Initializers; }
declare var PHAssetCollectionSubtype: typeof import("ns:native/ios/Photos").PHAssetCollectionSubtype;
type PHAssetCollectionSubtype = import("ns:native/ios/Photos").PHAssetCollectionSubtype;
declare namespace PHAssetCollectionSubtype { type AlbumRegular = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumRegular; type AlbumSyncedEvent = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumSyncedEvent; type AlbumSyncedFaces = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumSyncedFaces; type AlbumSyncedAlbum = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumSyncedAlbum; type AlbumImported = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumImported; type AlbumMyPhotoStream = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumMyPhotoStream; type AlbumCloudShared = import("ns:native/ios/Photos").PHAssetCollectionSubtype.AlbumCloudShared; type SmartAlbumGeneric = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumGeneric; type SmartAlbumPanoramas = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumPanoramas; type SmartAlbumVideos = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumVideos; type SmartAlbumFavorites = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumFavorites; type SmartAlbumTimelapses = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumTimelapses; type SmartAlbumAllHidden = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumAllHidden; type SmartAlbumRecentlyAdded = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumRecentlyAdded; type SmartAlbumBursts = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumBursts; type SmartAlbumSlomoVideos = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumSlomoVideos; type SmartAlbumUserLibrary = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumUserLibrary; type SmartAlbumSelfPortraits = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumSelfPortraits; type SmartAlbumScreenshots = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumScreenshots; type SmartAlbumDepthEffect = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumDepthEffect; type SmartAlbumLivePhotos = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumLivePhotos; type SmartAlbumAnimated = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumAnimated; type SmartAlbumLongExposures = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumLongExposures; type SmartAlbumUnableToUpload = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumUnableToUpload; type SmartAlbumRAW = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumRAW; type SmartAlbumCinematic = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumCinematic; type SmartAlbumSpatial = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumSpatial; type SmartAlbumScreenRecordings = import("ns:native/ios/Photos").PHAssetCollectionSubtype.SmartAlbumScreenRecordings; type Any = import("ns:native/ios/Photos").PHAssetCollectionSubtype.Any; }
declare var PHAssetCollectionType: typeof import("ns:native/ios/Photos").PHAssetCollectionType;
type PHAssetCollectionType = import("ns:native/ios/Photos").PHAssetCollectionType;
declare namespace PHAssetCollectionType { type Album = import("ns:native/ios/Photos").PHAssetCollectionType.Album; type SmartAlbum = import("ns:native/ios/Photos").PHAssetCollectionType.SmartAlbum; type Moment = import("ns:native/ios/Photos").PHAssetCollectionType.Moment; }
declare var PHAssetCreationRequest: typeof import("ns:native/ios/Photos").PHAssetCreationRequest;
type PHAssetCreationRequest = import("ns:native/ios/Photos").PHAssetCreationRequest;
declare namespace PHAssetCreationRequest { type Initializers = import("ns:native/ios/Photos").PHAssetCreationRequest.Initializers; }
declare var PHAssetEditOperation: typeof import("ns:native/ios/Photos").PHAssetEditOperation;
type PHAssetEditOperation = import("ns:native/ios/Photos").PHAssetEditOperation;
declare namespace PHAssetEditOperation { type Delete = import("ns:native/ios/Photos").PHAssetEditOperation.Delete; type Content = import("ns:native/ios/Photos").PHAssetEditOperation.Content; type Properties = import("ns:native/ios/Photos").PHAssetEditOperation.Properties; }
declare var PHAssetExtendedMetadata: typeof import("ns:native/ios/Photos").PHAssetExtendedMetadata;
type PHAssetExtendedMetadata = import("ns:native/ios/Photos").PHAssetExtendedMetadata;
declare namespace PHAssetExtendedMetadata { type Initializers = import("ns:native/ios/Photos").PHAssetExtendedMetadata.Initializers; }
declare var PHAssetMediaSubtype: typeof import("ns:native/ios/Photos").PHAssetMediaSubtype;
type PHAssetMediaSubtype = import("ns:native/ios/Photos").PHAssetMediaSubtype;
declare namespace PHAssetMediaSubtype { type None = import("ns:native/ios/Photos").PHAssetMediaSubtype.None; type PhotoPanorama = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoPanorama; type PhotoHDR = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoHDR; type PhotoScreenshot = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoScreenshot; type PhotoLive = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoLive; type PhotoDepthEffect = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoDepthEffect; type PhotoAnimation = import("ns:native/ios/Photos").PHAssetMediaSubtype.PhotoAnimation; type SpatialMedia = import("ns:native/ios/Photos").PHAssetMediaSubtype.SpatialMedia; type VideoStreamed = import("ns:native/ios/Photos").PHAssetMediaSubtype.VideoStreamed; type VideoHighFrameRate = import("ns:native/ios/Photos").PHAssetMediaSubtype.VideoHighFrameRate; type VideoTimelapse = import("ns:native/ios/Photos").PHAssetMediaSubtype.VideoTimelapse; type VideoScreenRecording = import("ns:native/ios/Photos").PHAssetMediaSubtype.VideoScreenRecording; type VideoCinematic = import("ns:native/ios/Photos").PHAssetMediaSubtype.VideoCinematic; }
declare var PHAssetMediaType: typeof import("ns:native/ios/Photos").PHAssetMediaType;
type PHAssetMediaType = import("ns:native/ios/Photos").PHAssetMediaType;
declare namespace PHAssetMediaType { type Unknown = import("ns:native/ios/Photos").PHAssetMediaType.Unknown; type Image = import("ns:native/ios/Photos").PHAssetMediaType.Image; type Video = import("ns:native/ios/Photos").PHAssetMediaType.Video; type Audio = import("ns:native/ios/Photos").PHAssetMediaType.Audio; }
declare var PHAssetPlaybackStyle: typeof import("ns:native/ios/Photos").PHAssetPlaybackStyle;
type PHAssetPlaybackStyle = import("ns:native/ios/Photos").PHAssetPlaybackStyle;
declare namespace PHAssetPlaybackStyle { type Unsupported = import("ns:native/ios/Photos").PHAssetPlaybackStyle.Unsupported; type Image = import("ns:native/ios/Photos").PHAssetPlaybackStyle.Image; type ImageAnimated = import("ns:native/ios/Photos").PHAssetPlaybackStyle.ImageAnimated; type LivePhoto = import("ns:native/ios/Photos").PHAssetPlaybackStyle.LivePhoto; type Video = import("ns:native/ios/Photos").PHAssetPlaybackStyle.Video; type VideoLooping = import("ns:native/ios/Photos").PHAssetPlaybackStyle.VideoLooping; }
declare var PHAssetPlaybackVariation: typeof import("ns:native/ios/Photos").PHAssetPlaybackVariation;
type PHAssetPlaybackVariation = import("ns:native/ios/Photos").PHAssetPlaybackVariation;
declare namespace PHAssetPlaybackVariation { type None = import("ns:native/ios/Photos").PHAssetPlaybackVariation.None; type Autoloop = import("ns:native/ios/Photos").PHAssetPlaybackVariation.Autoloop; type Mirror = import("ns:native/ios/Photos").PHAssetPlaybackVariation.Mirror; type LongExposure = import("ns:native/ios/Photos").PHAssetPlaybackVariation.LongExposure; }
declare var PHAssetRating: typeof import("ns:native/ios/Photos").PHAssetRating;
type PHAssetRating = import("ns:native/ios/Photos").PHAssetRating;
declare namespace PHAssetRating { type Unset = import("ns:native/ios/Photos").PHAssetRating.Unset; type One = import("ns:native/ios/Photos").PHAssetRating.One; type Two = import("ns:native/ios/Photos").PHAssetRating.Two; type Three = import("ns:native/ios/Photos").PHAssetRating.Three; type Four = import("ns:native/ios/Photos").PHAssetRating.Four; type Five = import("ns:native/ios/Photos").PHAssetRating.Five; }
declare var PHAssetResource: typeof import("ns:native/ios/Photos").PHAssetResource;
type PHAssetResource = import("ns:native/ios/Photos").PHAssetResource;
declare namespace PHAssetResource { type Initializers = import("ns:native/ios/Photos").PHAssetResource.Initializers; }
declare var PHAssetResourceCreationOptions: typeof import("ns:native/ios/Photos").PHAssetResourceCreationOptions;
type PHAssetResourceCreationOptions = import("ns:native/ios/Photos").PHAssetResourceCreationOptions;
declare namespace PHAssetResourceCreationOptions { type Initializers = import("ns:native/ios/Photos").PHAssetResourceCreationOptions.Initializers; }
declare var PHAssetResourceManager: typeof import("ns:native/ios/Photos").PHAssetResourceManager;
type PHAssetResourceManager = import("ns:native/ios/Photos").PHAssetResourceManager;
declare namespace PHAssetResourceManager { type Initializers = import("ns:native/ios/Photos").PHAssetResourceManager.Initializers; }
declare var PHAssetResourceRequestOptions: typeof import("ns:native/ios/Photos").PHAssetResourceRequestOptions;
type PHAssetResourceRequestOptions = import("ns:native/ios/Photos").PHAssetResourceRequestOptions;
declare namespace PHAssetResourceRequestOptions { type Initializers = import("ns:native/ios/Photos").PHAssetResourceRequestOptions.Initializers; }
declare var PHAssetResourceType: typeof import("ns:native/ios/Photos").PHAssetResourceType;
type PHAssetResourceType = import("ns:native/ios/Photos").PHAssetResourceType;
declare namespace PHAssetResourceType { type Photo = import("ns:native/ios/Photos").PHAssetResourceType.Photo; type Video = import("ns:native/ios/Photos").PHAssetResourceType.Video; type Audio = import("ns:native/ios/Photos").PHAssetResourceType.Audio; type AlternatePhoto = import("ns:native/ios/Photos").PHAssetResourceType.AlternatePhoto; type FullSizePhoto = import("ns:native/ios/Photos").PHAssetResourceType.FullSizePhoto; type FullSizeVideo = import("ns:native/ios/Photos").PHAssetResourceType.FullSizeVideo; type AdjustmentData = import("ns:native/ios/Photos").PHAssetResourceType.AdjustmentData; type AdjustmentBasePhoto = import("ns:native/ios/Photos").PHAssetResourceType.AdjustmentBasePhoto; type PairedVideo = import("ns:native/ios/Photos").PHAssetResourceType.PairedVideo; type FullSizePairedVideo = import("ns:native/ios/Photos").PHAssetResourceType.FullSizePairedVideo; type AdjustmentBasePairedVideo = import("ns:native/ios/Photos").PHAssetResourceType.AdjustmentBasePairedVideo; type AdjustmentBaseVideo = import("ns:native/ios/Photos").PHAssetResourceType.AdjustmentBaseVideo; type PhotoProxy = import("ns:native/ios/Photos").PHAssetResourceType.PhotoProxy; }
declare var PHAssetResourceUploadJob: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJob;
type PHAssetResourceUploadJob = import("ns:native/ios/Photos").PHAssetResourceUploadJob;
declare namespace PHAssetResourceUploadJob { type Initializers = import("ns:native/ios/Photos").PHAssetResourceUploadJob.Initializers; }
declare var PHAssetResourceUploadJobAction: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJobAction;
type PHAssetResourceUploadJobAction = import("ns:native/ios/Photos").PHAssetResourceUploadJobAction;
declare namespace PHAssetResourceUploadJobAction { type Acknowledge = import("ns:native/ios/Photos").PHAssetResourceUploadJobAction.Acknowledge; type Retry = import("ns:native/ios/Photos").PHAssetResourceUploadJobAction.Retry; type Process = import("ns:native/ios/Photos").PHAssetResourceUploadJobAction.Process; }
declare var PHAssetResourceUploadJobChangeRequest: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJobChangeRequest;
type PHAssetResourceUploadJobChangeRequest = import("ns:native/ios/Photos").PHAssetResourceUploadJobChangeRequest;
declare namespace PHAssetResourceUploadJobChangeRequest { type Initializers = import("ns:native/ios/Photos").PHAssetResourceUploadJobChangeRequest.Initializers; }
declare var PHAssetResourceUploadJobOptions: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJobOptions;
type PHAssetResourceUploadJobOptions = import("ns:native/ios/Photos").PHAssetResourceUploadJobOptions;
declare namespace PHAssetResourceUploadJobOptions { type Initializers = import("ns:native/ios/Photos").PHAssetResourceUploadJobOptions.Initializers; }
declare var PHAssetResourceUploadJobState: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJobState;
type PHAssetResourceUploadJobState = import("ns:native/ios/Photos").PHAssetResourceUploadJobState;
declare namespace PHAssetResourceUploadJobState { type Registered = import("ns:native/ios/Photos").PHAssetResourceUploadJobState.Registered; type Pending = import("ns:native/ios/Photos").PHAssetResourceUploadJobState.Pending; type Failed = import("ns:native/ios/Photos").PHAssetResourceUploadJobState.Failed; type Succeeded = import("ns:native/ios/Photos").PHAssetResourceUploadJobState.Succeeded; type Cancelled = import("ns:native/ios/Photos").PHAssetResourceUploadJobState.Cancelled; }
declare var PHAssetResourceUploadJobType: typeof import("ns:native/ios/Photos").PHAssetResourceUploadJobType;
type PHAssetResourceUploadJobType = import("ns:native/ios/Photos").PHAssetResourceUploadJobType;
declare namespace PHAssetResourceUploadJobType { type Upload = import("ns:native/ios/Photos").PHAssetResourceUploadJobType.Upload; type DownloadOnly = import("ns:native/ios/Photos").PHAssetResourceUploadJobType.DownloadOnly; }
declare var PHAssetSourceType: typeof import("ns:native/ios/Photos").PHAssetSourceType;
type PHAssetSourceType = import("ns:native/ios/Photos").PHAssetSourceType;
declare namespace PHAssetSourceType { type None = import("ns:native/ios/Photos").PHAssetSourceType.None; type UserLibrary = import("ns:native/ios/Photos").PHAssetSourceType.UserLibrary; type CloudShared = import("ns:native/ios/Photos").PHAssetSourceType.CloudShared; type iTunesSynced = import("ns:native/ios/Photos").PHAssetSourceType.iTunesSynced; }
declare var PHAuthorizationStatus: typeof import("ns:native/ios/Photos").PHAuthorizationStatus;
type PHAuthorizationStatus = import("ns:native/ios/Photos").PHAuthorizationStatus;
declare namespace PHAuthorizationStatus { type NotDetermined = import("ns:native/ios/Photos").PHAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/Photos").PHAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/Photos").PHAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/Photos").PHAuthorizationStatus.Authorized; type Limited = import("ns:native/ios/Photos").PHAuthorizationStatus.Limited; }
declare var PHCachingImageManager: typeof import("ns:native/ios/Photos").PHCachingImageManager;
type PHCachingImageManager = import("ns:native/ios/Photos").PHCachingImageManager;
declare namespace PHCachingImageManager { type Initializers = import("ns:native/ios/Photos").PHCachingImageManager.Initializers; }
declare var PHChange: typeof import("ns:native/ios/Photos").PHChange;
type PHChange = import("ns:native/ios/Photos").PHChange;
declare namespace PHChange { type Initializers = import("ns:native/ios/Photos").PHChange.Initializers; }
declare var PHChangeRequest: typeof import("ns:native/ios/Photos").PHChangeRequest;
type PHChangeRequest = import("ns:native/ios/Photos").PHChangeRequest;
declare namespace PHChangeRequest { type Initializers = import("ns:native/ios/Photos").PHChangeRequest.Initializers; }
declare var PHCloudIdentifier: typeof import("ns:native/ios/Photos").PHCloudIdentifier;
type PHCloudIdentifier = import("ns:native/ios/Photos").PHCloudIdentifier;
declare namespace PHCloudIdentifier { type Initializers = import("ns:native/ios/Photos").PHCloudIdentifier.Initializers; }
declare var PHCloudIdentifierMapping: typeof import("ns:native/ios/Photos").PHCloudIdentifierMapping;
type PHCloudIdentifierMapping = import("ns:native/ios/Photos").PHCloudIdentifierMapping;
declare namespace PHCloudIdentifierMapping { type Initializers = import("ns:native/ios/Photos").PHCloudIdentifierMapping.Initializers; }
declare var PHCollection: typeof import("ns:native/ios/Photos").PHCollection;
type PHCollection = import("ns:native/ios/Photos").PHCollection;
declare namespace PHCollection { type Initializers = import("ns:native/ios/Photos").PHCollection.Initializers; }
declare var PHCollectionEditOperation: typeof import("ns:native/ios/Photos").PHCollectionEditOperation;
type PHCollectionEditOperation = import("ns:native/ios/Photos").PHCollectionEditOperation;
declare namespace PHCollectionEditOperation { type DeleteContent = import("ns:native/ios/Photos").PHCollectionEditOperation.DeleteContent; type RemoveContent = import("ns:native/ios/Photos").PHCollectionEditOperation.RemoveContent; type AddContent = import("ns:native/ios/Photos").PHCollectionEditOperation.AddContent; type CreateContent = import("ns:native/ios/Photos").PHCollectionEditOperation.CreateContent; type RearrangeContent = import("ns:native/ios/Photos").PHCollectionEditOperation.RearrangeContent; type Delete = import("ns:native/ios/Photos").PHCollectionEditOperation.Delete; type Rename = import("ns:native/ios/Photos").PHCollectionEditOperation.Rename; }
declare var PHCollectionList: typeof import("ns:native/ios/Photos").PHCollectionList;
type PHCollectionList = import("ns:native/ios/Photos").PHCollectionList;
declare namespace PHCollectionList { type Initializers = import("ns:native/ios/Photos").PHCollectionList.Initializers; }
declare var PHCollectionListChangeRequest: typeof import("ns:native/ios/Photos").PHCollectionListChangeRequest;
type PHCollectionListChangeRequest = import("ns:native/ios/Photos").PHCollectionListChangeRequest;
declare namespace PHCollectionListChangeRequest { type Initializers = import("ns:native/ios/Photos").PHCollectionListChangeRequest.Initializers; }
declare var PHCollectionListSubtype: typeof import("ns:native/ios/Photos").PHCollectionListSubtype;
type PHCollectionListSubtype = import("ns:native/ios/Photos").PHCollectionListSubtype;
declare namespace PHCollectionListSubtype { type MomentListCluster = import("ns:native/ios/Photos").PHCollectionListSubtype.MomentListCluster; type MomentListYear = import("ns:native/ios/Photos").PHCollectionListSubtype.MomentListYear; type RegularFolder = import("ns:native/ios/Photos").PHCollectionListSubtype.RegularFolder; type RootFolder = import("ns:native/ios/Photos").PHCollectionListSubtype.RootFolder; type SmartFolderEvents = import("ns:native/ios/Photos").PHCollectionListSubtype.SmartFolderEvents; type SmartFolderFaces = import("ns:native/ios/Photos").PHCollectionListSubtype.SmartFolderFaces; type Any = import("ns:native/ios/Photos").PHCollectionListSubtype.Any; }
declare var PHCollectionListType: typeof import("ns:native/ios/Photos").PHCollectionListType;
type PHCollectionListType = import("ns:native/ios/Photos").PHCollectionListType;
declare namespace PHCollectionListType { type MomentList = import("ns:native/ios/Photos").PHCollectionListType.MomentList; type Folder = import("ns:native/ios/Photos").PHCollectionListType.Folder; type SmartFolder = import("ns:native/ios/Photos").PHCollectionListType.SmartFolder; }
declare var PHContentEditingInput: typeof import("ns:native/ios/Photos").PHContentEditingInput;
type PHContentEditingInput = import("ns:native/ios/Photos").PHContentEditingInput;
declare namespace PHContentEditingInput { type Initializers = import("ns:native/ios/Photos").PHContentEditingInput.Initializers; }
declare var PHContentEditingInputCancelledKey: typeof import("ns:native/ios/Photos").PHContentEditingInputCancelledKey;
declare var PHContentEditingInputErrorKey: typeof import("ns:native/ios/Photos").PHContentEditingInputErrorKey;
declare var PHContentEditingInputRequestOptions: typeof import("ns:native/ios/Photos").PHContentEditingInputRequestOptions;
type PHContentEditingInputRequestOptions = import("ns:native/ios/Photos").PHContentEditingInputRequestOptions;
declare namespace PHContentEditingInputRequestOptions { type Initializers = import("ns:native/ios/Photos").PHContentEditingInputRequestOptions.Initializers; }
declare var PHContentEditingInputResultIsInCloudKey: typeof import("ns:native/ios/Photos").PHContentEditingInputResultIsInCloudKey;
declare var PHContentEditingOutput: typeof import("ns:native/ios/Photos").PHContentEditingOutput;
type PHContentEditingOutput = import("ns:native/ios/Photos").PHContentEditingOutput;
declare namespace PHContentEditingOutput { type Initializers = import("ns:native/ios/Photos").PHContentEditingOutput.Initializers; }
declare var PHFetchOptions: typeof import("ns:native/ios/Photos").PHFetchOptions;
type PHFetchOptions = import("ns:native/ios/Photos").PHFetchOptions;
declare namespace PHFetchOptions { type Initializers = import("ns:native/ios/Photos").PHFetchOptions.Initializers; }
declare var PHFetchResult: typeof import("ns:native/ios/Photos").PHFetchResult;
type PHFetchResult<ObjectType = any> = import("ns:native/ios/Photos").PHFetchResult<ObjectType>;
declare namespace PHFetchResult { type Initializers<ObjectType = any> = import("ns:native/ios/Photos").PHFetchResult.Initializers<ObjectType>; }
declare var PHFetchResultChangeDetails: typeof import("ns:native/ios/Photos").PHFetchResultChangeDetails;
type PHFetchResultChangeDetails<ObjectType = any> = import("ns:native/ios/Photos").PHFetchResultChangeDetails<ObjectType>;
declare namespace PHFetchResultChangeDetails { type Initializers<ObjectType = any> = import("ns:native/ios/Photos").PHFetchResultChangeDetails.Initializers<ObjectType>; }
declare var PHImageCancelledKey: typeof import("ns:native/ios/Photos").PHImageCancelledKey;
declare var PHImageContentMode: typeof import("ns:native/ios/Photos").PHImageContentMode;
type PHImageContentMode = import("ns:native/ios/Photos").PHImageContentMode;
declare namespace PHImageContentMode { type AspectFit = import("ns:native/ios/Photos").PHImageContentMode.AspectFit; type AspectFill = import("ns:native/ios/Photos").PHImageContentMode.AspectFill; type Default = import("ns:native/ios/Photos").PHImageContentMode.Default; }
declare var PHImageErrorKey: typeof import("ns:native/ios/Photos").PHImageErrorKey;
declare var PHImageManager: typeof import("ns:native/ios/Photos").PHImageManager;
type PHImageManager = import("ns:native/ios/Photos").PHImageManager;
declare namespace PHImageManager { type Initializers = import("ns:native/ios/Photos").PHImageManager.Initializers; }
declare var PHImageManagerMaximumSize: typeof import("ns:native/ios/Photos").PHImageManagerMaximumSize;
declare var PHImageRequestOptions: typeof import("ns:native/ios/Photos").PHImageRequestOptions;
type PHImageRequestOptions = import("ns:native/ios/Photos").PHImageRequestOptions;
declare namespace PHImageRequestOptions { type Initializers = import("ns:native/ios/Photos").PHImageRequestOptions.Initializers; }
declare var PHImageRequestOptionsDeliveryMode: typeof import("ns:native/ios/Photos").PHImageRequestOptionsDeliveryMode;
type PHImageRequestOptionsDeliveryMode = import("ns:native/ios/Photos").PHImageRequestOptionsDeliveryMode;
declare namespace PHImageRequestOptionsDeliveryMode { type Opportunistic = import("ns:native/ios/Photos").PHImageRequestOptionsDeliveryMode.Opportunistic; type HighQualityFormat = import("ns:native/ios/Photos").PHImageRequestOptionsDeliveryMode.HighQualityFormat; type FastFormat = import("ns:native/ios/Photos").PHImageRequestOptionsDeliveryMode.FastFormat; }
declare var PHImageRequestOptionsResizeMode: typeof import("ns:native/ios/Photos").PHImageRequestOptionsResizeMode;
type PHImageRequestOptionsResizeMode = import("ns:native/ios/Photos").PHImageRequestOptionsResizeMode;
declare namespace PHImageRequestOptionsResizeMode { type None = import("ns:native/ios/Photos").PHImageRequestOptionsResizeMode.None; type Fast = import("ns:native/ios/Photos").PHImageRequestOptionsResizeMode.Fast; type Exact = import("ns:native/ios/Photos").PHImageRequestOptionsResizeMode.Exact; }
declare var PHImageRequestOptionsVersion: typeof import("ns:native/ios/Photos").PHImageRequestOptionsVersion;
type PHImageRequestOptionsVersion = import("ns:native/ios/Photos").PHImageRequestOptionsVersion;
declare namespace PHImageRequestOptionsVersion { type Current = import("ns:native/ios/Photos").PHImageRequestOptionsVersion.Current; type Unadjusted = import("ns:native/ios/Photos").PHImageRequestOptionsVersion.Unadjusted; type Original = import("ns:native/ios/Photos").PHImageRequestOptionsVersion.Original; }
declare var PHImageResultIsDegradedKey: typeof import("ns:native/ios/Photos").PHImageResultIsDegradedKey;
declare var PHImageResultIsInCloudKey: typeof import("ns:native/ios/Photos").PHImageResultIsInCloudKey;
declare var PHImageResultRequestIDKey: typeof import("ns:native/ios/Photos").PHImageResultRequestIDKey;
declare var PHInvalidAssetResourceDataRequestID: typeof import("ns:native/ios/Photos").PHInvalidAssetResourceDataRequestID;
declare var PHInvalidImageRequestID: typeof import("ns:native/ios/Photos").PHInvalidImageRequestID;
declare var PHLivePhoto: typeof import("ns:native/ios/Photos").PHLivePhoto;
type PHLivePhoto = import("ns:native/ios/Photos").PHLivePhoto;
declare namespace PHLivePhoto { type Initializers = import("ns:native/ios/Photos").PHLivePhoto.Initializers; }
declare var PHLivePhotoEditingContext: typeof import("ns:native/ios/Photos").PHLivePhotoEditingContext;
type PHLivePhotoEditingContext = import("ns:native/ios/Photos").PHLivePhotoEditingContext;
declare namespace PHLivePhotoEditingContext { type Initializers = import("ns:native/ios/Photos").PHLivePhotoEditingContext.Initializers; }
declare var PHLivePhotoFrame: typeof import("ns:native/ios/Photos").PHLivePhotoFrame;
type PHLivePhotoFrame = import("ns:native/ios/Photos").PHLivePhotoFrame;
declare var PHLivePhotoFrameType: typeof import("ns:native/ios/Photos").PHLivePhotoFrameType;
type PHLivePhotoFrameType = import("ns:native/ios/Photos").PHLivePhotoFrameType;
declare namespace PHLivePhotoFrameType { type Photo = import("ns:native/ios/Photos").PHLivePhotoFrameType.Photo; type Video = import("ns:native/ios/Photos").PHLivePhotoFrameType.Video; }
declare var PHLivePhotoInfoCancelledKey: typeof import("ns:native/ios/Photos").PHLivePhotoInfoCancelledKey;
declare var PHLivePhotoInfoErrorKey: typeof import("ns:native/ios/Photos").PHLivePhotoInfoErrorKey;
declare var PHLivePhotoInfoIsDegradedKey: typeof import("ns:native/ios/Photos").PHLivePhotoInfoIsDegradedKey;
declare var PHLivePhotoRequestIDInvalid: typeof import("ns:native/ios/Photos").PHLivePhotoRequestIDInvalid;
declare var PHLivePhotoRequestOptions: typeof import("ns:native/ios/Photos").PHLivePhotoRequestOptions;
type PHLivePhotoRequestOptions = import("ns:native/ios/Photos").PHLivePhotoRequestOptions;
declare namespace PHLivePhotoRequestOptions { type Initializers = import("ns:native/ios/Photos").PHLivePhotoRequestOptions.Initializers; }
declare var PHLivePhotoShouldRenderAtPlaybackTime: typeof import("ns:native/ios/Photos").PHLivePhotoShouldRenderAtPlaybackTime;
declare var PHLocalIdentifierMapping: typeof import("ns:native/ios/Photos").PHLocalIdentifierMapping;
type PHLocalIdentifierMapping = import("ns:native/ios/Photos").PHLocalIdentifierMapping;
declare namespace PHLocalIdentifierMapping { type Initializers = import("ns:native/ios/Photos").PHLocalIdentifierMapping.Initializers; }
declare var PHLocalIdentifiersErrorKey: typeof import("ns:native/ios/Photos").PHLocalIdentifiersErrorKey;
declare var PHObject: typeof import("ns:native/ios/Photos").PHObject;
type PHObject = import("ns:native/ios/Photos").PHObject;
declare namespace PHObject { type Initializers = import("ns:native/ios/Photos").PHObject.Initializers; }
declare var PHObjectChangeDetails: typeof import("ns:native/ios/Photos").PHObjectChangeDetails;
type PHObjectChangeDetails<ObjectType = any> = import("ns:native/ios/Photos").PHObjectChangeDetails<ObjectType>;
declare namespace PHObjectChangeDetails { type Initializers<ObjectType = any> = import("ns:native/ios/Photos").PHObjectChangeDetails.Initializers<ObjectType>; }
declare var PHObjectPlaceholder: typeof import("ns:native/ios/Photos").PHObjectPlaceholder;
type PHObjectPlaceholder = import("ns:native/ios/Photos").PHObjectPlaceholder;
declare namespace PHObjectPlaceholder { type Initializers = import("ns:native/ios/Photos").PHObjectPlaceholder.Initializers; }
declare var PHObjectType: typeof import("ns:native/ios/Photos").PHObjectType;
type PHObjectType = import("ns:native/ios/Photos").PHObjectType;
declare namespace PHObjectType { type Asset = import("ns:native/ios/Photos").PHObjectType.Asset; type AssetCollection = import("ns:native/ios/Photos").PHObjectType.AssetCollection; type CollectionList = import("ns:native/ios/Photos").PHObjectType.CollectionList; }
declare var PHOriginalResourceChoice: typeof import("ns:native/ios/Photos").PHOriginalResourceChoice;
type PHOriginalResourceChoice = import("ns:native/ios/Photos").PHOriginalResourceChoice;
declare namespace PHOriginalResourceChoice { type Compressed = import("ns:native/ios/Photos").PHOriginalResourceChoice.Compressed; type Raw = import("ns:native/ios/Photos").PHOriginalResourceChoice.Raw; }
declare var PHPersistentChange: typeof import("ns:native/ios/Photos").PHPersistentChange;
type PHPersistentChange = import("ns:native/ios/Photos").PHPersistentChange;
declare namespace PHPersistentChange { type Initializers = import("ns:native/ios/Photos").PHPersistentChange.Initializers; }
declare var PHPersistentChangeFetchResult: typeof import("ns:native/ios/Photos").PHPersistentChangeFetchResult;
type PHPersistentChangeFetchResult = import("ns:native/ios/Photos").PHPersistentChangeFetchResult;
declare namespace PHPersistentChangeFetchResult { type Initializers = import("ns:native/ios/Photos").PHPersistentChangeFetchResult.Initializers; }
declare var PHPersistentChangeToken: typeof import("ns:native/ios/Photos").PHPersistentChangeToken;
type PHPersistentChangeToken = import("ns:native/ios/Photos").PHPersistentChangeToken;
declare namespace PHPersistentChangeToken { type Initializers = import("ns:native/ios/Photos").PHPersistentChangeToken.Initializers; }
declare var PHPersistentObjectChangeDetails: typeof import("ns:native/ios/Photos").PHPersistentObjectChangeDetails;
type PHPersistentObjectChangeDetails = import("ns:native/ios/Photos").PHPersistentObjectChangeDetails;
declare namespace PHPersistentObjectChangeDetails { type Initializers = import("ns:native/ios/Photos").PHPersistentObjectChangeDetails.Initializers; }
declare var PHPhotoLibrary: typeof import("ns:native/ios/Photos").PHPhotoLibrary;
type PHPhotoLibrary = import("ns:native/ios/Photos").PHPhotoLibrary;
declare namespace PHPhotoLibrary { type Initializers = import("ns:native/ios/Photos").PHPhotoLibrary.Initializers; }
declare var PHPhotoLibraryAvailabilityObserver: typeof import("ns:native/ios/Photos").PHPhotoLibraryAvailabilityObserver;
type PHPhotoLibraryAvailabilityObserver = import("ns:native/ios/Photos").PHPhotoLibraryAvailabilityObserver;
declare var PHPhotoLibraryChangeObserver: typeof import("ns:native/ios/Photos").PHPhotoLibraryChangeObserver;
type PHPhotoLibraryChangeObserver = import("ns:native/ios/Photos").PHPhotoLibraryChangeObserver;
declare var PHPhotoLibraryPersistentChangesObserver: typeof import("ns:native/ios/Photos").PHPhotoLibraryPersistentChangesObserver;
type PHPhotoLibraryPersistentChangesObserver = import("ns:native/ios/Photos").PHPhotoLibraryPersistentChangesObserver;
declare var PHPhotosError: typeof import("ns:native/ios/Photos").PHPhotosError;
type PHPhotosError = import("ns:native/ios/Photos").PHPhotosError;
declare namespace PHPhotosError { type InternalError = import("ns:native/ios/Photos").PHPhotosError.InternalError; type UserCancelled = import("ns:native/ios/Photos").PHPhotosError.UserCancelled; type LibraryVolumeOffline = import("ns:native/ios/Photos").PHPhotosError.LibraryVolumeOffline; type RelinquishingLibraryBundleToWriter = import("ns:native/ios/Photos").PHPhotosError.RelinquishingLibraryBundleToWriter; type SwitchingSystemPhotoLibrary = import("ns:native/ios/Photos").PHPhotosError.SwitchingSystemPhotoLibrary; type NetworkAccessRequired = import("ns:native/ios/Photos").PHPhotosError.NetworkAccessRequired; type NetworkError = import("ns:native/ios/Photos").PHPhotosError.NetworkError; type IdentifierNotFound = import("ns:native/ios/Photos").PHPhotosError.IdentifierNotFound; type MultipleIdentifiersFound = import("ns:native/ios/Photos").PHPhotosError.MultipleIdentifiersFound; type ChangeNotSupported = import("ns:native/ios/Photos").PHPhotosError.ChangeNotSupported; type OperationInterrupted = import("ns:native/ios/Photos").PHPhotosError.OperationInterrupted; type InvalidResource = import("ns:native/ios/Photos").PHPhotosError.InvalidResource; type MissingResource = import("ns:native/ios/Photos").PHPhotosError.MissingResource; type NotEnoughSpace = import("ns:native/ios/Photos").PHPhotosError.NotEnoughSpace; type RequestNotSupportedForAsset = import("ns:native/ios/Photos").PHPhotosError.RequestNotSupportedForAsset; type LimitExceeded = import("ns:native/ios/Photos").PHPhotosError.LimitExceeded; type AccessRestricted = import("ns:native/ios/Photos").PHPhotosError.AccessRestricted; type AccessUserDenied = import("ns:native/ios/Photos").PHPhotosError.AccessUserDenied; type LibraryInFileProviderSyncRoot = import("ns:native/ios/Photos").PHPhotosError.LibraryInFileProviderSyncRoot; type PersistentChangeTokenExpired = import("ns:native/ios/Photos").PHPhotosError.PersistentChangeTokenExpired; type PersistentChangeDetailsUnavailable = import("ns:native/ios/Photos").PHPhotosError.PersistentChangeDetailsUnavailable; type Invalid = import("ns:native/ios/Photos").PHPhotosError.Invalid; }
declare var PHPhotosErrorDomain: typeof import("ns:native/ios/Photos").PHPhotosErrorDomain;
declare var PHVideoRequestOptions: typeof import("ns:native/ios/Photos").PHVideoRequestOptions;
type PHVideoRequestOptions = import("ns:native/ios/Photos").PHVideoRequestOptions;
declare namespace PHVideoRequestOptions { type Initializers = import("ns:native/ios/Photos").PHVideoRequestOptions.Initializers; }
declare var PHVideoRequestOptionsDeliveryMode: typeof import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode;
type PHVideoRequestOptionsDeliveryMode = import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode;
declare namespace PHVideoRequestOptionsDeliveryMode { type Automatic = import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode.Automatic; type HighQualityFormat = import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode.HighQualityFormat; type MediumQualityFormat = import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode.MediumQualityFormat; type FastFormat = import("ns:native/ios/Photos").PHVideoRequestOptionsDeliveryMode.FastFormat; }
declare var PHVideoRequestOptionsVersion: typeof import("ns:native/ios/Photos").PHVideoRequestOptionsVersion;
type PHVideoRequestOptionsVersion = import("ns:native/ios/Photos").PHVideoRequestOptionsVersion;
declare namespace PHVideoRequestOptionsVersion { type Current = import("ns:native/ios/Photos").PHVideoRequestOptionsVersion.Current; type Original = import("ns:native/ios/Photos").PHVideoRequestOptionsVersion.Original; }

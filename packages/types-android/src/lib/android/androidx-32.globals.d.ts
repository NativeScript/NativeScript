/* eslint-disable */
/// <reference path="./androidx-32.d.ts" />

declare namespace android.support.v4.app {
	const INotificationSideChannel: typeof import("ns:native/android/android.support.v4.app").INotificationSideChannel;
	type INotificationSideChannel = import("ns:native/android/android.support.v4.app").INotificationSideChannel;
	const RemoteActionCompatParcelizer: typeof import("ns:native/android/android.support.v4.app").RemoteActionCompatParcelizer;
	type RemoteActionCompatParcelizer = import("ns:native/android/android.support.v4.app").RemoteActionCompatParcelizer;
	namespace INotificationSideChannel {
		type Default = import("ns:native/android/android.support.v4.app").INotificationSideChannel.Default;
		type Stub = import("ns:native/android/android.support.v4.app").INotificationSideChannel.Stub;
		type _Parcel = import("ns:native/android/android.support.v4.app").INotificationSideChannel._Parcel;
	}
}

declare namespace android.support.v4.graphics.drawable {
	const IconCompatParcelizer: typeof import("ns:native/android/android.support.v4.graphics.drawable").IconCompatParcelizer;
	type IconCompatParcelizer = import("ns:native/android/android.support.v4.graphics.drawable").IconCompatParcelizer;
}

declare namespace android.support.v4.media {
	const MediaBrowserCompat: typeof import("ns:native/android/android.support.v4.media").MediaBrowserCompat;
	type MediaBrowserCompat = import("ns:native/android/android.support.v4.media").MediaBrowserCompat;
	const MediaBrowserCompatApi21: typeof import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi21;
	type MediaBrowserCompatApi21 = import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi21;
	const MediaBrowserCompatApi23: typeof import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi23;
	type MediaBrowserCompatApi23 = import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi23;
	const MediaBrowserCompatApi26: typeof import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi26;
	type MediaBrowserCompatApi26 = import("ns:native/android/android.support.v4.media").MediaBrowserCompatApi26;
	const MediaDescriptionCompat: typeof import("ns:native/android/android.support.v4.media").MediaDescriptionCompat;
	type MediaDescriptionCompat = import("ns:native/android/android.support.v4.media").MediaDescriptionCompat;
	const MediaDescriptionCompatApi21: typeof import("ns:native/android/android.support.v4.media").MediaDescriptionCompatApi21;
	type MediaDescriptionCompatApi21 = import("ns:native/android/android.support.v4.media").MediaDescriptionCompatApi21;
	const MediaDescriptionCompatApi23: typeof import("ns:native/android/android.support.v4.media").MediaDescriptionCompatApi23;
	type MediaDescriptionCompatApi23 = import("ns:native/android/android.support.v4.media").MediaDescriptionCompatApi23;
	const MediaMetadataCompat: typeof import("ns:native/android/android.support.v4.media").MediaMetadataCompat;
	type MediaMetadataCompat = import("ns:native/android/android.support.v4.media").MediaMetadataCompat;
	const MediaMetadataCompatApi21: typeof import("ns:native/android/android.support.v4.media").MediaMetadataCompatApi21;
	type MediaMetadataCompatApi21 = import("ns:native/android/android.support.v4.media").MediaMetadataCompatApi21;
	const ParceledListSliceAdapterApi21: typeof import("ns:native/android/android.support.v4.media").ParceledListSliceAdapterApi21;
	type ParceledListSliceAdapterApi21 = import("ns:native/android/android.support.v4.media").ParceledListSliceAdapterApi21;
	const RatingCompat: typeof import("ns:native/android/android.support.v4.media").RatingCompat;
	type RatingCompat = import("ns:native/android/android.support.v4.media").RatingCompat;
	namespace MediaBrowserCompat {
		type CallbackHandler = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.CallbackHandler;
		type ConnectionCallback = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.ConnectionCallback;
		type CustomActionCallback = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.CustomActionCallback;
		type ItemCallback = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.ItemCallback;
		type MediaBrowserImpl = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserImpl;
		type MediaBrowserImplApi21 = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserImplApi21;
		type MediaBrowserImplApi23 = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserImplApi23;
		type MediaBrowserImplApi26 = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserImplApi26;
		type MediaBrowserImplBase = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserImplBase;
		type MediaBrowserServiceCallbackImpl = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaBrowserServiceCallbackImpl;
		type MediaItem = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaItem;
		type SearchCallback = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.SearchCallback;
		type ServiceBinderWrapper = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.ServiceBinderWrapper;
		type SubscriptionCallback = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.SubscriptionCallback;
		namespace ConnectionCallback {
			type ConnectionCallbackInternal = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.ConnectionCallback.ConnectionCallbackInternal;
		}
		namespace MediaItem {
			type Flags = import("ns:native/android/android.support.v4.media").MediaBrowserCompat.MediaItem.Flags;
		}
	}
	namespace MediaDescriptionCompat {
		type Builder = import("ns:native/android/android.support.v4.media").MediaDescriptionCompat.Builder;
	}
	namespace MediaMetadataCompat {
		type BitmapKey = import("ns:native/android/android.support.v4.media").MediaMetadataCompat.BitmapKey;
		type Builder = import("ns:native/android/android.support.v4.media").MediaMetadataCompat.Builder;
		type LongKey = import("ns:native/android/android.support.v4.media").MediaMetadataCompat.LongKey;
		type RatingKey = import("ns:native/android/android.support.v4.media").MediaMetadataCompat.RatingKey;
		type TextKey = import("ns:native/android/android.support.v4.media").MediaMetadataCompat.TextKey;
	}
	namespace RatingCompat {
		type StarStyle = import("ns:native/android/android.support.v4.media").RatingCompat.StarStyle;
		type Style = import("ns:native/android/android.support.v4.media").RatingCompat.Style;
	}
}

declare namespace android.support.v4.media.session {
	const IMediaControllerCallback: typeof import("ns:native/android/android.support.v4.media.session").IMediaControllerCallback;
	type IMediaControllerCallback = import("ns:native/android/android.support.v4.media.session").IMediaControllerCallback;
	const IMediaSession: typeof import("ns:native/android/android.support.v4.media.session").IMediaSession;
	type IMediaSession = import("ns:native/android/android.support.v4.media.session").IMediaSession;
	const MediaControllerCompat: typeof import("ns:native/android/android.support.v4.media.session").MediaControllerCompat;
	type MediaControllerCompat = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat;
	const MediaControllerCompatApi21: typeof import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi21;
	type MediaControllerCompatApi21 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi21;
	const MediaControllerCompatApi23: typeof import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi23;
	type MediaControllerCompatApi23 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi23;
	const MediaControllerCompatApi24: typeof import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi24;
	type MediaControllerCompatApi24 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompatApi24;
	const MediaSessionCompat: typeof import("ns:native/android/android.support.v4.media.session").MediaSessionCompat;
	type MediaSessionCompat = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat;
	const MediaSessionCompatApi21: typeof import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi21;
	type MediaSessionCompatApi21 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi21;
	const MediaSessionCompatApi22: typeof import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi22;
	type MediaSessionCompatApi22 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi22;
	const MediaSessionCompatApi23: typeof import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi23;
	type MediaSessionCompatApi23 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi23;
	const MediaSessionCompatApi24: typeof import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi24;
	type MediaSessionCompatApi24 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompatApi24;
	const ParcelableVolumeInfo: typeof import("ns:native/android/android.support.v4.media.session").ParcelableVolumeInfo;
	type ParcelableVolumeInfo = import("ns:native/android/android.support.v4.media.session").ParcelableVolumeInfo;
	const PlaybackStateCompat: typeof import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat;
	type PlaybackStateCompat = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat;
	const PlaybackStateCompatApi21: typeof import("ns:native/android/android.support.v4.media.session").PlaybackStateCompatApi21;
	type PlaybackStateCompatApi21 = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompatApi21;
	const PlaybackStateCompatApi22: typeof import("ns:native/android/android.support.v4.media.session").PlaybackStateCompatApi22;
	type PlaybackStateCompatApi22 = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompatApi22;
	namespace IMediaControllerCallback {
		type Stub = import("ns:native/android/android.support.v4.media.session").IMediaControllerCallback.Stub;
	}
	namespace IMediaSession {
		type Stub = import("ns:native/android/android.support.v4.media.session").IMediaSession.Stub;
	}
	namespace MediaControllerCompat {
		type Callback = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.Callback;
		type MediaControllerImpl = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.MediaControllerImpl;
		type MediaControllerImplApi21 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.MediaControllerImplApi21;
		type MediaControllerImplApi23 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.MediaControllerImplApi23;
		type MediaControllerImplApi24 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.MediaControllerImplApi24;
		type MediaControllerImplBase = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.MediaControllerImplBase;
		type PlaybackInfo = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.PlaybackInfo;
		type TransportControls = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.TransportControls;
		type TransportControlsApi21 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.TransportControlsApi21;
		type TransportControlsApi23 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.TransportControlsApi23;
		type TransportControlsApi24 = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.TransportControlsApi24;
		type TransportControlsBase = import("ns:native/android/android.support.v4.media.session").MediaControllerCompat.TransportControlsBase;
	}
	namespace MediaSessionCompat {
		type Callback = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.Callback;
		type MediaSessionImpl = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImpl;
		type MediaSessionImplApi18 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImplApi18;
		type MediaSessionImplApi19 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImplApi19;
		type MediaSessionImplApi21 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImplApi21;
		type MediaSessionImplApi28 = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImplApi28;
		type MediaSessionImplBase = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.MediaSessionImplBase;
		type OnActiveChangeListener = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.OnActiveChangeListener;
		type QueueItem = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.QueueItem;
		type ResultReceiverWrapper = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.ResultReceiverWrapper;
		type SessionFlags = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.SessionFlags;
		type Token = import("ns:native/android/android.support.v4.media.session").MediaSessionCompat.Token;
	}
	namespace PlaybackStateCompat {
		type Actions = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.Actions;
		type Builder = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.Builder;
		type CustomAction = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.CustomAction;
		type ErrorCode = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.ErrorCode;
		type MediaKeyAction = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.MediaKeyAction;
		type RepeatMode = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.RepeatMode;
		type ShuffleMode = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.ShuffleMode;
		type State = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.State;
		namespace CustomAction {
			type Builder = import("ns:native/android/android.support.v4.media.session").PlaybackStateCompat.CustomAction.Builder;
		}
	}
}

declare namespace android.support.v4.os {
	const IResultReceiver: typeof import("ns:native/android/android.support.v4.os").IResultReceiver;
	type IResultReceiver = import("ns:native/android/android.support.v4.os").IResultReceiver;
	const IResultReceiver2: typeof import("ns:native/android/android.support.v4.os").IResultReceiver2;
	type IResultReceiver2 = import("ns:native/android/android.support.v4.os").IResultReceiver2;
	const ResultReceiver: typeof import("ns:native/android/android.support.v4.os").ResultReceiver;
	type ResultReceiver = import("ns:native/android/android.support.v4.os").ResultReceiver;
	namespace IResultReceiver {
		type Default = import("ns:native/android/android.support.v4.os").IResultReceiver.Default;
		type Stub = import("ns:native/android/android.support.v4.os").IResultReceiver.Stub;
		type _Parcel = import("ns:native/android/android.support.v4.os").IResultReceiver._Parcel;
	}
	namespace IResultReceiver2 {
		type Default = import("ns:native/android/android.support.v4.os").IResultReceiver2.Default;
		type Stub = import("ns:native/android/android.support.v4.os").IResultReceiver2.Stub;
		type _Parcel = import("ns:native/android/android.support.v4.os").IResultReceiver2._Parcel;
	}
	namespace ResultReceiver {
		type MyResultReceiver = import("ns:native/android/android.support.v4.os").ResultReceiver.MyResultReceiver;
		type MyRunnable = import("ns:native/android/android.support.v4.os").ResultReceiver.MyRunnable;
	}
}

declare namespace androidx.activity {
	const BackEventCompat: typeof import("ns:native/android/androidx.activity").BackEventCompat;
	type BackEventCompat = import("ns:native/android/androidx.activity").BackEventCompat;
	const ComponentActivity: typeof import("ns:native/android/androidx.activity").ComponentActivity;
	type ComponentActivity = import("ns:native/android/androidx.activity").ComponentActivity;
	const ComponentDialog: typeof import("ns:native/android/androidx.activity").ComponentDialog;
	type ComponentDialog = import("ns:native/android/androidx.activity").ComponentDialog;
	const EdgeToEdge: typeof import("ns:native/android/androidx.activity").EdgeToEdge;
	type EdgeToEdge = import("ns:native/android/androidx.activity").EdgeToEdge;
	const FullyDrawnReporter: typeof import("ns:native/android/androidx.activity").FullyDrawnReporter;
	type FullyDrawnReporter = import("ns:native/android/androidx.activity").FullyDrawnReporter;
	const FullyDrawnReporterOwner: typeof import("ns:native/android/androidx.activity").FullyDrawnReporterOwner;
	type FullyDrawnReporterOwner = import("ns:native/android/androidx.activity").FullyDrawnReporterOwner;
	const ImmLeaksCleaner: typeof import("ns:native/android/androidx.activity").ImmLeaksCleaner;
	type ImmLeaksCleaner = import("ns:native/android/androidx.activity").ImmLeaksCleaner;
	const OnBackPressedCallback: typeof import("ns:native/android/androidx.activity").OnBackPressedCallback;
	type OnBackPressedCallback = import("ns:native/android/androidx.activity").OnBackPressedCallback;
	const OnBackPressedDispatcher: typeof import("ns:native/android/androidx.activity").OnBackPressedDispatcher;
	type OnBackPressedDispatcher = import("ns:native/android/androidx.activity").OnBackPressedDispatcher;
	const OnBackPressedDispatcherOwner: typeof import("ns:native/android/androidx.activity").OnBackPressedDispatcherOwner;
	type OnBackPressedDispatcherOwner = import("ns:native/android/androidx.activity").OnBackPressedDispatcherOwner;
	const SystemBarStyle: typeof import("ns:native/android/androidx.activity").SystemBarStyle;
	type SystemBarStyle = import("ns:native/android/androidx.activity").SystemBarStyle;
	const ViewTreeFullyDrawnReporterOwner: typeof import("ns:native/android/androidx.activity").ViewTreeFullyDrawnReporterOwner;
	type ViewTreeFullyDrawnReporterOwner = import("ns:native/android/androidx.activity").ViewTreeFullyDrawnReporterOwner;
	const ViewTreeOnBackPressedDispatcherOwner: typeof import("ns:native/android/androidx.activity").ViewTreeOnBackPressedDispatcherOwner;
	type ViewTreeOnBackPressedDispatcherOwner = import("ns:native/android/androidx.activity").ViewTreeOnBackPressedDispatcherOwner;
	namespace BackEventCompat {
		type Companion = import("ns:native/android/androidx.activity").BackEventCompat.Companion;
		type SwipeEdge = import("ns:native/android/androidx.activity").BackEventCompat.SwipeEdge;
	}
	namespace ComponentActivity {
		type Api19Impl = import("ns:native/android/androidx.activity").ComponentActivity.Api19Impl;
		type Api33Impl = import("ns:native/android/androidx.activity").ComponentActivity.Api33Impl;
		type NonConfigurationInstances = import("ns:native/android/androidx.activity").ComponentActivity.NonConfigurationInstances;
		type ReportFullyDrawnExecutorApi1 = import("ns:native/android/androidx.activity").ComponentActivity.ReportFullyDrawnExecutorApi1;
		type ReportFullyDrawnExecutorApi16Impl = import("ns:native/android/androidx.activity").ComponentActivity.ReportFullyDrawnExecutorApi16Impl;
	}
	namespace SystemBarStyle {
		type Companion = import("ns:native/android/androidx.activity").SystemBarStyle.Companion;
	}
}

declare namespace androidx.activity.contextaware {
	const ContextAware: typeof import("ns:native/android/androidx.activity.contextaware").ContextAware;
	type ContextAware = import("ns:native/android/androidx.activity.contextaware").ContextAware;
	const ContextAwareHelper: typeof import("ns:native/android/androidx.activity.contextaware").ContextAwareHelper;
	type ContextAwareHelper = import("ns:native/android/androidx.activity.contextaware").ContextAwareHelper;
	const OnContextAvailableListener: typeof import("ns:native/android/androidx.activity.contextaware").OnContextAvailableListener;
	type OnContextAvailableListener = import("ns:native/android/androidx.activity.contextaware").OnContextAvailableListener;
}

declare namespace androidx.activity.result {
	const ActivityResult: typeof import("ns:native/android/androidx.activity.result").ActivityResult;
	type ActivityResult = import("ns:native/android/androidx.activity.result").ActivityResult;
	const ActivityResultCallback: typeof import("ns:native/android/androidx.activity.result").ActivityResultCallback;
	type ActivityResultCallback<O = any> = import("ns:native/android/androidx.activity.result").ActivityResultCallback<O>;
	const ActivityResultCaller: typeof import("ns:native/android/androidx.activity.result").ActivityResultCaller;
	type ActivityResultCaller = import("ns:native/android/androidx.activity.result").ActivityResultCaller;
	const ActivityResultLauncher: typeof import("ns:native/android/androidx.activity.result").ActivityResultLauncher;
	type ActivityResultLauncher<I = any> = import("ns:native/android/androidx.activity.result").ActivityResultLauncher<I>;
	const ActivityResultRegistry: typeof import("ns:native/android/androidx.activity.result").ActivityResultRegistry;
	type ActivityResultRegistry = import("ns:native/android/androidx.activity.result").ActivityResultRegistry;
	const ActivityResultRegistryOwner: typeof import("ns:native/android/androidx.activity.result").ActivityResultRegistryOwner;
	type ActivityResultRegistryOwner = import("ns:native/android/androidx.activity.result").ActivityResultRegistryOwner;
	const IntentSenderRequest: typeof import("ns:native/android/androidx.activity.result").IntentSenderRequest;
	type IntentSenderRequest = import("ns:native/android/androidx.activity.result").IntentSenderRequest;
	const PickVisualMediaRequest: typeof import("ns:native/android/androidx.activity.result").PickVisualMediaRequest;
	type PickVisualMediaRequest = import("ns:native/android/androidx.activity.result").PickVisualMediaRequest;
	namespace IntentSenderRequest {
		type Builder = import("ns:native/android/androidx.activity.result").IntentSenderRequest.Builder;
		type Companion = import("ns:native/android/androidx.activity.result").IntentSenderRequest.Companion;
	}
	namespace PickVisualMediaRequest {
		type Builder = import("ns:native/android/androidx.activity.result").PickVisualMediaRequest.Builder;
	}
}

declare namespace androidx.activity.result.contract {
	const ActivityResultContract: typeof import("ns:native/android/androidx.activity.result.contract").ActivityResultContract;
	type ActivityResultContract<I = any, O = any> = import("ns:native/android/androidx.activity.result.contract").ActivityResultContract<I, O>;
	const ActivityResultContracts: typeof import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts;
	type ActivityResultContracts = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts;
	namespace ActivityResultContract {
		type SynchronousResult<T = any> = import("ns:native/android/androidx.activity.result.contract").ActivityResultContract.SynchronousResult<T>;
	}
	namespace ActivityResultContracts {
		type CaptureVideo = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.CaptureVideo;
		type CreateDocument = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.CreateDocument;
		type GetContent = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.GetContent;
		type GetMultipleContents = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.GetMultipleContents;
		type OpenDocument = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.OpenDocument;
		type OpenDocumentTree = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.OpenDocumentTree;
		type OpenMultipleDocuments = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.OpenMultipleDocuments;
		type PickContact = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickContact;
		type PickMultipleVisualMedia = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickMultipleVisualMedia;
		type PickVisualMedia = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia;
		type RequestMultiplePermissions = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.RequestMultiplePermissions;
		type RequestPermission = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.RequestPermission;
		type StartActivityForResult = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.StartActivityForResult;
		type StartIntentSenderForResult = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.StartIntentSenderForResult;
		type TakePicture = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.TakePicture;
		type TakePicturePreview = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.TakePicturePreview;
		type TakeVideo = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.TakeVideo;
		namespace PickVisualMedia {
			type Companion = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.Companion;
			type ImageAndVideo = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.ImageAndVideo;
			type ImageOnly = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.ImageOnly;
			type SingleMimeType = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.SingleMimeType;
			type VideoOnly = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.VideoOnly;
			type VisualMediaType = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.PickVisualMedia.VisualMediaType;
		}
		namespace RequestMultiplePermissions {
			type Companion = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.RequestMultiplePermissions.Companion;
		}
		namespace StartActivityForResult {
			type Companion = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.StartActivityForResult.Companion;
		}
		namespace StartIntentSenderForResult {
			type Companion = import("ns:native/android/androidx.activity.result.contract").ActivityResultContracts.StartIntentSenderForResult.Companion;
		}
	}
}

declare namespace androidx.annotation {
	const AnimRes: typeof import("ns:native/android/androidx.annotation").AnimRes;
	type AnimRes = import("ns:native/android/androidx.annotation").AnimRes;
	const AnimatorRes: typeof import("ns:native/android/androidx.annotation").AnimatorRes;
	type AnimatorRes = import("ns:native/android/androidx.annotation").AnimatorRes;
	const AnyRes: typeof import("ns:native/android/androidx.annotation").AnyRes;
	type AnyRes = import("ns:native/android/androidx.annotation").AnyRes;
	const AnyThread: typeof import("ns:native/android/androidx.annotation").AnyThread;
	type AnyThread = import("ns:native/android/androidx.annotation").AnyThread;
	const ArrayRes: typeof import("ns:native/android/androidx.annotation").ArrayRes;
	type ArrayRes = import("ns:native/android/androidx.annotation").ArrayRes;
	const AttrRes: typeof import("ns:native/android/androidx.annotation").AttrRes;
	type AttrRes = import("ns:native/android/androidx.annotation").AttrRes;
	const BinderThread: typeof import("ns:native/android/androidx.annotation").BinderThread;
	type BinderThread = import("ns:native/android/androidx.annotation").BinderThread;
	const BoolRes: typeof import("ns:native/android/androidx.annotation").BoolRes;
	type BoolRes = import("ns:native/android/androidx.annotation").BoolRes;
	const CallSuper: typeof import("ns:native/android/androidx.annotation").CallSuper;
	type CallSuper = import("ns:native/android/androidx.annotation").CallSuper;
	const CheckResult: typeof import("ns:native/android/androidx.annotation").CheckResult;
	type CheckResult = import("ns:native/android/androidx.annotation").CheckResult;
	const ChecksSdkIntAtLeast: typeof import("ns:native/android/androidx.annotation").ChecksSdkIntAtLeast;
	type ChecksSdkIntAtLeast = import("ns:native/android/androidx.annotation").ChecksSdkIntAtLeast;
	const ColorInt: typeof import("ns:native/android/androidx.annotation").ColorInt;
	type ColorInt = import("ns:native/android/androidx.annotation").ColorInt;
	const ColorLong: typeof import("ns:native/android/androidx.annotation").ColorLong;
	type ColorLong = import("ns:native/android/androidx.annotation").ColorLong;
	const ColorRes: typeof import("ns:native/android/androidx.annotation").ColorRes;
	type ColorRes = import("ns:native/android/androidx.annotation").ColorRes;
	const ContentView: typeof import("ns:native/android/androidx.annotation").ContentView;
	type ContentView = import("ns:native/android/androidx.annotation").ContentView;
	const DeprecatedSinceApi: typeof import("ns:native/android/androidx.annotation").DeprecatedSinceApi;
	type DeprecatedSinceApi = import("ns:native/android/androidx.annotation").DeprecatedSinceApi;
	const DimenRes: typeof import("ns:native/android/androidx.annotation").DimenRes;
	type DimenRes = import("ns:native/android/androidx.annotation").DimenRes;
	const Dimension: typeof import("ns:native/android/androidx.annotation").Dimension;
	type Dimension = import("ns:native/android/androidx.annotation").Dimension;
	const Discouraged: typeof import("ns:native/android/androidx.annotation").Discouraged;
	type Discouraged = import("ns:native/android/androidx.annotation").Discouraged;
	const DisplayContext: typeof import("ns:native/android/androidx.annotation").DisplayContext;
	type DisplayContext = import("ns:native/android/androidx.annotation").DisplayContext;
	const DoNotInline: typeof import("ns:native/android/androidx.annotation").DoNotInline;
	type DoNotInline = import("ns:native/android/androidx.annotation").DoNotInline;
	const DrawableRes: typeof import("ns:native/android/androidx.annotation").DrawableRes;
	type DrawableRes = import("ns:native/android/androidx.annotation").DrawableRes;
	const EmptySuper: typeof import("ns:native/android/androidx.annotation").EmptySuper;
	type EmptySuper = import("ns:native/android/androidx.annotation").EmptySuper;
	const FloatRange: typeof import("ns:native/android/androidx.annotation").FloatRange;
	type FloatRange = import("ns:native/android/androidx.annotation").FloatRange;
	const FontRes: typeof import("ns:native/android/androidx.annotation").FontRes;
	type FontRes = import("ns:native/android/androidx.annotation").FontRes;
	const FractionRes: typeof import("ns:native/android/androidx.annotation").FractionRes;
	type FractionRes = import("ns:native/android/androidx.annotation").FractionRes;
	const GravityInt: typeof import("ns:native/android/androidx.annotation").GravityInt;
	type GravityInt = import("ns:native/android/androidx.annotation").GravityInt;
	const GuardedBy: typeof import("ns:native/android/androidx.annotation").GuardedBy;
	type GuardedBy = import("ns:native/android/androidx.annotation").GuardedBy;
	const HalfFloat: typeof import("ns:native/android/androidx.annotation").HalfFloat;
	type HalfFloat = import("ns:native/android/androidx.annotation").HalfFloat;
	const IdRes: typeof import("ns:native/android/androidx.annotation").IdRes;
	type IdRes = import("ns:native/android/androidx.annotation").IdRes;
	const InspectableProperty: typeof import("ns:native/android/androidx.annotation").InspectableProperty;
	type InspectableProperty = import("ns:native/android/androidx.annotation").InspectableProperty;
	const IntDef: typeof import("ns:native/android/androidx.annotation").IntDef;
	type IntDef = import("ns:native/android/androidx.annotation").IntDef;
	const IntRange: typeof import("ns:native/android/androidx.annotation").IntRange;
	type IntRange = import("ns:native/android/androidx.annotation").IntRange;
	const IntegerRes: typeof import("ns:native/android/androidx.annotation").IntegerRes;
	type IntegerRes = import("ns:native/android/androidx.annotation").IntegerRes;
	const InterpolatorRes: typeof import("ns:native/android/androidx.annotation").InterpolatorRes;
	type InterpolatorRes = import("ns:native/android/androidx.annotation").InterpolatorRes;
	const Keep: typeof import("ns:native/android/androidx.annotation").Keep;
	type Keep = import("ns:native/android/androidx.annotation").Keep;
	const LayoutRes: typeof import("ns:native/android/androidx.annotation").LayoutRes;
	type LayoutRes = import("ns:native/android/androidx.annotation").LayoutRes;
	const LongDef: typeof import("ns:native/android/androidx.annotation").LongDef;
	type LongDef = import("ns:native/android/androidx.annotation").LongDef;
	const MainThread: typeof import("ns:native/android/androidx.annotation").MainThread;
	type MainThread = import("ns:native/android/androidx.annotation").MainThread;
	const MenuRes: typeof import("ns:native/android/androidx.annotation").MenuRes;
	type MenuRes = import("ns:native/android/androidx.annotation").MenuRes;
	const NavigationRes: typeof import("ns:native/android/androidx.annotation").NavigationRes;
	type NavigationRes = import("ns:native/android/androidx.annotation").NavigationRes;
	const NonNull: typeof import("ns:native/android/androidx.annotation").NonNull;
	type NonNull = import("ns:native/android/androidx.annotation").NonNull;
	const NonUiContext: typeof import("ns:native/android/androidx.annotation").NonUiContext;
	type NonUiContext = import("ns:native/android/androidx.annotation").NonUiContext;
	const Nullable: typeof import("ns:native/android/androidx.annotation").Nullable;
	type Nullable = import("ns:native/android/androidx.annotation").Nullable;
	const OpenForTesting: typeof import("ns:native/android/androidx.annotation").OpenForTesting;
	type OpenForTesting = import("ns:native/android/androidx.annotation").OpenForTesting;
	const OptIn: typeof import("ns:native/android/androidx.annotation").OptIn;
	type OptIn = import("ns:native/android/androidx.annotation").OptIn;
	const PluralsRes: typeof import("ns:native/android/androidx.annotation").PluralsRes;
	type PluralsRes = import("ns:native/android/androidx.annotation").PluralsRes;
	const Px: typeof import("ns:native/android/androidx.annotation").Px;
	type Px = import("ns:native/android/androidx.annotation").Px;
	const RawRes: typeof import("ns:native/android/androidx.annotation").RawRes;
	type RawRes = import("ns:native/android/androidx.annotation").RawRes;
	const RequiresApi: typeof import("ns:native/android/androidx.annotation").RequiresApi;
	type RequiresApi = import("ns:native/android/androidx.annotation").RequiresApi;
	const RequiresExtension: typeof import("ns:native/android/androidx.annotation").RequiresExtension;
	type RequiresExtension = import("ns:native/android/androidx.annotation").RequiresExtension;
	const RequiresFeature: typeof import("ns:native/android/androidx.annotation").RequiresFeature;
	type RequiresFeature = import("ns:native/android/androidx.annotation").RequiresFeature;
	const RequiresOptIn: typeof import("ns:native/android/androidx.annotation").RequiresOptIn;
	type RequiresOptIn = import("ns:native/android/androidx.annotation").RequiresOptIn;
	const RequiresPermission: typeof import("ns:native/android/androidx.annotation").RequiresPermission;
	type RequiresPermission = import("ns:native/android/androidx.annotation").RequiresPermission;
	const RestrictTo: typeof import("ns:native/android/androidx.annotation").RestrictTo;
	type RestrictTo = import("ns:native/android/androidx.annotation").RestrictTo;
	const ReturnThis: typeof import("ns:native/android/androidx.annotation").ReturnThis;
	type ReturnThis = import("ns:native/android/androidx.annotation").ReturnThis;
	const Size: typeof import("ns:native/android/androidx.annotation").Size;
	type Size = import("ns:native/android/androidx.annotation").Size;
	const StringDef: typeof import("ns:native/android/androidx.annotation").StringDef;
	type StringDef = import("ns:native/android/androidx.annotation").StringDef;
	const StringRes: typeof import("ns:native/android/androidx.annotation").StringRes;
	type StringRes = import("ns:native/android/androidx.annotation").StringRes;
	const StyleRes: typeof import("ns:native/android/androidx.annotation").StyleRes;
	type StyleRes = import("ns:native/android/androidx.annotation").StyleRes;
	const StyleableRes: typeof import("ns:native/android/androidx.annotation").StyleableRes;
	type StyleableRes = import("ns:native/android/androidx.annotation").StyleableRes;
	const TransitionRes: typeof import("ns:native/android/androidx.annotation").TransitionRes;
	type TransitionRes = import("ns:native/android/androidx.annotation").TransitionRes;
	const UiContext: typeof import("ns:native/android/androidx.annotation").UiContext;
	type UiContext = import("ns:native/android/androidx.annotation").UiContext;
	const UiThread: typeof import("ns:native/android/androidx.annotation").UiThread;
	type UiThread = import("ns:native/android/androidx.annotation").UiThread;
	const VisibleForTesting: typeof import("ns:native/android/androidx.annotation").VisibleForTesting;
	type VisibleForTesting = import("ns:native/android/androidx.annotation").VisibleForTesting;
	const WorkerThread: typeof import("ns:native/android/androidx.annotation").WorkerThread;
	type WorkerThread = import("ns:native/android/androidx.annotation").WorkerThread;
	const XmlRes: typeof import("ns:native/android/androidx.annotation").XmlRes;
	type XmlRes = import("ns:native/android/androidx.annotation").XmlRes;
	namespace Dimension {
		type Companion = import("ns:native/android/androidx.annotation").Dimension.Companion;
	}
	namespace InspectableProperty {
		type EnumEntry = import("ns:native/android/androidx.annotation").InspectableProperty.EnumEntry;
		type FlagEntry = import("ns:native/android/androidx.annotation").InspectableProperty.FlagEntry;
		type ValueType = import("ns:native/android/androidx.annotation").InspectableProperty.ValueType;
	}
	namespace RequiresExtension {
		type Container = import("ns:native/android/androidx.annotation").RequiresExtension.Container;
	}
	namespace RequiresOptIn {
		type Level = import("ns:native/android/androidx.annotation").RequiresOptIn.Level;
	}
	namespace RequiresPermission {
		type Read = import("ns:native/android/androidx.annotation").RequiresPermission.Read;
		type Write = import("ns:native/android/androidx.annotation").RequiresPermission.Write;
	}
	namespace RestrictTo {
		type Scope = import("ns:native/android/androidx.annotation").RestrictTo.Scope;
	}
	namespace VisibleForTesting {
		type Companion = import("ns:native/android/androidx.annotation").VisibleForTesting.Companion;
	}
}

declare namespace androidx.annotation.experimental {
	const Experimental: typeof import("ns:native/android/androidx.annotation.experimental").Experimental;
	type Experimental = import("ns:native/android/androidx.annotation.experimental").Experimental;
	const UseExperimental: typeof import("ns:native/android/androidx.annotation.experimental").UseExperimental;
	type UseExperimental = import("ns:native/android/androidx.annotation.experimental").UseExperimental;
	namespace Experimental {
		type Level = import("ns:native/android/androidx.annotation.experimental").Experimental.Level;
	}
}

declare namespace androidx.appcompat.app {
	const ActionBar: typeof import("ns:native/android/androidx.appcompat.app").ActionBar;
	type ActionBar = import("ns:native/android/androidx.appcompat.app").ActionBar;
	const ActionBarDrawerToggle: typeof import("ns:native/android/androidx.appcompat.app").ActionBarDrawerToggle;
	type ActionBarDrawerToggle = import("ns:native/android/androidx.appcompat.app").ActionBarDrawerToggle;
	const AlertController: typeof import("ns:native/android/androidx.appcompat.app").AlertController;
	type AlertController = import("ns:native/android/androidx.appcompat.app").AlertController;
	const AlertDialog: typeof import("ns:native/android/androidx.appcompat.app").AlertDialog;
	type AlertDialog = import("ns:native/android/androidx.appcompat.app").AlertDialog;
	const AppCompatActivity: typeof import("ns:native/android/androidx.appcompat.app").AppCompatActivity;
	type AppCompatActivity = import("ns:native/android/androidx.appcompat.app").AppCompatActivity;
	const AppCompatCallback: typeof import("ns:native/android/androidx.appcompat.app").AppCompatCallback;
	type AppCompatCallback = import("ns:native/android/androidx.appcompat.app").AppCompatCallback;
	const AppCompatDelegate: typeof import("ns:native/android/androidx.appcompat.app").AppCompatDelegate;
	type AppCompatDelegate = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate;
	const AppCompatDelegateImpl: typeof import("ns:native/android/androidx.appcompat.app").AppCompatDelegateImpl;
	type AppCompatDelegateImpl = import("ns:native/android/androidx.appcompat.app").AppCompatDelegateImpl;
	const AppCompatDialog: typeof import("ns:native/android/androidx.appcompat.app").AppCompatDialog;
	type AppCompatDialog = import("ns:native/android/androidx.appcompat.app").AppCompatDialog;
	const AppCompatDialogFragment: typeof import("ns:native/android/androidx.appcompat.app").AppCompatDialogFragment;
	type AppCompatDialogFragment = import("ns:native/android/androidx.appcompat.app").AppCompatDialogFragment;
	const AppCompatViewInflater: typeof import("ns:native/android/androidx.appcompat.app").AppCompatViewInflater;
	type AppCompatViewInflater = import("ns:native/android/androidx.appcompat.app").AppCompatViewInflater;
	const AppLocalesMetadataHolderService: typeof import("ns:native/android/androidx.appcompat.app").AppLocalesMetadataHolderService;
	type AppLocalesMetadataHolderService = import("ns:native/android/androidx.appcompat.app").AppLocalesMetadataHolderService;
	const LayoutIncludeDetector: typeof import("ns:native/android/androidx.appcompat.app").LayoutIncludeDetector;
	type LayoutIncludeDetector = import("ns:native/android/androidx.appcompat.app").LayoutIncludeDetector;
	const LocaleOverlayHelper: typeof import("ns:native/android/androidx.appcompat.app").LocaleOverlayHelper;
	type LocaleOverlayHelper = import("ns:native/android/androidx.appcompat.app").LocaleOverlayHelper;
	const NavItemSelectedListener: typeof import("ns:native/android/androidx.appcompat.app").NavItemSelectedListener;
	type NavItemSelectedListener = import("ns:native/android/androidx.appcompat.app").NavItemSelectedListener;
	const ResourcesFlusher: typeof import("ns:native/android/androidx.appcompat.app").ResourcesFlusher;
	type ResourcesFlusher = import("ns:native/android/androidx.appcompat.app").ResourcesFlusher;
	const ToolbarActionBar: typeof import("ns:native/android/androidx.appcompat.app").ToolbarActionBar;
	type ToolbarActionBar = import("ns:native/android/androidx.appcompat.app").ToolbarActionBar;
	const TwilightCalculator: typeof import("ns:native/android/androidx.appcompat.app").TwilightCalculator;
	type TwilightCalculator = import("ns:native/android/androidx.appcompat.app").TwilightCalculator;
	const TwilightManager: typeof import("ns:native/android/androidx.appcompat.app").TwilightManager;
	type TwilightManager = import("ns:native/android/androidx.appcompat.app").TwilightManager;
	const WindowDecorActionBar: typeof import("ns:native/android/androidx.appcompat.app").WindowDecorActionBar;
	type WindowDecorActionBar = import("ns:native/android/androidx.appcompat.app").WindowDecorActionBar;
	namespace ActionBar {
		type DisplayOptions = import("ns:native/android/androidx.appcompat.app").ActionBar.DisplayOptions;
		type LayoutParams = import("ns:native/android/androidx.appcompat.app").ActionBar.LayoutParams;
		type NavigationMode = import("ns:native/android/androidx.appcompat.app").ActionBar.NavigationMode;
		type OnMenuVisibilityListener = import("ns:native/android/androidx.appcompat.app").ActionBar.OnMenuVisibilityListener;
		type OnNavigationListener = import("ns:native/android/androidx.appcompat.app").ActionBar.OnNavigationListener;
		type Tab = import("ns:native/android/androidx.appcompat.app").ActionBar.Tab;
		type TabListener = import("ns:native/android/androidx.appcompat.app").ActionBar.TabListener;
	}
	namespace ActionBarDrawerToggle {
		type Delegate = import("ns:native/android/androidx.appcompat.app").ActionBarDrawerToggle.Delegate;
		type DelegateProvider = import("ns:native/android/androidx.appcompat.app").ActionBarDrawerToggle.DelegateProvider;
		type ToolbarCompatDelegate = import("ns:native/android/androidx.appcompat.app").ActionBarDrawerToggle.ToolbarCompatDelegate;
	}
	namespace AlertDialog {
		type Builder = import("ns:native/android/androidx.appcompat.app").AlertDialog.Builder;
	}
	namespace AppCompatDelegate {
		type Api24Impl = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate.Api24Impl;
		type Api33Impl = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate.Api33Impl;
		type NightMode = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate.NightMode;
		type SerialExecutor = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate.SerialExecutor;
		type ThreadPerTaskExecutor = import("ns:native/android/androidx.appcompat.app").AppCompatDelegate.ThreadPerTaskExecutor;
	}
	namespace WindowDecorActionBar {
		type ActionModeImpl = import("ns:native/android/androidx.appcompat.app").WindowDecorActionBar.ActionModeImpl;
		type TabImpl = import("ns:native/android/androidx.appcompat.app").WindowDecorActionBar.TabImpl;
	}
}

declare namespace androidx.appcompat.content.res {
	const AppCompatResources: typeof import("ns:native/android/androidx.appcompat.content.res").AppCompatResources;
	type AppCompatResources = import("ns:native/android/androidx.appcompat.content.res").AppCompatResources;
}

declare namespace androidx.appcompat.graphics.drawable {
	const AnimatedStateListDrawableCompat: typeof import("ns:native/android/androidx.appcompat.graphics.drawable").AnimatedStateListDrawableCompat;
	type AnimatedStateListDrawableCompat = import("ns:native/android/androidx.appcompat.graphics.drawable").AnimatedStateListDrawableCompat;
	const DrawableContainerCompat: typeof import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableContainerCompat;
	type DrawableContainerCompat = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableContainerCompat;
	const DrawableWrapperCompat: typeof import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableWrapperCompat;
	type DrawableWrapperCompat = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableWrapperCompat;
	const DrawerArrowDrawable: typeof import("ns:native/android/androidx.appcompat.graphics.drawable").DrawerArrowDrawable;
	type DrawerArrowDrawable = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawerArrowDrawable;
	const StateListDrawableCompat: typeof import("ns:native/android/androidx.appcompat.graphics.drawable").StateListDrawableCompat;
	type StateListDrawableCompat = import("ns:native/android/androidx.appcompat.graphics.drawable").StateListDrawableCompat;
	namespace AnimatedStateListDrawableCompat {
		type AnimatedStateListState = import("ns:native/android/androidx.appcompat.graphics.drawable").AnimatedStateListDrawableCompat.AnimatedStateListState;
	}
	namespace DrawableContainerCompat {
		type BlockInvalidateCallback = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableContainerCompat.BlockInvalidateCallback;
		type DrawableContainerState = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawableContainerCompat.DrawableContainerState;
	}
	namespace DrawerArrowDrawable {
		type ArrowDirection = import("ns:native/android/androidx.appcompat.graphics.drawable").DrawerArrowDrawable.ArrowDirection;
	}
	namespace StateListDrawableCompat {
		type StateListState = import("ns:native/android/androidx.appcompat.graphics.drawable").StateListDrawableCompat.StateListState;
	}
}

declare namespace androidx.appcompat.resources {
	const Compatibility: typeof import("ns:native/android/androidx.appcompat.resources").Compatibility;
	type Compatibility = import("ns:native/android/androidx.appcompat.resources").Compatibility;
	namespace Compatibility {
		type Api21Impl = import("ns:native/android/androidx.appcompat.resources").Compatibility.Api21Impl;
	}
}

declare namespace androidx.appcompat.text {
	const AllCapsTransformationMethod: typeof import("ns:native/android/androidx.appcompat.text").AllCapsTransformationMethod;
	type AllCapsTransformationMethod = import("ns:native/android/androidx.appcompat.text").AllCapsTransformationMethod;
}

declare namespace androidx.appcompat.view {
	const ActionBarPolicy: typeof import("ns:native/android/androidx.appcompat.view").ActionBarPolicy;
	type ActionBarPolicy = import("ns:native/android/androidx.appcompat.view").ActionBarPolicy;
	const ActionMode: typeof import("ns:native/android/androidx.appcompat.view").ActionMode;
	type ActionMode = import("ns:native/android/androidx.appcompat.view").ActionMode;
	const CollapsibleActionView: typeof import("ns:native/android/androidx.appcompat.view").CollapsibleActionView;
	type CollapsibleActionView = import("ns:native/android/androidx.appcompat.view").CollapsibleActionView;
	const ContextThemeWrapper: typeof import("ns:native/android/androidx.appcompat.view").ContextThemeWrapper;
	type ContextThemeWrapper = import("ns:native/android/androidx.appcompat.view").ContextThemeWrapper;
	const StandaloneActionMode: typeof import("ns:native/android/androidx.appcompat.view").StandaloneActionMode;
	type StandaloneActionMode = import("ns:native/android/androidx.appcompat.view").StandaloneActionMode;
	const SupportActionModeWrapper: typeof import("ns:native/android/androidx.appcompat.view").SupportActionModeWrapper;
	type SupportActionModeWrapper = import("ns:native/android/androidx.appcompat.view").SupportActionModeWrapper;
	const SupportMenuInflater: typeof import("ns:native/android/androidx.appcompat.view").SupportMenuInflater;
	type SupportMenuInflater = import("ns:native/android/androidx.appcompat.view").SupportMenuInflater;
	const ViewPropertyAnimatorCompatSet: typeof import("ns:native/android/androidx.appcompat.view").ViewPropertyAnimatorCompatSet;
	type ViewPropertyAnimatorCompatSet = import("ns:native/android/androidx.appcompat.view").ViewPropertyAnimatorCompatSet;
	const WindowCallbackWrapper: typeof import("ns:native/android/androidx.appcompat.view").WindowCallbackWrapper;
	type WindowCallbackWrapper = import("ns:native/android/androidx.appcompat.view").WindowCallbackWrapper;
	namespace ActionMode {
		type Callback = import("ns:native/android/androidx.appcompat.view").ActionMode.Callback;
	}
	namespace SupportActionModeWrapper {
		type CallbackWrapper = import("ns:native/android/androidx.appcompat.view").SupportActionModeWrapper.CallbackWrapper;
	}
	namespace WindowCallbackWrapper {
		type Api23Impl = import("ns:native/android/androidx.appcompat.view").WindowCallbackWrapper.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.appcompat.view").WindowCallbackWrapper.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.appcompat.view").WindowCallbackWrapper.Api26Impl;
	}
}

declare namespace androidx.appcompat.view.menu {
	const ActionMenuItem: typeof import("ns:native/android/androidx.appcompat.view.menu").ActionMenuItem;
	type ActionMenuItem = import("ns:native/android/androidx.appcompat.view.menu").ActionMenuItem;
	const ActionMenuItemView: typeof import("ns:native/android/androidx.appcompat.view.menu").ActionMenuItemView;
	type ActionMenuItemView = import("ns:native/android/androidx.appcompat.view.menu").ActionMenuItemView;
	const BaseMenuPresenter: typeof import("ns:native/android/androidx.appcompat.view.menu").BaseMenuPresenter;
	type BaseMenuPresenter = import("ns:native/android/androidx.appcompat.view.menu").BaseMenuPresenter;
	const BaseMenuWrapper: typeof import("ns:native/android/androidx.appcompat.view.menu").BaseMenuWrapper;
	type BaseMenuWrapper = import("ns:native/android/androidx.appcompat.view.menu").BaseMenuWrapper;
	const CascadingMenuPopup: typeof import("ns:native/android/androidx.appcompat.view.menu").CascadingMenuPopup;
	type CascadingMenuPopup = import("ns:native/android/androidx.appcompat.view.menu").CascadingMenuPopup;
	const ExpandedMenuView: typeof import("ns:native/android/androidx.appcompat.view.menu").ExpandedMenuView;
	type ExpandedMenuView = import("ns:native/android/androidx.appcompat.view.menu").ExpandedMenuView;
	const ListMenuItemView: typeof import("ns:native/android/androidx.appcompat.view.menu").ListMenuItemView;
	type ListMenuItemView = import("ns:native/android/androidx.appcompat.view.menu").ListMenuItemView;
	const ListMenuPresenter: typeof import("ns:native/android/androidx.appcompat.view.menu").ListMenuPresenter;
	type ListMenuPresenter = import("ns:native/android/androidx.appcompat.view.menu").ListMenuPresenter;
	const MenuAdapter: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuAdapter;
	type MenuAdapter = import("ns:native/android/androidx.appcompat.view.menu").MenuAdapter;
	const MenuBuilder: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuBuilder;
	type MenuBuilder = import("ns:native/android/androidx.appcompat.view.menu").MenuBuilder;
	const MenuDialogHelper: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuDialogHelper;
	type MenuDialogHelper = import("ns:native/android/androidx.appcompat.view.menu").MenuDialogHelper;
	const MenuHelper: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuHelper;
	type MenuHelper = import("ns:native/android/androidx.appcompat.view.menu").MenuHelper;
	const MenuItemImpl: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuItemImpl;
	type MenuItemImpl = import("ns:native/android/androidx.appcompat.view.menu").MenuItemImpl;
	const MenuItemWrapperICS: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuItemWrapperICS;
	type MenuItemWrapperICS = import("ns:native/android/androidx.appcompat.view.menu").MenuItemWrapperICS;
	const MenuPopup: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuPopup;
	type MenuPopup = import("ns:native/android/androidx.appcompat.view.menu").MenuPopup;
	const MenuPopupHelper: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuPopupHelper;
	type MenuPopupHelper = import("ns:native/android/androidx.appcompat.view.menu").MenuPopupHelper;
	const MenuPresenter: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuPresenter;
	type MenuPresenter = import("ns:native/android/androidx.appcompat.view.menu").MenuPresenter;
	const MenuView: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuView;
	type MenuView = import("ns:native/android/androidx.appcompat.view.menu").MenuView;
	const MenuWrapperICS: typeof import("ns:native/android/androidx.appcompat.view.menu").MenuWrapperICS;
	type MenuWrapperICS = import("ns:native/android/androidx.appcompat.view.menu").MenuWrapperICS;
	const ShowableListMenu: typeof import("ns:native/android/androidx.appcompat.view.menu").ShowableListMenu;
	type ShowableListMenu = import("ns:native/android/androidx.appcompat.view.menu").ShowableListMenu;
	const StandardMenuPopup: typeof import("ns:native/android/androidx.appcompat.view.menu").StandardMenuPopup;
	type StandardMenuPopup = import("ns:native/android/androidx.appcompat.view.menu").StandardMenuPopup;
	const SubMenuBuilder: typeof import("ns:native/android/androidx.appcompat.view.menu").SubMenuBuilder;
	type SubMenuBuilder = import("ns:native/android/androidx.appcompat.view.menu").SubMenuBuilder;
	const SubMenuWrapperICS: typeof import("ns:native/android/androidx.appcompat.view.menu").SubMenuWrapperICS;
	type SubMenuWrapperICS = import("ns:native/android/androidx.appcompat.view.menu").SubMenuWrapperICS;
	namespace ActionMenuItemView {
		type PopupCallback = import("ns:native/android/androidx.appcompat.view.menu").ActionMenuItemView.PopupCallback;
	}
	namespace MenuBuilder {
		type Callback = import("ns:native/android/androidx.appcompat.view.menu").MenuBuilder.Callback;
		type ItemInvoker = import("ns:native/android/androidx.appcompat.view.menu").MenuBuilder.ItemInvoker;
	}
	namespace MenuItemWrapperICS {
		type CollapsibleActionViewWrapper = import("ns:native/android/androidx.appcompat.view.menu").MenuItemWrapperICS.CollapsibleActionViewWrapper;
	}
	namespace MenuPresenter {
		type Callback = import("ns:native/android/androidx.appcompat.view.menu").MenuPresenter.Callback;
	}
	namespace MenuView {
		type ItemView = import("ns:native/android/androidx.appcompat.view.menu").MenuView.ItemView;
	}
}

declare namespace androidx.appcompat.widget {
	const AbsActionBarView: typeof import("ns:native/android/androidx.appcompat.widget").AbsActionBarView;
	type AbsActionBarView = import("ns:native/android/androidx.appcompat.widget").AbsActionBarView;
	const ActionBarBackgroundDrawable: typeof import("ns:native/android/androidx.appcompat.widget").ActionBarBackgroundDrawable;
	type ActionBarBackgroundDrawable = import("ns:native/android/androidx.appcompat.widget").ActionBarBackgroundDrawable;
	const ActionBarContainer: typeof import("ns:native/android/androidx.appcompat.widget").ActionBarContainer;
	type ActionBarContainer = import("ns:native/android/androidx.appcompat.widget").ActionBarContainer;
	const ActionBarContextView: typeof import("ns:native/android/androidx.appcompat.widget").ActionBarContextView;
	type ActionBarContextView = import("ns:native/android/androidx.appcompat.widget").ActionBarContextView;
	const ActionBarOverlayLayout: typeof import("ns:native/android/androidx.appcompat.widget").ActionBarOverlayLayout;
	type ActionBarOverlayLayout = import("ns:native/android/androidx.appcompat.widget").ActionBarOverlayLayout;
	const ActionMenuPresenter: typeof import("ns:native/android/androidx.appcompat.widget").ActionMenuPresenter;
	type ActionMenuPresenter = import("ns:native/android/androidx.appcompat.widget").ActionMenuPresenter;
	const ActionMenuView: typeof import("ns:native/android/androidx.appcompat.widget").ActionMenuView;
	type ActionMenuView = import("ns:native/android/androidx.appcompat.widget").ActionMenuView;
	const ActivityChooserModel: typeof import("ns:native/android/androidx.appcompat.widget").ActivityChooserModel;
	type ActivityChooserModel = import("ns:native/android/androidx.appcompat.widget").ActivityChooserModel;
	const ActivityChooserView: typeof import("ns:native/android/androidx.appcompat.widget").ActivityChooserView;
	type ActivityChooserView = import("ns:native/android/androidx.appcompat.widget").ActivityChooserView;
	const AlertDialogLayout: typeof import("ns:native/android/androidx.appcompat.widget").AlertDialogLayout;
	type AlertDialogLayout = import("ns:native/android/androidx.appcompat.widget").AlertDialogLayout;
	const AppCompatAutoCompleteTextView: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatAutoCompleteTextView;
	type AppCompatAutoCompleteTextView = import("ns:native/android/androidx.appcompat.widget").AppCompatAutoCompleteTextView;
	const AppCompatBackgroundHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatBackgroundHelper;
	type AppCompatBackgroundHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatBackgroundHelper;
	const AppCompatButton: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatButton;
	type AppCompatButton = import("ns:native/android/androidx.appcompat.widget").AppCompatButton;
	const AppCompatCheckBox: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatCheckBox;
	type AppCompatCheckBox = import("ns:native/android/androidx.appcompat.widget").AppCompatCheckBox;
	const AppCompatCheckedTextView: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatCheckedTextView;
	type AppCompatCheckedTextView = import("ns:native/android/androidx.appcompat.widget").AppCompatCheckedTextView;
	const AppCompatCheckedTextViewHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatCheckedTextViewHelper;
	type AppCompatCheckedTextViewHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatCheckedTextViewHelper;
	const AppCompatCompoundButtonHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatCompoundButtonHelper;
	type AppCompatCompoundButtonHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatCompoundButtonHelper;
	const AppCompatDrawableManager: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatDrawableManager;
	type AppCompatDrawableManager = import("ns:native/android/androidx.appcompat.widget").AppCompatDrawableManager;
	const AppCompatEditText: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatEditText;
	type AppCompatEditText = import("ns:native/android/androidx.appcompat.widget").AppCompatEditText;
	const AppCompatEmojiEditTextHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatEmojiEditTextHelper;
	type AppCompatEmojiEditTextHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatEmojiEditTextHelper;
	const AppCompatEmojiTextHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatEmojiTextHelper;
	type AppCompatEmojiTextHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatEmojiTextHelper;
	const AppCompatHintHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatHintHelper;
	type AppCompatHintHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatHintHelper;
	const AppCompatImageButton: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatImageButton;
	type AppCompatImageButton = import("ns:native/android/androidx.appcompat.widget").AppCompatImageButton;
	const AppCompatImageHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatImageHelper;
	type AppCompatImageHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatImageHelper;
	const AppCompatImageView: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatImageView;
	type AppCompatImageView = import("ns:native/android/androidx.appcompat.widget").AppCompatImageView;
	const AppCompatMultiAutoCompleteTextView: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatMultiAutoCompleteTextView;
	type AppCompatMultiAutoCompleteTextView = import("ns:native/android/androidx.appcompat.widget").AppCompatMultiAutoCompleteTextView;
	const AppCompatPopupWindow: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatPopupWindow;
	type AppCompatPopupWindow = import("ns:native/android/androidx.appcompat.widget").AppCompatPopupWindow;
	const AppCompatProgressBarHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatProgressBarHelper;
	type AppCompatProgressBarHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatProgressBarHelper;
	const AppCompatRadioButton: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatRadioButton;
	type AppCompatRadioButton = import("ns:native/android/androidx.appcompat.widget").AppCompatRadioButton;
	const AppCompatRatingBar: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatRatingBar;
	type AppCompatRatingBar = import("ns:native/android/androidx.appcompat.widget").AppCompatRatingBar;
	const AppCompatReceiveContentHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatReceiveContentHelper;
	type AppCompatReceiveContentHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatReceiveContentHelper;
	const AppCompatSeekBar: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatSeekBar;
	type AppCompatSeekBar = import("ns:native/android/androidx.appcompat.widget").AppCompatSeekBar;
	const AppCompatSeekBarHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatSeekBarHelper;
	type AppCompatSeekBarHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatSeekBarHelper;
	const AppCompatSpinner: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner;
	type AppCompatSpinner = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner;
	const AppCompatTextClassifierHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatTextClassifierHelper;
	type AppCompatTextClassifierHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatTextClassifierHelper;
	const AppCompatTextHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatTextHelper;
	type AppCompatTextHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatTextHelper;
	const AppCompatTextView: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatTextView;
	type AppCompatTextView = import("ns:native/android/androidx.appcompat.widget").AppCompatTextView;
	const AppCompatTextViewAutoSizeHelper: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatTextViewAutoSizeHelper;
	type AppCompatTextViewAutoSizeHelper = import("ns:native/android/androidx.appcompat.widget").AppCompatTextViewAutoSizeHelper;
	const AppCompatToggleButton: typeof import("ns:native/android/androidx.appcompat.widget").AppCompatToggleButton;
	type AppCompatToggleButton = import("ns:native/android/androidx.appcompat.widget").AppCompatToggleButton;
	const ButtonBarLayout: typeof import("ns:native/android/androidx.appcompat.widget").ButtonBarLayout;
	type ButtonBarLayout = import("ns:native/android/androidx.appcompat.widget").ButtonBarLayout;
	const ContentFrameLayout: typeof import("ns:native/android/androidx.appcompat.widget").ContentFrameLayout;
	type ContentFrameLayout = import("ns:native/android/androidx.appcompat.widget").ContentFrameLayout;
	const DecorContentParent: typeof import("ns:native/android/androidx.appcompat.widget").DecorContentParent;
	type DecorContentParent = import("ns:native/android/androidx.appcompat.widget").DecorContentParent;
	const DecorToolbar: typeof import("ns:native/android/androidx.appcompat.widget").DecorToolbar;
	type DecorToolbar = import("ns:native/android/androidx.appcompat.widget").DecorToolbar;
	const DialogTitle: typeof import("ns:native/android/androidx.appcompat.widget").DialogTitle;
	type DialogTitle = import("ns:native/android/androidx.appcompat.widget").DialogTitle;
	const DrawableUtils: typeof import("ns:native/android/androidx.appcompat.widget").DrawableUtils;
	type DrawableUtils = import("ns:native/android/androidx.appcompat.widget").DrawableUtils;
	const DropDownListView: typeof import("ns:native/android/androidx.appcompat.widget").DropDownListView;
	type DropDownListView = import("ns:native/android/androidx.appcompat.widget").DropDownListView;
	const EmojiCompatConfigurationView: typeof import("ns:native/android/androidx.appcompat.widget").EmojiCompatConfigurationView;
	type EmojiCompatConfigurationView = import("ns:native/android/androidx.appcompat.widget").EmojiCompatConfigurationView;
	const FitWindowsFrameLayout: typeof import("ns:native/android/androidx.appcompat.widget").FitWindowsFrameLayout;
	type FitWindowsFrameLayout = import("ns:native/android/androidx.appcompat.widget").FitWindowsFrameLayout;
	const FitWindowsLinearLayout: typeof import("ns:native/android/androidx.appcompat.widget").FitWindowsLinearLayout;
	type FitWindowsLinearLayout = import("ns:native/android/androidx.appcompat.widget").FitWindowsLinearLayout;
	const FitWindowsViewGroup: typeof import("ns:native/android/androidx.appcompat.widget").FitWindowsViewGroup;
	type FitWindowsViewGroup = import("ns:native/android/androidx.appcompat.widget").FitWindowsViewGroup;
	const ForwardingListener: typeof import("ns:native/android/androidx.appcompat.widget").ForwardingListener;
	type ForwardingListener = import("ns:native/android/androidx.appcompat.widget").ForwardingListener;
	const LinearLayoutCompat: typeof import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat;
	type LinearLayoutCompat = import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat;
	const ListPopupWindow: typeof import("ns:native/android/androidx.appcompat.widget").ListPopupWindow;
	type ListPopupWindow = import("ns:native/android/androidx.appcompat.widget").ListPopupWindow;
	const MenuItemHoverListener: typeof import("ns:native/android/androidx.appcompat.widget").MenuItemHoverListener;
	type MenuItemHoverListener = import("ns:native/android/androidx.appcompat.widget").MenuItemHoverListener;
	const MenuPopupWindow: typeof import("ns:native/android/androidx.appcompat.widget").MenuPopupWindow;
	type MenuPopupWindow = import("ns:native/android/androidx.appcompat.widget").MenuPopupWindow;
	const PopupMenu: typeof import("ns:native/android/androidx.appcompat.widget").PopupMenu;
	type PopupMenu = import("ns:native/android/androidx.appcompat.widget").PopupMenu;
	const ResourceManagerInternal: typeof import("ns:native/android/androidx.appcompat.widget").ResourceManagerInternal;
	type ResourceManagerInternal = import("ns:native/android/androidx.appcompat.widget").ResourceManagerInternal;
	const ResourcesWrapper: typeof import("ns:native/android/androidx.appcompat.widget").ResourcesWrapper;
	type ResourcesWrapper = import("ns:native/android/androidx.appcompat.widget").ResourcesWrapper;
	const RtlSpacingHelper: typeof import("ns:native/android/androidx.appcompat.widget").RtlSpacingHelper;
	type RtlSpacingHelper = import("ns:native/android/androidx.appcompat.widget").RtlSpacingHelper;
	const ScrollingTabContainerView: typeof import("ns:native/android/androidx.appcompat.widget").ScrollingTabContainerView;
	type ScrollingTabContainerView = import("ns:native/android/androidx.appcompat.widget").ScrollingTabContainerView;
	const SearchView: typeof import("ns:native/android/androidx.appcompat.widget").SearchView;
	type SearchView = import("ns:native/android/androidx.appcompat.widget").SearchView;
	const ShareActionProvider: typeof import("ns:native/android/androidx.appcompat.widget").ShareActionProvider;
	type ShareActionProvider = import("ns:native/android/androidx.appcompat.widget").ShareActionProvider;
	const SuggestionsAdapter: typeof import("ns:native/android/androidx.appcompat.widget").SuggestionsAdapter;
	type SuggestionsAdapter = import("ns:native/android/androidx.appcompat.widget").SuggestionsAdapter;
	const SwitchCompat: typeof import("ns:native/android/androidx.appcompat.widget").SwitchCompat;
	type SwitchCompat = import("ns:native/android/androidx.appcompat.widget").SwitchCompat;
	const ThemeUtils: typeof import("ns:native/android/androidx.appcompat.widget").ThemeUtils;
	type ThemeUtils = import("ns:native/android/androidx.appcompat.widget").ThemeUtils;
	const ThemedSpinnerAdapter: typeof import("ns:native/android/androidx.appcompat.widget").ThemedSpinnerAdapter;
	type ThemedSpinnerAdapter = import("ns:native/android/androidx.appcompat.widget").ThemedSpinnerAdapter;
	const TintContextWrapper: typeof import("ns:native/android/androidx.appcompat.widget").TintContextWrapper;
	type TintContextWrapper = import("ns:native/android/androidx.appcompat.widget").TintContextWrapper;
	const TintInfo: typeof import("ns:native/android/androidx.appcompat.widget").TintInfo;
	type TintInfo = import("ns:native/android/androidx.appcompat.widget").TintInfo;
	const TintResources: typeof import("ns:native/android/androidx.appcompat.widget").TintResources;
	type TintResources = import("ns:native/android/androidx.appcompat.widget").TintResources;
	const TintTypedArray: typeof import("ns:native/android/androidx.appcompat.widget").TintTypedArray;
	type TintTypedArray = import("ns:native/android/androidx.appcompat.widget").TintTypedArray;
	const Toolbar: typeof import("ns:native/android/androidx.appcompat.widget").Toolbar;
	type Toolbar = import("ns:native/android/androidx.appcompat.widget").Toolbar;
	const ToolbarWidgetWrapper: typeof import("ns:native/android/androidx.appcompat.widget").ToolbarWidgetWrapper;
	type ToolbarWidgetWrapper = import("ns:native/android/androidx.appcompat.widget").ToolbarWidgetWrapper;
	const TooltipCompat: typeof import("ns:native/android/androidx.appcompat.widget").TooltipCompat;
	type TooltipCompat = import("ns:native/android/androidx.appcompat.widget").TooltipCompat;
	const TooltipCompatHandler: typeof import("ns:native/android/androidx.appcompat.widget").TooltipCompatHandler;
	type TooltipCompatHandler = import("ns:native/android/androidx.appcompat.widget").TooltipCompatHandler;
	const TooltipPopup: typeof import("ns:native/android/androidx.appcompat.widget").TooltipPopup;
	type TooltipPopup = import("ns:native/android/androidx.appcompat.widget").TooltipPopup;
	const VectorEnabledTintResources: typeof import("ns:native/android/androidx.appcompat.widget").VectorEnabledTintResources;
	type VectorEnabledTintResources = import("ns:native/android/androidx.appcompat.widget").VectorEnabledTintResources;
	const ViewStubCompat: typeof import("ns:native/android/androidx.appcompat.widget").ViewStubCompat;
	type ViewStubCompat = import("ns:native/android/androidx.appcompat.widget").ViewStubCompat;
	const ViewUtils: typeof import("ns:native/android/androidx.appcompat.widget").ViewUtils;
	type ViewUtils = import("ns:native/android/androidx.appcompat.widget").ViewUtils;
	const WithHint: typeof import("ns:native/android/androidx.appcompat.widget").WithHint;
	type WithHint = import("ns:native/android/androidx.appcompat.widget").WithHint;
	namespace ActionBarOverlayLayout {
		type ActionBarVisibilityCallback = import("ns:native/android/androidx.appcompat.widget").ActionBarOverlayLayout.ActionBarVisibilityCallback;
		type LayoutParams = import("ns:native/android/androidx.appcompat.widget").ActionBarOverlayLayout.LayoutParams;
	}
	namespace ActionMenuView {
		type ActionMenuChildView = import("ns:native/android/androidx.appcompat.widget").ActionMenuView.ActionMenuChildView;
		type LayoutParams = import("ns:native/android/androidx.appcompat.widget").ActionMenuView.LayoutParams;
		type OnMenuItemClickListener = import("ns:native/android/androidx.appcompat.widget").ActionMenuView.OnMenuItemClickListener;
	}
	namespace ActivityChooserView {
		type InnerLayout = import("ns:native/android/androidx.appcompat.widget").ActivityChooserView.InnerLayout;
	}
	namespace AppCompatAutoCompleteTextView {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatAutoCompleteTextView.InspectionCompanion;
	}
	namespace AppCompatButton {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatButton.InspectionCompanion;
	}
	namespace AppCompatCheckBox {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatCheckBox.InspectionCompanion;
	}
	namespace AppCompatCheckedTextView {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatCheckedTextView.InspectionCompanion;
	}
	namespace AppCompatEditText {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatEditText.InspectionCompanion;
		type SuperCaller = import("ns:native/android/androidx.appcompat.widget").AppCompatEditText.SuperCaller;
	}
	namespace AppCompatImageButton {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatImageButton.InspectionCompanion;
	}
	namespace AppCompatImageView {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatImageView.InspectionCompanion;
	}
	namespace AppCompatMultiAutoCompleteTextView {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatMultiAutoCompleteTextView.InspectionCompanion;
	}
	namespace AppCompatRadioButton {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatRadioButton.InspectionCompanion;
	}
	namespace AppCompatSpinner {
		type DialogPopup = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner.DialogPopup;
		type DropdownPopup = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner.DropdownPopup;
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner.InspectionCompanion;
		type SavedState = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner.SavedState;
		type SpinnerPopup = import("ns:native/android/androidx.appcompat.widget").AppCompatSpinner.SpinnerPopup;
	}
	namespace AppCompatTextView {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatTextView.InspectionCompanion;
		type SuperCallerApi26 = import("ns:native/android/androidx.appcompat.widget").AppCompatTextView.SuperCallerApi26;
		type SuperCallerApi28 = import("ns:native/android/androidx.appcompat.widget").AppCompatTextView.SuperCallerApi28;
		type SuperCallerApi34 = import("ns:native/android/androidx.appcompat.widget").AppCompatTextView.SuperCallerApi34;
	}
	namespace AppCompatToggleButton {
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").AppCompatToggleButton.InspectionCompanion;
	}
	namespace ContentFrameLayout {
		type OnAttachListener = import("ns:native/android/androidx.appcompat.widget").ContentFrameLayout.OnAttachListener;
	}
	namespace DrawableUtils {
		type Api18Impl = import("ns:native/android/androidx.appcompat.widget").DrawableUtils.Api18Impl;
		type Api29Impl = import("ns:native/android/androidx.appcompat.widget").DrawableUtils.Api29Impl;
	}
	namespace FitWindowsViewGroup {
		type OnFitSystemWindowsListener = import("ns:native/android/androidx.appcompat.widget").FitWindowsViewGroup.OnFitSystemWindowsListener;
	}
	namespace LinearLayoutCompat {
		type DividerMode = import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat.DividerMode;
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat.InspectionCompanion;
		type LayoutParams = import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat.LayoutParams;
		type OrientationMode = import("ns:native/android/androidx.appcompat.widget").LinearLayoutCompat.OrientationMode;
	}
	namespace ListPopupWindow {
		type Api24Impl = import("ns:native/android/androidx.appcompat.widget").ListPopupWindow.Api24Impl;
		type Api29Impl = import("ns:native/android/androidx.appcompat.widget").ListPopupWindow.Api29Impl;
	}
	namespace MenuPopupWindow {
		type Api23Impl = import("ns:native/android/androidx.appcompat.widget").MenuPopupWindow.Api23Impl;
		type Api29Impl = import("ns:native/android/androidx.appcompat.widget").MenuPopupWindow.Api29Impl;
		type MenuDropDownListView = import("ns:native/android/androidx.appcompat.widget").MenuPopupWindow.MenuDropDownListView;
	}
	namespace PopupMenu {
		type OnDismissListener = import("ns:native/android/androidx.appcompat.widget").PopupMenu.OnDismissListener;
		type OnMenuItemClickListener = import("ns:native/android/androidx.appcompat.widget").PopupMenu.OnMenuItemClickListener;
	}
	namespace ResourceManagerInternal {
		type AsldcInflateDelegate = import("ns:native/android/androidx.appcompat.widget").ResourceManagerInternal.AsldcInflateDelegate;
		type DrawableDelegate = import("ns:native/android/androidx.appcompat.widget").ResourceManagerInternal.DrawableDelegate;
		type ResourceManagerHooks = import("ns:native/android/androidx.appcompat.widget").ResourceManagerInternal.ResourceManagerHooks;
	}
	namespace ScrollingTabContainerView {
		type VisibilityAnimListener = import("ns:native/android/androidx.appcompat.widget").ScrollingTabContainerView.VisibilityAnimListener;
	}
	namespace SearchView {
		type Api29Impl = import("ns:native/android/androidx.appcompat.widget").SearchView.Api29Impl;
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").SearchView.InspectionCompanion;
		type OnCloseListener = import("ns:native/android/androidx.appcompat.widget").SearchView.OnCloseListener;
		type OnQueryTextListener = import("ns:native/android/androidx.appcompat.widget").SearchView.OnQueryTextListener;
		type OnSuggestionListener = import("ns:native/android/androidx.appcompat.widget").SearchView.OnSuggestionListener;
		type SavedState = import("ns:native/android/androidx.appcompat.widget").SearchView.SavedState;
		type SearchAutoComplete = import("ns:native/android/androidx.appcompat.widget").SearchView.SearchAutoComplete;
	}
	namespace ShareActionProvider {
		type OnShareTargetSelectedListener = import("ns:native/android/androidx.appcompat.widget").ShareActionProvider.OnShareTargetSelectedListener;
	}
	namespace SwitchCompat {
		type EmojiCompatInitCallback = import("ns:native/android/androidx.appcompat.widget").SwitchCompat.EmojiCompatInitCallback;
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").SwitchCompat.InspectionCompanion;
	}
	namespace ThemedSpinnerAdapter {
		type Helper = import("ns:native/android/androidx.appcompat.widget").ThemedSpinnerAdapter.Helper;
	}
	namespace TintTypedArray {
		type Api21Impl = import("ns:native/android/androidx.appcompat.widget").TintTypedArray.Api21Impl;
	}
	namespace Toolbar {
		type Api33Impl = import("ns:native/android/androidx.appcompat.widget").Toolbar.Api33Impl;
		type InspectionCompanion = import("ns:native/android/androidx.appcompat.widget").Toolbar.InspectionCompanion;
		type LayoutParams = import("ns:native/android/androidx.appcompat.widget").Toolbar.LayoutParams;
		type OnMenuItemClickListener = import("ns:native/android/androidx.appcompat.widget").Toolbar.OnMenuItemClickListener;
		type SavedState = import("ns:native/android/androidx.appcompat.widget").Toolbar.SavedState;
	}
	namespace TooltipCompat {
		type Api26Impl = import("ns:native/android/androidx.appcompat.widget").TooltipCompat.Api26Impl;
	}
	namespace ViewStubCompat {
		type OnInflateListener = import("ns:native/android/androidx.appcompat.widget").ViewStubCompat.OnInflateListener;
	}
	namespace ViewUtils {
		type Api29Impl = import("ns:native/android/androidx.appcompat.widget").ViewUtils.Api29Impl;
	}
}

declare namespace androidx.arch.core.executor {
	const ArchTaskExecutor: typeof import("ns:native/android/androidx.arch.core.executor").ArchTaskExecutor;
	type ArchTaskExecutor = import("ns:native/android/androidx.arch.core.executor").ArchTaskExecutor;
	const DefaultTaskExecutor: typeof import("ns:native/android/androidx.arch.core.executor").DefaultTaskExecutor;
	type DefaultTaskExecutor = import("ns:native/android/androidx.arch.core.executor").DefaultTaskExecutor;
	const TaskExecutor: typeof import("ns:native/android/androidx.arch.core.executor").TaskExecutor;
	type TaskExecutor = import("ns:native/android/androidx.arch.core.executor").TaskExecutor;
}

declare namespace androidx.arch.core.internal {
	const FastSafeIterableMap: typeof import("ns:native/android/androidx.arch.core.internal").FastSafeIterableMap;
	type FastSafeIterableMap<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").FastSafeIterableMap<K, V>;
	const SafeIterableMap: typeof import("ns:native/android/androidx.arch.core.internal").SafeIterableMap;
	type SafeIterableMap<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap<K, V>;
	namespace SafeIterableMap {
		type AscendingIterator<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap.AscendingIterator<K, V>;
		type Entry<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap.Entry<K, V>;
		type IteratorWithAdditions = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap.IteratorWithAdditions;
		type ListIterator<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap.ListIterator<K, V>;
		type SupportRemove<K = any, V = any> = import("ns:native/android/androidx.arch.core.internal").SafeIterableMap.SupportRemove<K, V>;
	}
}

declare namespace androidx.arch.core.util {
	const Function: typeof import("ns:native/android/androidx.arch.core.util").Function;
	type Function<I = any, O = any> = import("ns:native/android/androidx.arch.core.util").Function<I, O>;
}

declare namespace androidx.asynclayoutinflater.view {
	const AsyncLayoutInflater: typeof import("ns:native/android/androidx.asynclayoutinflater.view").AsyncLayoutInflater;
	type AsyncLayoutInflater = import("ns:native/android/androidx.asynclayoutinflater.view").AsyncLayoutInflater;
	namespace AsyncLayoutInflater {
		type OnInflateFinishedListener = import("ns:native/android/androidx.asynclayoutinflater.view").AsyncLayoutInflater.OnInflateFinishedListener;
	}
}

declare namespace androidx.cardview.widget {
	const CardView: typeof import("ns:native/android/androidx.cardview.widget").CardView;
	type CardView = import("ns:native/android/androidx.cardview.widget").CardView;
	const CardViewApi17Impl: typeof import("ns:native/android/androidx.cardview.widget").CardViewApi17Impl;
	type CardViewApi17Impl = import("ns:native/android/androidx.cardview.widget").CardViewApi17Impl;
	const CardViewApi21Impl: typeof import("ns:native/android/androidx.cardview.widget").CardViewApi21Impl;
	type CardViewApi21Impl = import("ns:native/android/androidx.cardview.widget").CardViewApi21Impl;
	const CardViewBaseImpl: typeof import("ns:native/android/androidx.cardview.widget").CardViewBaseImpl;
	type CardViewBaseImpl = import("ns:native/android/androidx.cardview.widget").CardViewBaseImpl;
	const CardViewDelegate: typeof import("ns:native/android/androidx.cardview.widget").CardViewDelegate;
	type CardViewDelegate = import("ns:native/android/androidx.cardview.widget").CardViewDelegate;
	const CardViewImpl: typeof import("ns:native/android/androidx.cardview.widget").CardViewImpl;
	type CardViewImpl = import("ns:native/android/androidx.cardview.widget").CardViewImpl;
	const RoundRectDrawable: typeof import("ns:native/android/androidx.cardview.widget").RoundRectDrawable;
	type RoundRectDrawable = import("ns:native/android/androidx.cardview.widget").RoundRectDrawable;
	const RoundRectDrawableWithShadow: typeof import("ns:native/android/androidx.cardview.widget").RoundRectDrawableWithShadow;
	type RoundRectDrawableWithShadow = import("ns:native/android/androidx.cardview.widget").RoundRectDrawableWithShadow;
}

declare namespace androidx.collection {
	const ArrayMap: typeof import("ns:native/android/androidx.collection").ArrayMap;
	type ArrayMap<K = any, V = any> = import("ns:native/android/androidx.collection").ArrayMap<K, V>;
	const ArraySet: typeof import("ns:native/android/androidx.collection").ArraySet;
	type ArraySet<E = any> = import("ns:native/android/androidx.collection").ArraySet<E>;
	const CircularArray: typeof import("ns:native/android/androidx.collection").CircularArray;
	type CircularArray<E = any> = import("ns:native/android/androidx.collection").CircularArray<E>;
	const CircularIntArray: typeof import("ns:native/android/androidx.collection").CircularIntArray;
	type CircularIntArray = import("ns:native/android/androidx.collection").CircularIntArray;
	const ContainerHelpers: typeof import("ns:native/android/androidx.collection").ContainerHelpers;
	type ContainerHelpers = import("ns:native/android/androidx.collection").ContainerHelpers;
	const LongSparseArray: typeof import("ns:native/android/androidx.collection").LongSparseArray;
	type LongSparseArray<E = any> = import("ns:native/android/androidx.collection").LongSparseArray<E>;
	const LruCache: typeof import("ns:native/android/androidx.collection").LruCache;
	type LruCache<K = any, V = any> = import("ns:native/android/androidx.collection").LruCache<K, V>;
	const MapCollections: typeof import("ns:native/android/androidx.collection").MapCollections;
	type MapCollections<K = any, V = any> = import("ns:native/android/androidx.collection").MapCollections<K, V>;
	const SimpleArrayMap: typeof import("ns:native/android/androidx.collection").SimpleArrayMap;
	type SimpleArrayMap<K = any, V = any> = import("ns:native/android/androidx.collection").SimpleArrayMap<K, V>;
	const SparseArrayCompat: typeof import("ns:native/android/androidx.collection").SparseArrayCompat;
	type SparseArrayCompat<E = any> = import("ns:native/android/androidx.collection").SparseArrayCompat<E>;
}

declare namespace androidx.concurrent.futures {
	const AbstractResolvableFuture: typeof import("ns:native/android/androidx.concurrent.futures").AbstractResolvableFuture;
	type AbstractResolvableFuture<V = any> = import("ns:native/android/androidx.concurrent.futures").AbstractResolvableFuture<V>;
	const CallbackToFutureAdapter: typeof import("ns:native/android/androidx.concurrent.futures").CallbackToFutureAdapter;
	type CallbackToFutureAdapter = import("ns:native/android/androidx.concurrent.futures").CallbackToFutureAdapter;
	const DirectExecutor: typeof import("ns:native/android/androidx.concurrent.futures").DirectExecutor;
	type DirectExecutor = import("ns:native/android/androidx.concurrent.futures").DirectExecutor;
	const ResolvableFuture: typeof import("ns:native/android/androidx.concurrent.futures").ResolvableFuture;
	type ResolvableFuture<V = any> = import("ns:native/android/androidx.concurrent.futures").ResolvableFuture<V>;
	namespace CallbackToFutureAdapter {
		type Completer<T = any> = import("ns:native/android/androidx.concurrent.futures").CallbackToFutureAdapter.Completer<T>;
		type FutureGarbageCollectedException = import("ns:native/android/androidx.concurrent.futures").CallbackToFutureAdapter.FutureGarbageCollectedException;
		type Resolver<T = any> = import("ns:native/android/androidx.concurrent.futures").CallbackToFutureAdapter.Resolver<T>;
	}
}

declare namespace androidx.constraintlayout.helper.widget {
	const Flow: typeof import("ns:native/android/androidx.constraintlayout.helper.widget").Flow;
	type Flow = import("ns:native/android/androidx.constraintlayout.helper.widget").Flow;
	const Layer: typeof import("ns:native/android/androidx.constraintlayout.helper.widget").Layer;
	type Layer = import("ns:native/android/androidx.constraintlayout.helper.widget").Layer;
}

declare namespace androidx.constraintlayout.motion.utils {
	const ArcCurveFit: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").ArcCurveFit;
	type ArcCurveFit = import("ns:native/android/androidx.constraintlayout.motion.utils").ArcCurveFit;
	const CurveFit: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").CurveFit;
	type CurveFit = import("ns:native/android/androidx.constraintlayout.motion.utils").CurveFit;
	const Easing: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").Easing;
	type Easing = import("ns:native/android/androidx.constraintlayout.motion.utils").Easing;
	const HyperSpline: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").HyperSpline;
	type HyperSpline = import("ns:native/android/androidx.constraintlayout.motion.utils").HyperSpline;
	const LinearCurveFit: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").LinearCurveFit;
	type LinearCurveFit = import("ns:native/android/androidx.constraintlayout.motion.utils").LinearCurveFit;
	const MonotonicCurveFit: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").MonotonicCurveFit;
	type MonotonicCurveFit = import("ns:native/android/androidx.constraintlayout.motion.utils").MonotonicCurveFit;
	const Oscillator: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").Oscillator;
	type Oscillator = import("ns:native/android/androidx.constraintlayout.motion.utils").Oscillator;
	const StopLogic: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").StopLogic;
	type StopLogic = import("ns:native/android/androidx.constraintlayout.motion.utils").StopLogic;
	const VelocityMatrix: typeof import("ns:native/android/androidx.constraintlayout.motion.utils").VelocityMatrix;
	type VelocityMatrix = import("ns:native/android/androidx.constraintlayout.motion.utils").VelocityMatrix;
	namespace CurveFit {
		type Constant = import("ns:native/android/androidx.constraintlayout.motion.utils").CurveFit.Constant;
	}
	namespace Easing {
		type CubicEasing = import("ns:native/android/androidx.constraintlayout.motion.utils").Easing.CubicEasing;
	}
	namespace HyperSpline {
		type Cubic = import("ns:native/android/androidx.constraintlayout.motion.utils").HyperSpline.Cubic;
	}
}

declare namespace androidx.constraintlayout.motion.widget {
	const Animatable: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").Animatable;
	type Animatable = import("ns:native/android/androidx.constraintlayout.motion.widget").Animatable;
	const CustomFloatAttributes: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").CustomFloatAttributes;
	type CustomFloatAttributes = import("ns:native/android/androidx.constraintlayout.motion.widget").CustomFloatAttributes;
	const Debug: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").Debug;
	type Debug = import("ns:native/android/androidx.constraintlayout.motion.widget").Debug;
	const DesignTool: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").DesignTool;
	type DesignTool = import("ns:native/android/androidx.constraintlayout.motion.widget").DesignTool;
	const Key: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").Key;
	type Key = import("ns:native/android/androidx.constraintlayout.motion.widget").Key;
	const KeyAttributes: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyAttributes;
	type KeyAttributes = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyAttributes;
	const KeyCache: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCache;
	type KeyCache = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCache;
	const KeyCycle: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycle;
	type KeyCycle = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycle;
	const KeyCycleOscillator: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator;
	type KeyCycleOscillator = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator;
	const KeyFrames: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyFrames;
	type KeyFrames = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyFrames;
	const KeyPosition: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyPosition;
	type KeyPosition = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyPosition;
	const KeyPositionBase: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyPositionBase;
	type KeyPositionBase = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyPositionBase;
	const KeyTimeCycle: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyTimeCycle;
	type KeyTimeCycle = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyTimeCycle;
	const KeyTrigger: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").KeyTrigger;
	type KeyTrigger = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyTrigger;
	const MotionConstrainedPoint: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionConstrainedPoint;
	type MotionConstrainedPoint = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionConstrainedPoint;
	const MotionController: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionController;
	type MotionController = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionController;
	const MotionHelper: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionHelper;
	type MotionHelper = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionHelper;
	const MotionInterpolator: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionInterpolator;
	type MotionInterpolator = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionInterpolator;
	const MotionLayout: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout;
	type MotionLayout = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout;
	const MotionPaths: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionPaths;
	type MotionPaths = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionPaths;
	const MotionScene: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").MotionScene;
	type MotionScene = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionScene;
	const ProxyInterface: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").ProxyInterface;
	type ProxyInterface = import("ns:native/android/androidx.constraintlayout.motion.widget").ProxyInterface;
	const SplineSet: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet;
	type SplineSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet;
	const TimeCycleSplineSet: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet;
	type TimeCycleSplineSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet;
	const TouchResponse: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").TouchResponse;
	type TouchResponse = import("ns:native/android/androidx.constraintlayout.motion.widget").TouchResponse;
	const TransitionAdapter: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").TransitionAdapter;
	type TransitionAdapter = import("ns:native/android/androidx.constraintlayout.motion.widget").TransitionAdapter;
	const TransitionBuilder: typeof import("ns:native/android/androidx.constraintlayout.motion.widget").TransitionBuilder;
	type TransitionBuilder = import("ns:native/android/androidx.constraintlayout.motion.widget").TransitionBuilder;
	namespace KeyCycleOscillator {
		type AlphaSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.AlphaSet;
		type CustomSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.CustomSet;
		type CycleOscillator = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.CycleOscillator;
		type ElevationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.ElevationSet;
		type PathRotateSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.PathRotateSet;
		type ProgressSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.ProgressSet;
		type RotationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.RotationSet;
		type RotationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.RotationXset;
		type RotationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.RotationYset;
		type ScaleXset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.ScaleXset;
		type ScaleYset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.ScaleYset;
		type TranslationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.TranslationXset;
		type TranslationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.TranslationYset;
		type TranslationZset = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.TranslationZset;
		type WavePoint = import("ns:native/android/androidx.constraintlayout.motion.widget").KeyCycleOscillator.WavePoint;
	}
	namespace MotionLayout {
		type DecelerateInterpolator = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.DecelerateInterpolator;
		type Model = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.Model;
		type MotionTracker = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.MotionTracker;
		type StateCache = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.StateCache;
		type TransitionListener = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.TransitionListener;
		type TransitionState = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionLayout.TransitionState;
	}
	namespace MotionScene {
		type Transition = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionScene.Transition;
		namespace Transition {
			type TransitionOnClick = import("ns:native/android/androidx.constraintlayout.motion.widget").MotionScene.Transition.TransitionOnClick;
		}
	}
	namespace SplineSet {
		type AlphaSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.AlphaSet;
		type CustomSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.CustomSet;
		type ElevationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.ElevationSet;
		type PathRotate = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.PathRotate;
		type PivotXset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.PivotXset;
		type PivotYset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.PivotYset;
		type ProgressSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.ProgressSet;
		type RotationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.RotationSet;
		type RotationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.RotationXset;
		type RotationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.RotationYset;
		type ScaleXset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.ScaleXset;
		type ScaleYset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.ScaleYset;
		type TranslationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.TranslationXset;
		type TranslationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.TranslationYset;
		type TranslationZset = import("ns:native/android/androidx.constraintlayout.motion.widget").SplineSet.TranslationZset;
	}
	namespace TimeCycleSplineSet {
		type AlphaSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.AlphaSet;
		type CustomSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.CustomSet;
		type ElevationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.ElevationSet;
		type PathRotate = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.PathRotate;
		type ProgressSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.ProgressSet;
		type RotationSet = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.RotationSet;
		type RotationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.RotationXset;
		type RotationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.RotationYset;
		type ScaleXset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.ScaleXset;
		type ScaleYset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.ScaleYset;
		type TranslationXset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.TranslationXset;
		type TranslationYset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.TranslationYset;
		type TranslationZset = import("ns:native/android/androidx.constraintlayout.motion.widget").TimeCycleSplineSet.TranslationZset;
	}
}

declare namespace androidx.constraintlayout.solver {
	const ArrayLinkedVariables: typeof import("ns:native/android/androidx.constraintlayout.solver").ArrayLinkedVariables;
	type ArrayLinkedVariables = import("ns:native/android/androidx.constraintlayout.solver").ArrayLinkedVariables;
	const ArrayRow: typeof import("ns:native/android/androidx.constraintlayout.solver").ArrayRow;
	type ArrayRow = import("ns:native/android/androidx.constraintlayout.solver").ArrayRow;
	const Cache: typeof import("ns:native/android/androidx.constraintlayout.solver").Cache;
	type Cache = import("ns:native/android/androidx.constraintlayout.solver").Cache;
	const GoalRow: typeof import("ns:native/android/androidx.constraintlayout.solver").GoalRow;
	type GoalRow = import("ns:native/android/androidx.constraintlayout.solver").GoalRow;
	const LinearSystem: typeof import("ns:native/android/androidx.constraintlayout.solver").LinearSystem;
	type LinearSystem = import("ns:native/android/androidx.constraintlayout.solver").LinearSystem;
	const Metrics: typeof import("ns:native/android/androidx.constraintlayout.solver").Metrics;
	type Metrics = import("ns:native/android/androidx.constraintlayout.solver").Metrics;
	const Pools: typeof import("ns:native/android/androidx.constraintlayout.solver").Pools;
	type Pools = import("ns:native/android/androidx.constraintlayout.solver").Pools;
	const PriorityGoalRow: typeof import("ns:native/android/androidx.constraintlayout.solver").PriorityGoalRow;
	type PriorityGoalRow = import("ns:native/android/androidx.constraintlayout.solver").PriorityGoalRow;
	const SolverVariable: typeof import("ns:native/android/androidx.constraintlayout.solver").SolverVariable;
	type SolverVariable = import("ns:native/android/androidx.constraintlayout.solver").SolverVariable;
	const SolverVariableValues: typeof import("ns:native/android/androidx.constraintlayout.solver").SolverVariableValues;
	type SolverVariableValues = import("ns:native/android/androidx.constraintlayout.solver").SolverVariableValues;
	namespace ArrayRow {
		type ArrayRowVariables = import("ns:native/android/androidx.constraintlayout.solver").ArrayRow.ArrayRowVariables;
	}
	namespace LinearSystem {
		type Row = import("ns:native/android/androidx.constraintlayout.solver").LinearSystem.Row;
		type ValuesRow = import("ns:native/android/androidx.constraintlayout.solver").LinearSystem.ValuesRow;
	}
	namespace PriorityGoalRow {
		type GoalVariableAccessor = import("ns:native/android/androidx.constraintlayout.solver").PriorityGoalRow.GoalVariableAccessor;
	}
	namespace SolverVariable {
		type Type = import("ns:native/android/androidx.constraintlayout.solver").SolverVariable.Type;
	}
}

declare namespace androidx.constraintlayout.solver.state {
	const ConstraintReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state").ConstraintReference;
	type ConstraintReference = import("ns:native/android/androidx.constraintlayout.solver.state").ConstraintReference;
	const Dimension: typeof import("ns:native/android/androidx.constraintlayout.solver.state").Dimension;
	type Dimension = import("ns:native/android/androidx.constraintlayout.solver.state").Dimension;
	const HelperReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state").HelperReference;
	type HelperReference = import("ns:native/android/androidx.constraintlayout.solver.state").HelperReference;
	const Reference: typeof import("ns:native/android/androidx.constraintlayout.solver.state").Reference;
	type Reference = import("ns:native/android/androidx.constraintlayout.solver.state").Reference;
	const State: typeof import("ns:native/android/androidx.constraintlayout.solver.state").State;
	type State = import("ns:native/android/androidx.constraintlayout.solver.state").State;
	namespace ConstraintReference {
		type ConstraintReferenceFactory = import("ns:native/android/androidx.constraintlayout.solver.state").ConstraintReference.ConstraintReferenceFactory;
		type IncorrectConstraintException = import("ns:native/android/androidx.constraintlayout.solver.state").ConstraintReference.IncorrectConstraintException;
	}
	namespace Dimension {
		type Type = import("ns:native/android/androidx.constraintlayout.solver.state").Dimension.Type;
	}
	namespace State {
		type Chain = import("ns:native/android/androidx.constraintlayout.solver.state").State.Chain;
		type Constraint = import("ns:native/android/androidx.constraintlayout.solver.state").State.Constraint;
		type Direction = import("ns:native/android/androidx.constraintlayout.solver.state").State.Direction;
		type Helper = import("ns:native/android/androidx.constraintlayout.solver.state").State.Helper;
	}
}

declare namespace androidx.constraintlayout.solver.state.helpers {
	const AlignHorizontallyReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").AlignHorizontallyReference;
	type AlignHorizontallyReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").AlignHorizontallyReference;
	const AlignVerticallyReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").AlignVerticallyReference;
	type AlignVerticallyReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").AlignVerticallyReference;
	const BarrierReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").BarrierReference;
	type BarrierReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").BarrierReference;
	const ChainReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").ChainReference;
	type ChainReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").ChainReference;
	const GuidelineReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").GuidelineReference;
	type GuidelineReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").GuidelineReference;
	const HorizontalChainReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").HorizontalChainReference;
	type HorizontalChainReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").HorizontalChainReference;
	const VerticalChainReference: typeof import("ns:native/android/androidx.constraintlayout.solver.state.helpers").VerticalChainReference;
	type VerticalChainReference = import("ns:native/android/androidx.constraintlayout.solver.state.helpers").VerticalChainReference;
}

declare namespace androidx.constraintlayout.solver.widgets {
	const Barrier: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Barrier;
	type Barrier = import("ns:native/android/androidx.constraintlayout.solver.widgets").Barrier;
	const Chain: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Chain;
	type Chain = import("ns:native/android/androidx.constraintlayout.solver.widgets").Chain;
	const ChainHead: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").ChainHead;
	type ChainHead = import("ns:native/android/androidx.constraintlayout.solver.widgets").ChainHead;
	const ConstraintAnchor: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintAnchor;
	type ConstraintAnchor = import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintAnchor;
	const ConstraintWidget: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintWidget;
	type ConstraintWidget = import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintWidget;
	const ConstraintWidgetContainer: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintWidgetContainer;
	type ConstraintWidgetContainer = import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintWidgetContainer;
	const Flow: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Flow;
	type Flow = import("ns:native/android/androidx.constraintlayout.solver.widgets").Flow;
	const Guideline: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Guideline;
	type Guideline = import("ns:native/android/androidx.constraintlayout.solver.widgets").Guideline;
	const Helper: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Helper;
	type Helper = import("ns:native/android/androidx.constraintlayout.solver.widgets").Helper;
	const HelperWidget: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").HelperWidget;
	type HelperWidget = import("ns:native/android/androidx.constraintlayout.solver.widgets").HelperWidget;
	const Optimizer: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Optimizer;
	type Optimizer = import("ns:native/android/androidx.constraintlayout.solver.widgets").Optimizer;
	const Rectangle: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").Rectangle;
	type Rectangle = import("ns:native/android/androidx.constraintlayout.solver.widgets").Rectangle;
	const VirtualLayout: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").VirtualLayout;
	type VirtualLayout = import("ns:native/android/androidx.constraintlayout.solver.widgets").VirtualLayout;
	const WidgetContainer: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets").WidgetContainer;
	type WidgetContainer = import("ns:native/android/androidx.constraintlayout.solver.widgets").WidgetContainer;
	namespace ConstraintAnchor {
		type Type = import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintAnchor.Type;
	}
	namespace ConstraintWidget {
		type DimensionBehaviour = import("ns:native/android/androidx.constraintlayout.solver.widgets").ConstraintWidget.DimensionBehaviour;
	}
}

declare namespace androidx.constraintlayout.solver.widgets.analyzer {
	const BaselineDimensionDependency: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BaselineDimensionDependency;
	type BaselineDimensionDependency = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BaselineDimensionDependency;
	const BasicMeasure: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BasicMeasure;
	type BasicMeasure = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BasicMeasure;
	const ChainRun: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").ChainRun;
	type ChainRun = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").ChainRun;
	const Dependency: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").Dependency;
	type Dependency = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").Dependency;
	const DependencyGraph: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DependencyGraph;
	type DependencyGraph = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DependencyGraph;
	const DependencyNode: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DependencyNode;
	type DependencyNode = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DependencyNode;
	const DimensionDependency: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DimensionDependency;
	type DimensionDependency = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DimensionDependency;
	const GuidelineReference: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").GuidelineReference;
	type GuidelineReference = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").GuidelineReference;
	const HelperReferences: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").HelperReferences;
	type HelperReferences = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").HelperReferences;
	const HorizontalWidgetRun: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").HorizontalWidgetRun;
	type HorizontalWidgetRun = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").HorizontalWidgetRun;
	const RunGroup: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").RunGroup;
	type RunGroup = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").RunGroup;
	const VerticalWidgetRun: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").VerticalWidgetRun;
	type VerticalWidgetRun = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").VerticalWidgetRun;
	const WidgetRun: typeof import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").WidgetRun;
	type WidgetRun = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").WidgetRun;
	namespace BasicMeasure {
		type Measure = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BasicMeasure.Measure;
		type MeasureType = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BasicMeasure.MeasureType;
		type Measurer = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").BasicMeasure.Measurer;
	}
	namespace DependencyNode {
		type Type = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").DependencyNode.Type;
	}
	namespace WidgetRun {
		type RunType = import("ns:native/android/androidx.constraintlayout.solver.widgets.analyzer").WidgetRun.RunType;
	}
}

declare namespace androidx.constraintlayout.utils.widget {
	const ImageFilterButton: typeof import("ns:native/android/androidx.constraintlayout.utils.widget").ImageFilterButton;
	type ImageFilterButton = import("ns:native/android/androidx.constraintlayout.utils.widget").ImageFilterButton;
	const ImageFilterView: typeof import("ns:native/android/androidx.constraintlayout.utils.widget").ImageFilterView;
	type ImageFilterView = import("ns:native/android/androidx.constraintlayout.utils.widget").ImageFilterView;
	const MockView: typeof import("ns:native/android/androidx.constraintlayout.utils.widget").MockView;
	type MockView = import("ns:native/android/androidx.constraintlayout.utils.widget").MockView;
	const MotionTelltales: typeof import("ns:native/android/androidx.constraintlayout.utils.widget").MotionTelltales;
	type MotionTelltales = import("ns:native/android/androidx.constraintlayout.utils.widget").MotionTelltales;
	namespace ImageFilterView {
		type ImageMatrix = import("ns:native/android/androidx.constraintlayout.utils.widget").ImageFilterView.ImageMatrix;
	}
}

declare namespace androidx.constraintlayout.widget {
	const Barrier: typeof import("ns:native/android/androidx.constraintlayout.widget").Barrier;
	type Barrier = import("ns:native/android/androidx.constraintlayout.widget").Barrier;
	const ConstraintAttribute: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintAttribute;
	type ConstraintAttribute = import("ns:native/android/androidx.constraintlayout.widget").ConstraintAttribute;
	const ConstraintHelper: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintHelper;
	type ConstraintHelper = import("ns:native/android/androidx.constraintlayout.widget").ConstraintHelper;
	const ConstraintLayout: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayout;
	type ConstraintLayout = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayout;
	const ConstraintLayoutStates: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayoutStates;
	type ConstraintLayoutStates = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayoutStates;
	const ConstraintProperties: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintProperties;
	type ConstraintProperties = import("ns:native/android/androidx.constraintlayout.widget").ConstraintProperties;
	const ConstraintSet: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet;
	type ConstraintSet = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet;
	const Constraints: typeof import("ns:native/android/androidx.constraintlayout.widget").Constraints;
	type Constraints = import("ns:native/android/androidx.constraintlayout.widget").Constraints;
	const ConstraintsChangedListener: typeof import("ns:native/android/androidx.constraintlayout.widget").ConstraintsChangedListener;
	type ConstraintsChangedListener = import("ns:native/android/androidx.constraintlayout.widget").ConstraintsChangedListener;
	const Group: typeof import("ns:native/android/androidx.constraintlayout.widget").Group;
	type Group = import("ns:native/android/androidx.constraintlayout.widget").Group;
	const Guideline: typeof import("ns:native/android/androidx.constraintlayout.widget").Guideline;
	type Guideline = import("ns:native/android/androidx.constraintlayout.widget").Guideline;
	const Placeholder: typeof import("ns:native/android/androidx.constraintlayout.widget").Placeholder;
	type Placeholder = import("ns:native/android/androidx.constraintlayout.widget").Placeholder;
	const StateSet: typeof import("ns:native/android/androidx.constraintlayout.widget").StateSet;
	type StateSet = import("ns:native/android/androidx.constraintlayout.widget").StateSet;
	const VirtualLayout: typeof import("ns:native/android/androidx.constraintlayout.widget").VirtualLayout;
	type VirtualLayout = import("ns:native/android/androidx.constraintlayout.widget").VirtualLayout;
	namespace ConstraintAttribute {
		type AttributeType = import("ns:native/android/androidx.constraintlayout.widget").ConstraintAttribute.AttributeType;
	}
	namespace ConstraintLayout {
		type LayoutParams = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayout.LayoutParams;
		type Measurer = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayout.Measurer;
	}
	namespace ConstraintLayoutStates {
		type State = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayoutStates.State;
		type Variant = import("ns:native/android/androidx.constraintlayout.widget").ConstraintLayoutStates.Variant;
	}
	namespace ConstraintSet {
		type Constraint = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet.Constraint;
		type Layout = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet.Layout;
		type Motion = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet.Motion;
		type PropertySet = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet.PropertySet;
		type Transform = import("ns:native/android/androidx.constraintlayout.widget").ConstraintSet.Transform;
	}
	namespace Constraints {
		type LayoutParams = import("ns:native/android/androidx.constraintlayout.widget").Constraints.LayoutParams;
	}
	namespace StateSet {
		type State = import("ns:native/android/androidx.constraintlayout.widget").StateSet.State;
		type Variant = import("ns:native/android/androidx.constraintlayout.widget").StateSet.Variant;
	}
}

declare namespace androidx.coordinatorlayout.widget {
	const CoordinatorLayout: typeof import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout;
	type CoordinatorLayout = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout;
	const DirectedAcyclicGraph: typeof import("ns:native/android/androidx.coordinatorlayout.widget").DirectedAcyclicGraph;
	type DirectedAcyclicGraph<T = any> = import("ns:native/android/androidx.coordinatorlayout.widget").DirectedAcyclicGraph<T>;
	const ViewGroupUtils: typeof import("ns:native/android/androidx.coordinatorlayout.widget").ViewGroupUtils;
	type ViewGroupUtils = import("ns:native/android/androidx.coordinatorlayout.widget").ViewGroupUtils;
	namespace CoordinatorLayout {
		type AttachedBehavior = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.AttachedBehavior;
		type Behavior<V = any> = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.Behavior<V>;
		type DefaultBehavior = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.DefaultBehavior;
		type DispatchChangeEvent = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.DispatchChangeEvent;
		type LayoutParams = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.LayoutParams;
		type OnPreDrawListener = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.OnPreDrawListener;
		type SavedState = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.SavedState;
		type ViewElevationComparator = import("ns:native/android/androidx.coordinatorlayout.widget").CoordinatorLayout.ViewElevationComparator;
	}
}

declare namespace androidx.core.accessibilityservice {
	const AccessibilityServiceInfoCompat: typeof import("ns:native/android/androidx.core.accessibilityservice").AccessibilityServiceInfoCompat;
	type AccessibilityServiceInfoCompat = import("ns:native/android/androidx.core.accessibilityservice").AccessibilityServiceInfoCompat;
}

declare namespace androidx.core.app {
	const ActivityCompat: typeof import("ns:native/android/androidx.core.app").ActivityCompat;
	type ActivityCompat = import("ns:native/android/androidx.core.app").ActivityCompat;
	const ActivityManagerCompat: typeof import("ns:native/android/androidx.core.app").ActivityManagerCompat;
	type ActivityManagerCompat = import("ns:native/android/androidx.core.app").ActivityManagerCompat;
	const ActivityOptionsCompat: typeof import("ns:native/android/androidx.core.app").ActivityOptionsCompat;
	type ActivityOptionsCompat = import("ns:native/android/androidx.core.app").ActivityOptionsCompat;
	const ActivityRecreator: typeof import("ns:native/android/androidx.core.app").ActivityRecreator;
	type ActivityRecreator = import("ns:native/android/androidx.core.app").ActivityRecreator;
	const AlarmManagerCompat: typeof import("ns:native/android/androidx.core.app").AlarmManagerCompat;
	type AlarmManagerCompat = import("ns:native/android/androidx.core.app").AlarmManagerCompat;
	const AppComponentFactory: typeof import("ns:native/android/androidx.core.app").AppComponentFactory;
	type AppComponentFactory = import("ns:native/android/androidx.core.app").AppComponentFactory;
	const AppLaunchChecker: typeof import("ns:native/android/androidx.core.app").AppLaunchChecker;
	type AppLaunchChecker = import("ns:native/android/androidx.core.app").AppLaunchChecker;
	const AppLocalesStorageHelper: typeof import("ns:native/android/androidx.core.app").AppLocalesStorageHelper;
	type AppLocalesStorageHelper = import("ns:native/android/androidx.core.app").AppLocalesStorageHelper;
	const AppOpsManagerCompat: typeof import("ns:native/android/androidx.core.app").AppOpsManagerCompat;
	type AppOpsManagerCompat = import("ns:native/android/androidx.core.app").AppOpsManagerCompat;
	const BundleCompat: typeof import("ns:native/android/androidx.core.app").BundleCompat;
	type BundleCompat = import("ns:native/android/androidx.core.app").BundleCompat;
	const ComponentActivity: typeof import("ns:native/android/androidx.core.app").ComponentActivity;
	type ComponentActivity = import("ns:native/android/androidx.core.app").ComponentActivity;
	const CoreComponentFactory: typeof import("ns:native/android/androidx.core.app").CoreComponentFactory;
	type CoreComponentFactory = import("ns:native/android/androidx.core.app").CoreComponentFactory;
	const DialogCompat: typeof import("ns:native/android/androidx.core.app").DialogCompat;
	type DialogCompat = import("ns:native/android/androidx.core.app").DialogCompat;
	const FrameMetricsAggregator: typeof import("ns:native/android/androidx.core.app").FrameMetricsAggregator;
	type FrameMetricsAggregator = import("ns:native/android/androidx.core.app").FrameMetricsAggregator;
	const GrammaticalInflectionManagerCompat: typeof import("ns:native/android/androidx.core.app").GrammaticalInflectionManagerCompat;
	type GrammaticalInflectionManagerCompat = import("ns:native/android/androidx.core.app").GrammaticalInflectionManagerCompat;
	const JobIntentService: typeof import("ns:native/android/androidx.core.app").JobIntentService;
	type JobIntentService = import("ns:native/android/androidx.core.app").JobIntentService;
	const LocaleManagerCompat: typeof import("ns:native/android/androidx.core.app").LocaleManagerCompat;
	type LocaleManagerCompat = import("ns:native/android/androidx.core.app").LocaleManagerCompat;
	const MultiWindowModeChangedInfo: typeof import("ns:native/android/androidx.core.app").MultiWindowModeChangedInfo;
	type MultiWindowModeChangedInfo = import("ns:native/android/androidx.core.app").MultiWindowModeChangedInfo;
	const NavUtils: typeof import("ns:native/android/androidx.core.app").NavUtils;
	type NavUtils = import("ns:native/android/androidx.core.app").NavUtils;
	const NotificationBuilderWithBuilderAccessor: typeof import("ns:native/android/androidx.core.app").NotificationBuilderWithBuilderAccessor;
	type NotificationBuilderWithBuilderAccessor = import("ns:native/android/androidx.core.app").NotificationBuilderWithBuilderAccessor;
	const NotificationChannelCompat: typeof import("ns:native/android/androidx.core.app").NotificationChannelCompat;
	type NotificationChannelCompat = import("ns:native/android/androidx.core.app").NotificationChannelCompat;
	const NotificationChannelGroupCompat: typeof import("ns:native/android/androidx.core.app").NotificationChannelGroupCompat;
	type NotificationChannelGroupCompat = import("ns:native/android/androidx.core.app").NotificationChannelGroupCompat;
	const NotificationCompat: typeof import("ns:native/android/androidx.core.app").NotificationCompat;
	type NotificationCompat = import("ns:native/android/androidx.core.app").NotificationCompat;
	const NotificationCompatBuilder: typeof import("ns:native/android/androidx.core.app").NotificationCompatBuilder;
	type NotificationCompatBuilder = import("ns:native/android/androidx.core.app").NotificationCompatBuilder;
	const NotificationCompatExtras: typeof import("ns:native/android/androidx.core.app").NotificationCompatExtras;
	type NotificationCompatExtras = import("ns:native/android/androidx.core.app").NotificationCompatExtras;
	const NotificationCompatJellybean: typeof import("ns:native/android/androidx.core.app").NotificationCompatJellybean;
	type NotificationCompatJellybean = import("ns:native/android/androidx.core.app").NotificationCompatJellybean;
	const NotificationCompatSideChannelService: typeof import("ns:native/android/androidx.core.app").NotificationCompatSideChannelService;
	type NotificationCompatSideChannelService = import("ns:native/android/androidx.core.app").NotificationCompatSideChannelService;
	const NotificationManagerCompat: typeof import("ns:native/android/androidx.core.app").NotificationManagerCompat;
	type NotificationManagerCompat = import("ns:native/android/androidx.core.app").NotificationManagerCompat;
	const OnMultiWindowModeChangedProvider: typeof import("ns:native/android/androidx.core.app").OnMultiWindowModeChangedProvider;
	type OnMultiWindowModeChangedProvider = import("ns:native/android/androidx.core.app").OnMultiWindowModeChangedProvider;
	const OnNewIntentProvider: typeof import("ns:native/android/androidx.core.app").OnNewIntentProvider;
	type OnNewIntentProvider = import("ns:native/android/androidx.core.app").OnNewIntentProvider;
	const OnPictureInPictureModeChangedProvider: typeof import("ns:native/android/androidx.core.app").OnPictureInPictureModeChangedProvider;
	type OnPictureInPictureModeChangedProvider = import("ns:native/android/androidx.core.app").OnPictureInPictureModeChangedProvider;
	const OnUserLeaveHintProvider: typeof import("ns:native/android/androidx.core.app").OnUserLeaveHintProvider;
	type OnUserLeaveHintProvider = import("ns:native/android/androidx.core.app").OnUserLeaveHintProvider;
	const PendingIntentCompat: typeof import("ns:native/android/androidx.core.app").PendingIntentCompat;
	type PendingIntentCompat = import("ns:native/android/androidx.core.app").PendingIntentCompat;
	const Person: typeof import("ns:native/android/androidx.core.app").Person;
	type Person = import("ns:native/android/androidx.core.app").Person;
	const PictureInPictureModeChangedInfo: typeof import("ns:native/android/androidx.core.app").PictureInPictureModeChangedInfo;
	type PictureInPictureModeChangedInfo = import("ns:native/android/androidx.core.app").PictureInPictureModeChangedInfo;
	const RemoteActionCompat: typeof import("ns:native/android/androidx.core.app").RemoteActionCompat;
	type RemoteActionCompat = import("ns:native/android/androidx.core.app").RemoteActionCompat;
	const RemoteActionCompatParcelizer: typeof import("ns:native/android/androidx.core.app").RemoteActionCompatParcelizer;
	type RemoteActionCompatParcelizer = import("ns:native/android/androidx.core.app").RemoteActionCompatParcelizer;
	const RemoteInput: typeof import("ns:native/android/androidx.core.app").RemoteInput;
	type RemoteInput = import("ns:native/android/androidx.core.app").RemoteInput;
	const ServiceCompat: typeof import("ns:native/android/androidx.core.app").ServiceCompat;
	type ServiceCompat = import("ns:native/android/androidx.core.app").ServiceCompat;
	const ShareCompat: typeof import("ns:native/android/androidx.core.app").ShareCompat;
	type ShareCompat = import("ns:native/android/androidx.core.app").ShareCompat;
	const SharedElementCallback: typeof import("ns:native/android/androidx.core.app").SharedElementCallback;
	type SharedElementCallback = import("ns:native/android/androidx.core.app").SharedElementCallback;
	const TaskStackBuilder: typeof import("ns:native/android/androidx.core.app").TaskStackBuilder;
	type TaskStackBuilder = import("ns:native/android/androidx.core.app").TaskStackBuilder;
	namespace ActivityCompat {
		type Api21Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api21Impl;
		type Api22Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api22Impl;
		type Api23Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api23Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api28Impl;
		type Api30Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api30Impl;
		type Api31Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api31Impl;
		type Api32Impl = import("ns:native/android/androidx.core.app").ActivityCompat.Api32Impl;
		type OnRequestPermissionsResultCallback = import("ns:native/android/androidx.core.app").ActivityCompat.OnRequestPermissionsResultCallback;
		type PermissionCompatDelegate = import("ns:native/android/androidx.core.app").ActivityCompat.PermissionCompatDelegate;
		type RequestPermissionsRequestCodeValidator = import("ns:native/android/androidx.core.app").ActivityCompat.RequestPermissionsRequestCodeValidator;
		type SharedElementCallback21Impl = import("ns:native/android/androidx.core.app").ActivityCompat.SharedElementCallback21Impl;
	}
	namespace ActivityOptionsCompat {
		type Api21Impl = import("ns:native/android/androidx.core.app").ActivityOptionsCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.app").ActivityOptionsCompat.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.core.app").ActivityOptionsCompat.Api24Impl;
		type Api34Impl = import("ns:native/android/androidx.core.app").ActivityOptionsCompat.Api34Impl;
	}
	namespace AlarmManagerCompat {
		type Api21Impl = import("ns:native/android/androidx.core.app").AlarmManagerCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.app").AlarmManagerCompat.Api23Impl;
		type Api31Impl = import("ns:native/android/androidx.core.app").AlarmManagerCompat.Api31Impl;
	}
	namespace AppOpsManagerCompat {
		type Api23Impl = import("ns:native/android/androidx.core.app").AppOpsManagerCompat.Api23Impl;
		type Api29Impl = import("ns:native/android/androidx.core.app").AppOpsManagerCompat.Api29Impl;
	}
	namespace ComponentActivity {
		type ExtraData = import("ns:native/android/androidx.core.app").ComponentActivity.ExtraData;
	}
	namespace CoreComponentFactory {
		type CompatWrapped = import("ns:native/android/androidx.core.app").CoreComponentFactory.CompatWrapped;
	}
	namespace DialogCompat {
		type Api28Impl = import("ns:native/android/androidx.core.app").DialogCompat.Api28Impl;
	}
	namespace FrameMetricsAggregator {
		type MetricType = import("ns:native/android/androidx.core.app").FrameMetricsAggregator.MetricType;
	}
	namespace GrammaticalInflectionManagerCompat {
		type Api34Impl = import("ns:native/android/androidx.core.app").GrammaticalInflectionManagerCompat.Api34Impl;
		type GrammaticalGender = import("ns:native/android/androidx.core.app").GrammaticalInflectionManagerCompat.GrammaticalGender;
	}
	namespace JobIntentService {
		type CommandProcessor = import("ns:native/android/androidx.core.app").JobIntentService.CommandProcessor;
		type CompatJobEngine = import("ns:native/android/androidx.core.app").JobIntentService.CompatJobEngine;
		type CompatWorkEnqueuer = import("ns:native/android/androidx.core.app").JobIntentService.CompatWorkEnqueuer;
		type CompatWorkItem = import("ns:native/android/androidx.core.app").JobIntentService.CompatWorkItem;
		type GenericWorkItem = import("ns:native/android/androidx.core.app").JobIntentService.GenericWorkItem;
		type JobServiceEngineImpl = import("ns:native/android/androidx.core.app").JobIntentService.JobServiceEngineImpl;
		type JobWorkEnqueuer = import("ns:native/android/androidx.core.app").JobIntentService.JobWorkEnqueuer;
		type WorkEnqueuer = import("ns:native/android/androidx.core.app").JobIntentService.WorkEnqueuer;
	}
	namespace LocaleManagerCompat {
		type Api21Impl = import("ns:native/android/androidx.core.app").LocaleManagerCompat.Api21Impl;
		type Api24Impl = import("ns:native/android/androidx.core.app").LocaleManagerCompat.Api24Impl;
		type Api33Impl = import("ns:native/android/androidx.core.app").LocaleManagerCompat.Api33Impl;
	}
	namespace NotificationChannelCompat {
		type Api26Impl = import("ns:native/android/androidx.core.app").NotificationChannelCompat.Api26Impl;
		type Api29Impl = import("ns:native/android/androidx.core.app").NotificationChannelCompat.Api29Impl;
		type Api30Impl = import("ns:native/android/androidx.core.app").NotificationChannelCompat.Api30Impl;
		type Builder = import("ns:native/android/androidx.core.app").NotificationChannelCompat.Builder;
	}
	namespace NotificationChannelGroupCompat {
		type Api26Impl = import("ns:native/android/androidx.core.app").NotificationChannelGroupCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").NotificationChannelGroupCompat.Api28Impl;
		type Builder = import("ns:native/android/androidx.core.app").NotificationChannelGroupCompat.Builder;
	}
	namespace NotificationCompat {
		type Action = import("ns:native/android/androidx.core.app").NotificationCompat.Action;
		type Api20Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api20Impl;
		type Api23Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api28Impl;
		type Api29Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api29Impl;
		type Api31Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Api31Impl;
		type BadgeIconType = import("ns:native/android/androidx.core.app").NotificationCompat.BadgeIconType;
		type BigPictureStyle = import("ns:native/android/androidx.core.app").NotificationCompat.BigPictureStyle;
		type BigTextStyle = import("ns:native/android/androidx.core.app").NotificationCompat.BigTextStyle;
		type BubbleMetadata = import("ns:native/android/androidx.core.app").NotificationCompat.BubbleMetadata;
		type Builder = import("ns:native/android/androidx.core.app").NotificationCompat.Builder;
		type CallStyle = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle;
		type CarExtender = import("ns:native/android/androidx.core.app").NotificationCompat.CarExtender;
		type DecoratedCustomViewStyle = import("ns:native/android/androidx.core.app").NotificationCompat.DecoratedCustomViewStyle;
		type Extender = import("ns:native/android/androidx.core.app").NotificationCompat.Extender;
		type GroupAlertBehavior = import("ns:native/android/androidx.core.app").NotificationCompat.GroupAlertBehavior;
		type InboxStyle = import("ns:native/android/androidx.core.app").NotificationCompat.InboxStyle;
		type MessagingStyle = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle;
		type NotificationVisibility = import("ns:native/android/androidx.core.app").NotificationCompat.NotificationVisibility;
		type ServiceNotificationBehavior = import("ns:native/android/androidx.core.app").NotificationCompat.ServiceNotificationBehavior;
		type StreamType = import("ns:native/android/androidx.core.app").NotificationCompat.StreamType;
		type Style = import("ns:native/android/androidx.core.app").NotificationCompat.Style;
		type TvExtender = import("ns:native/android/androidx.core.app").NotificationCompat.TvExtender;
		type WearableExtender = import("ns:native/android/androidx.core.app").NotificationCompat.WearableExtender;
		namespace Action {
			type Builder = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder;
			type Extender = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Extender;
			type SemanticAction = import("ns:native/android/androidx.core.app").NotificationCompat.Action.SemanticAction;
			type WearableExtender = import("ns:native/android/androidx.core.app").NotificationCompat.Action.WearableExtender;
			namespace Builder {
				type Api20Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api20Impl;
				type Api23Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api23Impl;
				type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api24Impl;
				type Api28Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api28Impl;
				type Api29Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api29Impl;
				type Api31Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Action.Builder.Api31Impl;
			}
		}
		namespace BubbleMetadata {
			type Builder = import("ns:native/android/androidx.core.app").NotificationCompat.BubbleMetadata.Builder;
		}
		namespace Builder {
			type Api21Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Builder.Api21Impl;
			type Api23Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Builder.Api23Impl;
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Builder.Api24Impl;
		}
		namespace CallStyle {
			type Api20Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api20Impl;
			type Api21Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api21Impl;
			type Api23Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api23Impl;
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api24Impl;
			type Api28Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api28Impl;
			type Api31Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.Api31Impl;
			type CallType = import("ns:native/android/androidx.core.app").NotificationCompat.CallStyle.CallType;
		}
		namespace CarExtender {
			type Api20Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CarExtender.Api20Impl;
			type Api29Impl = import("ns:native/android/androidx.core.app").NotificationCompat.CarExtender.Api29Impl;
			type UnreadConversation = import("ns:native/android/androidx.core.app").NotificationCompat.CarExtender.UnreadConversation;
			namespace UnreadConversation {
				type Builder = import("ns:native/android/androidx.core.app").NotificationCompat.CarExtender.UnreadConversation.Builder;
			}
		}
		namespace DecoratedCustomViewStyle {
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.DecoratedCustomViewStyle.Api24Impl;
		}
		namespace MessagingStyle {
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Api24Impl;
			type Api26Impl = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Api26Impl;
			type Api28Impl = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Api28Impl;
			type Message = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Message;
			namespace Message {
				type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Message.Api24Impl;
				type Api28Impl = import("ns:native/android/androidx.core.app").NotificationCompat.MessagingStyle.Message.Api28Impl;
			}
		}
		namespace Style {
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.Style.Api24Impl;
		}
		namespace WearableExtender {
			type Api20Impl = import("ns:native/android/androidx.core.app").NotificationCompat.WearableExtender.Api20Impl;
			type Api23Impl = import("ns:native/android/androidx.core.app").NotificationCompat.WearableExtender.Api23Impl;
			type Api24Impl = import("ns:native/android/androidx.core.app").NotificationCompat.WearableExtender.Api24Impl;
			type Api31Impl = import("ns:native/android/androidx.core.app").NotificationCompat.WearableExtender.Api31Impl;
		}
	}
	namespace NotificationManagerCompat {
		type Api23Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api28Impl;
		type Api30Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api30Impl;
		type Api34Impl = import("ns:native/android/androidx.core.app").NotificationManagerCompat.Api34Impl;
		type InterruptionFilter = import("ns:native/android/androidx.core.app").NotificationManagerCompat.InterruptionFilter;
		type NotificationWithIdAndTag = import("ns:native/android/androidx.core.app").NotificationManagerCompat.NotificationWithIdAndTag;
	}
	namespace PendingIntentCompat {
		type Flags = import("ns:native/android/androidx.core.app").PendingIntentCompat.Flags;
	}
	namespace Person {
		type Api22Impl = import("ns:native/android/androidx.core.app").Person.Api22Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").Person.Api28Impl;
		type Builder = import("ns:native/android/androidx.core.app").Person.Builder;
	}
	namespace RemoteActionCompat {
		type Api26Impl = import("ns:native/android/androidx.core.app").RemoteActionCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").RemoteActionCompat.Api28Impl;
	}
	namespace RemoteInput {
		type Api20Impl = import("ns:native/android/androidx.core.app").RemoteInput.Api20Impl;
		type Api26Impl = import("ns:native/android/androidx.core.app").RemoteInput.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.app").RemoteInput.Api28Impl;
		type Api29Impl = import("ns:native/android/androidx.core.app").RemoteInput.Api29Impl;
		type Builder = import("ns:native/android/androidx.core.app").RemoteInput.Builder;
		type EditChoicesBeforeSending = import("ns:native/android/androidx.core.app").RemoteInput.EditChoicesBeforeSending;
		type Source = import("ns:native/android/androidx.core.app").RemoteInput.Source;
	}
	namespace ServiceCompat {
		type Api24Impl = import("ns:native/android/androidx.core.app").ServiceCompat.Api24Impl;
		type Api29Impl = import("ns:native/android/androidx.core.app").ServiceCompat.Api29Impl;
		type Api34Impl = import("ns:native/android/androidx.core.app").ServiceCompat.Api34Impl;
		type StopForegroundFlags = import("ns:native/android/androidx.core.app").ServiceCompat.StopForegroundFlags;
	}
	namespace ShareCompat {
		type IntentBuilder = import("ns:native/android/androidx.core.app").ShareCompat.IntentBuilder;
		type IntentReader = import("ns:native/android/androidx.core.app").ShareCompat.IntentReader;
	}
	namespace SharedElementCallback {
		type OnSharedElementsReadyListener = import("ns:native/android/androidx.core.app").SharedElementCallback.OnSharedElementsReadyListener;
	}
	namespace TaskStackBuilder {
		type SupportParentable = import("ns:native/android/androidx.core.app").TaskStackBuilder.SupportParentable;
	}
}

declare namespace androidx.core.app.unusedapprestrictions {
	const IUnusedAppRestrictionsBackportCallback: typeof import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportCallback;
	type IUnusedAppRestrictionsBackportCallback = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportCallback;
	const IUnusedAppRestrictionsBackportService: typeof import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportService;
	type IUnusedAppRestrictionsBackportService = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportService;
	namespace IUnusedAppRestrictionsBackportCallback {
		type Default = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportCallback.Default;
		type Stub = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportCallback.Stub;
	}
	namespace IUnusedAppRestrictionsBackportService {
		type Default = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportService.Default;
		type Stub = import("ns:native/android/androidx.core.app.unusedapprestrictions").IUnusedAppRestrictionsBackportService.Stub;
	}
}

declare namespace androidx.core.content {
	const ContentProviderCompat: typeof import("ns:native/android/androidx.core.content").ContentProviderCompat;
	type ContentProviderCompat = import("ns:native/android/androidx.core.content").ContentProviderCompat;
	const ContentResolverCompat: typeof import("ns:native/android/androidx.core.content").ContentResolverCompat;
	type ContentResolverCompat = import("ns:native/android/androidx.core.content").ContentResolverCompat;
	const ContextCompat: typeof import("ns:native/android/androidx.core.content").ContextCompat;
	type ContextCompat = import("ns:native/android/androidx.core.content").ContextCompat;
	const FileProvider: typeof import("ns:native/android/androidx.core.content").FileProvider;
	type FileProvider = import("ns:native/android/androidx.core.content").FileProvider;
	const IntentCompat: typeof import("ns:native/android/androidx.core.content").IntentCompat;
	type IntentCompat = import("ns:native/android/androidx.core.content").IntentCompat;
	const IntentSanitizer: typeof import("ns:native/android/androidx.core.content").IntentSanitizer;
	type IntentSanitizer = import("ns:native/android/androidx.core.content").IntentSanitizer;
	const LocusIdCompat: typeof import("ns:native/android/androidx.core.content").LocusIdCompat;
	type LocusIdCompat = import("ns:native/android/androidx.core.content").LocusIdCompat;
	const MimeTypeFilter: typeof import("ns:native/android/androidx.core.content").MimeTypeFilter;
	type MimeTypeFilter = import("ns:native/android/androidx.core.content").MimeTypeFilter;
	const OnConfigurationChangedProvider: typeof import("ns:native/android/androidx.core.content").OnConfigurationChangedProvider;
	type OnConfigurationChangedProvider = import("ns:native/android/androidx.core.content").OnConfigurationChangedProvider;
	const OnTrimMemoryProvider: typeof import("ns:native/android/androidx.core.content").OnTrimMemoryProvider;
	type OnTrimMemoryProvider = import("ns:native/android/androidx.core.content").OnTrimMemoryProvider;
	const PackageManagerCompat: typeof import("ns:native/android/androidx.core.content").PackageManagerCompat;
	type PackageManagerCompat = import("ns:native/android/androidx.core.content").PackageManagerCompat;
	const PermissionChecker: typeof import("ns:native/android/androidx.core.content").PermissionChecker;
	type PermissionChecker = import("ns:native/android/androidx.core.content").PermissionChecker;
	const SharedPreferencesCompat: typeof import("ns:native/android/androidx.core.content").SharedPreferencesCompat;
	type SharedPreferencesCompat = import("ns:native/android/androidx.core.content").SharedPreferencesCompat;
	const UnusedAppRestrictionsBackportCallback: typeof import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportCallback;
	type UnusedAppRestrictionsBackportCallback = import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportCallback;
	const UnusedAppRestrictionsBackportService: typeof import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportService;
	type UnusedAppRestrictionsBackportService = import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportService;
	const UnusedAppRestrictionsBackportServiceConnection: typeof import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportServiceConnection;
	type UnusedAppRestrictionsBackportServiceConnection = import("ns:native/android/androidx.core.content").UnusedAppRestrictionsBackportServiceConnection;
	const UnusedAppRestrictionsConstants: typeof import("ns:native/android/androidx.core.content").UnusedAppRestrictionsConstants;
	type UnusedAppRestrictionsConstants = import("ns:native/android/androidx.core.content").UnusedAppRestrictionsConstants;
	const UriMatcherCompat: typeof import("ns:native/android/androidx.core.content").UriMatcherCompat;
	type UriMatcherCompat = import("ns:native/android/androidx.core.content").UriMatcherCompat;
	namespace ContextCompat {
		type Api21Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api28Impl;
		type Api30Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api30Impl;
		type Api33Impl = import("ns:native/android/androidx.core.content").ContextCompat.Api33Impl;
		type RegisterReceiverFlags = import("ns:native/android/androidx.core.content").ContextCompat.RegisterReceiverFlags;
	}
	namespace FileProvider {
		type Api21Impl = import("ns:native/android/androidx.core.content").FileProvider.Api21Impl;
		type PathStrategy = import("ns:native/android/androidx.core.content").FileProvider.PathStrategy;
		type SimplePathStrategy = import("ns:native/android/androidx.core.content").FileProvider.SimplePathStrategy;
	}
	namespace IntentCompat {
		type Api33Impl = import("ns:native/android/androidx.core.content").IntentCompat.Api33Impl;
	}
	namespace IntentSanitizer {
		type Builder = import("ns:native/android/androidx.core.content").IntentSanitizer.Builder;
	}
	namespace PackageManagerCompat {
		type UnusedAppRestrictionsStatus = import("ns:native/android/androidx.core.content").PackageManagerCompat.UnusedAppRestrictionsStatus;
	}
	namespace PermissionChecker {
		type PermissionResult = import("ns:native/android/androidx.core.content").PermissionChecker.PermissionResult;
	}
	namespace SharedPreferencesCompat {
		type EditorCompat = import("ns:native/android/androidx.core.content").SharedPreferencesCompat.EditorCompat;
	}
}

declare namespace androidx.core.content.pm {
	const ActivityInfoCompat: typeof import("ns:native/android/androidx.core.content.pm").ActivityInfoCompat;
	type ActivityInfoCompat = import("ns:native/android/androidx.core.content.pm").ActivityInfoCompat;
	const PackageInfoCompat: typeof import("ns:native/android/androidx.core.content.pm").PackageInfoCompat;
	type PackageInfoCompat = import("ns:native/android/androidx.core.content.pm").PackageInfoCompat;
	const PermissionInfoCompat: typeof import("ns:native/android/androidx.core.content.pm").PermissionInfoCompat;
	type PermissionInfoCompat = import("ns:native/android/androidx.core.content.pm").PermissionInfoCompat;
	const ShortcutInfoChangeListener: typeof import("ns:native/android/androidx.core.content.pm").ShortcutInfoChangeListener;
	type ShortcutInfoChangeListener = import("ns:native/android/androidx.core.content.pm").ShortcutInfoChangeListener;
	const ShortcutInfoCompat: typeof import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompat;
	type ShortcutInfoCompat = import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompat;
	const ShortcutInfoCompatSaver: typeof import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompatSaver;
	type ShortcutInfoCompatSaver<T = any> = import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompatSaver<T>;
	const ShortcutManagerCompat: typeof import("ns:native/android/androidx.core.content.pm").ShortcutManagerCompat;
	type ShortcutManagerCompat = import("ns:native/android/androidx.core.content.pm").ShortcutManagerCompat;
	const ShortcutXmlParser: typeof import("ns:native/android/androidx.core.content.pm").ShortcutXmlParser;
	type ShortcutXmlParser = import("ns:native/android/androidx.core.content.pm").ShortcutXmlParser;
	namespace PermissionInfoCompat {
		type Api28Impl = import("ns:native/android/androidx.core.content.pm").PermissionInfoCompat.Api28Impl;
		type Protection = import("ns:native/android/androidx.core.content.pm").PermissionInfoCompat.Protection;
		type ProtectionFlags = import("ns:native/android/androidx.core.content.pm").PermissionInfoCompat.ProtectionFlags;
	}
	namespace ShortcutInfoCompat {
		type Builder = import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompat.Builder;
		type Surface = import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompat.Surface;
	}
	namespace ShortcutInfoCompatSaver {
		type NoopImpl = import("ns:native/android/androidx.core.content.pm").ShortcutInfoCompatSaver.NoopImpl;
	}
	namespace ShortcutManagerCompat {
		type ShortcutMatchFlags = import("ns:native/android/androidx.core.content.pm").ShortcutManagerCompat.ShortcutMatchFlags;
	}
}

declare namespace androidx.core.content.res {
	const CamColor: typeof import("ns:native/android/androidx.core.content.res").CamColor;
	type CamColor = import("ns:native/android/androidx.core.content.res").CamColor;
	const CamUtils: typeof import("ns:native/android/androidx.core.content.res").CamUtils;
	type CamUtils = import("ns:native/android/androidx.core.content.res").CamUtils;
	const ColorStateListInflaterCompat: typeof import("ns:native/android/androidx.core.content.res").ColorStateListInflaterCompat;
	type ColorStateListInflaterCompat = import("ns:native/android/androidx.core.content.res").ColorStateListInflaterCompat;
	const ComplexColorCompat: typeof import("ns:native/android/androidx.core.content.res").ComplexColorCompat;
	type ComplexColorCompat = import("ns:native/android/androidx.core.content.res").ComplexColorCompat;
	const ConfigurationHelper: typeof import("ns:native/android/androidx.core.content.res").ConfigurationHelper;
	type ConfigurationHelper = import("ns:native/android/androidx.core.content.res").ConfigurationHelper;
	const FontResourcesParserCompat: typeof import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat;
	type FontResourcesParserCompat = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat;
	const GradientColorInflaterCompat: typeof import("ns:native/android/androidx.core.content.res").GradientColorInflaterCompat;
	type GradientColorInflaterCompat = import("ns:native/android/androidx.core.content.res").GradientColorInflaterCompat;
	const GrowingArrayUtils: typeof import("ns:native/android/androidx.core.content.res").GrowingArrayUtils;
	type GrowingArrayUtils = import("ns:native/android/androidx.core.content.res").GrowingArrayUtils;
	const ResourcesCompat: typeof import("ns:native/android/androidx.core.content.res").ResourcesCompat;
	type ResourcesCompat = import("ns:native/android/androidx.core.content.res").ResourcesCompat;
	const TypedArrayUtils: typeof import("ns:native/android/androidx.core.content.res").TypedArrayUtils;
	type TypedArrayUtils = import("ns:native/android/androidx.core.content.res").TypedArrayUtils;
	const ViewingConditions: typeof import("ns:native/android/androidx.core.content.res").ViewingConditions;
	type ViewingConditions = import("ns:native/android/androidx.core.content.res").ViewingConditions;
	namespace FontResourcesParserCompat {
		type Api21Impl = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.Api21Impl;
		type FamilyResourceEntry = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.FamilyResourceEntry;
		type FetchStrategy = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.FetchStrategy;
		type FontFamilyFilesResourceEntry = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.FontFamilyFilesResourceEntry;
		type FontFileResourceEntry = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.FontFileResourceEntry;
		type ProviderResourceEntry = import("ns:native/android/androidx.core.content.res").FontResourcesParserCompat.ProviderResourceEntry;
	}
	namespace ResourcesCompat {
		type Api21Impl = import("ns:native/android/androidx.core.content.res").ResourcesCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.content.res").ResourcesCompat.Api23Impl;
		type Api29Impl = import("ns:native/android/androidx.core.content.res").ResourcesCompat.Api29Impl;
		type FontCallback = import("ns:native/android/androidx.core.content.res").ResourcesCompat.FontCallback;
		type ThemeCompat = import("ns:native/android/androidx.core.content.res").ResourcesCompat.ThemeCompat;
		namespace ThemeCompat {
			type Api23Impl = import("ns:native/android/androidx.core.content.res").ResourcesCompat.ThemeCompat.Api23Impl;
			type Api29Impl = import("ns:native/android/androidx.core.content.res").ResourcesCompat.ThemeCompat.Api29Impl;
		}
	}
}

declare namespace androidx.core.database {
	const CursorWindowCompat: typeof import("ns:native/android/androidx.core.database").CursorWindowCompat;
	type CursorWindowCompat = import("ns:native/android/androidx.core.database").CursorWindowCompat;
	const DatabaseUtilsCompat: typeof import("ns:native/android/androidx.core.database").DatabaseUtilsCompat;
	type DatabaseUtilsCompat = import("ns:native/android/androidx.core.database").DatabaseUtilsCompat;
	namespace CursorWindowCompat {
		type Api28Impl = import("ns:native/android/androidx.core.database").CursorWindowCompat.Api28Impl;
	}
}

declare namespace androidx.core.database.sqlite {
	const SQLiteCursorCompat: typeof import("ns:native/android/androidx.core.database.sqlite").SQLiteCursorCompat;
	type SQLiteCursorCompat = import("ns:native/android/androidx.core.database.sqlite").SQLiteCursorCompat;
	namespace SQLiteCursorCompat {
		type Api28Impl = import("ns:native/android/androidx.core.database.sqlite").SQLiteCursorCompat.Api28Impl;
	}
}

declare namespace androidx.core.graphics {
	const BitmapCompat: typeof import("ns:native/android/androidx.core.graphics").BitmapCompat;
	type BitmapCompat = import("ns:native/android/androidx.core.graphics").BitmapCompat;
	const BlendModeColorFilterCompat: typeof import("ns:native/android/androidx.core.graphics").BlendModeColorFilterCompat;
	type BlendModeColorFilterCompat = import("ns:native/android/androidx.core.graphics").BlendModeColorFilterCompat;
	const BlendModeCompat: typeof import("ns:native/android/androidx.core.graphics").BlendModeCompat;
	type BlendModeCompat = import("ns:native/android/androidx.core.graphics").BlendModeCompat;
	const BlendModeUtils: typeof import("ns:native/android/androidx.core.graphics").BlendModeUtils;
	type BlendModeUtils = import("ns:native/android/androidx.core.graphics").BlendModeUtils;
	const ColorUtils: typeof import("ns:native/android/androidx.core.graphics").ColorUtils;
	type ColorUtils = import("ns:native/android/androidx.core.graphics").ColorUtils;
	const Insets: typeof import("ns:native/android/androidx.core.graphics").Insets;
	type Insets = import("ns:native/android/androidx.core.graphics").Insets;
	const PaintCompat: typeof import("ns:native/android/androidx.core.graphics").PaintCompat;
	type PaintCompat = import("ns:native/android/androidx.core.graphics").PaintCompat;
	const PathParser: typeof import("ns:native/android/androidx.core.graphics").PathParser;
	type PathParser = import("ns:native/android/androidx.core.graphics").PathParser;
	const PathSegment: typeof import("ns:native/android/androidx.core.graphics").PathSegment;
	type PathSegment = import("ns:native/android/androidx.core.graphics").PathSegment;
	const PathUtils: typeof import("ns:native/android/androidx.core.graphics").PathUtils;
	type PathUtils = import("ns:native/android/androidx.core.graphics").PathUtils;
	const TypefaceCompat: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompat;
	type TypefaceCompat = import("ns:native/android/androidx.core.graphics").TypefaceCompat;
	const TypefaceCompatApi21Impl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatApi21Impl;
	type TypefaceCompatApi21Impl = import("ns:native/android/androidx.core.graphics").TypefaceCompatApi21Impl;
	const TypefaceCompatApi24Impl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatApi24Impl;
	type TypefaceCompatApi24Impl = import("ns:native/android/androidx.core.graphics").TypefaceCompatApi24Impl;
	const TypefaceCompatApi26Impl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatApi26Impl;
	type TypefaceCompatApi26Impl = import("ns:native/android/androidx.core.graphics").TypefaceCompatApi26Impl;
	const TypefaceCompatApi28Impl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatApi28Impl;
	type TypefaceCompatApi28Impl = import("ns:native/android/androidx.core.graphics").TypefaceCompatApi28Impl;
	const TypefaceCompatApi29Impl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatApi29Impl;
	type TypefaceCompatApi29Impl = import("ns:native/android/androidx.core.graphics").TypefaceCompatApi29Impl;
	const TypefaceCompatBaseImpl: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatBaseImpl;
	type TypefaceCompatBaseImpl = import("ns:native/android/androidx.core.graphics").TypefaceCompatBaseImpl;
	const TypefaceCompatUtil: typeof import("ns:native/android/androidx.core.graphics").TypefaceCompatUtil;
	type TypefaceCompatUtil = import("ns:native/android/androidx.core.graphics").TypefaceCompatUtil;
	const WeightTypefaceApi14: typeof import("ns:native/android/androidx.core.graphics").WeightTypefaceApi14;
	type WeightTypefaceApi14 = import("ns:native/android/androidx.core.graphics").WeightTypefaceApi14;
	const WeightTypefaceApi21: typeof import("ns:native/android/androidx.core.graphics").WeightTypefaceApi21;
	type WeightTypefaceApi21 = import("ns:native/android/androidx.core.graphics").WeightTypefaceApi21;
	const WeightTypefaceApi26: typeof import("ns:native/android/androidx.core.graphics").WeightTypefaceApi26;
	type WeightTypefaceApi26 = import("ns:native/android/androidx.core.graphics").WeightTypefaceApi26;
	namespace BitmapCompat {
		type Api27Impl = import("ns:native/android/androidx.core.graphics").BitmapCompat.Api27Impl;
		type Api29Impl = import("ns:native/android/androidx.core.graphics").BitmapCompat.Api29Impl;
		type Api31Impl = import("ns:native/android/androidx.core.graphics").BitmapCompat.Api31Impl;
	}
	namespace BlendModeColorFilterCompat {
		type Api29Impl = import("ns:native/android/androidx.core.graphics").BlendModeColorFilterCompat.Api29Impl;
	}
	namespace ColorUtils {
		type Api26Impl = import("ns:native/android/androidx.core.graphics").ColorUtils.Api26Impl;
	}
	namespace Insets {
		type Api29Impl = import("ns:native/android/androidx.core.graphics").Insets.Api29Impl;
	}
	namespace PaintCompat {
		type Api23Impl = import("ns:native/android/androidx.core.graphics").PaintCompat.Api23Impl;
		type Api29Impl = import("ns:native/android/androidx.core.graphics").PaintCompat.Api29Impl;
	}
	namespace PathParser {
		type PathDataNode = import("ns:native/android/androidx.core.graphics").PathParser.PathDataNode;
	}
	namespace PathUtils {
		type Api26Impl = import("ns:native/android/androidx.core.graphics").PathUtils.Api26Impl;
	}
	namespace TypefaceCompat {
		type ResourcesCallbackAdapter = import("ns:native/android/androidx.core.graphics").TypefaceCompat.ResourcesCallbackAdapter;
	}
}

declare namespace androidx.core.graphics.drawable {
	const DrawableCompat: typeof import("ns:native/android/androidx.core.graphics.drawable").DrawableCompat;
	type DrawableCompat = import("ns:native/android/androidx.core.graphics.drawable").DrawableCompat;
	const IconCompat: typeof import("ns:native/android/androidx.core.graphics.drawable").IconCompat;
	type IconCompat = import("ns:native/android/androidx.core.graphics.drawable").IconCompat;
	const IconCompatParcelizer: typeof import("ns:native/android/androidx.core.graphics.drawable").IconCompatParcelizer;
	type IconCompatParcelizer = import("ns:native/android/androidx.core.graphics.drawable").IconCompatParcelizer;
	const RoundedBitmapDrawable: typeof import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawable;
	type RoundedBitmapDrawable = import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawable;
	const RoundedBitmapDrawable21: typeof import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawable21;
	type RoundedBitmapDrawable21 = import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawable21;
	const RoundedBitmapDrawableFactory: typeof import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawableFactory;
	type RoundedBitmapDrawableFactory = import("ns:native/android/androidx.core.graphics.drawable").RoundedBitmapDrawableFactory;
	const TintAwareDrawable: typeof import("ns:native/android/androidx.core.graphics.drawable").TintAwareDrawable;
	type TintAwareDrawable = import("ns:native/android/androidx.core.graphics.drawable").TintAwareDrawable;
	const WrappedDrawable: typeof import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawable;
	type WrappedDrawable = import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawable;
	const WrappedDrawableApi14: typeof import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableApi14;
	type WrappedDrawableApi14 = import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableApi14;
	const WrappedDrawableApi21: typeof import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableApi21;
	type WrappedDrawableApi21 = import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableApi21;
	const WrappedDrawableState: typeof import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableState;
	type WrappedDrawableState = import("ns:native/android/androidx.core.graphics.drawable").WrappedDrawableState;
	namespace DrawableCompat {
		type Api21Impl = import("ns:native/android/androidx.core.graphics.drawable").DrawableCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.graphics.drawable").DrawableCompat.Api23Impl;
	}
	namespace IconCompat {
		type Api23Impl = import("ns:native/android/androidx.core.graphics.drawable").IconCompat.Api23Impl;
		type Api26Impl = import("ns:native/android/androidx.core.graphics.drawable").IconCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.graphics.drawable").IconCompat.Api28Impl;
		type Api30Impl = import("ns:native/android/androidx.core.graphics.drawable").IconCompat.Api30Impl;
		type IconType = import("ns:native/android/androidx.core.graphics.drawable").IconCompat.IconType;
	}
}

declare namespace androidx.core.hardware.display {
	const DisplayManagerCompat: typeof import("ns:native/android/androidx.core.hardware.display").DisplayManagerCompat;
	type DisplayManagerCompat = import("ns:native/android/androidx.core.hardware.display").DisplayManagerCompat;
}

declare namespace androidx.core.hardware.fingerprint {
	const FingerprintManagerCompat: typeof import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat;
	type FingerprintManagerCompat = import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat;
	namespace FingerprintManagerCompat {
		type Api23Impl = import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat.Api23Impl;
		type AuthenticationCallback = import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat.AuthenticationCallback;
		type AuthenticationResult = import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat.AuthenticationResult;
		type CryptoObject = import("ns:native/android/androidx.core.hardware.fingerprint").FingerprintManagerCompat.CryptoObject;
	}
}

declare namespace androidx.core.internal.view {
	const SupportMenu: typeof import("ns:native/android/androidx.core.internal.view").SupportMenu;
	type SupportMenu = import("ns:native/android/androidx.core.internal.view").SupportMenu;
	const SupportMenuItem: typeof import("ns:native/android/androidx.core.internal.view").SupportMenuItem;
	type SupportMenuItem = import("ns:native/android/androidx.core.internal.view").SupportMenuItem;
	const SupportSubMenu: typeof import("ns:native/android/androidx.core.internal.view").SupportSubMenu;
	type SupportSubMenu = import("ns:native/android/androidx.core.internal.view").SupportSubMenu;
}

declare namespace androidx.core.location {
	const GnssStatusCompat: typeof import("ns:native/android/androidx.core.location").GnssStatusCompat;
	type GnssStatusCompat = import("ns:native/android/androidx.core.location").GnssStatusCompat;
	const GnssStatusWrapper: typeof import("ns:native/android/androidx.core.location").GnssStatusWrapper;
	type GnssStatusWrapper = import("ns:native/android/androidx.core.location").GnssStatusWrapper;
	const GpsStatusWrapper: typeof import("ns:native/android/androidx.core.location").GpsStatusWrapper;
	type GpsStatusWrapper = import("ns:native/android/androidx.core.location").GpsStatusWrapper;
	const LocationCompat: typeof import("ns:native/android/androidx.core.location").LocationCompat;
	type LocationCompat = import("ns:native/android/androidx.core.location").LocationCompat;
	const LocationListenerCompat: typeof import("ns:native/android/androidx.core.location").LocationListenerCompat;
	type LocationListenerCompat = import("ns:native/android/androidx.core.location").LocationListenerCompat;
	const LocationManagerCompat: typeof import("ns:native/android/androidx.core.location").LocationManagerCompat;
	type LocationManagerCompat = import("ns:native/android/androidx.core.location").LocationManagerCompat;
	const LocationRequestCompat: typeof import("ns:native/android/androidx.core.location").LocationRequestCompat;
	type LocationRequestCompat = import("ns:native/android/androidx.core.location").LocationRequestCompat;
	namespace GnssStatusCompat {
		type Callback = import("ns:native/android/androidx.core.location").GnssStatusCompat.Callback;
		type ConstellationType = import("ns:native/android/androidx.core.location").GnssStatusCompat.ConstellationType;
	}
	namespace LocationManagerCompat {
		type Api19Impl = import("ns:native/android/androidx.core.location").LocationManagerCompat.Api19Impl;
		type Api24Impl = import("ns:native/android/androidx.core.location").LocationManagerCompat.Api24Impl;
	}
	namespace LocationRequestCompat {
		type Builder = import("ns:native/android/androidx.core.location").LocationRequestCompat.Builder;
		type Quality = import("ns:native/android/androidx.core.location").LocationRequestCompat.Quality;
	}
}

declare namespace androidx.core.math {
	const MathUtils: typeof import("ns:native/android/androidx.core.math").MathUtils;
	type MathUtils = import("ns:native/android/androidx.core.math").MathUtils;
}

declare namespace androidx.core.net {
	const ConnectivityManagerCompat: typeof import("ns:native/android/androidx.core.net").ConnectivityManagerCompat;
	type ConnectivityManagerCompat = import("ns:native/android/androidx.core.net").ConnectivityManagerCompat;
	const DatagramSocketWrapper: typeof import("ns:native/android/androidx.core.net").DatagramSocketWrapper;
	type DatagramSocketWrapper = import("ns:native/android/androidx.core.net").DatagramSocketWrapper;
	const MailTo: typeof import("ns:native/android/androidx.core.net").MailTo;
	type MailTo = import("ns:native/android/androidx.core.net").MailTo;
	const ParseException: typeof import("ns:native/android/androidx.core.net").ParseException;
	type ParseException = import("ns:native/android/androidx.core.net").ParseException;
	const TrafficStatsCompat: typeof import("ns:native/android/androidx.core.net").TrafficStatsCompat;
	type TrafficStatsCompat = import("ns:native/android/androidx.core.net").TrafficStatsCompat;
	const UriCompat: typeof import("ns:native/android/androidx.core.net").UriCompat;
	type UriCompat = import("ns:native/android/androidx.core.net").UriCompat;
	namespace ConnectivityManagerCompat {
		type Api24Impl = import("ns:native/android/androidx.core.net").ConnectivityManagerCompat.Api24Impl;
		type RestrictBackgroundStatus = import("ns:native/android/androidx.core.net").ConnectivityManagerCompat.RestrictBackgroundStatus;
	}
	namespace TrafficStatsCompat {
		type Api24Impl = import("ns:native/android/androidx.core.net").TrafficStatsCompat.Api24Impl;
	}
}

declare namespace androidx.core.os {
	const BuildCompat: typeof import("ns:native/android/androidx.core.os").BuildCompat;
	type BuildCompat = import("ns:native/android/androidx.core.os").BuildCompat;
	const BundleCompat: typeof import("ns:native/android/androidx.core.os").BundleCompat;
	type BundleCompat = import("ns:native/android/androidx.core.os").BundleCompat;
	const CancellationSignal: typeof import("ns:native/android/androidx.core.os").CancellationSignal;
	type CancellationSignal = import("ns:native/android/androidx.core.os").CancellationSignal;
	const ConfigurationCompat: typeof import("ns:native/android/androidx.core.os").ConfigurationCompat;
	type ConfigurationCompat = import("ns:native/android/androidx.core.os").ConfigurationCompat;
	const EnvironmentCompat: typeof import("ns:native/android/androidx.core.os").EnvironmentCompat;
	type EnvironmentCompat = import("ns:native/android/androidx.core.os").EnvironmentCompat;
	const ExecutorCompat: typeof import("ns:native/android/androidx.core.os").ExecutorCompat;
	type ExecutorCompat = import("ns:native/android/androidx.core.os").ExecutorCompat;
	const HandlerCompat: typeof import("ns:native/android/androidx.core.os").HandlerCompat;
	type HandlerCompat = import("ns:native/android/androidx.core.os").HandlerCompat;
	const LocaleListCompat: typeof import("ns:native/android/androidx.core.os").LocaleListCompat;
	type LocaleListCompat = import("ns:native/android/androidx.core.os").LocaleListCompat;
	const LocaleListCompatWrapper: typeof import("ns:native/android/androidx.core.os").LocaleListCompatWrapper;
	type LocaleListCompatWrapper = import("ns:native/android/androidx.core.os").LocaleListCompatWrapper;
	const LocaleListInterface: typeof import("ns:native/android/androidx.core.os").LocaleListInterface;
	type LocaleListInterface = import("ns:native/android/androidx.core.os").LocaleListInterface;
	const LocaleListPlatformWrapper: typeof import("ns:native/android/androidx.core.os").LocaleListPlatformWrapper;
	type LocaleListPlatformWrapper = import("ns:native/android/androidx.core.os").LocaleListPlatformWrapper;
	const MessageCompat: typeof import("ns:native/android/androidx.core.os").MessageCompat;
	type MessageCompat = import("ns:native/android/androidx.core.os").MessageCompat;
	const OperationCanceledException: typeof import("ns:native/android/androidx.core.os").OperationCanceledException;
	type OperationCanceledException = import("ns:native/android/androidx.core.os").OperationCanceledException;
	const ParcelCompat: typeof import("ns:native/android/androidx.core.os").ParcelCompat;
	type ParcelCompat = import("ns:native/android/androidx.core.os").ParcelCompat;
	const ParcelableCompat: typeof import("ns:native/android/androidx.core.os").ParcelableCompat;
	type ParcelableCompat = import("ns:native/android/androidx.core.os").ParcelableCompat;
	const ParcelableCompatCreatorCallbacks: typeof import("ns:native/android/androidx.core.os").ParcelableCompatCreatorCallbacks;
	type ParcelableCompatCreatorCallbacks<T = any> = import("ns:native/android/androidx.core.os").ParcelableCompatCreatorCallbacks<T>;
	const ProcessCompat: typeof import("ns:native/android/androidx.core.os").ProcessCompat;
	type ProcessCompat = import("ns:native/android/androidx.core.os").ProcessCompat;
	const TraceCompat: typeof import("ns:native/android/androidx.core.os").TraceCompat;
	type TraceCompat = import("ns:native/android/androidx.core.os").TraceCompat;
	const UserHandleCompat: typeof import("ns:native/android/androidx.core.os").UserHandleCompat;
	type UserHandleCompat = import("ns:native/android/androidx.core.os").UserHandleCompat;
	const UserManagerCompat: typeof import("ns:native/android/androidx.core.os").UserManagerCompat;
	type UserManagerCompat = import("ns:native/android/androidx.core.os").UserManagerCompat;
	namespace BuildCompat {
		type PrereleaseSdkCheck = import("ns:native/android/androidx.core.os").BuildCompat.PrereleaseSdkCheck;
	}
	namespace BundleCompat {
		type Api33Impl = import("ns:native/android/androidx.core.os").BundleCompat.Api33Impl;
	}
	namespace CancellationSignal {
		type OnCancelListener = import("ns:native/android/androidx.core.os").CancellationSignal.OnCancelListener;
	}
	namespace ConfigurationCompat {
		type Api24Impl = import("ns:native/android/androidx.core.os").ConfigurationCompat.Api24Impl;
	}
	namespace EnvironmentCompat {
		type Api21Impl = import("ns:native/android/androidx.core.os").EnvironmentCompat.Api21Impl;
	}
	namespace LocaleListCompat {
		type Api21Impl = import("ns:native/android/androidx.core.os").LocaleListCompat.Api21Impl;
		type Api24Impl = import("ns:native/android/androidx.core.os").LocaleListCompat.Api24Impl;
	}
	namespace MessageCompat {
		type Api22Impl = import("ns:native/android/androidx.core.os").MessageCompat.Api22Impl;
	}
	namespace ParcelCompat {
		type Api29Impl = import("ns:native/android/androidx.core.os").ParcelCompat.Api29Impl;
		type Api30Impl = import("ns:native/android/androidx.core.os").ParcelCompat.Api30Impl;
		type Api33Impl = import("ns:native/android/androidx.core.os").ParcelCompat.Api33Impl;
	}
	namespace ParcelableCompat {
		type ParcelableCompatCreatorHoneycombMR2<T = any> = import("ns:native/android/androidx.core.os").ParcelableCompat.ParcelableCompatCreatorHoneycombMR2<T>;
	}
	namespace ProcessCompat {
		type Api19Impl = import("ns:native/android/androidx.core.os").ProcessCompat.Api19Impl;
		type Api24Impl = import("ns:native/android/androidx.core.os").ProcessCompat.Api24Impl;
	}
	namespace TraceCompat {
		type Api29Impl = import("ns:native/android/androidx.core.os").TraceCompat.Api29Impl;
	}
	namespace UserManagerCompat {
		type Api24Impl = import("ns:native/android/androidx.core.os").UserManagerCompat.Api24Impl;
	}
}

declare namespace androidx.core.provider {
	const CallbackWithHandler: typeof import("ns:native/android/androidx.core.provider").CallbackWithHandler;
	type CallbackWithHandler = import("ns:native/android/androidx.core.provider").CallbackWithHandler;
	const CalleeHandler: typeof import("ns:native/android/androidx.core.provider").CalleeHandler;
	type CalleeHandler = import("ns:native/android/androidx.core.provider").CalleeHandler;
	const DocumentsContractCompat: typeof import("ns:native/android/androidx.core.provider").DocumentsContractCompat;
	type DocumentsContractCompat = import("ns:native/android/androidx.core.provider").DocumentsContractCompat;
	const FontProvider: typeof import("ns:native/android/androidx.core.provider").FontProvider;
	type FontProvider = import("ns:native/android/androidx.core.provider").FontProvider;
	const FontRequest: typeof import("ns:native/android/androidx.core.provider").FontRequest;
	type FontRequest = import("ns:native/android/androidx.core.provider").FontRequest;
	const FontRequestWorker: typeof import("ns:native/android/androidx.core.provider").FontRequestWorker;
	type FontRequestWorker = import("ns:native/android/androidx.core.provider").FontRequestWorker;
	const FontsContractCompat: typeof import("ns:native/android/androidx.core.provider").FontsContractCompat;
	type FontsContractCompat = import("ns:native/android/androidx.core.provider").FontsContractCompat;
	const RequestExecutor: typeof import("ns:native/android/androidx.core.provider").RequestExecutor;
	type RequestExecutor = import("ns:native/android/androidx.core.provider").RequestExecutor;
	const SelfDestructiveThread: typeof import("ns:native/android/androidx.core.provider").SelfDestructiveThread;
	type SelfDestructiveThread = import("ns:native/android/androidx.core.provider").SelfDestructiveThread;
	namespace DocumentsContractCompat {
		type DocumentCompat = import("ns:native/android/androidx.core.provider").DocumentsContractCompat.DocumentCompat;
	}
	namespace FontsContractCompat {
		type Columns = import("ns:native/android/androidx.core.provider").FontsContractCompat.Columns;
		type FontFamilyResult = import("ns:native/android/androidx.core.provider").FontsContractCompat.FontFamilyResult;
		type FontInfo = import("ns:native/android/androidx.core.provider").FontsContractCompat.FontInfo;
		type FontRequestCallback = import("ns:native/android/androidx.core.provider").FontsContractCompat.FontRequestCallback;
		namespace FontRequestCallback {
			type FontRequestFailReason = import("ns:native/android/androidx.core.provider").FontsContractCompat.FontRequestCallback.FontRequestFailReason;
		}
	}
	namespace SelfDestructiveThread {
		type ReplyCallback<T = any> = import("ns:native/android/androidx.core.provider").SelfDestructiveThread.ReplyCallback<T>;
	}
}

declare namespace androidx.core.service.quicksettings {
	const PendingIntentActivityWrapper: typeof import("ns:native/android/androidx.core.service.quicksettings").PendingIntentActivityWrapper;
	type PendingIntentActivityWrapper = import("ns:native/android/androidx.core.service.quicksettings").PendingIntentActivityWrapper;
	const TileServiceCompat: typeof import("ns:native/android/androidx.core.service.quicksettings").TileServiceCompat;
	type TileServiceCompat = import("ns:native/android/androidx.core.service.quicksettings").TileServiceCompat;
	namespace TileServiceCompat {
		type TileServiceWrapper = import("ns:native/android/androidx.core.service.quicksettings").TileServiceCompat.TileServiceWrapper;
	}
}

declare namespace androidx.core.telephony {
	const SubscriptionManagerCompat: typeof import("ns:native/android/androidx.core.telephony").SubscriptionManagerCompat;
	type SubscriptionManagerCompat = import("ns:native/android/androidx.core.telephony").SubscriptionManagerCompat;
	const TelephonyManagerCompat: typeof import("ns:native/android/androidx.core.telephony").TelephonyManagerCompat;
	type TelephonyManagerCompat = import("ns:native/android/androidx.core.telephony").TelephonyManagerCompat;
}

declare namespace androidx.core.telephony.mbms {
	const MbmsHelper: typeof import("ns:native/android/androidx.core.telephony.mbms").MbmsHelper;
	type MbmsHelper = import("ns:native/android/androidx.core.telephony.mbms").MbmsHelper;
	namespace MbmsHelper {
		type Api28Impl = import("ns:native/android/androidx.core.telephony.mbms").MbmsHelper.Api28Impl;
	}
}

declare namespace androidx.core.text {
	const BidiFormatter: typeof import("ns:native/android/androidx.core.text").BidiFormatter;
	type BidiFormatter = import("ns:native/android/androidx.core.text").BidiFormatter;
	const HtmlCompat: typeof import("ns:native/android/androidx.core.text").HtmlCompat;
	type HtmlCompat = import("ns:native/android/androidx.core.text").HtmlCompat;
	const ICUCompat: typeof import("ns:native/android/androidx.core.text").ICUCompat;
	type ICUCompat = import("ns:native/android/androidx.core.text").ICUCompat;
	const PrecomputedTextCompat: typeof import("ns:native/android/androidx.core.text").PrecomputedTextCompat;
	type PrecomputedTextCompat = import("ns:native/android/androidx.core.text").PrecomputedTextCompat;
	const TextDirectionHeuristicCompat: typeof import("ns:native/android/androidx.core.text").TextDirectionHeuristicCompat;
	type TextDirectionHeuristicCompat = import("ns:native/android/androidx.core.text").TextDirectionHeuristicCompat;
	const TextDirectionHeuristicsCompat: typeof import("ns:native/android/androidx.core.text").TextDirectionHeuristicsCompat;
	type TextDirectionHeuristicsCompat = import("ns:native/android/androidx.core.text").TextDirectionHeuristicsCompat;
	const TextUtilsCompat: typeof import("ns:native/android/androidx.core.text").TextUtilsCompat;
	type TextUtilsCompat = import("ns:native/android/androidx.core.text").TextUtilsCompat;
	namespace BidiFormatter {
		type Builder = import("ns:native/android/androidx.core.text").BidiFormatter.Builder;
	}
	namespace HtmlCompat {
		type Api24Impl = import("ns:native/android/androidx.core.text").HtmlCompat.Api24Impl;
	}
	namespace ICUCompat {
		type Api21Impl = import("ns:native/android/androidx.core.text").ICUCompat.Api21Impl;
		type Api24Impl = import("ns:native/android/androidx.core.text").ICUCompat.Api24Impl;
	}
	namespace PrecomputedTextCompat {
		type Api28Impl = import("ns:native/android/androidx.core.text").PrecomputedTextCompat.Api28Impl;
		type Params = import("ns:native/android/androidx.core.text").PrecomputedTextCompat.Params;
		namespace Params {
			type Builder = import("ns:native/android/androidx.core.text").PrecomputedTextCompat.Params.Builder;
		}
	}
}

declare namespace androidx.core.text.method {
	const LinkMovementMethodCompat: typeof import("ns:native/android/androidx.core.text.method").LinkMovementMethodCompat;
	type LinkMovementMethodCompat = import("ns:native/android/androidx.core.text.method").LinkMovementMethodCompat;
}

declare namespace androidx.core.text.util {
	const FindAddress: typeof import("ns:native/android/androidx.core.text.util").FindAddress;
	type FindAddress = import("ns:native/android/androidx.core.text.util").FindAddress;
	const LinkifyCompat: typeof import("ns:native/android/androidx.core.text.util").LinkifyCompat;
	type LinkifyCompat = import("ns:native/android/androidx.core.text.util").LinkifyCompat;
	const LocalePreferences: typeof import("ns:native/android/androidx.core.text.util").LocalePreferences;
	type LocalePreferences = import("ns:native/android/androidx.core.text.util").LocalePreferences;
	namespace LinkifyCompat {
		type Api24Impl = import("ns:native/android/androidx.core.text.util").LinkifyCompat.Api24Impl;
		type LinkifyMask = import("ns:native/android/androidx.core.text.util").LinkifyCompat.LinkifyMask;
	}
	namespace LocalePreferences {
		type CalendarType = import("ns:native/android/androidx.core.text.util").LocalePreferences.CalendarType;
		type FirstDayOfWeek = import("ns:native/android/androidx.core.text.util").LocalePreferences.FirstDayOfWeek;
		type HourCycle = import("ns:native/android/androidx.core.text.util").LocalePreferences.HourCycle;
		type TemperatureUnit = import("ns:native/android/androidx.core.text.util").LocalePreferences.TemperatureUnit;
		namespace CalendarType {
			type CalendarTypes = import("ns:native/android/androidx.core.text.util").LocalePreferences.CalendarType.CalendarTypes;
		}
		namespace FirstDayOfWeek {
			type Days = import("ns:native/android/androidx.core.text.util").LocalePreferences.FirstDayOfWeek.Days;
		}
		namespace HourCycle {
			type HourCycleTypes = import("ns:native/android/androidx.core.text.util").LocalePreferences.HourCycle.HourCycleTypes;
		}
		namespace TemperatureUnit {
			type TemperatureUnits = import("ns:native/android/androidx.core.text.util").LocalePreferences.TemperatureUnit.TemperatureUnits;
		}
	}
}

declare namespace androidx.core.util {
	const AtomicFile: typeof import("ns:native/android/androidx.core.util").AtomicFile;
	type AtomicFile = import("ns:native/android/androidx.core.util").AtomicFile;
	const Consumer: typeof import("ns:native/android/androidx.core.util").Consumer;
	type Consumer<T = any> = import("ns:native/android/androidx.core.util").Consumer<T>;
	const DebugUtils: typeof import("ns:native/android/androidx.core.util").DebugUtils;
	type DebugUtils = import("ns:native/android/androidx.core.util").DebugUtils;
	const Function: typeof import("ns:native/android/androidx.core.util").Function;
	type Function<T = any, R = any> = import("ns:native/android/androidx.core.util").Function<T, R>;
	const LogWriter: typeof import("ns:native/android/androidx.core.util").LogWriter;
	type LogWriter = import("ns:native/android/androidx.core.util").LogWriter;
	const ObjectsCompat: typeof import("ns:native/android/androidx.core.util").ObjectsCompat;
	type ObjectsCompat = import("ns:native/android/androidx.core.util").ObjectsCompat;
	const Pair: typeof import("ns:native/android/androidx.core.util").Pair;
	type Pair<F = any, S = any> = import("ns:native/android/androidx.core.util").Pair<F, S>;
	const PatternsCompat: typeof import("ns:native/android/androidx.core.util").PatternsCompat;
	type PatternsCompat = import("ns:native/android/androidx.core.util").PatternsCompat;
	const Pools: typeof import("ns:native/android/androidx.core.util").Pools;
	type Pools = import("ns:native/android/androidx.core.util").Pools;
	const Preconditions: typeof import("ns:native/android/androidx.core.util").Preconditions;
	type Preconditions = import("ns:native/android/androidx.core.util").Preconditions;
	const Predicate: typeof import("ns:native/android/androidx.core.util").Predicate;
	type Predicate<T = any> = import("ns:native/android/androidx.core.util").Predicate<T>;
	const SizeFCompat: typeof import("ns:native/android/androidx.core.util").SizeFCompat;
	type SizeFCompat = import("ns:native/android/androidx.core.util").SizeFCompat;
	const Supplier: typeof import("ns:native/android/androidx.core.util").Supplier;
	type Supplier<T = any> = import("ns:native/android/androidx.core.util").Supplier<T>;
	const TimeUtils: typeof import("ns:native/android/androidx.core.util").TimeUtils;
	type TimeUtils = import("ns:native/android/androidx.core.util").TimeUtils;
	const TypedValueCompat: typeof import("ns:native/android/androidx.core.util").TypedValueCompat;
	type TypedValueCompat = import("ns:native/android/androidx.core.util").TypedValueCompat;
	namespace Pools {
		type Pool<T = any> = import("ns:native/android/androidx.core.util").Pools.Pool<T>;
		type SimplePool<T = any> = import("ns:native/android/androidx.core.util").Pools.SimplePool<T>;
		type SynchronizedPool<T = any> = import("ns:native/android/androidx.core.util").Pools.SynchronizedPool<T>;
	}
	namespace TypedValueCompat {
		type ComplexDimensionUnit = import("ns:native/android/androidx.core.util").TypedValueCompat.ComplexDimensionUnit;
	}
}

declare namespace androidx.core.view {
	const AccessibilityDelegateCompat: typeof import("ns:native/android/androidx.core.view").AccessibilityDelegateCompat;
	type AccessibilityDelegateCompat = import("ns:native/android/androidx.core.view").AccessibilityDelegateCompat;
	const ActionProvider: typeof import("ns:native/android/androidx.core.view").ActionProvider;
	type ActionProvider = import("ns:native/android/androidx.core.view").ActionProvider;
	const ContentInfoCompat: typeof import("ns:native/android/androidx.core.view").ContentInfoCompat;
	type ContentInfoCompat = import("ns:native/android/androidx.core.view").ContentInfoCompat;
	const DifferentialMotionFlingController: typeof import("ns:native/android/androidx.core.view").DifferentialMotionFlingController;
	type DifferentialMotionFlingController = import("ns:native/android/androidx.core.view").DifferentialMotionFlingController;
	const DifferentialMotionFlingTarget: typeof import("ns:native/android/androidx.core.view").DifferentialMotionFlingTarget;
	type DifferentialMotionFlingTarget = import("ns:native/android/androidx.core.view").DifferentialMotionFlingTarget;
	const DisplayCompat: typeof import("ns:native/android/androidx.core.view").DisplayCompat;
	type DisplayCompat = import("ns:native/android/androidx.core.view").DisplayCompat;
	const DisplayCutoutCompat: typeof import("ns:native/android/androidx.core.view").DisplayCutoutCompat;
	type DisplayCutoutCompat = import("ns:native/android/androidx.core.view").DisplayCutoutCompat;
	const DragAndDropPermissionsCompat: typeof import("ns:native/android/androidx.core.view").DragAndDropPermissionsCompat;
	type DragAndDropPermissionsCompat = import("ns:native/android/androidx.core.view").DragAndDropPermissionsCompat;
	const DragStartHelper: typeof import("ns:native/android/androidx.core.view").DragStartHelper;
	type DragStartHelper = import("ns:native/android/androidx.core.view").DragStartHelper;
	const GestureDetectorCompat: typeof import("ns:native/android/androidx.core.view").GestureDetectorCompat;
	type GestureDetectorCompat = import("ns:native/android/androidx.core.view").GestureDetectorCompat;
	const GravityCompat: typeof import("ns:native/android/androidx.core.view").GravityCompat;
	type GravityCompat = import("ns:native/android/androidx.core.view").GravityCompat;
	const HapticFeedbackConstantsCompat: typeof import("ns:native/android/androidx.core.view").HapticFeedbackConstantsCompat;
	type HapticFeedbackConstantsCompat = import("ns:native/android/androidx.core.view").HapticFeedbackConstantsCompat;
	const InputDeviceCompat: typeof import("ns:native/android/androidx.core.view").InputDeviceCompat;
	type InputDeviceCompat = import("ns:native/android/androidx.core.view").InputDeviceCompat;
	const KeyEventDispatcher: typeof import("ns:native/android/androidx.core.view").KeyEventDispatcher;
	type KeyEventDispatcher = import("ns:native/android/androidx.core.view").KeyEventDispatcher;
	const LayoutInflaterCompat: typeof import("ns:native/android/androidx.core.view").LayoutInflaterCompat;
	type LayoutInflaterCompat = import("ns:native/android/androidx.core.view").LayoutInflaterCompat;
	const LayoutInflaterFactory: typeof import("ns:native/android/androidx.core.view").LayoutInflaterFactory;
	type LayoutInflaterFactory = import("ns:native/android/androidx.core.view").LayoutInflaterFactory;
	const MarginLayoutParamsCompat: typeof import("ns:native/android/androidx.core.view").MarginLayoutParamsCompat;
	type MarginLayoutParamsCompat = import("ns:native/android/androidx.core.view").MarginLayoutParamsCompat;
	const MenuCompat: typeof import("ns:native/android/androidx.core.view").MenuCompat;
	type MenuCompat = import("ns:native/android/androidx.core.view").MenuCompat;
	const MenuHost: typeof import("ns:native/android/androidx.core.view").MenuHost;
	type MenuHost = import("ns:native/android/androidx.core.view").MenuHost;
	const MenuHostHelper: typeof import("ns:native/android/androidx.core.view").MenuHostHelper;
	type MenuHostHelper = import("ns:native/android/androidx.core.view").MenuHostHelper;
	const MenuItemCompat: typeof import("ns:native/android/androidx.core.view").MenuItemCompat;
	type MenuItemCompat = import("ns:native/android/androidx.core.view").MenuItemCompat;
	const MenuProvider: typeof import("ns:native/android/androidx.core.view").MenuProvider;
	type MenuProvider = import("ns:native/android/androidx.core.view").MenuProvider;
	const MotionEventCompat: typeof import("ns:native/android/androidx.core.view").MotionEventCompat;
	type MotionEventCompat = import("ns:native/android/androidx.core.view").MotionEventCompat;
	const NestedScrollingChild: typeof import("ns:native/android/androidx.core.view").NestedScrollingChild;
	type NestedScrollingChild = import("ns:native/android/androidx.core.view").NestedScrollingChild;
	const NestedScrollingChild2: typeof import("ns:native/android/androidx.core.view").NestedScrollingChild2;
	type NestedScrollingChild2 = import("ns:native/android/androidx.core.view").NestedScrollingChild2;
	const NestedScrollingChild3: typeof import("ns:native/android/androidx.core.view").NestedScrollingChild3;
	type NestedScrollingChild3 = import("ns:native/android/androidx.core.view").NestedScrollingChild3;
	const NestedScrollingChildHelper: typeof import("ns:native/android/androidx.core.view").NestedScrollingChildHelper;
	type NestedScrollingChildHelper = import("ns:native/android/androidx.core.view").NestedScrollingChildHelper;
	const NestedScrollingParent: typeof import("ns:native/android/androidx.core.view").NestedScrollingParent;
	type NestedScrollingParent = import("ns:native/android/androidx.core.view").NestedScrollingParent;
	const NestedScrollingParent2: typeof import("ns:native/android/androidx.core.view").NestedScrollingParent2;
	type NestedScrollingParent2 = import("ns:native/android/androidx.core.view").NestedScrollingParent2;
	const NestedScrollingParent3: typeof import("ns:native/android/androidx.core.view").NestedScrollingParent3;
	type NestedScrollingParent3 = import("ns:native/android/androidx.core.view").NestedScrollingParent3;
	const NestedScrollingParentHelper: typeof import("ns:native/android/androidx.core.view").NestedScrollingParentHelper;
	type NestedScrollingParentHelper = import("ns:native/android/androidx.core.view").NestedScrollingParentHelper;
	const OnApplyWindowInsetsListener: typeof import("ns:native/android/androidx.core.view").OnApplyWindowInsetsListener;
	type OnApplyWindowInsetsListener = import("ns:native/android/androidx.core.view").OnApplyWindowInsetsListener;
	const OnReceiveContentListener: typeof import("ns:native/android/androidx.core.view").OnReceiveContentListener;
	type OnReceiveContentListener = import("ns:native/android/androidx.core.view").OnReceiveContentListener;
	const OnReceiveContentViewBehavior: typeof import("ns:native/android/androidx.core.view").OnReceiveContentViewBehavior;
	type OnReceiveContentViewBehavior = import("ns:native/android/androidx.core.view").OnReceiveContentViewBehavior;
	const OneShotPreDrawListener: typeof import("ns:native/android/androidx.core.view").OneShotPreDrawListener;
	type OneShotPreDrawListener = import("ns:native/android/androidx.core.view").OneShotPreDrawListener;
	const PointerIconCompat: typeof import("ns:native/android/androidx.core.view").PointerIconCompat;
	type PointerIconCompat = import("ns:native/android/androidx.core.view").PointerIconCompat;
	const ScaleGestureDetectorCompat: typeof import("ns:native/android/androidx.core.view").ScaleGestureDetectorCompat;
	type ScaleGestureDetectorCompat = import("ns:native/android/androidx.core.view").ScaleGestureDetectorCompat;
	const ScrollingView: typeof import("ns:native/android/androidx.core.view").ScrollingView;
	type ScrollingView = import("ns:native/android/androidx.core.view").ScrollingView;
	const SoftwareKeyboardControllerCompat: typeof import("ns:native/android/androidx.core.view").SoftwareKeyboardControllerCompat;
	type SoftwareKeyboardControllerCompat = import("ns:native/android/androidx.core.view").SoftwareKeyboardControllerCompat;
	const TintableBackgroundView: typeof import("ns:native/android/androidx.core.view").TintableBackgroundView;
	type TintableBackgroundView = import("ns:native/android/androidx.core.view").TintableBackgroundView;
	const VelocityTrackerCompat: typeof import("ns:native/android/androidx.core.view").VelocityTrackerCompat;
	type VelocityTrackerCompat = import("ns:native/android/androidx.core.view").VelocityTrackerCompat;
	const VelocityTrackerFallback: typeof import("ns:native/android/androidx.core.view").VelocityTrackerFallback;
	type VelocityTrackerFallback = import("ns:native/android/androidx.core.view").VelocityTrackerFallback;
	const ViewCompat: typeof import("ns:native/android/androidx.core.view").ViewCompat;
	type ViewCompat = import("ns:native/android/androidx.core.view").ViewCompat;
	const ViewConfigurationCompat: typeof import("ns:native/android/androidx.core.view").ViewConfigurationCompat;
	type ViewConfigurationCompat = import("ns:native/android/androidx.core.view").ViewConfigurationCompat;
	const ViewGroupCompat: typeof import("ns:native/android/androidx.core.view").ViewGroupCompat;
	type ViewGroupCompat = import("ns:native/android/androidx.core.view").ViewGroupCompat;
	const ViewParentCompat: typeof import("ns:native/android/androidx.core.view").ViewParentCompat;
	type ViewParentCompat = import("ns:native/android/androidx.core.view").ViewParentCompat;
	const ViewPropertyAnimatorCompat: typeof import("ns:native/android/androidx.core.view").ViewPropertyAnimatorCompat;
	type ViewPropertyAnimatorCompat = import("ns:native/android/androidx.core.view").ViewPropertyAnimatorCompat;
	const ViewPropertyAnimatorListener: typeof import("ns:native/android/androidx.core.view").ViewPropertyAnimatorListener;
	type ViewPropertyAnimatorListener = import("ns:native/android/androidx.core.view").ViewPropertyAnimatorListener;
	const ViewPropertyAnimatorListenerAdapter: typeof import("ns:native/android/androidx.core.view").ViewPropertyAnimatorListenerAdapter;
	type ViewPropertyAnimatorListenerAdapter = import("ns:native/android/androidx.core.view").ViewPropertyAnimatorListenerAdapter;
	const ViewPropertyAnimatorUpdateListener: typeof import("ns:native/android/androidx.core.view").ViewPropertyAnimatorUpdateListener;
	type ViewPropertyAnimatorUpdateListener = import("ns:native/android/androidx.core.view").ViewPropertyAnimatorUpdateListener;
	const ViewStructureCompat: typeof import("ns:native/android/androidx.core.view").ViewStructureCompat;
	type ViewStructureCompat = import("ns:native/android/androidx.core.view").ViewStructureCompat;
	const WindowCompat: typeof import("ns:native/android/androidx.core.view").WindowCompat;
	type WindowCompat = import("ns:native/android/androidx.core.view").WindowCompat;
	const WindowInsetsAnimationCompat: typeof import("ns:native/android/androidx.core.view").WindowInsetsAnimationCompat;
	type WindowInsetsAnimationCompat = import("ns:native/android/androidx.core.view").WindowInsetsAnimationCompat;
	const WindowInsetsAnimationControlListenerCompat: typeof import("ns:native/android/androidx.core.view").WindowInsetsAnimationControlListenerCompat;
	type WindowInsetsAnimationControlListenerCompat = import("ns:native/android/androidx.core.view").WindowInsetsAnimationControlListenerCompat;
	const WindowInsetsAnimationControllerCompat: typeof import("ns:native/android/androidx.core.view").WindowInsetsAnimationControllerCompat;
	type WindowInsetsAnimationControllerCompat = import("ns:native/android/androidx.core.view").WindowInsetsAnimationControllerCompat;
	const WindowInsetsCompat: typeof import("ns:native/android/androidx.core.view").WindowInsetsCompat;
	type WindowInsetsCompat = import("ns:native/android/androidx.core.view").WindowInsetsCompat;
	const WindowInsetsControllerCompat: typeof import("ns:native/android/androidx.core.view").WindowInsetsControllerCompat;
	type WindowInsetsControllerCompat = import("ns:native/android/androidx.core.view").WindowInsetsControllerCompat;
	namespace AccessibilityDelegateCompat {
		type AccessibilityDelegateAdapter = import("ns:native/android/androidx.core.view").AccessibilityDelegateCompat.AccessibilityDelegateAdapter;
	}
	namespace ActionProvider {
		type SubUiVisibilityListener = import("ns:native/android/androidx.core.view").ActionProvider.SubUiVisibilityListener;
		type VisibilityListener = import("ns:native/android/androidx.core.view").ActionProvider.VisibilityListener;
	}
	namespace ContentInfoCompat {
		type Builder = import("ns:native/android/androidx.core.view").ContentInfoCompat.Builder;
		type Flags = import("ns:native/android/androidx.core.view").ContentInfoCompat.Flags;
		type Source = import("ns:native/android/androidx.core.view").ContentInfoCompat.Source;
	}
	namespace DifferentialMotionFlingController {
		type DifferentialVelocityProvider = import("ns:native/android/androidx.core.view").DifferentialMotionFlingController.DifferentialVelocityProvider;
		type FlingVelocityThresholdCalculator = import("ns:native/android/androidx.core.view").DifferentialMotionFlingController.FlingVelocityThresholdCalculator;
	}
	namespace DisplayCompat {
		type Api23Impl = import("ns:native/android/androidx.core.view").DisplayCompat.Api23Impl;
		type ModeCompat = import("ns:native/android/androidx.core.view").DisplayCompat.ModeCompat;
		namespace ModeCompat {
			type Api23Impl = import("ns:native/android/androidx.core.view").DisplayCompat.ModeCompat.Api23Impl;
		}
	}
	namespace DisplayCutoutCompat {
		type Api28Impl = import("ns:native/android/androidx.core.view").DisplayCutoutCompat.Api28Impl;
		type Api29Impl = import("ns:native/android/androidx.core.view").DisplayCutoutCompat.Api29Impl;
		type Api30Impl = import("ns:native/android/androidx.core.view").DisplayCutoutCompat.Api30Impl;
	}
	namespace DragAndDropPermissionsCompat {
		type Api24Impl = import("ns:native/android/androidx.core.view").DragAndDropPermissionsCompat.Api24Impl;
	}
	namespace DragStartHelper {
		type OnDragStartListener = import("ns:native/android/androidx.core.view").DragStartHelper.OnDragStartListener;
	}
	namespace HapticFeedbackConstantsCompat {
		type HapticFeedbackFlags = import("ns:native/android/androidx.core.view").HapticFeedbackConstantsCompat.HapticFeedbackFlags;
		type HapticFeedbackType = import("ns:native/android/androidx.core.view").HapticFeedbackConstantsCompat.HapticFeedbackType;
	}
	namespace KeyEventDispatcher {
		type Component = import("ns:native/android/androidx.core.view").KeyEventDispatcher.Component;
	}
	namespace LayoutInflaterCompat {
		type Factory2Wrapper = import("ns:native/android/androidx.core.view").LayoutInflaterCompat.Factory2Wrapper;
	}
	namespace MenuCompat {
		type Api28Impl = import("ns:native/android/androidx.core.view").MenuCompat.Api28Impl;
	}
	namespace MenuItemCompat {
		type Api26Impl = import("ns:native/android/androidx.core.view").MenuItemCompat.Api26Impl;
		type OnActionExpandListener = import("ns:native/android/androidx.core.view").MenuItemCompat.OnActionExpandListener;
	}
	namespace PointerIconCompat {
		type Api24Impl = import("ns:native/android/androidx.core.view").PointerIconCompat.Api24Impl;
	}
	namespace VelocityTrackerCompat {
		type VelocityTrackableMotionEventAxis = import("ns:native/android/androidx.core.view").VelocityTrackerCompat.VelocityTrackableMotionEventAxis;
	}
	namespace ViewCompat {
		type AccessibilityPaneVisibilityManager = import("ns:native/android/androidx.core.view").ViewCompat.AccessibilityPaneVisibilityManager;
		type AccessibilityViewProperty<T = any> = import("ns:native/android/androidx.core.view").ViewCompat.AccessibilityViewProperty<T>;
		type Api20Impl = import("ns:native/android/androidx.core.view").ViewCompat.Api20Impl;
		type Api24Impl = import("ns:native/android/androidx.core.view").ViewCompat.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.core.view").ViewCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.view").ViewCompat.Api28Impl;
		type FocusDirection = import("ns:native/android/androidx.core.view").ViewCompat.FocusDirection;
		type FocusRealDirection = import("ns:native/android/androidx.core.view").ViewCompat.FocusRealDirection;
		type FocusRelativeDirection = import("ns:native/android/androidx.core.view").ViewCompat.FocusRelativeDirection;
		type NestedScrollType = import("ns:native/android/androidx.core.view").ViewCompat.NestedScrollType;
		type OnUnhandledKeyEventListenerCompat = import("ns:native/android/androidx.core.view").ViewCompat.OnUnhandledKeyEventListenerCompat;
		type ScrollAxis = import("ns:native/android/androidx.core.view").ViewCompat.ScrollAxis;
		type ScrollIndicators = import("ns:native/android/androidx.core.view").ViewCompat.ScrollIndicators;
		type UnhandledKeyEventManager = import("ns:native/android/androidx.core.view").ViewCompat.UnhandledKeyEventManager;
	}
	namespace ViewConfigurationCompat {
		type Api26Impl = import("ns:native/android/androidx.core.view").ViewConfigurationCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.view").ViewConfigurationCompat.Api28Impl;
		type Api34Impl = import("ns:native/android/androidx.core.view").ViewConfigurationCompat.Api34Impl;
	}
	namespace ViewGroupCompat {
		type Api21Impl = import("ns:native/android/androidx.core.view").ViewGroupCompat.Api21Impl;
	}
	namespace ViewParentCompat {
		type Api21Impl = import("ns:native/android/androidx.core.view").ViewParentCompat.Api21Impl;
	}
	namespace ViewPropertyAnimatorCompat {
		type Api21Impl = import("ns:native/android/androidx.core.view").ViewPropertyAnimatorCompat.Api21Impl;
	}
	namespace WindowCompat {
		type Api16Impl = import("ns:native/android/androidx.core.view").WindowCompat.Api16Impl;
		type Api28Impl = import("ns:native/android/androidx.core.view").WindowCompat.Api28Impl;
		type Api30Impl = import("ns:native/android/androidx.core.view").WindowCompat.Api30Impl;
	}
	namespace WindowInsetsAnimationCompat {
		type BoundsCompat = import("ns:native/android/androidx.core.view").WindowInsetsAnimationCompat.BoundsCompat;
		type Callback = import("ns:native/android/androidx.core.view").WindowInsetsAnimationCompat.Callback;
		namespace Callback {
			type DispatchMode = import("ns:native/android/androidx.core.view").WindowInsetsAnimationCompat.Callback.DispatchMode;
		}
	}
	namespace WindowInsetsCompat {
		type Api21ReflectionHolder = import("ns:native/android/androidx.core.view").WindowInsetsCompat.Api21ReflectionHolder;
		type Builder = import("ns:native/android/androidx.core.view").WindowInsetsCompat.Builder;
		type Type = import("ns:native/android/androidx.core.view").WindowInsetsCompat.Type;
		namespace Type {
			type InsetsType = import("ns:native/android/androidx.core.view").WindowInsetsCompat.Type.InsetsType;
		}
	}
	namespace WindowInsetsControllerCompat {
		type OnControllableInsetsChangedListener = import("ns:native/android/androidx.core.view").WindowInsetsControllerCompat.OnControllableInsetsChangedListener;
	}
}

declare namespace androidx.core.view.accessibility {
	const AccessibilityClickableSpanCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityClickableSpanCompat;
	type AccessibilityClickableSpanCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityClickableSpanCompat;
	const AccessibilityEventCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityEventCompat;
	type AccessibilityEventCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityEventCompat;
	const AccessibilityManagerCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat;
	type AccessibilityManagerCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat;
	const AccessibilityNodeInfoCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat;
	type AccessibilityNodeInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat;
	const AccessibilityNodeProviderCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeProviderCompat;
	type AccessibilityNodeProviderCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeProviderCompat;
	const AccessibilityRecordCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityRecordCompat;
	type AccessibilityRecordCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityRecordCompat;
	const AccessibilityViewCommand: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand;
	type AccessibilityViewCommand = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand;
	const AccessibilityWindowInfoCompat: typeof import("ns:native/android/androidx.core.view.accessibility").AccessibilityWindowInfoCompat;
	type AccessibilityWindowInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityWindowInfoCompat;
	namespace AccessibilityEventCompat {
		type Api34Impl = import("ns:native/android/androidx.core.view.accessibility").AccessibilityEventCompat.Api34Impl;
		type ContentChangeType = import("ns:native/android/androidx.core.view.accessibility").AccessibilityEventCompat.ContentChangeType;
	}
	namespace AccessibilityManagerCompat {
		type AccessibilityStateChangeListener = import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat.AccessibilityStateChangeListener;
		type AccessibilityStateChangeListenerCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat.AccessibilityStateChangeListenerCompat;
		type Api34Impl = import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat.Api34Impl;
		type TouchExplorationStateChangeListener = import("ns:native/android/androidx.core.view.accessibility").AccessibilityManagerCompat.TouchExplorationStateChangeListener;
	}
	namespace AccessibilityNodeInfoCompat {
		type AccessibilityActionCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.AccessibilityActionCompat;
		type CollectionInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.CollectionInfoCompat;
		type CollectionItemInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.CollectionItemInfoCompat;
		type RangeInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.RangeInfoCompat;
		type TouchDelegateInfoCompat = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.TouchDelegateInfoCompat;
		namespace CollectionItemInfoCompat {
			type Builder = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeInfoCompat.CollectionItemInfoCompat.Builder;
		}
	}
	namespace AccessibilityNodeProviderCompat {
		type AccessibilityNodeProviderApi19 = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeProviderCompat.AccessibilityNodeProviderApi19;
		type AccessibilityNodeProviderApi26 = import("ns:native/android/androidx.core.view.accessibility").AccessibilityNodeProviderCompat.AccessibilityNodeProviderApi26;
	}
	namespace AccessibilityViewCommand {
		type CommandArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.CommandArguments;
		type MoveAtGranularityArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.MoveAtGranularityArguments;
		type MoveHtmlArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.MoveHtmlArguments;
		type MoveWindowArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.MoveWindowArguments;
		type ScrollToPositionArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.ScrollToPositionArguments;
		type SetProgressArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.SetProgressArguments;
		type SetSelectionArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.SetSelectionArguments;
		type SetTextArguments = import("ns:native/android/androidx.core.view.accessibility").AccessibilityViewCommand.SetTextArguments;
	}
}

declare namespace androidx.core.view.animation {
	const PathInterpolatorApi14: typeof import("ns:native/android/androidx.core.view.animation").PathInterpolatorApi14;
	type PathInterpolatorApi14 = import("ns:native/android/androidx.core.view.animation").PathInterpolatorApi14;
	const PathInterpolatorCompat: typeof import("ns:native/android/androidx.core.view.animation").PathInterpolatorCompat;
	type PathInterpolatorCompat = import("ns:native/android/androidx.core.view.animation").PathInterpolatorCompat;
	namespace PathInterpolatorCompat {
		type Api21Impl = import("ns:native/android/androidx.core.view.animation").PathInterpolatorCompat.Api21Impl;
	}
}

declare namespace androidx.core.view.autofill {
	const AutofillIdCompat: typeof import("ns:native/android/androidx.core.view.autofill").AutofillIdCompat;
	type AutofillIdCompat = import("ns:native/android/androidx.core.view.autofill").AutofillIdCompat;
}

declare namespace androidx.core.view.contentcapture {
	const ContentCaptureSessionCompat: typeof import("ns:native/android/androidx.core.view.contentcapture").ContentCaptureSessionCompat;
	type ContentCaptureSessionCompat = import("ns:native/android/androidx.core.view.contentcapture").ContentCaptureSessionCompat;
}

declare namespace androidx.core.view.inputmethod {
	const EditorInfoCompat: typeof import("ns:native/android/androidx.core.view.inputmethod").EditorInfoCompat;
	type EditorInfoCompat = import("ns:native/android/androidx.core.view.inputmethod").EditorInfoCompat;
	const InputConnectionCompat: typeof import("ns:native/android/androidx.core.view.inputmethod").InputConnectionCompat;
	type InputConnectionCompat = import("ns:native/android/androidx.core.view.inputmethod").InputConnectionCompat;
	const InputContentInfoCompat: typeof import("ns:native/android/androidx.core.view.inputmethod").InputContentInfoCompat;
	type InputContentInfoCompat = import("ns:native/android/androidx.core.view.inputmethod").InputContentInfoCompat;
	namespace InputConnectionCompat {
		type Api25Impl = import("ns:native/android/androidx.core.view.inputmethod").InputConnectionCompat.Api25Impl;
		type OnCommitContentListener = import("ns:native/android/androidx.core.view.inputmethod").InputConnectionCompat.OnCommitContentListener;
	}
}

declare namespace androidx.core.widget {
	const AutoScrollHelper: typeof import("ns:native/android/androidx.core.widget").AutoScrollHelper;
	type AutoScrollHelper = import("ns:native/android/androidx.core.widget").AutoScrollHelper;
	const AutoSizeableTextView: typeof import("ns:native/android/androidx.core.widget").AutoSizeableTextView;
	type AutoSizeableTextView = import("ns:native/android/androidx.core.widget").AutoSizeableTextView;
	const CheckedTextViewCompat: typeof import("ns:native/android/androidx.core.widget").CheckedTextViewCompat;
	type CheckedTextViewCompat = import("ns:native/android/androidx.core.widget").CheckedTextViewCompat;
	const CompoundButtonCompat: typeof import("ns:native/android/androidx.core.widget").CompoundButtonCompat;
	type CompoundButtonCompat = import("ns:native/android/androidx.core.widget").CompoundButtonCompat;
	const ContentLoadingProgressBar: typeof import("ns:native/android/androidx.core.widget").ContentLoadingProgressBar;
	type ContentLoadingProgressBar = import("ns:native/android/androidx.core.widget").ContentLoadingProgressBar;
	const EdgeEffectCompat: typeof import("ns:native/android/androidx.core.widget").EdgeEffectCompat;
	type EdgeEffectCompat = import("ns:native/android/androidx.core.widget").EdgeEffectCompat;
	const ImageViewCompat: typeof import("ns:native/android/androidx.core.widget").ImageViewCompat;
	type ImageViewCompat = import("ns:native/android/androidx.core.widget").ImageViewCompat;
	const ListPopupWindowCompat: typeof import("ns:native/android/androidx.core.widget").ListPopupWindowCompat;
	type ListPopupWindowCompat = import("ns:native/android/androidx.core.widget").ListPopupWindowCompat;
	const ListViewAutoScrollHelper: typeof import("ns:native/android/androidx.core.widget").ListViewAutoScrollHelper;
	type ListViewAutoScrollHelper = import("ns:native/android/androidx.core.widget").ListViewAutoScrollHelper;
	const ListViewCompat: typeof import("ns:native/android/androidx.core.widget").ListViewCompat;
	type ListViewCompat = import("ns:native/android/androidx.core.widget").ListViewCompat;
	const NestedScrollView: typeof import("ns:native/android/androidx.core.widget").NestedScrollView;
	type NestedScrollView = import("ns:native/android/androidx.core.widget").NestedScrollView;
	const PopupMenuCompat: typeof import("ns:native/android/androidx.core.widget").PopupMenuCompat;
	type PopupMenuCompat = import("ns:native/android/androidx.core.widget").PopupMenuCompat;
	const PopupWindowCompat: typeof import("ns:native/android/androidx.core.widget").PopupWindowCompat;
	type PopupWindowCompat = import("ns:native/android/androidx.core.widget").PopupWindowCompat;
	const ScrollerCompat: typeof import("ns:native/android/androidx.core.widget").ScrollerCompat;
	type ScrollerCompat = import("ns:native/android/androidx.core.widget").ScrollerCompat;
	const TextViewCompat: typeof import("ns:native/android/androidx.core.widget").TextViewCompat;
	type TextViewCompat = import("ns:native/android/androidx.core.widget").TextViewCompat;
	const TextViewOnReceiveContentListener: typeof import("ns:native/android/androidx.core.widget").TextViewOnReceiveContentListener;
	type TextViewOnReceiveContentListener = import("ns:native/android/androidx.core.widget").TextViewOnReceiveContentListener;
	const TintableCheckedTextView: typeof import("ns:native/android/androidx.core.widget").TintableCheckedTextView;
	type TintableCheckedTextView = import("ns:native/android/androidx.core.widget").TintableCheckedTextView;
	const TintableCompoundButton: typeof import("ns:native/android/androidx.core.widget").TintableCompoundButton;
	type TintableCompoundButton = import("ns:native/android/androidx.core.widget").TintableCompoundButton;
	const TintableCompoundDrawablesView: typeof import("ns:native/android/androidx.core.widget").TintableCompoundDrawablesView;
	type TintableCompoundDrawablesView = import("ns:native/android/androidx.core.widget").TintableCompoundDrawablesView;
	const TintableImageSourceView: typeof import("ns:native/android/androidx.core.widget").TintableImageSourceView;
	type TintableImageSourceView = import("ns:native/android/androidx.core.widget").TintableImageSourceView;
	namespace CompoundButtonCompat {
		type Api21Impl = import("ns:native/android/androidx.core.widget").CompoundButtonCompat.Api21Impl;
		type Api23Impl = import("ns:native/android/androidx.core.widget").CompoundButtonCompat.Api23Impl;
	}
	namespace EdgeEffectCompat {
		type Api21Impl = import("ns:native/android/androidx.core.widget").EdgeEffectCompat.Api21Impl;
	}
	namespace ImageViewCompat {
		type Api21Impl = import("ns:native/android/androidx.core.widget").ImageViewCompat.Api21Impl;
	}
	namespace NestedScrollView {
		type androidxcorewidgetNestedScrollViewAccessibilityDelegate = import("ns:native/android/androidx.core.widget").NestedScrollView.androidxcorewidgetNestedScrollViewAccessibilityDelegate;
		type AccessibilityDelegate = import("ns:native/android/androidx.core.widget").NestedScrollView.AccessibilityDelegate;
		type Api21Impl = import("ns:native/android/androidx.core.widget").NestedScrollView.Api21Impl;
		type DifferentialMotionFlingTargetImpl = import("ns:native/android/androidx.core.widget").NestedScrollView.DifferentialMotionFlingTargetImpl;
		type OnScrollChangeListener = import("ns:native/android/androidx.core.widget").NestedScrollView.OnScrollChangeListener;
		type SavedState = import("ns:native/android/androidx.core.widget").NestedScrollView.SavedState;
	}
	namespace PopupWindowCompat {
		type Api23Impl = import("ns:native/android/androidx.core.widget").PopupWindowCompat.Api23Impl;
	}
	namespace TextViewCompat {
		type Api23Impl = import("ns:native/android/androidx.core.widget").TextViewCompat.Api23Impl;
		type Api24Impl = import("ns:native/android/androidx.core.widget").TextViewCompat.Api24Impl;
		type Api26Impl = import("ns:native/android/androidx.core.widget").TextViewCompat.Api26Impl;
		type Api28Impl = import("ns:native/android/androidx.core.widget").TextViewCompat.Api28Impl;
		type Api34Impl = import("ns:native/android/androidx.core.widget").TextViewCompat.Api34Impl;
		type AutoSizeTextType = import("ns:native/android/androidx.core.widget").TextViewCompat.AutoSizeTextType;
	}
}

declare namespace androidx.cursoradapter.widget {
	const CursorAdapter: typeof import("ns:native/android/androidx.cursoradapter.widget").CursorAdapter;
	type CursorAdapter = import("ns:native/android/androidx.cursoradapter.widget").CursorAdapter;
	const CursorFilter: typeof import("ns:native/android/androidx.cursoradapter.widget").CursorFilter;
	type CursorFilter = import("ns:native/android/androidx.cursoradapter.widget").CursorFilter;
	const ResourceCursorAdapter: typeof import("ns:native/android/androidx.cursoradapter.widget").ResourceCursorAdapter;
	type ResourceCursorAdapter = import("ns:native/android/androidx.cursoradapter.widget").ResourceCursorAdapter;
	const SimpleCursorAdapter: typeof import("ns:native/android/androidx.cursoradapter.widget").SimpleCursorAdapter;
	type SimpleCursorAdapter = import("ns:native/android/androidx.cursoradapter.widget").SimpleCursorAdapter;
	namespace CursorAdapter {
		type ChangeObserver = import("ns:native/android/androidx.cursoradapter.widget").CursorAdapter.ChangeObserver;
	}
	namespace SimpleCursorAdapter {
		type CursorToStringConverter = import("ns:native/android/androidx.cursoradapter.widget").SimpleCursorAdapter.CursorToStringConverter;
		type ViewBinder = import("ns:native/android/androidx.cursoradapter.widget").SimpleCursorAdapter.ViewBinder;
	}
}

declare namespace androidx.customview.view {
	const AbsSavedState: typeof import("ns:native/android/androidx.customview.view").AbsSavedState;
	type AbsSavedState = import("ns:native/android/androidx.customview.view").AbsSavedState;
}

declare namespace androidx.customview.widget {
	const ExploreByTouchHelper: typeof import("ns:native/android/androidx.customview.widget").ExploreByTouchHelper;
	type ExploreByTouchHelper = import("ns:native/android/androidx.customview.widget").ExploreByTouchHelper;
	const FocusStrategy: typeof import("ns:native/android/androidx.customview.widget").FocusStrategy;
	type FocusStrategy = import("ns:native/android/androidx.customview.widget").FocusStrategy;
	const Openable: typeof import("ns:native/android/androidx.customview.widget").Openable;
	type Openable = import("ns:native/android/androidx.customview.widget").Openable;
	const ViewDragHelper: typeof import("ns:native/android/androidx.customview.widget").ViewDragHelper;
	type ViewDragHelper = import("ns:native/android/androidx.customview.widget").ViewDragHelper;
	namespace ViewDragHelper {
		type Callback = import("ns:native/android/androidx.customview.widget").ViewDragHelper.Callback;
	}
}

declare namespace androidx.documentfile.provider {
	const DocumentFile: typeof import("ns:native/android/androidx.documentfile.provider").DocumentFile;
	type DocumentFile = import("ns:native/android/androidx.documentfile.provider").DocumentFile;
	const DocumentsContractApi19: typeof import("ns:native/android/androidx.documentfile.provider").DocumentsContractApi19;
	type DocumentsContractApi19 = import("ns:native/android/androidx.documentfile.provider").DocumentsContractApi19;
	const RawDocumentFile: typeof import("ns:native/android/androidx.documentfile.provider").RawDocumentFile;
	type RawDocumentFile = import("ns:native/android/androidx.documentfile.provider").RawDocumentFile;
	const SingleDocumentFile: typeof import("ns:native/android/androidx.documentfile.provider").SingleDocumentFile;
	type SingleDocumentFile = import("ns:native/android/androidx.documentfile.provider").SingleDocumentFile;
	const TreeDocumentFile: typeof import("ns:native/android/androidx.documentfile.provider").TreeDocumentFile;
	type TreeDocumentFile = import("ns:native/android/androidx.documentfile.provider").TreeDocumentFile;
}

declare namespace androidx.drawerlayout.widget {
	const DrawerLayout: typeof import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout;
	type DrawerLayout = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout;
	namespace DrawerLayout {
		type androidxdrawerlayoutwidgetDrawerLayoutAccessibilityDelegate = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.androidxdrawerlayoutwidgetDrawerLayoutAccessibilityDelegate;
		type AccessibilityDelegate = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.AccessibilityDelegate;
		type ChildAccessibilityDelegate = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.ChildAccessibilityDelegate;
		type DrawerListener = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.DrawerListener;
		type LayoutParams = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.LayoutParams;
		type SavedState = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.SavedState;
		type SimpleDrawerListener = import("ns:native/android/androidx.drawerlayout.widget").DrawerLayout.SimpleDrawerListener;
	}
}

declare namespace androidx.dynamicanimation.animation {
	const AnimationHandler: typeof import("ns:native/android/androidx.dynamicanimation.animation").AnimationHandler;
	type AnimationHandler = import("ns:native/android/androidx.dynamicanimation.animation").AnimationHandler;
	const DynamicAnimation: typeof import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation;
	type DynamicAnimation<T = any> = import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation<T>;
	const FlingAnimation: typeof import("ns:native/android/androidx.dynamicanimation.animation").FlingAnimation;
	type FlingAnimation = import("ns:native/android/androidx.dynamicanimation.animation").FlingAnimation;
	const FloatPropertyCompat: typeof import("ns:native/android/androidx.dynamicanimation.animation").FloatPropertyCompat;
	type FloatPropertyCompat<T = any> = import("ns:native/android/androidx.dynamicanimation.animation").FloatPropertyCompat<T>;
	const FloatValueHolder: typeof import("ns:native/android/androidx.dynamicanimation.animation").FloatValueHolder;
	type FloatValueHolder = import("ns:native/android/androidx.dynamicanimation.animation").FloatValueHolder;
	const Force: typeof import("ns:native/android/androidx.dynamicanimation.animation").Force;
	type Force = import("ns:native/android/androidx.dynamicanimation.animation").Force;
	const SpringAnimation: typeof import("ns:native/android/androidx.dynamicanimation.animation").SpringAnimation;
	type SpringAnimation = import("ns:native/android/androidx.dynamicanimation.animation").SpringAnimation;
	const SpringForce: typeof import("ns:native/android/androidx.dynamicanimation.animation").SpringForce;
	type SpringForce = import("ns:native/android/androidx.dynamicanimation.animation").SpringForce;
	namespace DynamicAnimation {
		type MassState = import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation.MassState;
		type OnAnimationEndListener = import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation.OnAnimationEndListener;
		type OnAnimationUpdateListener = import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation.OnAnimationUpdateListener;
		type ViewProperty = import("ns:native/android/androidx.dynamicanimation.animation").DynamicAnimation.ViewProperty;
	}
	namespace FlingAnimation {
		type DragForce = import("ns:native/android/androidx.dynamicanimation.animation").FlingAnimation.DragForce;
	}
}

declare namespace androidx.emoji2.text {
	const ConcurrencyHelpers: typeof import("ns:native/android/androidx.emoji2.text").ConcurrencyHelpers;
	type ConcurrencyHelpers = import("ns:native/android/androidx.emoji2.text").ConcurrencyHelpers;
	const DefaultEmojiCompatConfig: typeof import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig;
	type DefaultEmojiCompatConfig = import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig;
	const DefaultGlyphChecker: typeof import("ns:native/android/androidx.emoji2.text").DefaultGlyphChecker;
	type DefaultGlyphChecker = import("ns:native/android/androidx.emoji2.text").DefaultGlyphChecker;
	const EmojiCompat: typeof import("ns:native/android/androidx.emoji2.text").EmojiCompat;
	type EmojiCompat = import("ns:native/android/androidx.emoji2.text").EmojiCompat;
	const EmojiCompatInitializer: typeof import("ns:native/android/androidx.emoji2.text").EmojiCompatInitializer;
	type EmojiCompatInitializer = import("ns:native/android/androidx.emoji2.text").EmojiCompatInitializer;
	const EmojiDefaults: typeof import("ns:native/android/androidx.emoji2.text").EmojiDefaults;
	type EmojiDefaults = import("ns:native/android/androidx.emoji2.text").EmojiDefaults;
	const EmojiExclusions: typeof import("ns:native/android/androidx.emoji2.text").EmojiExclusions;
	type EmojiExclusions = import("ns:native/android/androidx.emoji2.text").EmojiExclusions;
	const EmojiProcessor: typeof import("ns:native/android/androidx.emoji2.text").EmojiProcessor;
	type EmojiProcessor = import("ns:native/android/androidx.emoji2.text").EmojiProcessor;
	const EmojiSpan: typeof import("ns:native/android/androidx.emoji2.text").EmojiSpan;
	type EmojiSpan = import("ns:native/android/androidx.emoji2.text").EmojiSpan;
	const FontRequestEmojiCompatConfig: typeof import("ns:native/android/androidx.emoji2.text").FontRequestEmojiCompatConfig;
	type FontRequestEmojiCompatConfig = import("ns:native/android/androidx.emoji2.text").FontRequestEmojiCompatConfig;
	const MetadataListReader: typeof import("ns:native/android/androidx.emoji2.text").MetadataListReader;
	type MetadataListReader = import("ns:native/android/androidx.emoji2.text").MetadataListReader;
	const MetadataRepo: typeof import("ns:native/android/androidx.emoji2.text").MetadataRepo;
	type MetadataRepo = import("ns:native/android/androidx.emoji2.text").MetadataRepo;
	const SpannableBuilder: typeof import("ns:native/android/androidx.emoji2.text").SpannableBuilder;
	type SpannableBuilder = import("ns:native/android/androidx.emoji2.text").SpannableBuilder;
	const TypefaceEmojiRasterizer: typeof import("ns:native/android/androidx.emoji2.text").TypefaceEmojiRasterizer;
	type TypefaceEmojiRasterizer = import("ns:native/android/androidx.emoji2.text").TypefaceEmojiRasterizer;
	const TypefaceEmojiSpan: typeof import("ns:native/android/androidx.emoji2.text").TypefaceEmojiSpan;
	type TypefaceEmojiSpan = import("ns:native/android/androidx.emoji2.text").TypefaceEmojiSpan;
	const UnprecomputeTextOnModificationSpannable: typeof import("ns:native/android/androidx.emoji2.text").UnprecomputeTextOnModificationSpannable;
	type UnprecomputeTextOnModificationSpannable = import("ns:native/android/androidx.emoji2.text").UnprecomputeTextOnModificationSpannable;
	namespace DefaultEmojiCompatConfig {
		type DefaultEmojiCompatConfigFactory = import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig.DefaultEmojiCompatConfigFactory;
		type DefaultEmojiCompatConfigHelper = import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig.DefaultEmojiCompatConfigHelper;
		type DefaultEmojiCompatConfigHelper_API19 = import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig.DefaultEmojiCompatConfigHelper_API19;
		type DefaultEmojiCompatConfigHelper_API28 = import("ns:native/android/androidx.emoji2.text").DefaultEmojiCompatConfig.DefaultEmojiCompatConfigHelper_API28;
	}
	namespace EmojiCompat {
		type CodepointSequenceMatchResult = import("ns:native/android/androidx.emoji2.text").EmojiCompat.CodepointSequenceMatchResult;
		type Config = import("ns:native/android/androidx.emoji2.text").EmojiCompat.Config;
		type DefaultSpanFactory = import("ns:native/android/androidx.emoji2.text").EmojiCompat.DefaultSpanFactory;
		type GlyphChecker = import("ns:native/android/androidx.emoji2.text").EmojiCompat.GlyphChecker;
		type InitCallback = import("ns:native/android/androidx.emoji2.text").EmojiCompat.InitCallback;
		type LoadStrategy = import("ns:native/android/androidx.emoji2.text").EmojiCompat.LoadStrategy;
		type MetadataRepoLoader = import("ns:native/android/androidx.emoji2.text").EmojiCompat.MetadataRepoLoader;
		type MetadataRepoLoaderCallback = import("ns:native/android/androidx.emoji2.text").EmojiCompat.MetadataRepoLoaderCallback;
		type ReplaceStrategy = import("ns:native/android/androidx.emoji2.text").EmojiCompat.ReplaceStrategy;
		type SpanFactory = import("ns:native/android/androidx.emoji2.text").EmojiCompat.SpanFactory;
	}
	namespace EmojiCompatInitializer {
		type BackgroundDefaultConfig = import("ns:native/android/androidx.emoji2.text").EmojiCompatInitializer.BackgroundDefaultConfig;
		type BackgroundDefaultLoader = import("ns:native/android/androidx.emoji2.text").EmojiCompatInitializer.BackgroundDefaultLoader;
		type LoadEmojiCompatRunnable = import("ns:native/android/androidx.emoji2.text").EmojiCompatInitializer.LoadEmojiCompatRunnable;
	}
	namespace FontRequestEmojiCompatConfig {
		type ExponentialBackoffRetryPolicy = import("ns:native/android/androidx.emoji2.text").FontRequestEmojiCompatConfig.ExponentialBackoffRetryPolicy;
		type FontProviderHelper = import("ns:native/android/androidx.emoji2.text").FontRequestEmojiCompatConfig.FontProviderHelper;
		type RetryPolicy = import("ns:native/android/androidx.emoji2.text").FontRequestEmojiCompatConfig.RetryPolicy;
	}
	namespace MetadataRepo {
		type Node = import("ns:native/android/androidx.emoji2.text").MetadataRepo.Node;
	}
	namespace TypefaceEmojiRasterizer {
		type HasGlyph = import("ns:native/android/androidx.emoji2.text").TypefaceEmojiRasterizer.HasGlyph;
	}
}

declare namespace androidx.emoji2.text.flatbuffer {
	const ArrayReadWriteBuf: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ArrayReadWriteBuf;
	type ArrayReadWriteBuf = import("ns:native/android/androidx.emoji2.text.flatbuffer").ArrayReadWriteBuf;
	const BaseVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").BaseVector;
	type BaseVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").BaseVector;
	const BooleanVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").BooleanVector;
	type BooleanVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").BooleanVector;
	const ByteBufferReadWriteBuf: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteBufferReadWriteBuf;
	type ByteBufferReadWriteBuf = import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteBufferReadWriteBuf;
	const ByteBufferUtil: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteBufferUtil;
	type ByteBufferUtil = import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteBufferUtil;
	const ByteVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteVector;
	type ByteVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").ByteVector;
	const Constants: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Constants;
	type Constants = import("ns:native/android/androidx.emoji2.text.flatbuffer").Constants;
	const DoubleVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").DoubleVector;
	type DoubleVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").DoubleVector;
	const FlatBufferBuilder: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").FlatBufferBuilder;
	type FlatBufferBuilder = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlatBufferBuilder;
	const FlexBuffers: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers;
	type FlexBuffers = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers;
	const FlexBuffersBuilder: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffersBuilder;
	type FlexBuffersBuilder = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffersBuilder;
	const FloatVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").FloatVector;
	type FloatVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").FloatVector;
	const IntVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").IntVector;
	type IntVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").IntVector;
	const LongVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").LongVector;
	type LongVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").LongVector;
	const MetadataItem: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataItem;
	type MetadataItem = import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataItem;
	const MetadataList: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataList;
	type MetadataList = import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataList;
	const ReadBuf: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ReadBuf;
	type ReadBuf = import("ns:native/android/androidx.emoji2.text.flatbuffer").ReadBuf;
	const ReadWriteBuf: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ReadWriteBuf;
	type ReadWriteBuf = import("ns:native/android/androidx.emoji2.text.flatbuffer").ReadWriteBuf;
	const ShortVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").ShortVector;
	type ShortVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").ShortVector;
	const StringVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").StringVector;
	type StringVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").StringVector;
	const Struct: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Struct;
	type Struct = import("ns:native/android/androidx.emoji2.text.flatbuffer").Struct;
	const Table: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Table;
	type Table = import("ns:native/android/androidx.emoji2.text.flatbuffer").Table;
	const UnionVector: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").UnionVector;
	type UnionVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").UnionVector;
	const Utf8: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8;
	type Utf8 = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8;
	const Utf8Old: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8Old;
	type Utf8Old = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8Old;
	const Utf8Safe: typeof import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8Safe;
	type Utf8Safe = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8Safe;
	namespace FlatBufferBuilder {
		type ByteBufferBackedInputStream = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlatBufferBuilder.ByteBufferBackedInputStream;
		type ByteBufferFactory = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlatBufferBuilder.ByteBufferFactory;
		type HeapByteBufferFactory = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlatBufferBuilder.HeapByteBufferFactory;
	}
	namespace FlexBuffers {
		type Blob = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Blob;
		type FlexBufferException = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.FlexBufferException;
		type Key = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Key;
		type KeyVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.KeyVector;
		type Map = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Map;
		type Object = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Object;
		type Reference = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Reference;
		type Sized = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Sized;
		type TypedVector = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.TypedVector;
		type Unsigned = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Unsigned;
		type Vector = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffers.Vector;
	}
	namespace FlexBuffersBuilder {
		type Value = import("ns:native/android/androidx.emoji2.text.flatbuffer").FlexBuffersBuilder.Value;
	}
	namespace MetadataItem {
		type Vector = import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataItem.Vector;
	}
	namespace MetadataList {
		type Vector = import("ns:native/android/androidx.emoji2.text.flatbuffer").MetadataList.Vector;
	}
	namespace Utf8 {
		type DecodeUtil = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8.DecodeUtil;
		type UnpairedSurrogateException = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8.UnpairedSurrogateException;
	}
	namespace Utf8Safe {
		type UnpairedSurrogateException = import("ns:native/android/androidx.emoji2.text.flatbuffer").Utf8Safe.UnpairedSurrogateException;
	}
}

declare namespace androidx.emoji2.viewsintegration {
	const EmojiEditTextHelper: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiEditTextHelper;
	type EmojiEditTextHelper = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiEditTextHelper;
	const EmojiEditableFactory: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiEditableFactory;
	type EmojiEditableFactory = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiEditableFactory;
	const EmojiInputConnection: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiInputConnection;
	type EmojiInputConnection = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiInputConnection;
	const EmojiInputFilter: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiInputFilter;
	type EmojiInputFilter = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiInputFilter;
	const EmojiKeyListener: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiKeyListener;
	type EmojiKeyListener = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiKeyListener;
	const EmojiTextViewHelper: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTextViewHelper;
	type EmojiTextViewHelper = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTextViewHelper;
	const EmojiTextWatcher: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTextWatcher;
	type EmojiTextWatcher = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTextWatcher;
	const EmojiTransformationMethod: typeof import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTransformationMethod;
	type EmojiTransformationMethod = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTransformationMethod;
	namespace EmojiEditTextHelper {
		type HelperInternal = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiEditTextHelper.HelperInternal;
	}
	namespace EmojiTextViewHelper {
		type HelperInternal = import("ns:native/android/androidx.emoji2.viewsintegration").EmojiTextViewHelper.HelperInternal;
	}
}

declare namespace androidx.exifinterface.media {
	const ExifInterface: typeof import("ns:native/android/androidx.exifinterface.media").ExifInterface;
	type ExifInterface = import("ns:native/android/androidx.exifinterface.media").ExifInterface;
	const ExifInterfaceUtils: typeof import("ns:native/android/androidx.exifinterface.media").ExifInterfaceUtils;
	type ExifInterfaceUtils = import("ns:native/android/androidx.exifinterface.media").ExifInterfaceUtils;
	namespace ExifInterface {
		type ExifStreamType = import("ns:native/android/androidx.exifinterface.media").ExifInterface.ExifStreamType;
		type ExifTag = import("ns:native/android/androidx.exifinterface.media").ExifInterface.ExifTag;
		type IfdType = import("ns:native/android/androidx.exifinterface.media").ExifInterface.IfdType;
	}
}

declare namespace androidx.fragment.app {
	const BackStackRecord: typeof import("ns:native/android/androidx.fragment.app").BackStackRecord;
	type BackStackRecord = import("ns:native/android/androidx.fragment.app").BackStackRecord;
	const BackStackRecordState: typeof import("ns:native/android/androidx.fragment.app").BackStackRecordState;
	type BackStackRecordState = import("ns:native/android/androidx.fragment.app").BackStackRecordState;
	const BackStackState: typeof import("ns:native/android/androidx.fragment.app").BackStackState;
	type BackStackState = import("ns:native/android/androidx.fragment.app").BackStackState;
	const DialogFragment: typeof import("ns:native/android/androidx.fragment.app").DialogFragment;
	type DialogFragment = import("ns:native/android/androidx.fragment.app").DialogFragment;
	const Fragment: typeof import("ns:native/android/androidx.fragment.app").Fragment;
	type Fragment = import("ns:native/android/androidx.fragment.app").Fragment;
	const FragmentActivity: typeof import("ns:native/android/androidx.fragment.app").FragmentActivity;
	type FragmentActivity = import("ns:native/android/androidx.fragment.app").FragmentActivity;
	const FragmentAnim: typeof import("ns:native/android/androidx.fragment.app").FragmentAnim;
	type FragmentAnim = import("ns:native/android/androidx.fragment.app").FragmentAnim;
	const FragmentContainer: typeof import("ns:native/android/androidx.fragment.app").FragmentContainer;
	type FragmentContainer = import("ns:native/android/androidx.fragment.app").FragmentContainer;
	const FragmentContainerView: typeof import("ns:native/android/androidx.fragment.app").FragmentContainerView;
	type FragmentContainerView = import("ns:native/android/androidx.fragment.app").FragmentContainerView;
	const FragmentController: typeof import("ns:native/android/androidx.fragment.app").FragmentController;
	type FragmentController = import("ns:native/android/androidx.fragment.app").FragmentController;
	const FragmentFactory: typeof import("ns:native/android/androidx.fragment.app").FragmentFactory;
	type FragmentFactory = import("ns:native/android/androidx.fragment.app").FragmentFactory;
	const FragmentHostCallback: typeof import("ns:native/android/androidx.fragment.app").FragmentHostCallback;
	type FragmentHostCallback<H = any> = import("ns:native/android/androidx.fragment.app").FragmentHostCallback<H>;
	const FragmentLayoutInflaterFactory: typeof import("ns:native/android/androidx.fragment.app").FragmentLayoutInflaterFactory;
	type FragmentLayoutInflaterFactory = import("ns:native/android/androidx.fragment.app").FragmentLayoutInflaterFactory;
	const FragmentManager: typeof import("ns:native/android/androidx.fragment.app").FragmentManager;
	type FragmentManager = import("ns:native/android/androidx.fragment.app").FragmentManager;
	const FragmentManagerImpl: typeof import("ns:native/android/androidx.fragment.app").FragmentManagerImpl;
	type FragmentManagerImpl = import("ns:native/android/androidx.fragment.app").FragmentManagerImpl;
	const FragmentManagerNonConfig: typeof import("ns:native/android/androidx.fragment.app").FragmentManagerNonConfig;
	type FragmentManagerNonConfig = import("ns:native/android/androidx.fragment.app").FragmentManagerNonConfig;
	const FragmentManagerState: typeof import("ns:native/android/androidx.fragment.app").FragmentManagerState;
	type FragmentManagerState = import("ns:native/android/androidx.fragment.app").FragmentManagerState;
	const FragmentManagerViewModel: typeof import("ns:native/android/androidx.fragment.app").FragmentManagerViewModel;
	type FragmentManagerViewModel = import("ns:native/android/androidx.fragment.app").FragmentManagerViewModel;
	const FragmentOnAttachListener: typeof import("ns:native/android/androidx.fragment.app").FragmentOnAttachListener;
	type FragmentOnAttachListener = import("ns:native/android/androidx.fragment.app").FragmentOnAttachListener;
	const FragmentPagerAdapter: typeof import("ns:native/android/androidx.fragment.app").FragmentPagerAdapter;
	type FragmentPagerAdapter = import("ns:native/android/androidx.fragment.app").FragmentPagerAdapter;
	const FragmentResultListener: typeof import("ns:native/android/androidx.fragment.app").FragmentResultListener;
	type FragmentResultListener = import("ns:native/android/androidx.fragment.app").FragmentResultListener;
	const FragmentResultOwner: typeof import("ns:native/android/androidx.fragment.app").FragmentResultOwner;
	type FragmentResultOwner = import("ns:native/android/androidx.fragment.app").FragmentResultOwner;
	const FragmentState: typeof import("ns:native/android/androidx.fragment.app").FragmentState;
	type FragmentState = import("ns:native/android/androidx.fragment.app").FragmentState;
	const FragmentStateManager: typeof import("ns:native/android/androidx.fragment.app").FragmentStateManager;
	type FragmentStateManager = import("ns:native/android/androidx.fragment.app").FragmentStateManager;
	const FragmentStatePagerAdapter: typeof import("ns:native/android/androidx.fragment.app").FragmentStatePagerAdapter;
	type FragmentStatePagerAdapter = import("ns:native/android/androidx.fragment.app").FragmentStatePagerAdapter;
	const FragmentStore: typeof import("ns:native/android/androidx.fragment.app").FragmentStore;
	type FragmentStore = import("ns:native/android/androidx.fragment.app").FragmentStore;
	const FragmentTabHost: typeof import("ns:native/android/androidx.fragment.app").FragmentTabHost;
	type FragmentTabHost = import("ns:native/android/androidx.fragment.app").FragmentTabHost;
	const FragmentTransaction: typeof import("ns:native/android/androidx.fragment.app").FragmentTransaction;
	type FragmentTransaction = import("ns:native/android/androidx.fragment.app").FragmentTransaction;
	const FragmentTransition: typeof import("ns:native/android/androidx.fragment.app").FragmentTransition;
	type FragmentTransition = import("ns:native/android/androidx.fragment.app").FragmentTransition;
	const FragmentTransitionCompat21: typeof import("ns:native/android/androidx.fragment.app").FragmentTransitionCompat21;
	type FragmentTransitionCompat21 = import("ns:native/android/androidx.fragment.app").FragmentTransitionCompat21;
	const FragmentTransitionImpl: typeof import("ns:native/android/androidx.fragment.app").FragmentTransitionImpl;
	type FragmentTransitionImpl = import("ns:native/android/androidx.fragment.app").FragmentTransitionImpl;
	const FragmentViewLifecycleOwner: typeof import("ns:native/android/androidx.fragment.app").FragmentViewLifecycleOwner;
	type FragmentViewLifecycleOwner = import("ns:native/android/androidx.fragment.app").FragmentViewLifecycleOwner;
	const ListFragment: typeof import("ns:native/android/androidx.fragment.app").ListFragment;
	type ListFragment = import("ns:native/android/androidx.fragment.app").ListFragment;
	const LogWriter: typeof import("ns:native/android/androidx.fragment.app").LogWriter;
	type LogWriter = import("ns:native/android/androidx.fragment.app").LogWriter;
	const PredictiveBackControl: typeof import("ns:native/android/androidx.fragment.app").PredictiveBackControl;
	type PredictiveBackControl = import("ns:native/android/androidx.fragment.app").PredictiveBackControl;
	const SpecialEffectsController: typeof import("ns:native/android/androidx.fragment.app").SpecialEffectsController;
	type SpecialEffectsController = import("ns:native/android/androidx.fragment.app").SpecialEffectsController;
	const SpecialEffectsControllerFactory: typeof import("ns:native/android/androidx.fragment.app").SpecialEffectsControllerFactory;
	type SpecialEffectsControllerFactory = import("ns:native/android/androidx.fragment.app").SpecialEffectsControllerFactory;
	const SuperNotCalledException: typeof import("ns:native/android/androidx.fragment.app").SuperNotCalledException;
	type SuperNotCalledException = import("ns:native/android/androidx.fragment.app").SuperNotCalledException;
	namespace Fragment {
		type AnimationInfo = import("ns:native/android/androidx.fragment.app").Fragment.AnimationInfo;
		type InstantiationException = import("ns:native/android/androidx.fragment.app").Fragment.InstantiationException;
		type OnPreAttachedListener = import("ns:native/android/androidx.fragment.app").Fragment.OnPreAttachedListener;
		type SavedState = import("ns:native/android/androidx.fragment.app").Fragment.SavedState;
	}
	namespace FragmentActivity {
		type HostCallbacks = import("ns:native/android/androidx.fragment.app").FragmentActivity.HostCallbacks;
	}
	namespace FragmentManager {
		type BackStackEntry = import("ns:native/android/androidx.fragment.app").FragmentManager.BackStackEntry;
		type FragmentIntentSenderContract = import("ns:native/android/androidx.fragment.app").FragmentManager.FragmentIntentSenderContract;
		type FragmentLifecycleCallbacks = import("ns:native/android/androidx.fragment.app").FragmentManager.FragmentLifecycleCallbacks;
		type LaunchedFragmentInfo = import("ns:native/android/androidx.fragment.app").FragmentManager.LaunchedFragmentInfo;
		type OnBackStackChangedListener = import("ns:native/android/androidx.fragment.app").FragmentManager.OnBackStackChangedListener;
		type OpGenerator = import("ns:native/android/androidx.fragment.app").FragmentManager.OpGenerator;
		type PrepareBackStackTransitionState = import("ns:native/android/androidx.fragment.app").FragmentManager.PrepareBackStackTransitionState;
	}
	namespace FragmentTabHost {
		type DummyTabFactory = import("ns:native/android/androidx.fragment.app").FragmentTabHost.DummyTabFactory;
		type SavedState = import("ns:native/android/androidx.fragment.app").FragmentTabHost.SavedState;
		type TabInfo = import("ns:native/android/androidx.fragment.app").FragmentTabHost.TabInfo;
	}
	namespace FragmentTransaction {
		type Op = import("ns:native/android/androidx.fragment.app").FragmentTransaction.Op;
	}
}

declare namespace androidx.fragment.app.strictmode {
	const FragmentReuseViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").FragmentReuseViolation;
	type FragmentReuseViolation = import("ns:native/android/androidx.fragment.app.strictmode").FragmentReuseViolation;
	const FragmentStrictMode: typeof import("ns:native/android/androidx.fragment.app.strictmode").FragmentStrictMode;
	type FragmentStrictMode = import("ns:native/android/androidx.fragment.app.strictmode").FragmentStrictMode;
	const FragmentTagUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").FragmentTagUsageViolation;
	type FragmentTagUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").FragmentTagUsageViolation;
	const GetRetainInstanceUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").GetRetainInstanceUsageViolation;
	type GetRetainInstanceUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").GetRetainInstanceUsageViolation;
	const GetTargetFragmentRequestCodeUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").GetTargetFragmentRequestCodeUsageViolation;
	type GetTargetFragmentRequestCodeUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").GetTargetFragmentRequestCodeUsageViolation;
	const GetTargetFragmentUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").GetTargetFragmentUsageViolation;
	type GetTargetFragmentUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").GetTargetFragmentUsageViolation;
	const RetainInstanceUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").RetainInstanceUsageViolation;
	type RetainInstanceUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").RetainInstanceUsageViolation;
	const SetRetainInstanceUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").SetRetainInstanceUsageViolation;
	type SetRetainInstanceUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").SetRetainInstanceUsageViolation;
	const SetTargetFragmentUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").SetTargetFragmentUsageViolation;
	type SetTargetFragmentUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").SetTargetFragmentUsageViolation;
	const SetUserVisibleHintViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").SetUserVisibleHintViolation;
	type SetUserVisibleHintViolation = import("ns:native/android/androidx.fragment.app.strictmode").SetUserVisibleHintViolation;
	const TargetFragmentUsageViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").TargetFragmentUsageViolation;
	type TargetFragmentUsageViolation = import("ns:native/android/androidx.fragment.app.strictmode").TargetFragmentUsageViolation;
	const Violation: typeof import("ns:native/android/androidx.fragment.app.strictmode").Violation;
	type Violation = import("ns:native/android/androidx.fragment.app.strictmode").Violation;
	const WrongFragmentContainerViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").WrongFragmentContainerViolation;
	type WrongFragmentContainerViolation = import("ns:native/android/androidx.fragment.app.strictmode").WrongFragmentContainerViolation;
	const WrongNestedHierarchyViolation: typeof import("ns:native/android/androidx.fragment.app.strictmode").WrongNestedHierarchyViolation;
	type WrongNestedHierarchyViolation = import("ns:native/android/androidx.fragment.app.strictmode").WrongNestedHierarchyViolation;
	namespace FragmentStrictMode {
		type OnViolationListener = import("ns:native/android/androidx.fragment.app.strictmode").FragmentStrictMode.OnViolationListener;
		type Policy = import("ns:native/android/androidx.fragment.app.strictmode").FragmentStrictMode.Policy;
		namespace Policy {
			type Builder = import("ns:native/android/androidx.fragment.app.strictmode").FragmentStrictMode.Policy.Builder;
		}
	}
}

declare namespace androidx.interpolator.view.animation {
	const FastOutLinearInInterpolator: typeof import("ns:native/android/androidx.interpolator.view.animation").FastOutLinearInInterpolator;
	type FastOutLinearInInterpolator = import("ns:native/android/androidx.interpolator.view.animation").FastOutLinearInInterpolator;
	const FastOutSlowInInterpolator: typeof import("ns:native/android/androidx.interpolator.view.animation").FastOutSlowInInterpolator;
	type FastOutSlowInInterpolator = import("ns:native/android/androidx.interpolator.view.animation").FastOutSlowInInterpolator;
	const LinearOutSlowInInterpolator: typeof import("ns:native/android/androidx.interpolator.view.animation").LinearOutSlowInInterpolator;
	type LinearOutSlowInInterpolator = import("ns:native/android/androidx.interpolator.view.animation").LinearOutSlowInInterpolator;
	const LookupTableInterpolator: typeof import("ns:native/android/androidx.interpolator.view.animation").LookupTableInterpolator;
	type LookupTableInterpolator = import("ns:native/android/androidx.interpolator.view.animation").LookupTableInterpolator;
}

declare namespace androidx.legacy.app {
	const ActionBarDrawerToggle: typeof import("ns:native/android/androidx.legacy.app").ActionBarDrawerToggle;
	type ActionBarDrawerToggle = import("ns:native/android/androidx.legacy.app").ActionBarDrawerToggle;
	namespace ActionBarDrawerToggle {
		type Delegate = import("ns:native/android/androidx.legacy.app").ActionBarDrawerToggle.Delegate;
		type DelegateProvider = import("ns:native/android/androidx.legacy.app").ActionBarDrawerToggle.DelegateProvider;
	}
}

declare namespace androidx.legacy.content {
	const WakefulBroadcastReceiver: typeof import("ns:native/android/androidx.legacy.content").WakefulBroadcastReceiver;
	type WakefulBroadcastReceiver = import("ns:native/android/androidx.legacy.content").WakefulBroadcastReceiver;
}

declare namespace androidx.legacy.widget {
	const Space: typeof import("ns:native/android/androidx.legacy.widget").Space;
	type Space = import("ns:native/android/androidx.legacy.widget").Space;
}

declare namespace androidx.lifecycle {
	const AbstractSavedStateViewModelFactory: typeof import("ns:native/android/androidx.lifecycle").AbstractSavedStateViewModelFactory;
	type AbstractSavedStateViewModelFactory = import("ns:native/android/androidx.lifecycle").AbstractSavedStateViewModelFactory;
	const AndroidViewModel: typeof import("ns:native/android/androidx.lifecycle").AndroidViewModel;
	type AndroidViewModel = import("ns:native/android/androidx.lifecycle").AndroidViewModel;
	const ClassesInfoCache: typeof import("ns:native/android/androidx.lifecycle").ClassesInfoCache;
	type ClassesInfoCache = import("ns:native/android/androidx.lifecycle").ClassesInfoCache;
	const ComputableLiveData: typeof import("ns:native/android/androidx.lifecycle").ComputableLiveData;
	type ComputableLiveData<T = any> = import("ns:native/android/androidx.lifecycle").ComputableLiveData<T>;
	const DefaultLifecycleObserver: typeof import("ns:native/android/androidx.lifecycle").DefaultLifecycleObserver;
	type DefaultLifecycleObserver = import("ns:native/android/androidx.lifecycle").DefaultLifecycleObserver;
	const GeneratedAdapter: typeof import("ns:native/android/androidx.lifecycle").GeneratedAdapter;
	type GeneratedAdapter = import("ns:native/android/androidx.lifecycle").GeneratedAdapter;
	const GenericLifecycleObserver: typeof import("ns:native/android/androidx.lifecycle").GenericLifecycleObserver;
	type GenericLifecycleObserver = import("ns:native/android/androidx.lifecycle").GenericLifecycleObserver;
	const HasDefaultViewModelProviderFactory: typeof import("ns:native/android/androidx.lifecycle").HasDefaultViewModelProviderFactory;
	type HasDefaultViewModelProviderFactory = import("ns:native/android/androidx.lifecycle").HasDefaultViewModelProviderFactory;
	const Lifecycle: typeof import("ns:native/android/androidx.lifecycle").Lifecycle;
	type Lifecycle = import("ns:native/android/androidx.lifecycle").Lifecycle;
	const LifecycleCoroutineScope: typeof import("ns:native/android/androidx.lifecycle").LifecycleCoroutineScope;
	type LifecycleCoroutineScope = import("ns:native/android/androidx.lifecycle").LifecycleCoroutineScope;
	const LifecycleEventObserver: typeof import("ns:native/android/androidx.lifecycle").LifecycleEventObserver;
	type LifecycleEventObserver = import("ns:native/android/androidx.lifecycle").LifecycleEventObserver;
	const LifecycleObserver: typeof import("ns:native/android/androidx.lifecycle").LifecycleObserver;
	type LifecycleObserver = import("ns:native/android/androidx.lifecycle").LifecycleObserver;
	const LifecycleOwner: typeof import("ns:native/android/androidx.lifecycle").LifecycleOwner;
	type LifecycleOwner = import("ns:native/android/androidx.lifecycle").LifecycleOwner;
	const LifecycleRegistry: typeof import("ns:native/android/androidx.lifecycle").LifecycleRegistry;
	type LifecycleRegistry = import("ns:native/android/androidx.lifecycle").LifecycleRegistry;
	const LifecycleRegistryOwner: typeof import("ns:native/android/androidx.lifecycle").LifecycleRegistryOwner;
	type LifecycleRegistryOwner = import("ns:native/android/androidx.lifecycle").LifecycleRegistryOwner;
	const Lifecycling: typeof import("ns:native/android/androidx.lifecycle").Lifecycling;
	type Lifecycling = import("ns:native/android/androidx.lifecycle").Lifecycling;
	const LiveData: typeof import("ns:native/android/androidx.lifecycle").LiveData;
	type LiveData<T = any> = import("ns:native/android/androidx.lifecycle").LiveData<T>;
	const MediatorLiveData: typeof import("ns:native/android/androidx.lifecycle").MediatorLiveData;
	type MediatorLiveData<T = any> = import("ns:native/android/androidx.lifecycle").MediatorLiveData<T>;
	const MethodCallsLogger: typeof import("ns:native/android/androidx.lifecycle").MethodCallsLogger;
	type MethodCallsLogger = import("ns:native/android/androidx.lifecycle").MethodCallsLogger;
	const MutableLiveData: typeof import("ns:native/android/androidx.lifecycle").MutableLiveData;
	type MutableLiveData<T = any> = import("ns:native/android/androidx.lifecycle").MutableLiveData<T>;
	const Observer: typeof import("ns:native/android/androidx.lifecycle").Observer;
	type Observer<T = any> = import("ns:native/android/androidx.lifecycle").Observer<T>;
	const OnLifecycleEvent: typeof import("ns:native/android/androidx.lifecycle").OnLifecycleEvent;
	type OnLifecycleEvent = import("ns:native/android/androidx.lifecycle").OnLifecycleEvent;
	const ProcessLifecycleInitializer: typeof import("ns:native/android/androidx.lifecycle").ProcessLifecycleInitializer;
	type ProcessLifecycleInitializer = import("ns:native/android/androidx.lifecycle").ProcessLifecycleInitializer;
	const ProcessLifecycleOwner: typeof import("ns:native/android/androidx.lifecycle").ProcessLifecycleOwner;
	type ProcessLifecycleOwner = import("ns:native/android/androidx.lifecycle").ProcessLifecycleOwner;
	const ReflectiveGenericLifecycleObserver: typeof import("ns:native/android/androidx.lifecycle").ReflectiveGenericLifecycleObserver;
	type ReflectiveGenericLifecycleObserver = import("ns:native/android/androidx.lifecycle").ReflectiveGenericLifecycleObserver;
	const ReportFragment: typeof import("ns:native/android/androidx.lifecycle").ReportFragment;
	type ReportFragment = import("ns:native/android/androidx.lifecycle").ReportFragment;
	const SavedStateHandle: typeof import("ns:native/android/androidx.lifecycle").SavedStateHandle;
	type SavedStateHandle = import("ns:native/android/androidx.lifecycle").SavedStateHandle;
	const SavedStateHandleSupport: typeof import("ns:native/android/androidx.lifecycle").SavedStateHandleSupport;
	type SavedStateHandleSupport = import("ns:native/android/androidx.lifecycle").SavedStateHandleSupport;
	const SavedStateHandlesVM: typeof import("ns:native/android/androidx.lifecycle").SavedStateHandlesVM;
	type SavedStateHandlesVM = import("ns:native/android/androidx.lifecycle").SavedStateHandlesVM;
	const SavedStateViewModelFactory: typeof import("ns:native/android/androidx.lifecycle").SavedStateViewModelFactory;
	type SavedStateViewModelFactory = import("ns:native/android/androidx.lifecycle").SavedStateViewModelFactory;
	const Transformations: typeof import("ns:native/android/androidx.lifecycle").Transformations;
	type Transformations = import("ns:native/android/androidx.lifecycle").Transformations;
	const ViewModel: typeof import("ns:native/android/androidx.lifecycle").ViewModel;
	type ViewModel = import("ns:native/android/androidx.lifecycle").ViewModel;
	const ViewModelLazy: typeof import("ns:native/android/androidx.lifecycle").ViewModelLazy;
	type ViewModelLazy<VM = any> = import("ns:native/android/androidx.lifecycle").ViewModelLazy<VM>;
	const ViewModelProvider: typeof import("ns:native/android/androidx.lifecycle").ViewModelProvider;
	type ViewModelProvider = import("ns:native/android/androidx.lifecycle").ViewModelProvider;
	const ViewModelStore: typeof import("ns:native/android/androidx.lifecycle").ViewModelStore;
	type ViewModelStore = import("ns:native/android/androidx.lifecycle").ViewModelStore;
	const ViewModelStoreOwner: typeof import("ns:native/android/androidx.lifecycle").ViewModelStoreOwner;
	type ViewModelStoreOwner = import("ns:native/android/androidx.lifecycle").ViewModelStoreOwner;
	const ViewTreeLifecycleOwner: typeof import("ns:native/android/androidx.lifecycle").ViewTreeLifecycleOwner;
	type ViewTreeLifecycleOwner = import("ns:native/android/androidx.lifecycle").ViewTreeLifecycleOwner;
	const ViewTreeViewModelStoreOwner: typeof import("ns:native/android/androidx.lifecycle").ViewTreeViewModelStoreOwner;
	type ViewTreeViewModelStoreOwner = import("ns:native/android/androidx.lifecycle").ViewTreeViewModelStoreOwner;
	namespace Lifecycle {
		type Event = import("ns:native/android/androidx.lifecycle").Lifecycle.Event;
		type State = import("ns:native/android/androidx.lifecycle").Lifecycle.State;
		namespace Event {
			type Companion = import("ns:native/android/androidx.lifecycle").Lifecycle.Event.Companion;
			type WhenMappings = import("ns:native/android/androidx.lifecycle").Lifecycle.Event.WhenMappings;
			namespace Companion {
				type WhenMappings = import("ns:native/android/androidx.lifecycle").Lifecycle.Event.Companion.WhenMappings;
			}
		}
	}
	namespace LifecycleRegistry {
		type Companion = import("ns:native/android/androidx.lifecycle").LifecycleRegistry.Companion;
	}
	namespace LiveData {
		type LifecycleBoundObserver = import("ns:native/android/androidx.lifecycle").LiveData.LifecycleBoundObserver;
		type ObserverWrapper = import("ns:native/android/androidx.lifecycle").LiveData.ObserverWrapper;
	}
	namespace ProcessLifecycleOwner {
		type Companion = import("ns:native/android/androidx.lifecycle").ProcessLifecycleOwner.Companion;
	}
	namespace ReportFragment {
		type ActivityInitializationListener = import("ns:native/android/androidx.lifecycle").ReportFragment.ActivityInitializationListener;
		type Companion = import("ns:native/android/androidx.lifecycle").ReportFragment.Companion;
	}
	namespace SavedStateHandle {
		type Companion = import("ns:native/android/androidx.lifecycle").SavedStateHandle.Companion;
	}
	namespace ViewModelProvider {
		type AndroidViewModelFactory = import("ns:native/android/androidx.lifecycle").ViewModelProvider.AndroidViewModelFactory;
		type Factory = import("ns:native/android/androidx.lifecycle").ViewModelProvider.Factory;
		type NewInstanceFactory = import("ns:native/android/androidx.lifecycle").ViewModelProvider.NewInstanceFactory;
		type OnRequeryFactory = import("ns:native/android/androidx.lifecycle").ViewModelProvider.OnRequeryFactory;
		namespace AndroidViewModelFactory {
			type Companion = import("ns:native/android/androidx.lifecycle").ViewModelProvider.AndroidViewModelFactory.Companion;
		}
		namespace Factory {
			type Companion = import("ns:native/android/androidx.lifecycle").ViewModelProvider.Factory.Companion;
		}
		namespace NewInstanceFactory {
			type Companion = import("ns:native/android/androidx.lifecycle").ViewModelProvider.NewInstanceFactory.Companion;
		}
	}
}

declare namespace androidx.lifecycle.viewmodel {
	const CreationExtras: typeof import("ns:native/android/androidx.lifecycle.viewmodel").CreationExtras;
	type CreationExtras = import("ns:native/android/androidx.lifecycle.viewmodel").CreationExtras;
	const InitializerViewModelFactoryBuilder: typeof import("ns:native/android/androidx.lifecycle.viewmodel").InitializerViewModelFactoryBuilder;
	type InitializerViewModelFactoryBuilder = import("ns:native/android/androidx.lifecycle.viewmodel").InitializerViewModelFactoryBuilder;
	const MutableCreationExtras: typeof import("ns:native/android/androidx.lifecycle.viewmodel").MutableCreationExtras;
	type MutableCreationExtras = import("ns:native/android/androidx.lifecycle.viewmodel").MutableCreationExtras;
	const ViewModelFactoryDsl: typeof import("ns:native/android/androidx.lifecycle.viewmodel").ViewModelFactoryDsl;
	type ViewModelFactoryDsl = import("ns:native/android/androidx.lifecycle.viewmodel").ViewModelFactoryDsl;
	const ViewModelInitializer: typeof import("ns:native/android/androidx.lifecycle.viewmodel").ViewModelInitializer;
	type ViewModelInitializer<T = any> = import("ns:native/android/androidx.lifecycle.viewmodel").ViewModelInitializer<T>;
	namespace CreationExtras {
		type Empty = import("ns:native/android/androidx.lifecycle.viewmodel").CreationExtras.Empty;
		type Key<T = any> = import("ns:native/android/androidx.lifecycle.viewmodel").CreationExtras.Key<T>;
	}
}

declare namespace androidx.loader.app {
	const LoaderManager: typeof import("ns:native/android/androidx.loader.app").LoaderManager;
	type LoaderManager = import("ns:native/android/androidx.loader.app").LoaderManager;
	const LoaderManagerImpl: typeof import("ns:native/android/androidx.loader.app").LoaderManagerImpl;
	type LoaderManagerImpl = import("ns:native/android/androidx.loader.app").LoaderManagerImpl;
	namespace LoaderManager {
		type LoaderCallbacks<D = any> = import("ns:native/android/androidx.loader.app").LoaderManager.LoaderCallbacks<D>;
	}
}

declare namespace androidx.loader.content {
	const AsyncTaskLoader: typeof import("ns:native/android/androidx.loader.content").AsyncTaskLoader;
	type AsyncTaskLoader<D = any> = import("ns:native/android/androidx.loader.content").AsyncTaskLoader<D>;
	const CursorLoader: typeof import("ns:native/android/androidx.loader.content").CursorLoader;
	type CursorLoader = import("ns:native/android/androidx.loader.content").CursorLoader;
	const Loader: typeof import("ns:native/android/androidx.loader.content").Loader;
	type Loader<D = any> = import("ns:native/android/androidx.loader.content").Loader<D>;
	const ModernAsyncTask: typeof import("ns:native/android/androidx.loader.content").ModernAsyncTask;
	type ModernAsyncTask<Params = any, Progress = any, Result = any> = import("ns:native/android/androidx.loader.content").ModernAsyncTask<Params, Progress, Result>;
	namespace AsyncTaskLoader {
		type LoadTask = import("ns:native/android/androidx.loader.content").AsyncTaskLoader.LoadTask;
	}
	namespace Loader {
		type ForceLoadContentObserver = import("ns:native/android/androidx.loader.content").Loader.ForceLoadContentObserver;
		type OnLoadCanceledListener<D = any> = import("ns:native/android/androidx.loader.content").Loader.OnLoadCanceledListener<D>;
		type OnLoadCompleteListener<D = any> = import("ns:native/android/androidx.loader.content").Loader.OnLoadCompleteListener<D>;
	}
}

declare namespace androidx.localbroadcastmanager.content {
	const LocalBroadcastManager: typeof import("ns:native/android/androidx.localbroadcastmanager.content").LocalBroadcastManager;
	type LocalBroadcastManager = import("ns:native/android/androidx.localbroadcastmanager.content").LocalBroadcastManager;
}

declare namespace androidx.media {
	const AudioAttributesCompat: typeof import("ns:native/android/androidx.media").AudioAttributesCompat;
	type AudioAttributesCompat = import("ns:native/android/androidx.media").AudioAttributesCompat;
	const AudioAttributesCompatParcelizer: typeof import("ns:native/android/androidx.media").AudioAttributesCompatParcelizer;
	type AudioAttributesCompatParcelizer = import("ns:native/android/androidx.media").AudioAttributesCompatParcelizer;
	const AudioAttributesImpl: typeof import("ns:native/android/androidx.media").AudioAttributesImpl;
	type AudioAttributesImpl = import("ns:native/android/androidx.media").AudioAttributesImpl;
	const AudioAttributesImplApi21: typeof import("ns:native/android/androidx.media").AudioAttributesImplApi21;
	type AudioAttributesImplApi21 = import("ns:native/android/androidx.media").AudioAttributesImplApi21;
	const AudioAttributesImplApi21Parcelizer: typeof import("ns:native/android/androidx.media").AudioAttributesImplApi21Parcelizer;
	type AudioAttributesImplApi21Parcelizer = import("ns:native/android/androidx.media").AudioAttributesImplApi21Parcelizer;
	const AudioAttributesImplBase: typeof import("ns:native/android/androidx.media").AudioAttributesImplBase;
	type AudioAttributesImplBase = import("ns:native/android/androidx.media").AudioAttributesImplBase;
	const AudioAttributesImplBaseParcelizer: typeof import("ns:native/android/androidx.media").AudioAttributesImplBaseParcelizer;
	type AudioAttributesImplBaseParcelizer = import("ns:native/android/androidx.media").AudioAttributesImplBaseParcelizer;
	const MediaBrowserCompatUtils: typeof import("ns:native/android/androidx.media").MediaBrowserCompatUtils;
	type MediaBrowserCompatUtils = import("ns:native/android/androidx.media").MediaBrowserCompatUtils;
	const MediaBrowserProtocol: typeof import("ns:native/android/androidx.media").MediaBrowserProtocol;
	type MediaBrowserProtocol = import("ns:native/android/androidx.media").MediaBrowserProtocol;
	const MediaBrowserServiceCompat: typeof import("ns:native/android/androidx.media").MediaBrowserServiceCompat;
	type MediaBrowserServiceCompat = import("ns:native/android/androidx.media").MediaBrowserServiceCompat;
	const MediaBrowserServiceCompatApi21: typeof import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi21;
	type MediaBrowserServiceCompatApi21 = import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi21;
	const MediaBrowserServiceCompatApi23: typeof import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi23;
	type MediaBrowserServiceCompatApi23 = import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi23;
	const MediaBrowserServiceCompatApi26: typeof import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi26;
	type MediaBrowserServiceCompatApi26 = import("ns:native/android/androidx.media").MediaBrowserServiceCompatApi26;
	const MediaSessionManager: typeof import("ns:native/android/androidx.media").MediaSessionManager;
	type MediaSessionManager = import("ns:native/android/androidx.media").MediaSessionManager;
	const MediaSessionManagerImplApi21: typeof import("ns:native/android/androidx.media").MediaSessionManagerImplApi21;
	type MediaSessionManagerImplApi21 = import("ns:native/android/androidx.media").MediaSessionManagerImplApi21;
	const MediaSessionManagerImplApi28: typeof import("ns:native/android/androidx.media").MediaSessionManagerImplApi28;
	type MediaSessionManagerImplApi28 = import("ns:native/android/androidx.media").MediaSessionManagerImplApi28;
	const MediaSessionManagerImplBase: typeof import("ns:native/android/androidx.media").MediaSessionManagerImplBase;
	type MediaSessionManagerImplBase = import("ns:native/android/androidx.media").MediaSessionManagerImplBase;
	const VolumeProviderCompat: typeof import("ns:native/android/androidx.media").VolumeProviderCompat;
	type VolumeProviderCompat = import("ns:native/android/androidx.media").VolumeProviderCompat;
	const VolumeProviderCompatApi21: typeof import("ns:native/android/androidx.media").VolumeProviderCompatApi21;
	type VolumeProviderCompatApi21 = import("ns:native/android/androidx.media").VolumeProviderCompatApi21;
	namespace AudioAttributesCompat {
		type AttributeContentType = import("ns:native/android/androidx.media").AudioAttributesCompat.AttributeContentType;
		type AttributeUsage = import("ns:native/android/androidx.media").AudioAttributesCompat.AttributeUsage;
		type AudioManagerHidden = import("ns:native/android/androidx.media").AudioAttributesCompat.AudioManagerHidden;
		type Builder = import("ns:native/android/androidx.media").AudioAttributesCompat.Builder;
	}
	namespace MediaBrowserServiceCompat {
		type BrowserRoot = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.BrowserRoot;
		type MediaBrowserServiceImpl = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImpl;
		type MediaBrowserServiceImplApi21 = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImplApi21;
		type MediaBrowserServiceImplApi23 = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImplApi23;
		type MediaBrowserServiceImplApi26 = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImplApi26;
		type MediaBrowserServiceImplApi28 = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImplApi28;
		type MediaBrowserServiceImplBase = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.MediaBrowserServiceImplBase;
		type Result<T = any> = import("ns:native/android/androidx.media").MediaBrowserServiceCompat.Result<T>;
	}
	namespace MediaSessionManager {
		type MediaSessionManagerImpl = import("ns:native/android/androidx.media").MediaSessionManager.MediaSessionManagerImpl;
		type RemoteUserInfo = import("ns:native/android/androidx.media").MediaSessionManager.RemoteUserInfo;
		type RemoteUserInfoImpl = import("ns:native/android/androidx.media").MediaSessionManager.RemoteUserInfoImpl;
	}
	namespace VolumeProviderCompat {
		type Callback = import("ns:native/android/androidx.media").VolumeProviderCompat.Callback;
		type ControlType = import("ns:native/android/androidx.media").VolumeProviderCompat.ControlType;
	}
}

declare namespace androidx.media.app {
	const NotificationCompat: typeof import("ns:native/android/androidx.media.app").NotificationCompat;
	type NotificationCompat = import("ns:native/android/androidx.media.app").NotificationCompat;
	namespace NotificationCompat {
		type DecoratedMediaCustomViewStyle = import("ns:native/android/androidx.media.app").NotificationCompat.DecoratedMediaCustomViewStyle;
		type MediaStyle = import("ns:native/android/androidx.media.app").NotificationCompat.MediaStyle;
	}
}

declare namespace androidx.media.session {
	const MediaButtonReceiver: typeof import("ns:native/android/androidx.media.session").MediaButtonReceiver;
	type MediaButtonReceiver = import("ns:native/android/androidx.media.session").MediaButtonReceiver;
}

declare namespace androidx.multidex {
	const BuildConfig: typeof import("ns:native/android/androidx.multidex").BuildConfig;
	type BuildConfig = import("ns:native/android/androidx.multidex").BuildConfig;
	const MultiDex: typeof import("ns:native/android/androidx.multidex").MultiDex;
	type MultiDex = import("ns:native/android/androidx.multidex").MultiDex;
	const MultiDexApplication: typeof import("ns:native/android/androidx.multidex").MultiDexApplication;
	type MultiDexApplication = import("ns:native/android/androidx.multidex").MultiDexApplication;
	const MultiDexExtractor: typeof import("ns:native/android/androidx.multidex").MultiDexExtractor;
	type MultiDexExtractor = import("ns:native/android/androidx.multidex").MultiDexExtractor;
	const ZipUtil: typeof import("ns:native/android/androidx.multidex").ZipUtil;
	type ZipUtil = import("ns:native/android/androidx.multidex").ZipUtil;
}

declare namespace androidx.print {
	const PrintHelper: typeof import("ns:native/android/androidx.print").PrintHelper;
	type PrintHelper = import("ns:native/android/androidx.print").PrintHelper;
	namespace PrintHelper {
		type OnPrintFinishCallback = import("ns:native/android/androidx.print").PrintHelper.OnPrintFinishCallback;
	}
}

declare namespace androidx.profileinstaller {
	const BenchmarkOperation: typeof import("ns:native/android/androidx.profileinstaller").BenchmarkOperation;
	type BenchmarkOperation = import("ns:native/android/androidx.profileinstaller").BenchmarkOperation;
	const DeviceProfileWriter: typeof import("ns:native/android/androidx.profileinstaller").DeviceProfileWriter;
	type DeviceProfileWriter = import("ns:native/android/androidx.profileinstaller").DeviceProfileWriter;
	const DexProfileData: typeof import("ns:native/android/androidx.profileinstaller").DexProfileData;
	type DexProfileData = import("ns:native/android/androidx.profileinstaller").DexProfileData;
	const Encoding: typeof import("ns:native/android/androidx.profileinstaller").Encoding;
	type Encoding = import("ns:native/android/androidx.profileinstaller").Encoding;
	const FileSectionType: typeof import("ns:native/android/androidx.profileinstaller").FileSectionType;
	type FileSectionType = import("ns:native/android/androidx.profileinstaller").FileSectionType;
	const ProfileInstallReceiver: typeof import("ns:native/android/androidx.profileinstaller").ProfileInstallReceiver;
	type ProfileInstallReceiver = import("ns:native/android/androidx.profileinstaller").ProfileInstallReceiver;
	const ProfileInstaller: typeof import("ns:native/android/androidx.profileinstaller").ProfileInstaller;
	type ProfileInstaller = import("ns:native/android/androidx.profileinstaller").ProfileInstaller;
	const ProfileInstallerInitializer: typeof import("ns:native/android/androidx.profileinstaller").ProfileInstallerInitializer;
	type ProfileInstallerInitializer = import("ns:native/android/androidx.profileinstaller").ProfileInstallerInitializer;
	const ProfileTranscoder: typeof import("ns:native/android/androidx.profileinstaller").ProfileTranscoder;
	type ProfileTranscoder = import("ns:native/android/androidx.profileinstaller").ProfileTranscoder;
	const ProfileVerifier: typeof import("ns:native/android/androidx.profileinstaller").ProfileVerifier;
	type ProfileVerifier = import("ns:native/android/androidx.profileinstaller").ProfileVerifier;
	const ProfileVersion: typeof import("ns:native/android/androidx.profileinstaller").ProfileVersion;
	type ProfileVersion = import("ns:native/android/androidx.profileinstaller").ProfileVersion;
	const WritableFileSection: typeof import("ns:native/android/androidx.profileinstaller").WritableFileSection;
	type WritableFileSection = import("ns:native/android/androidx.profileinstaller").WritableFileSection;
	namespace ProfileInstallReceiver {
		type ResultDiagnostics = import("ns:native/android/androidx.profileinstaller").ProfileInstallReceiver.ResultDiagnostics;
	}
	namespace ProfileInstaller {
		type DiagnosticCode = import("ns:native/android/androidx.profileinstaller").ProfileInstaller.DiagnosticCode;
		type DiagnosticsCallback = import("ns:native/android/androidx.profileinstaller").ProfileInstaller.DiagnosticsCallback;
		type ResultCode = import("ns:native/android/androidx.profileinstaller").ProfileInstaller.ResultCode;
	}
	namespace ProfileInstallerInitializer {
		type Result = import("ns:native/android/androidx.profileinstaller").ProfileInstallerInitializer.Result;
	}
	namespace ProfileVerifier {
		type Cache = import("ns:native/android/androidx.profileinstaller").ProfileVerifier.Cache;
		type CompilationStatus = import("ns:native/android/androidx.profileinstaller").ProfileVerifier.CompilationStatus;
		namespace CompilationStatus {
			type ResultCode = import("ns:native/android/androidx.profileinstaller").ProfileVerifier.CompilationStatus.ResultCode;
		}
	}
}

declare namespace androidx.recyclerview.widget {
	const AdapterHelper: typeof import("ns:native/android/androidx.recyclerview.widget").AdapterHelper;
	type AdapterHelper = import("ns:native/android/androidx.recyclerview.widget").AdapterHelper;
	const AdapterListUpdateCallback: typeof import("ns:native/android/androidx.recyclerview.widget").AdapterListUpdateCallback;
	type AdapterListUpdateCallback = import("ns:native/android/androidx.recyclerview.widget").AdapterListUpdateCallback;
	const AsyncDifferConfig: typeof import("ns:native/android/androidx.recyclerview.widget").AsyncDifferConfig;
	type AsyncDifferConfig<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncDifferConfig<T>;
	const AsyncListDiffer: typeof import("ns:native/android/androidx.recyclerview.widget").AsyncListDiffer;
	type AsyncListDiffer<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncListDiffer<T>;
	const AsyncListUtil: typeof import("ns:native/android/androidx.recyclerview.widget").AsyncListUtil;
	type AsyncListUtil<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncListUtil<T>;
	const BatchingListUpdateCallback: typeof import("ns:native/android/androidx.recyclerview.widget").BatchingListUpdateCallback;
	type BatchingListUpdateCallback = import("ns:native/android/androidx.recyclerview.widget").BatchingListUpdateCallback;
	const ChildHelper: typeof import("ns:native/android/androidx.recyclerview.widget").ChildHelper;
	type ChildHelper = import("ns:native/android/androidx.recyclerview.widget").ChildHelper;
	const DefaultItemAnimator: typeof import("ns:native/android/androidx.recyclerview.widget").DefaultItemAnimator;
	type DefaultItemAnimator = import("ns:native/android/androidx.recyclerview.widget").DefaultItemAnimator;
	const DiffUtil: typeof import("ns:native/android/androidx.recyclerview.widget").DiffUtil;
	type DiffUtil = import("ns:native/android/androidx.recyclerview.widget").DiffUtil;
	const DividerItemDecoration: typeof import("ns:native/android/androidx.recyclerview.widget").DividerItemDecoration;
	type DividerItemDecoration = import("ns:native/android/androidx.recyclerview.widget").DividerItemDecoration;
	const FastScroller: typeof import("ns:native/android/androidx.recyclerview.widget").FastScroller;
	type FastScroller = import("ns:native/android/androidx.recyclerview.widget").FastScroller;
	const GapWorker: typeof import("ns:native/android/androidx.recyclerview.widget").GapWorker;
	type GapWorker = import("ns:native/android/androidx.recyclerview.widget").GapWorker;
	const GridLayoutManager: typeof import("ns:native/android/androidx.recyclerview.widget").GridLayoutManager;
	type GridLayoutManager = import("ns:native/android/androidx.recyclerview.widget").GridLayoutManager;
	const ItemTouchHelper: typeof import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper;
	type ItemTouchHelper = import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper;
	const ItemTouchUIUtil: typeof import("ns:native/android/androidx.recyclerview.widget").ItemTouchUIUtil;
	type ItemTouchUIUtil = import("ns:native/android/androidx.recyclerview.widget").ItemTouchUIUtil;
	const ItemTouchUIUtilImpl: typeof import("ns:native/android/androidx.recyclerview.widget").ItemTouchUIUtilImpl;
	type ItemTouchUIUtilImpl = import("ns:native/android/androidx.recyclerview.widget").ItemTouchUIUtilImpl;
	const LayoutState: typeof import("ns:native/android/androidx.recyclerview.widget").LayoutState;
	type LayoutState = import("ns:native/android/androidx.recyclerview.widget").LayoutState;
	const LinearLayoutManager: typeof import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager;
	type LinearLayoutManager = import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager;
	const LinearSmoothScroller: typeof import("ns:native/android/androidx.recyclerview.widget").LinearSmoothScroller;
	type LinearSmoothScroller = import("ns:native/android/androidx.recyclerview.widget").LinearSmoothScroller;
	const LinearSnapHelper: typeof import("ns:native/android/androidx.recyclerview.widget").LinearSnapHelper;
	type LinearSnapHelper = import("ns:native/android/androidx.recyclerview.widget").LinearSnapHelper;
	const ListAdapter: typeof import("ns:native/android/androidx.recyclerview.widget").ListAdapter;
	type ListAdapter<T = any, VH = any> = import("ns:native/android/androidx.recyclerview.widget").ListAdapter<T, VH>;
	const ListUpdateCallback: typeof import("ns:native/android/androidx.recyclerview.widget").ListUpdateCallback;
	type ListUpdateCallback = import("ns:native/android/androidx.recyclerview.widget").ListUpdateCallback;
	const MessageThreadUtil: typeof import("ns:native/android/androidx.recyclerview.widget").MessageThreadUtil;
	type MessageThreadUtil<T = any> = import("ns:native/android/androidx.recyclerview.widget").MessageThreadUtil<T>;
	const OpReorderer: typeof import("ns:native/android/androidx.recyclerview.widget").OpReorderer;
	type OpReorderer = import("ns:native/android/androidx.recyclerview.widget").OpReorderer;
	const OrientationHelper: typeof import("ns:native/android/androidx.recyclerview.widget").OrientationHelper;
	type OrientationHelper = import("ns:native/android/androidx.recyclerview.widget").OrientationHelper;
	const PagerSnapHelper: typeof import("ns:native/android/androidx.recyclerview.widget").PagerSnapHelper;
	type PagerSnapHelper = import("ns:native/android/androidx.recyclerview.widget").PagerSnapHelper;
	const RecyclerView: typeof import("ns:native/android/androidx.recyclerview.widget").RecyclerView;
	type RecyclerView = import("ns:native/android/androidx.recyclerview.widget").RecyclerView;
	const RecyclerViewAccessibilityDelegate: typeof import("ns:native/android/androidx.recyclerview.widget").RecyclerViewAccessibilityDelegate;
	type RecyclerViewAccessibilityDelegate = import("ns:native/android/androidx.recyclerview.widget").RecyclerViewAccessibilityDelegate;
	const ScrollbarHelper: typeof import("ns:native/android/androidx.recyclerview.widget").ScrollbarHelper;
	type ScrollbarHelper = import("ns:native/android/androidx.recyclerview.widget").ScrollbarHelper;
	const SimpleItemAnimator: typeof import("ns:native/android/androidx.recyclerview.widget").SimpleItemAnimator;
	type SimpleItemAnimator = import("ns:native/android/androidx.recyclerview.widget").SimpleItemAnimator;
	const SnapHelper: typeof import("ns:native/android/androidx.recyclerview.widget").SnapHelper;
	type SnapHelper = import("ns:native/android/androidx.recyclerview.widget").SnapHelper;
	const SortedList: typeof import("ns:native/android/androidx.recyclerview.widget").SortedList;
	type SortedList<T = any> = import("ns:native/android/androidx.recyclerview.widget").SortedList<T>;
	const SortedListAdapterCallback: typeof import("ns:native/android/androidx.recyclerview.widget").SortedListAdapterCallback;
	type SortedListAdapterCallback<T2 = any> = import("ns:native/android/androidx.recyclerview.widget").SortedListAdapterCallback<T2>;
	const StaggeredGridLayoutManager: typeof import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager;
	type StaggeredGridLayoutManager = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager;
	const ThreadUtil: typeof import("ns:native/android/androidx.recyclerview.widget").ThreadUtil;
	type ThreadUtil<T = any> = import("ns:native/android/androidx.recyclerview.widget").ThreadUtil<T>;
	const TileList: typeof import("ns:native/android/androidx.recyclerview.widget").TileList;
	type TileList<T = any> = import("ns:native/android/androidx.recyclerview.widget").TileList<T>;
	const ViewBoundsCheck: typeof import("ns:native/android/androidx.recyclerview.widget").ViewBoundsCheck;
	type ViewBoundsCheck = import("ns:native/android/androidx.recyclerview.widget").ViewBoundsCheck;
	const ViewInfoStore: typeof import("ns:native/android/androidx.recyclerview.widget").ViewInfoStore;
	type ViewInfoStore = import("ns:native/android/androidx.recyclerview.widget").ViewInfoStore;
	namespace AsyncDifferConfig {
		type Builder<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncDifferConfig.Builder<T>;
	}
	namespace AsyncListDiffer {
		type ListListener<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncListDiffer.ListListener<T>;
	}
	namespace AsyncListUtil {
		type DataCallback<T = any> = import("ns:native/android/androidx.recyclerview.widget").AsyncListUtil.DataCallback<T>;
		type ViewCallback = import("ns:native/android/androidx.recyclerview.widget").AsyncListUtil.ViewCallback;
	}
	namespace DiffUtil {
		type Callback = import("ns:native/android/androidx.recyclerview.widget").DiffUtil.Callback;
		type DiffResult = import("ns:native/android/androidx.recyclerview.widget").DiffUtil.DiffResult;
		type ItemCallback<T = any> = import("ns:native/android/androidx.recyclerview.widget").DiffUtil.ItemCallback<T>;
		type Range = import("ns:native/android/androidx.recyclerview.widget").DiffUtil.Range;
		type Snake = import("ns:native/android/androidx.recyclerview.widget").DiffUtil.Snake;
	}
	namespace GridLayoutManager {
		type DefaultSpanSizeLookup = import("ns:native/android/androidx.recyclerview.widget").GridLayoutManager.DefaultSpanSizeLookup;
		type LayoutParams = import("ns:native/android/androidx.recyclerview.widget").GridLayoutManager.LayoutParams;
		type SpanSizeLookup = import("ns:native/android/androidx.recyclerview.widget").GridLayoutManager.SpanSizeLookup;
	}
	namespace ItemTouchHelper {
		type Callback = import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper.Callback;
		type RecoverAnimation = import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper.RecoverAnimation;
		type SimpleCallback = import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper.SimpleCallback;
		type ViewDropHandler = import("ns:native/android/androidx.recyclerview.widget").ItemTouchHelper.ViewDropHandler;
	}
	namespace LinearLayoutManager {
		type AnchorInfo = import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager.AnchorInfo;
		type LayoutChunkResult = import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager.LayoutChunkResult;
		type LayoutState = import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager.LayoutState;
		type SavedState = import("ns:native/android/androidx.recyclerview.widget").LinearLayoutManager.SavedState;
	}
	namespace RecyclerView {
		type Adapter<VH = any> = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.Adapter<VH>;
		type AdapterDataObservable = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.AdapterDataObservable;
		type AdapterDataObserver = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.AdapterDataObserver;
		type ChildDrawingOrderCallback = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ChildDrawingOrderCallback;
		type EdgeEffectFactory = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.EdgeEffectFactory;
		type ItemAnimator = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemAnimator;
		type ItemDecoration = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemDecoration;
		type LayoutManager = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.LayoutManager;
		type LayoutParams = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.LayoutParams;
		type OnChildAttachStateChangeListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.OnChildAttachStateChangeListener;
		type OnFlingListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.OnFlingListener;
		type OnItemTouchListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.OnItemTouchListener;
		type OnScrollListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.OnScrollListener;
		type Orientation = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.Orientation;
		type RecycledViewPool = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.RecycledViewPool;
		type Recycler = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.Recycler;
		type RecyclerListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.RecyclerListener;
		type SavedState = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.SavedState;
		type SimpleOnItemTouchListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.SimpleOnItemTouchListener;
		type SmoothScroller = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.SmoothScroller;
		type State = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.State;
		type ViewCacheExtension = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ViewCacheExtension;
		type ViewFlinger = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ViewFlinger;
		type ViewHolder = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ViewHolder;
		namespace EdgeEffectFactory {
			type EdgeDirection = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.EdgeEffectFactory.EdgeDirection;
		}
		namespace ItemAnimator {
			type AdapterChanges = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemAnimator.AdapterChanges;
			type ItemAnimatorFinishedListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemAnimator.ItemAnimatorFinishedListener;
			type ItemAnimatorListener = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemAnimator.ItemAnimatorListener;
			type ItemHolderInfo = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.ItemAnimator.ItemHolderInfo;
		}
		namespace LayoutManager {
			type LayoutPrefetchRegistry = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.LayoutManager.LayoutPrefetchRegistry;
			type Properties = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.LayoutManager.Properties;
		}
		namespace RecycledViewPool {
			type ScrapData = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.RecycledViewPool.ScrapData;
		}
		namespace SmoothScroller {
			type Action = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.SmoothScroller.Action;
			type ScrollVectorProvider = import("ns:native/android/androidx.recyclerview.widget").RecyclerView.SmoothScroller.ScrollVectorProvider;
		}
	}
	namespace RecyclerViewAccessibilityDelegate {
		type ItemDelegate = import("ns:native/android/androidx.recyclerview.widget").RecyclerViewAccessibilityDelegate.ItemDelegate;
	}
	namespace SortedList {
		type BatchedCallback<T2 = any> = import("ns:native/android/androidx.recyclerview.widget").SortedList.BatchedCallback<T2>;
		type Callback<T2 = any> = import("ns:native/android/androidx.recyclerview.widget").SortedList.Callback<T2>;
	}
	namespace StaggeredGridLayoutManager {
		type AnchorInfo = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager.AnchorInfo;
		type LayoutParams = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager.LayoutParams;
		type LazySpanLookup = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager.LazySpanLookup;
		type SavedState = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager.SavedState;
		type Span = import("ns:native/android/androidx.recyclerview.widget").StaggeredGridLayoutManager.Span;
	}
}

declare namespace androidx.resourceinspection.annotation {
	const AppCompatShadowedAttributes: typeof import("ns:native/android/androidx.resourceinspection.annotation").AppCompatShadowedAttributes;
	type AppCompatShadowedAttributes = import("ns:native/android/androidx.resourceinspection.annotation").AppCompatShadowedAttributes;
	const Attribute: typeof import("ns:native/android/androidx.resourceinspection.annotation").Attribute;
	type Attribute = import("ns:native/android/androidx.resourceinspection.annotation").Attribute;
	namespace Attribute {
		type IntMap = import("ns:native/android/androidx.resourceinspection.annotation").Attribute.IntMap;
	}
}

declare namespace androidx.savedstate {
	const SavedStateRegistry: typeof import("ns:native/android/androidx.savedstate").SavedStateRegistry;
	type SavedStateRegistry = import("ns:native/android/androidx.savedstate").SavedStateRegistry;
	const SavedStateRegistryController: typeof import("ns:native/android/androidx.savedstate").SavedStateRegistryController;
	type SavedStateRegistryController = import("ns:native/android/androidx.savedstate").SavedStateRegistryController;
	const SavedStateRegistryOwner: typeof import("ns:native/android/androidx.savedstate").SavedStateRegistryOwner;
	type SavedStateRegistryOwner = import("ns:native/android/androidx.savedstate").SavedStateRegistryOwner;
	const ViewTreeSavedStateRegistryOwner: typeof import("ns:native/android/androidx.savedstate").ViewTreeSavedStateRegistryOwner;
	type ViewTreeSavedStateRegistryOwner = import("ns:native/android/androidx.savedstate").ViewTreeSavedStateRegistryOwner;
	namespace SavedStateRegistry {
		type AutoRecreated = import("ns:native/android/androidx.savedstate").SavedStateRegistry.AutoRecreated;
		type SavedStateProvider = import("ns:native/android/androidx.savedstate").SavedStateRegistry.SavedStateProvider;
	}
	namespace SavedStateRegistryController {
		type Companion = import("ns:native/android/androidx.savedstate").SavedStateRegistryController.Companion;
	}
}

declare namespace androidx.slidingpanelayout.widget {
	const SlidingPaneLayout: typeof import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout;
	type SlidingPaneLayout = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout;
	namespace SlidingPaneLayout {
		type androidxslidingpanelayoutwidgetSlidingPaneLayoutAccessibilityDelegate = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.androidxslidingpanelayoutwidgetSlidingPaneLayoutAccessibilityDelegate;
		type AccessibilityDelegate = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.AccessibilityDelegate;
		type LayoutParams = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.LayoutParams;
		type PanelSlideListener = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.PanelSlideListener;
		type SavedState = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.SavedState;
		type SimplePanelSlideListener = import("ns:native/android/androidx.slidingpanelayout.widget").SlidingPaneLayout.SimplePanelSlideListener;
	}
}

declare namespace androidx.startup {
	const AppInitializer: typeof import("ns:native/android/androidx.startup").AppInitializer;
	type AppInitializer = import("ns:native/android/androidx.startup").AppInitializer;
	const InitializationProvider: typeof import("ns:native/android/androidx.startup").InitializationProvider;
	type InitializationProvider = import("ns:native/android/androidx.startup").InitializationProvider;
	const Initializer: typeof import("ns:native/android/androidx.startup").Initializer;
	type Initializer<T = any> = import("ns:native/android/androidx.startup").Initializer<T>;
	const StartupException: typeof import("ns:native/android/androidx.startup").StartupException;
	type StartupException = import("ns:native/android/androidx.startup").StartupException;
	const StartupLogger: typeof import("ns:native/android/androidx.startup").StartupLogger;
	type StartupLogger = import("ns:native/android/androidx.startup").StartupLogger;
}

declare namespace androidx.swiperefreshlayout.widget {
	const CircleImageView: typeof import("ns:native/android/androidx.swiperefreshlayout.widget").CircleImageView;
	type CircleImageView = import("ns:native/android/androidx.swiperefreshlayout.widget").CircleImageView;
	const CircularProgressDrawable: typeof import("ns:native/android/androidx.swiperefreshlayout.widget").CircularProgressDrawable;
	type CircularProgressDrawable = import("ns:native/android/androidx.swiperefreshlayout.widget").CircularProgressDrawable;
	const SwipeRefreshLayout: typeof import("ns:native/android/androidx.swiperefreshlayout.widget").SwipeRefreshLayout;
	type SwipeRefreshLayout = import("ns:native/android/androidx.swiperefreshlayout.widget").SwipeRefreshLayout;
	namespace CircularProgressDrawable {
		type ProgressDrawableSize = import("ns:native/android/androidx.swiperefreshlayout.widget").CircularProgressDrawable.ProgressDrawableSize;
	}
	namespace SwipeRefreshLayout {
		type OnChildScrollUpCallback = import("ns:native/android/androidx.swiperefreshlayout.widget").SwipeRefreshLayout.OnChildScrollUpCallback;
		type OnRefreshListener = import("ns:native/android/androidx.swiperefreshlayout.widget").SwipeRefreshLayout.OnRefreshListener;
	}
}

declare namespace androidx.tracing {
	const Trace: typeof import("ns:native/android/androidx.tracing").Trace;
	type Trace = import("ns:native/android/androidx.tracing").Trace;
	const TraceApi18Impl: typeof import("ns:native/android/androidx.tracing").TraceApi18Impl;
	type TraceApi18Impl = import("ns:native/android/androidx.tracing").TraceApi18Impl;
	const TraceApi29Impl: typeof import("ns:native/android/androidx.tracing").TraceApi29Impl;
	type TraceApi29Impl = import("ns:native/android/androidx.tracing").TraceApi29Impl;
}

declare namespace androidx.transition {
	const ArcMotion: typeof import("ns:native/android/androidx.transition").ArcMotion;
	type ArcMotion = import("ns:native/android/androidx.transition").ArcMotion;
	const AutoTransition: typeof import("ns:native/android/androidx.transition").AutoTransition;
	type AutoTransition = import("ns:native/android/androidx.transition").AutoTransition;
	const CanvasUtils: typeof import("ns:native/android/androidx.transition").CanvasUtils;
	type CanvasUtils = import("ns:native/android/androidx.transition").CanvasUtils;
	const ChangeBounds: typeof import("ns:native/android/androidx.transition").ChangeBounds;
	type ChangeBounds = import("ns:native/android/androidx.transition").ChangeBounds;
	const ChangeClipBounds: typeof import("ns:native/android/androidx.transition").ChangeClipBounds;
	type ChangeClipBounds = import("ns:native/android/androidx.transition").ChangeClipBounds;
	const ChangeImageTransform: typeof import("ns:native/android/androidx.transition").ChangeImageTransform;
	type ChangeImageTransform = import("ns:native/android/androidx.transition").ChangeImageTransform;
	const ChangeScroll: typeof import("ns:native/android/androidx.transition").ChangeScroll;
	type ChangeScroll = import("ns:native/android/androidx.transition").ChangeScroll;
	const ChangeTransform: typeof import("ns:native/android/androidx.transition").ChangeTransform;
	type ChangeTransform = import("ns:native/android/androidx.transition").ChangeTransform;
	const CircularPropagation: typeof import("ns:native/android/androidx.transition").CircularPropagation;
	type CircularPropagation = import("ns:native/android/androidx.transition").CircularPropagation;
	const Explode: typeof import("ns:native/android/androidx.transition").Explode;
	type Explode = import("ns:native/android/androidx.transition").Explode;
	const Fade: typeof import("ns:native/android/androidx.transition").Fade;
	type Fade = import("ns:native/android/androidx.transition").Fade;
	const FloatArrayEvaluator: typeof import("ns:native/android/androidx.transition").FloatArrayEvaluator;
	type FloatArrayEvaluator = import("ns:native/android/androidx.transition").FloatArrayEvaluator;
	const FragmentTransitionSupport: typeof import("ns:native/android/androidx.transition").FragmentTransitionSupport;
	type FragmentTransitionSupport = import("ns:native/android/androidx.transition").FragmentTransitionSupport;
	const GhostView: typeof import("ns:native/android/androidx.transition").GhostView;
	type GhostView = import("ns:native/android/androidx.transition").GhostView;
	const GhostViewHolder: typeof import("ns:native/android/androidx.transition").GhostViewHolder;
	type GhostViewHolder = import("ns:native/android/androidx.transition").GhostViewHolder;
	const GhostViewPlatform: typeof import("ns:native/android/androidx.transition").GhostViewPlatform;
	type GhostViewPlatform = import("ns:native/android/androidx.transition").GhostViewPlatform;
	const GhostViewPort: typeof import("ns:native/android/androidx.transition").GhostViewPort;
	type GhostViewPort = import("ns:native/android/androidx.transition").GhostViewPort;
	const GhostViewUtils: typeof import("ns:native/android/androidx.transition").GhostViewUtils;
	type GhostViewUtils = import("ns:native/android/androidx.transition").GhostViewUtils;
	const ImageViewUtils: typeof import("ns:native/android/androidx.transition").ImageViewUtils;
	type ImageViewUtils = import("ns:native/android/androidx.transition").ImageViewUtils;
	const MatrixUtils: typeof import("ns:native/android/androidx.transition").MatrixUtils;
	type MatrixUtils = import("ns:native/android/androidx.transition").MatrixUtils;
	const ObjectAnimatorUtils: typeof import("ns:native/android/androidx.transition").ObjectAnimatorUtils;
	type ObjectAnimatorUtils = import("ns:native/android/androidx.transition").ObjectAnimatorUtils;
	const PathMotion: typeof import("ns:native/android/androidx.transition").PathMotion;
	type PathMotion = import("ns:native/android/androidx.transition").PathMotion;
	const PathProperty: typeof import("ns:native/android/androidx.transition").PathProperty;
	type PathProperty<T = any> = import("ns:native/android/androidx.transition").PathProperty<T>;
	const PatternPathMotion: typeof import("ns:native/android/androidx.transition").PatternPathMotion;
	type PatternPathMotion = import("ns:native/android/androidx.transition").PatternPathMotion;
	const PropertyValuesHolderUtils: typeof import("ns:native/android/androidx.transition").PropertyValuesHolderUtils;
	type PropertyValuesHolderUtils = import("ns:native/android/androidx.transition").PropertyValuesHolderUtils;
	const RectEvaluator: typeof import("ns:native/android/androidx.transition").RectEvaluator;
	type RectEvaluator = import("ns:native/android/androidx.transition").RectEvaluator;
	const Scene: typeof import("ns:native/android/androidx.transition").Scene;
	type Scene = import("ns:native/android/androidx.transition").Scene;
	const SidePropagation: typeof import("ns:native/android/androidx.transition").SidePropagation;
	type SidePropagation = import("ns:native/android/androidx.transition").SidePropagation;
	const Slide: typeof import("ns:native/android/androidx.transition").Slide;
	type Slide = import("ns:native/android/androidx.transition").Slide;
	const Styleable: typeof import("ns:native/android/androidx.transition").Styleable;
	type Styleable = import("ns:native/android/androidx.transition").Styleable;
	const Transition: typeof import("ns:native/android/androidx.transition").Transition;
	type Transition = import("ns:native/android/androidx.transition").Transition;
	const TransitionInflater: typeof import("ns:native/android/androidx.transition").TransitionInflater;
	type TransitionInflater = import("ns:native/android/androidx.transition").TransitionInflater;
	const TransitionListenerAdapter: typeof import("ns:native/android/androidx.transition").TransitionListenerAdapter;
	type TransitionListenerAdapter = import("ns:native/android/androidx.transition").TransitionListenerAdapter;
	const TransitionManager: typeof import("ns:native/android/androidx.transition").TransitionManager;
	type TransitionManager = import("ns:native/android/androidx.transition").TransitionManager;
	const TransitionPropagation: typeof import("ns:native/android/androidx.transition").TransitionPropagation;
	type TransitionPropagation = import("ns:native/android/androidx.transition").TransitionPropagation;
	const TransitionSeekController: typeof import("ns:native/android/androidx.transition").TransitionSeekController;
	type TransitionSeekController = import("ns:native/android/androidx.transition").TransitionSeekController;
	const TransitionSet: typeof import("ns:native/android/androidx.transition").TransitionSet;
	type TransitionSet = import("ns:native/android/androidx.transition").TransitionSet;
	const TransitionUtils: typeof import("ns:native/android/androidx.transition").TransitionUtils;
	type TransitionUtils = import("ns:native/android/androidx.transition").TransitionUtils;
	const TransitionValues: typeof import("ns:native/android/androidx.transition").TransitionValues;
	type TransitionValues = import("ns:native/android/androidx.transition").TransitionValues;
	const TransitionValuesMaps: typeof import("ns:native/android/androidx.transition").TransitionValuesMaps;
	type TransitionValuesMaps = import("ns:native/android/androidx.transition").TransitionValuesMaps;
	const TranslationAnimationCreator: typeof import("ns:native/android/androidx.transition").TranslationAnimationCreator;
	type TranslationAnimationCreator = import("ns:native/android/androidx.transition").TranslationAnimationCreator;
	const VelocityTracker1D: typeof import("ns:native/android/androidx.transition").VelocityTracker1D;
	type VelocityTracker1D = import("ns:native/android/androidx.transition").VelocityTracker1D;
	const ViewGroupUtils: typeof import("ns:native/android/androidx.transition").ViewGroupUtils;
	type ViewGroupUtils = import("ns:native/android/androidx.transition").ViewGroupUtils;
	const ViewUtils: typeof import("ns:native/android/androidx.transition").ViewUtils;
	type ViewUtils = import("ns:native/android/androidx.transition").ViewUtils;
	const ViewUtilsApi19: typeof import("ns:native/android/androidx.transition").ViewUtilsApi19;
	type ViewUtilsApi19 = import("ns:native/android/androidx.transition").ViewUtilsApi19;
	const ViewUtilsApi21: typeof import("ns:native/android/androidx.transition").ViewUtilsApi21;
	type ViewUtilsApi21 = import("ns:native/android/androidx.transition").ViewUtilsApi21;
	const ViewUtilsApi22: typeof import("ns:native/android/androidx.transition").ViewUtilsApi22;
	type ViewUtilsApi22 = import("ns:native/android/androidx.transition").ViewUtilsApi22;
	const ViewUtilsApi23: typeof import("ns:native/android/androidx.transition").ViewUtilsApi23;
	type ViewUtilsApi23 = import("ns:native/android/androidx.transition").ViewUtilsApi23;
	const ViewUtilsApi29: typeof import("ns:native/android/androidx.transition").ViewUtilsApi29;
	type ViewUtilsApi29 = import("ns:native/android/androidx.transition").ViewUtilsApi29;
	const Visibility: typeof import("ns:native/android/androidx.transition").Visibility;
	type Visibility = import("ns:native/android/androidx.transition").Visibility;
	const VisibilityPropagation: typeof import("ns:native/android/androidx.transition").VisibilityPropagation;
	type VisibilityPropagation = import("ns:native/android/androidx.transition").VisibilityPropagation;
	const WindowIdImpl: typeof import("ns:native/android/androidx.transition").WindowIdImpl;
	type WindowIdImpl = import("ns:native/android/androidx.transition").WindowIdImpl;
	namespace ChangeBounds {
		type ViewBounds = import("ns:native/android/androidx.transition").ChangeBounds.ViewBounds;
	}
	namespace ChangeTransform {
		type PathAnimatorMatrix = import("ns:native/android/androidx.transition").ChangeTransform.PathAnimatorMatrix;
	}
	namespace Slide {
		type CalculateSlideHorizontal = import("ns:native/android/androidx.transition").Slide.CalculateSlideHorizontal;
		type CalculateSlideVertical = import("ns:native/android/androidx.transition").Slide.CalculateSlideVertical;
		type GravityFlag = import("ns:native/android/androidx.transition").Slide.GravityFlag;
	}
	namespace Transition {
		type EpicenterCallback = import("ns:native/android/androidx.transition").Transition.EpicenterCallback;
		type MatchOrder = import("ns:native/android/androidx.transition").Transition.MatchOrder;
		type SeekController = import("ns:native/android/androidx.transition").Transition.SeekController;
		type TransitionListener = import("ns:native/android/androidx.transition").Transition.TransitionListener;
		type TransitionNotification = import("ns:native/android/androidx.transition").Transition.TransitionNotification;
	}
	namespace TransitionSet {
		type TransitionSetListener = import("ns:native/android/androidx.transition").TransitionSet.TransitionSetListener;
	}
	namespace Visibility {
		type Mode = import("ns:native/android/androidx.transition").Visibility.Mode;
	}
}

declare namespace androidx.vectordrawable.graphics.drawable {
	const AndroidResources: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").AndroidResources;
	type AndroidResources = import("ns:native/android/androidx.vectordrawable.graphics.drawable").AndroidResources;
	const Animatable2Compat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").Animatable2Compat;
	type Animatable2Compat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").Animatable2Compat;
	const AnimatedVectorDrawableCompat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimatedVectorDrawableCompat;
	type AnimatedVectorDrawableCompat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimatedVectorDrawableCompat;
	const AnimationUtilsCompat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimationUtilsCompat;
	type AnimationUtilsCompat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimationUtilsCompat;
	const AnimatorInflaterCompat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimatorInflaterCompat;
	type AnimatorInflaterCompat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").AnimatorInflaterCompat;
	const ArgbEvaluator: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").ArgbEvaluator;
	type ArgbEvaluator = import("ns:native/android/androidx.vectordrawable.graphics.drawable").ArgbEvaluator;
	const PathInterpolatorCompat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").PathInterpolatorCompat;
	type PathInterpolatorCompat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").PathInterpolatorCompat;
	const VectorDrawableCommon: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").VectorDrawableCommon;
	type VectorDrawableCommon = import("ns:native/android/androidx.vectordrawable.graphics.drawable").VectorDrawableCommon;
	const VectorDrawableCompat: typeof import("ns:native/android/androidx.vectordrawable.graphics.drawable").VectorDrawableCompat;
	type VectorDrawableCompat = import("ns:native/android/androidx.vectordrawable.graphics.drawable").VectorDrawableCompat;
	namespace Animatable2Compat {
		type AnimationCallback = import("ns:native/android/androidx.vectordrawable.graphics.drawable").Animatable2Compat.AnimationCallback;
	}
}

declare namespace androidx.versionedparcelable {
	const CustomVersionedParcelable: typeof import("ns:native/android/androidx.versionedparcelable").CustomVersionedParcelable;
	type CustomVersionedParcelable = import("ns:native/android/androidx.versionedparcelable").CustomVersionedParcelable;
	const NonParcelField: typeof import("ns:native/android/androidx.versionedparcelable").NonParcelField;
	type NonParcelField = import("ns:native/android/androidx.versionedparcelable").NonParcelField;
	const ParcelField: typeof import("ns:native/android/androidx.versionedparcelable").ParcelField;
	type ParcelField = import("ns:native/android/androidx.versionedparcelable").ParcelField;
	const ParcelImpl: typeof import("ns:native/android/androidx.versionedparcelable").ParcelImpl;
	type ParcelImpl = import("ns:native/android/androidx.versionedparcelable").ParcelImpl;
	const ParcelUtils: typeof import("ns:native/android/androidx.versionedparcelable").ParcelUtils;
	type ParcelUtils = import("ns:native/android/androidx.versionedparcelable").ParcelUtils;
	const VersionedParcel: typeof import("ns:native/android/androidx.versionedparcelable").VersionedParcel;
	type VersionedParcel = import("ns:native/android/androidx.versionedparcelable").VersionedParcel;
	const VersionedParcelParcel: typeof import("ns:native/android/androidx.versionedparcelable").VersionedParcelParcel;
	type VersionedParcelParcel = import("ns:native/android/androidx.versionedparcelable").VersionedParcelParcel;
	const VersionedParcelStream: typeof import("ns:native/android/androidx.versionedparcelable").VersionedParcelStream;
	type VersionedParcelStream = import("ns:native/android/androidx.versionedparcelable").VersionedParcelStream;
	const VersionedParcelable: typeof import("ns:native/android/androidx.versionedparcelable").VersionedParcelable;
	type VersionedParcelable = import("ns:native/android/androidx.versionedparcelable").VersionedParcelable;
	const VersionedParcelize: typeof import("ns:native/android/androidx.versionedparcelable").VersionedParcelize;
	type VersionedParcelize = import("ns:native/android/androidx.versionedparcelable").VersionedParcelize;
	namespace VersionedParcel {
		type ParcelException = import("ns:native/android/androidx.versionedparcelable").VersionedParcel.ParcelException;
	}
}

declare namespace androidx.viewpager.widget {
	const PagerAdapter: typeof import("ns:native/android/androidx.viewpager.widget").PagerAdapter;
	type PagerAdapter = import("ns:native/android/androidx.viewpager.widget").PagerAdapter;
	const PagerTabStrip: typeof import("ns:native/android/androidx.viewpager.widget").PagerTabStrip;
	type PagerTabStrip = import("ns:native/android/androidx.viewpager.widget").PagerTabStrip;
	const PagerTitleStrip: typeof import("ns:native/android/androidx.viewpager.widget").PagerTitleStrip;
	type PagerTitleStrip = import("ns:native/android/androidx.viewpager.widget").PagerTitleStrip;
	const ViewPager: typeof import("ns:native/android/androidx.viewpager.widget").ViewPager;
	type ViewPager = import("ns:native/android/androidx.viewpager.widget").ViewPager;
	namespace ViewPager {
		type DecorView = import("ns:native/android/androidx.viewpager.widget").ViewPager.DecorView;
		type ItemInfo = import("ns:native/android/androidx.viewpager.widget").ViewPager.ItemInfo;
		type LayoutParams = import("ns:native/android/androidx.viewpager.widget").ViewPager.LayoutParams;
		type MyAccessibilityDelegate = import("ns:native/android/androidx.viewpager.widget").ViewPager.MyAccessibilityDelegate;
		type OnAdapterChangeListener = import("ns:native/android/androidx.viewpager.widget").ViewPager.OnAdapterChangeListener;
		type OnPageChangeListener = import("ns:native/android/androidx.viewpager.widget").ViewPager.OnPageChangeListener;
		type PageTransformer = import("ns:native/android/androidx.viewpager.widget").ViewPager.PageTransformer;
		type SavedState = import("ns:native/android/androidx.viewpager.widget").ViewPager.SavedState;
		type SimpleOnPageChangeListener = import("ns:native/android/androidx.viewpager.widget").ViewPager.SimpleOnPageChangeListener;
		type ViewPositionComparator = import("ns:native/android/androidx.viewpager.widget").ViewPager.ViewPositionComparator;
	}
}

declare namespace androidx.viewpager2.adapter {
	const FragmentStateAdapter: typeof import("ns:native/android/androidx.viewpager2.adapter").FragmentStateAdapter;
	type FragmentStateAdapter = import("ns:native/android/androidx.viewpager2.adapter").FragmentStateAdapter;
	const FragmentViewHolder: typeof import("ns:native/android/androidx.viewpager2.adapter").FragmentViewHolder;
	type FragmentViewHolder = import("ns:native/android/androidx.viewpager2.adapter").FragmentViewHolder;
	const StatefulAdapter: typeof import("ns:native/android/androidx.viewpager2.adapter").StatefulAdapter;
	type StatefulAdapter = import("ns:native/android/androidx.viewpager2.adapter").StatefulAdapter;
	namespace FragmentStateAdapter {
		type FragmentMaxLifecycleEnforcer = import("ns:native/android/androidx.viewpager2.adapter").FragmentStateAdapter.FragmentMaxLifecycleEnforcer;
	}
}

declare namespace androidx.viewpager2.widget {
	const AnimateLayoutChangeDetector: typeof import("ns:native/android/androidx.viewpager2.widget").AnimateLayoutChangeDetector;
	type AnimateLayoutChangeDetector = import("ns:native/android/androidx.viewpager2.widget").AnimateLayoutChangeDetector;
	const CompositeOnPageChangeCallback: typeof import("ns:native/android/androidx.viewpager2.widget").CompositeOnPageChangeCallback;
	type CompositeOnPageChangeCallback = import("ns:native/android/androidx.viewpager2.widget").CompositeOnPageChangeCallback;
	const CompositePageTransformer: typeof import("ns:native/android/androidx.viewpager2.widget").CompositePageTransformer;
	type CompositePageTransformer = import("ns:native/android/androidx.viewpager2.widget").CompositePageTransformer;
	const FakeDrag: typeof import("ns:native/android/androidx.viewpager2.widget").FakeDrag;
	type FakeDrag = import("ns:native/android/androidx.viewpager2.widget").FakeDrag;
	const MarginPageTransformer: typeof import("ns:native/android/androidx.viewpager2.widget").MarginPageTransformer;
	type MarginPageTransformer = import("ns:native/android/androidx.viewpager2.widget").MarginPageTransformer;
	const PageTransformerAdapter: typeof import("ns:native/android/androidx.viewpager2.widget").PageTransformerAdapter;
	type PageTransformerAdapter = import("ns:native/android/androidx.viewpager2.widget").PageTransformerAdapter;
	const ScrollEventAdapter: typeof import("ns:native/android/androidx.viewpager2.widget").ScrollEventAdapter;
	type ScrollEventAdapter = import("ns:native/android/androidx.viewpager2.widget").ScrollEventAdapter;
	const ViewPager2: typeof import("ns:native/android/androidx.viewpager2.widget").ViewPager2;
	type ViewPager2 = import("ns:native/android/androidx.viewpager2.widget").ViewPager2;
	namespace ViewPager2 {
		type AccessibilityProvider = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.AccessibilityProvider;
		type BasicAccessibilityProvider = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.BasicAccessibilityProvider;
		type DataSetChangeObserver = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.DataSetChangeObserver;
		type OffscreenPageLimit = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.OffscreenPageLimit;
		type OnPageChangeCallback = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.OnPageChangeCallback;
		type Orientation = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.Orientation;
		type PageAwareAccessibilityProvider = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.PageAwareAccessibilityProvider;
		type PageTransformer = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.PageTransformer;
		type SavedState = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.SavedState;
		type ScrollState = import("ns:native/android/androidx.viewpager2.widget").ViewPager2.ScrollState;
	}
}

declare namespace com.google.android.material.animation {
	const AnimatableView: typeof import("ns:native/android/com.google.android.material.animation").AnimatableView;
	type AnimatableView = import("ns:native/android/com.google.android.material.animation").AnimatableView;
	const AnimationUtils: typeof import("ns:native/android/com.google.android.material.animation").AnimationUtils;
	type AnimationUtils = import("ns:native/android/com.google.android.material.animation").AnimationUtils;
	const AnimatorSetCompat: typeof import("ns:native/android/com.google.android.material.animation").AnimatorSetCompat;
	type AnimatorSetCompat = import("ns:native/android/com.google.android.material.animation").AnimatorSetCompat;
	const ArgbEvaluatorCompat: typeof import("ns:native/android/com.google.android.material.animation").ArgbEvaluatorCompat;
	type ArgbEvaluatorCompat = import("ns:native/android/com.google.android.material.animation").ArgbEvaluatorCompat;
	const ChildrenAlphaProperty: typeof import("ns:native/android/com.google.android.material.animation").ChildrenAlphaProperty;
	type ChildrenAlphaProperty = import("ns:native/android/com.google.android.material.animation").ChildrenAlphaProperty;
	const DrawableAlphaProperty: typeof import("ns:native/android/com.google.android.material.animation").DrawableAlphaProperty;
	type DrawableAlphaProperty = import("ns:native/android/com.google.android.material.animation").DrawableAlphaProperty;
	const ImageMatrixProperty: typeof import("ns:native/android/com.google.android.material.animation").ImageMatrixProperty;
	type ImageMatrixProperty = import("ns:native/android/com.google.android.material.animation").ImageMatrixProperty;
	const MatrixEvaluator: typeof import("ns:native/android/com.google.android.material.animation").MatrixEvaluator;
	type MatrixEvaluator = import("ns:native/android/com.google.android.material.animation").MatrixEvaluator;
	const MotionSpec: typeof import("ns:native/android/com.google.android.material.animation").MotionSpec;
	type MotionSpec = import("ns:native/android/com.google.android.material.animation").MotionSpec;
	const MotionTiming: typeof import("ns:native/android/com.google.android.material.animation").MotionTiming;
	type MotionTiming = import("ns:native/android/com.google.android.material.animation").MotionTiming;
	const Positioning: typeof import("ns:native/android/com.google.android.material.animation").Positioning;
	type Positioning = import("ns:native/android/com.google.android.material.animation").Positioning;
	const TransformationCallback: typeof import("ns:native/android/com.google.android.material.animation").TransformationCallback;
	type TransformationCallback<T = any> = import("ns:native/android/com.google.android.material.animation").TransformationCallback<T>;
	namespace AnimatableView {
		type Listener = import("ns:native/android/com.google.android.material.animation").AnimatableView.Listener;
	}
}

declare namespace com.google.android.material.appbar {
	const AppBarLayout: typeof import("ns:native/android/com.google.android.material.appbar").AppBarLayout;
	type AppBarLayout = import("ns:native/android/com.google.android.material.appbar").AppBarLayout;
	const CollapsingToolbarLayout: typeof import("ns:native/android/com.google.android.material.appbar").CollapsingToolbarLayout;
	type CollapsingToolbarLayout = import("ns:native/android/com.google.android.material.appbar").CollapsingToolbarLayout;
	const HeaderBehavior: typeof import("ns:native/android/com.google.android.material.appbar").HeaderBehavior;
	type HeaderBehavior<V = any> = import("ns:native/android/com.google.android.material.appbar").HeaderBehavior<V>;
	const HeaderScrollingViewBehavior: typeof import("ns:native/android/com.google.android.material.appbar").HeaderScrollingViewBehavior;
	type HeaderScrollingViewBehavior = import("ns:native/android/com.google.android.material.appbar").HeaderScrollingViewBehavior;
	const MaterialToolbar: typeof import("ns:native/android/com.google.android.material.appbar").MaterialToolbar;
	type MaterialToolbar = import("ns:native/android/com.google.android.material.appbar").MaterialToolbar;
	const ViewOffsetBehavior: typeof import("ns:native/android/com.google.android.material.appbar").ViewOffsetBehavior;
	type ViewOffsetBehavior<V = any> = import("ns:native/android/com.google.android.material.appbar").ViewOffsetBehavior<V>;
	const ViewOffsetHelper: typeof import("ns:native/android/com.google.android.material.appbar").ViewOffsetHelper;
	type ViewOffsetHelper = import("ns:native/android/com.google.android.material.appbar").ViewOffsetHelper;
	const ViewUtilsLollipop: typeof import("ns:native/android/com.google.android.material.appbar").ViewUtilsLollipop;
	type ViewUtilsLollipop = import("ns:native/android/com.google.android.material.appbar").ViewUtilsLollipop;
	namespace AppBarLayout {
		type BaseBehavior<T = any> = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.BaseBehavior<T>;
		type BaseOnOffsetChangedListener<T = any> = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.BaseOnOffsetChangedListener<T>;
		type Behavior = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.Behavior;
		type ChildScrollEffect = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.ChildScrollEffect;
		type CompressChildScrollEffect = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.CompressChildScrollEffect;
		type LayoutParams = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.LayoutParams;
		type LiftOnScrollListener = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.LiftOnScrollListener;
		type OnOffsetChangedListener = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.OnOffsetChangedListener;
		type ScrollingViewBehavior = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.ScrollingViewBehavior;
		namespace Behavior {
			type DragCallback = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.Behavior.DragCallback;
		}
		namespace LayoutParams {
			type ScrollEffect = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.LayoutParams.ScrollEffect;
			type ScrollFlags = import("ns:native/android/com.google.android.material.appbar").AppBarLayout.LayoutParams.ScrollFlags;
		}
	}
	namespace CollapsingToolbarLayout {
		type LayoutParams = import("ns:native/android/com.google.android.material.appbar").CollapsingToolbarLayout.LayoutParams;
		type StaticLayoutBuilderConfigurer = import("ns:native/android/com.google.android.material.appbar").CollapsingToolbarLayout.StaticLayoutBuilderConfigurer;
		type TitleCollapseMode = import("ns:native/android/com.google.android.material.appbar").CollapsingToolbarLayout.TitleCollapseMode;
	}
}

declare namespace com.google.android.material.badge {
	const BadgeDrawable: typeof import("ns:native/android/com.google.android.material.badge").BadgeDrawable;
	type BadgeDrawable = import("ns:native/android/com.google.android.material.badge").BadgeDrawable;
	const BadgeState: typeof import("ns:native/android/com.google.android.material.badge").BadgeState;
	type BadgeState = import("ns:native/android/com.google.android.material.badge").BadgeState;
	const BadgeUtils: typeof import("ns:native/android/com.google.android.material.badge").BadgeUtils;
	type BadgeUtils = import("ns:native/android/com.google.android.material.badge").BadgeUtils;
	const ExperimentalBadgeUtils: typeof import("ns:native/android/com.google.android.material.badge").ExperimentalBadgeUtils;
	type ExperimentalBadgeUtils = import("ns:native/android/com.google.android.material.badge").ExperimentalBadgeUtils;
	namespace BadgeDrawable {
		type BadgeGravity = import("ns:native/android/com.google.android.material.badge").BadgeDrawable.BadgeGravity;
	}
	namespace BadgeState {
		type State = import("ns:native/android/com.google.android.material.badge").BadgeState.State;
	}
}

declare namespace com.google.android.material.behavior {
	const HideBottomViewOnScrollBehavior: typeof import("ns:native/android/com.google.android.material.behavior").HideBottomViewOnScrollBehavior;
	type HideBottomViewOnScrollBehavior<V = any> = import("ns:native/android/com.google.android.material.behavior").HideBottomViewOnScrollBehavior<V>;
	const SwipeDismissBehavior: typeof import("ns:native/android/com.google.android.material.behavior").SwipeDismissBehavior;
	type SwipeDismissBehavior<V = any> = import("ns:native/android/com.google.android.material.behavior").SwipeDismissBehavior<V>;
	namespace HideBottomViewOnScrollBehavior {
		type OnScrollStateChangedListener = import("ns:native/android/com.google.android.material.behavior").HideBottomViewOnScrollBehavior.OnScrollStateChangedListener;
		type ScrollState = import("ns:native/android/com.google.android.material.behavior").HideBottomViewOnScrollBehavior.ScrollState;
	}
	namespace SwipeDismissBehavior {
		type OnDismissListener = import("ns:native/android/com.google.android.material.behavior").SwipeDismissBehavior.OnDismissListener;
	}
}

declare namespace com.google.android.material.bottomappbar {
	const BottomAppBar: typeof import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar;
	type BottomAppBar = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar;
	const BottomAppBarTopEdgeTreatment: typeof import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBarTopEdgeTreatment;
	type BottomAppBarTopEdgeTreatment = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBarTopEdgeTreatment;
	namespace BottomAppBar {
		type AnimationListener = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.AnimationListener;
		type Behavior = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.Behavior;
		type FabAlignmentMode = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.FabAlignmentMode;
		type FabAnchorMode = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.FabAnchorMode;
		type FabAnimationMode = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.FabAnimationMode;
		type MenuAlignmentMode = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.MenuAlignmentMode;
		type SavedState = import("ns:native/android/com.google.android.material.bottomappbar").BottomAppBar.SavedState;
	}
}

declare namespace com.google.android.material.bottomnavigation {
	const BottomNavigationItemView: typeof import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationItemView;
	type BottomNavigationItemView = import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationItemView;
	const BottomNavigationMenuView: typeof import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationMenuView;
	type BottomNavigationMenuView = import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationMenuView;
	const BottomNavigationView: typeof import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationView;
	type BottomNavigationView = import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationView;
	const LabelVisibilityMode: typeof import("ns:native/android/com.google.android.material.bottomnavigation").LabelVisibilityMode;
	type LabelVisibilityMode = import("ns:native/android/com.google.android.material.bottomnavigation").LabelVisibilityMode;
	namespace BottomNavigationView {
		type OnNavigationItemReselectedListener = import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationView.OnNavigationItemReselectedListener;
		type OnNavigationItemSelectedListener = import("ns:native/android/com.google.android.material.bottomnavigation").BottomNavigationView.OnNavigationItemSelectedListener;
	}
}

declare namespace com.google.android.material.bottomsheet {
	const BottomSheetBehavior: typeof import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior;
	type BottomSheetBehavior<V = any> = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior<V>;
	const BottomSheetDialog: typeof import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDialog;
	type BottomSheetDialog = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDialog;
	const BottomSheetDialogFragment: typeof import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDialogFragment;
	type BottomSheetDialogFragment = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDialogFragment;
	const BottomSheetDragHandleView: typeof import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDragHandleView;
	type BottomSheetDragHandleView = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetDragHandleView;
	namespace BottomSheetBehavior {
		type BottomSheetCallback = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior.BottomSheetCallback;
		type SaveFlags = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior.SaveFlags;
		type SavedState = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior.SavedState;
		type StableState = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior.StableState;
		type State = import("ns:native/android/com.google.android.material.bottomsheet").BottomSheetBehavior.State;
	}
}

declare namespace com.google.android.material.button {
	const MaterialButton: typeof import("ns:native/android/com.google.android.material.button").MaterialButton;
	type MaterialButton = import("ns:native/android/com.google.android.material.button").MaterialButton;
	const MaterialButtonHelper: typeof import("ns:native/android/com.google.android.material.button").MaterialButtonHelper;
	type MaterialButtonHelper = import("ns:native/android/com.google.android.material.button").MaterialButtonHelper;
	const MaterialButtonToggleGroup: typeof import("ns:native/android/com.google.android.material.button").MaterialButtonToggleGroup;
	type MaterialButtonToggleGroup = import("ns:native/android/com.google.android.material.button").MaterialButtonToggleGroup;
	namespace MaterialButton {
		type IconGravity = import("ns:native/android/com.google.android.material.button").MaterialButton.IconGravity;
		type OnCheckedChangeListener = import("ns:native/android/com.google.android.material.button").MaterialButton.OnCheckedChangeListener;
		type OnPressedChangeListener = import("ns:native/android/com.google.android.material.button").MaterialButton.OnPressedChangeListener;
		type SavedState = import("ns:native/android/com.google.android.material.button").MaterialButton.SavedState;
	}
	namespace MaterialButtonToggleGroup {
		type OnButtonCheckedListener = import("ns:native/android/com.google.android.material.button").MaterialButtonToggleGroup.OnButtonCheckedListener;
	}
}

declare namespace com.google.android.material.canvas {
	const CanvasCompat: typeof import("ns:native/android/com.google.android.material.canvas").CanvasCompat;
	type CanvasCompat = import("ns:native/android/com.google.android.material.canvas").CanvasCompat;
}

declare namespace com.google.android.material.card {
	const MaterialCardView: typeof import("ns:native/android/com.google.android.material.card").MaterialCardView;
	type MaterialCardView = import("ns:native/android/com.google.android.material.card").MaterialCardView;
	const MaterialCardViewHelper: typeof import("ns:native/android/com.google.android.material.card").MaterialCardViewHelper;
	type MaterialCardViewHelper = import("ns:native/android/com.google.android.material.card").MaterialCardViewHelper;
	namespace MaterialCardView {
		type CheckedIconGravity = import("ns:native/android/com.google.android.material.card").MaterialCardView.CheckedIconGravity;
		type OnCheckedChangeListener = import("ns:native/android/com.google.android.material.card").MaterialCardView.OnCheckedChangeListener;
	}
}

declare namespace com.google.android.material.checkbox {
	const MaterialCheckBox: typeof import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox;
	type MaterialCheckBox = import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox;
	namespace MaterialCheckBox {
		type CheckedState = import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox.CheckedState;
		type OnCheckedStateChangedListener = import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox.OnCheckedStateChangedListener;
		type OnErrorChangedListener = import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox.OnErrorChangedListener;
		type SavedState = import("ns:native/android/com.google.android.material.checkbox").MaterialCheckBox.SavedState;
	}
}

declare namespace com.google.android.material.chip {
	const Chip: typeof import("ns:native/android/com.google.android.material.chip").Chip;
	type Chip = import("ns:native/android/com.google.android.material.chip").Chip;
	const ChipDrawable: typeof import("ns:native/android/com.google.android.material.chip").ChipDrawable;
	type ChipDrawable = import("ns:native/android/com.google.android.material.chip").ChipDrawable;
	const ChipGroup: typeof import("ns:native/android/com.google.android.material.chip").ChipGroup;
	type ChipGroup = import("ns:native/android/com.google.android.material.chip").ChipGroup;
	namespace ChipDrawable {
		type Delegate = import("ns:native/android/com.google.android.material.chip").ChipDrawable.Delegate;
	}
	namespace ChipGroup {
		type LayoutParams = import("ns:native/android/com.google.android.material.chip").ChipGroup.LayoutParams;
		type OnCheckedChangeListener = import("ns:native/android/com.google.android.material.chip").ChipGroup.OnCheckedChangeListener;
		type OnCheckedStateChangeListener = import("ns:native/android/com.google.android.material.chip").ChipGroup.OnCheckedStateChangeListener;
	}
}

declare namespace com.google.android.material.circularreveal {
	const CircularRevealCompat: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealCompat;
	type CircularRevealCompat = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealCompat;
	const CircularRevealFrameLayout: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealFrameLayout;
	type CircularRevealFrameLayout = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealFrameLayout;
	const CircularRevealGridLayout: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealGridLayout;
	type CircularRevealGridLayout = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealGridLayout;
	const CircularRevealHelper: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealHelper;
	type CircularRevealHelper = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealHelper;
	const CircularRevealLinearLayout: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealLinearLayout;
	type CircularRevealLinearLayout = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealLinearLayout;
	const CircularRevealRelativeLayout: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealRelativeLayout;
	type CircularRevealRelativeLayout = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealRelativeLayout;
	const CircularRevealWidget: typeof import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget;
	type CircularRevealWidget = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget;
	namespace CircularRevealHelper {
		type Delegate = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealHelper.Delegate;
		type Strategy = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealHelper.Strategy;
	}
	namespace CircularRevealWidget {
		type CircularRevealEvaluator = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget.CircularRevealEvaluator;
		type CircularRevealProperty = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget.CircularRevealProperty;
		type CircularRevealScrimColorProperty = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget.CircularRevealScrimColorProperty;
		type RevealInfo = import("ns:native/android/com.google.android.material.circularreveal").CircularRevealWidget.RevealInfo;
	}
}

declare namespace com.google.android.material.circularreveal.cardview {
	const CircularRevealCardView: typeof import("ns:native/android/com.google.android.material.circularreveal.cardview").CircularRevealCardView;
	type CircularRevealCardView = import("ns:native/android/com.google.android.material.circularreveal.cardview").CircularRevealCardView;
}

declare namespace com.google.android.material.circularreveal.coordinatorlayout {
	const CircularRevealCoordinatorLayout: typeof import("ns:native/android/com.google.android.material.circularreveal.coordinatorlayout").CircularRevealCoordinatorLayout;
	type CircularRevealCoordinatorLayout = import("ns:native/android/com.google.android.material.circularreveal.coordinatorlayout").CircularRevealCoordinatorLayout;
}

declare namespace com.google.android.material.color {
	const ColorResourcesLoaderCreator: typeof import("ns:native/android/com.google.android.material.color").ColorResourcesLoaderCreator;
	type ColorResourcesLoaderCreator = import("ns:native/android/com.google.android.material.color").ColorResourcesLoaderCreator;
	const ColorResourcesOverride: typeof import("ns:native/android/com.google.android.material.color").ColorResourcesOverride;
	type ColorResourcesOverride = import("ns:native/android/com.google.android.material.color").ColorResourcesOverride;
	const ColorResourcesTableCreator: typeof import("ns:native/android/com.google.android.material.color").ColorResourcesTableCreator;
	type ColorResourcesTableCreator = import("ns:native/android/com.google.android.material.color").ColorResourcesTableCreator;
	const ColorRoles: typeof import("ns:native/android/com.google.android.material.color").ColorRoles;
	type ColorRoles = import("ns:native/android/com.google.android.material.color").ColorRoles;
	const DynamicColors: typeof import("ns:native/android/com.google.android.material.color").DynamicColors;
	type DynamicColors = import("ns:native/android/com.google.android.material.color").DynamicColors;
	const DynamicColorsOptions: typeof import("ns:native/android/com.google.android.material.color").DynamicColorsOptions;
	type DynamicColorsOptions = import("ns:native/android/com.google.android.material.color").DynamicColorsOptions;
	const HarmonizedColorAttributes: typeof import("ns:native/android/com.google.android.material.color").HarmonizedColorAttributes;
	type HarmonizedColorAttributes = import("ns:native/android/com.google.android.material.color").HarmonizedColorAttributes;
	const HarmonizedColors: typeof import("ns:native/android/com.google.android.material.color").HarmonizedColors;
	type HarmonizedColors = import("ns:native/android/com.google.android.material.color").HarmonizedColors;
	const HarmonizedColorsOptions: typeof import("ns:native/android/com.google.android.material.color").HarmonizedColorsOptions;
	type HarmonizedColorsOptions = import("ns:native/android/com.google.android.material.color").HarmonizedColorsOptions;
	const MaterialColorUtilitiesHelper: typeof import("ns:native/android/com.google.android.material.color").MaterialColorUtilitiesHelper;
	type MaterialColorUtilitiesHelper = import("ns:native/android/com.google.android.material.color").MaterialColorUtilitiesHelper;
	const MaterialColors: typeof import("ns:native/android/com.google.android.material.color").MaterialColors;
	type MaterialColors = import("ns:native/android/com.google.android.material.color").MaterialColors;
	const ResourcesLoaderColorResourcesOverride: typeof import("ns:native/android/com.google.android.material.color").ResourcesLoaderColorResourcesOverride;
	type ResourcesLoaderColorResourcesOverride = import("ns:native/android/com.google.android.material.color").ResourcesLoaderColorResourcesOverride;
	const ResourcesLoaderUtils: typeof import("ns:native/android/com.google.android.material.color").ResourcesLoaderUtils;
	type ResourcesLoaderUtils = import("ns:native/android/com.google.android.material.color").ResourcesLoaderUtils;
	const ThemeUtils: typeof import("ns:native/android/com.google.android.material.color").ThemeUtils;
	type ThemeUtils = import("ns:native/android/com.google.android.material.color").ThemeUtils;
	namespace DynamicColors {
		type OnAppliedCallback = import("ns:native/android/com.google.android.material.color").DynamicColors.OnAppliedCallback;
		type Precondition = import("ns:native/android/com.google.android.material.color").DynamicColors.Precondition;
	}
	namespace DynamicColorsOptions {
		type Builder = import("ns:native/android/com.google.android.material.color").DynamicColorsOptions.Builder;
	}
	namespace HarmonizedColorsOptions {
		type Builder = import("ns:native/android/com.google.android.material.color").HarmonizedColorsOptions.Builder;
	}
}

declare namespace com.google.android.material.color.utilities {
	const Blend: typeof import("ns:native/android/com.google.android.material.color.utilities").Blend;
	type Blend = import("ns:native/android/com.google.android.material.color.utilities").Blend;
	const Cam16: typeof import("ns:native/android/com.google.android.material.color.utilities").Cam16;
	type Cam16 = import("ns:native/android/com.google.android.material.color.utilities").Cam16;
	const ColorUtils: typeof import("ns:native/android/com.google.android.material.color.utilities").ColorUtils;
	type ColorUtils = import("ns:native/android/com.google.android.material.color.utilities").ColorUtils;
	const CorePalette: typeof import("ns:native/android/com.google.android.material.color.utilities").CorePalette;
	type CorePalette = import("ns:native/android/com.google.android.material.color.utilities").CorePalette;
	const Hct: typeof import("ns:native/android/com.google.android.material.color.utilities").Hct;
	type Hct = import("ns:native/android/com.google.android.material.color.utilities").Hct;
	const HctSolver: typeof import("ns:native/android/com.google.android.material.color.utilities").HctSolver;
	type HctSolver = import("ns:native/android/com.google.android.material.color.utilities").HctSolver;
	const MathUtils: typeof import("ns:native/android/com.google.android.material.color.utilities").MathUtils;
	type MathUtils = import("ns:native/android/com.google.android.material.color.utilities").MathUtils;
	const PointProvider: typeof import("ns:native/android/com.google.android.material.color.utilities").PointProvider;
	type PointProvider = import("ns:native/android/com.google.android.material.color.utilities").PointProvider;
	const PointProviderLab: typeof import("ns:native/android/com.google.android.material.color.utilities").PointProviderLab;
	type PointProviderLab = import("ns:native/android/com.google.android.material.color.utilities").PointProviderLab;
	const Quantizer: typeof import("ns:native/android/com.google.android.material.color.utilities").Quantizer;
	type Quantizer = import("ns:native/android/com.google.android.material.color.utilities").Quantizer;
	const QuantizerCelebi: typeof import("ns:native/android/com.google.android.material.color.utilities").QuantizerCelebi;
	type QuantizerCelebi = import("ns:native/android/com.google.android.material.color.utilities").QuantizerCelebi;
	const QuantizerMap: typeof import("ns:native/android/com.google.android.material.color.utilities").QuantizerMap;
	type QuantizerMap = import("ns:native/android/com.google.android.material.color.utilities").QuantizerMap;
	const QuantizerResult: typeof import("ns:native/android/com.google.android.material.color.utilities").QuantizerResult;
	type QuantizerResult = import("ns:native/android/com.google.android.material.color.utilities").QuantizerResult;
	const QuantizerWsmeans: typeof import("ns:native/android/com.google.android.material.color.utilities").QuantizerWsmeans;
	type QuantizerWsmeans = import("ns:native/android/com.google.android.material.color.utilities").QuantizerWsmeans;
	const QuantizerWu: typeof import("ns:native/android/com.google.android.material.color.utilities").QuantizerWu;
	type QuantizerWu = import("ns:native/android/com.google.android.material.color.utilities").QuantizerWu;
	const Scheme: typeof import("ns:native/android/com.google.android.material.color.utilities").Scheme;
	type Scheme = import("ns:native/android/com.google.android.material.color.utilities").Scheme;
	const Score: typeof import("ns:native/android/com.google.android.material.color.utilities").Score;
	type Score = import("ns:native/android/com.google.android.material.color.utilities").Score;
	const TonalPalette: typeof import("ns:native/android/com.google.android.material.color.utilities").TonalPalette;
	type TonalPalette = import("ns:native/android/com.google.android.material.color.utilities").TonalPalette;
	const ViewingConditions: typeof import("ns:native/android/com.google.android.material.color.utilities").ViewingConditions;
	type ViewingConditions = import("ns:native/android/com.google.android.material.color.utilities").ViewingConditions;
	namespace Score {
		type ScoredComparator = import("ns:native/android/com.google.android.material.color.utilities").Score.ScoredComparator;
	}
}

declare namespace com.google.android.material.datepicker {
	const CalendarConstraints: typeof import("ns:native/android/com.google.android.material.datepicker").CalendarConstraints;
	type CalendarConstraints = import("ns:native/android/com.google.android.material.datepicker").CalendarConstraints;
	const CalendarItemStyle: typeof import("ns:native/android/com.google.android.material.datepicker").CalendarItemStyle;
	type CalendarItemStyle = import("ns:native/android/com.google.android.material.datepicker").CalendarItemStyle;
	const CalendarStyle: typeof import("ns:native/android/com.google.android.material.datepicker").CalendarStyle;
	type CalendarStyle = import("ns:native/android/com.google.android.material.datepicker").CalendarStyle;
	const CompositeDateValidator: typeof import("ns:native/android/com.google.android.material.datepicker").CompositeDateValidator;
	type CompositeDateValidator = import("ns:native/android/com.google.android.material.datepicker").CompositeDateValidator;
	const DateFormatTextWatcher: typeof import("ns:native/android/com.google.android.material.datepicker").DateFormatTextWatcher;
	type DateFormatTextWatcher = import("ns:native/android/com.google.android.material.datepicker").DateFormatTextWatcher;
	const DateSelector: typeof import("ns:native/android/com.google.android.material.datepicker").DateSelector;
	type DateSelector<S = any> = import("ns:native/android/com.google.android.material.datepicker").DateSelector<S>;
	const DateStrings: typeof import("ns:native/android/com.google.android.material.datepicker").DateStrings;
	type DateStrings = import("ns:native/android/com.google.android.material.datepicker").DateStrings;
	const DateValidatorPointBackward: typeof import("ns:native/android/com.google.android.material.datepicker").DateValidatorPointBackward;
	type DateValidatorPointBackward = import("ns:native/android/com.google.android.material.datepicker").DateValidatorPointBackward;
	const DateValidatorPointForward: typeof import("ns:native/android/com.google.android.material.datepicker").DateValidatorPointForward;
	type DateValidatorPointForward = import("ns:native/android/com.google.android.material.datepicker").DateValidatorPointForward;
	const DayViewDecorator: typeof import("ns:native/android/com.google.android.material.datepicker").DayViewDecorator;
	type DayViewDecorator = import("ns:native/android/com.google.android.material.datepicker").DayViewDecorator;
	const DaysOfWeekAdapter: typeof import("ns:native/android/com.google.android.material.datepicker").DaysOfWeekAdapter;
	type DaysOfWeekAdapter = import("ns:native/android/com.google.android.material.datepicker").DaysOfWeekAdapter;
	const MaterialCalendar: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialCalendar;
	type MaterialCalendar<S = any> = import("ns:native/android/com.google.android.material.datepicker").MaterialCalendar<S>;
	const MaterialCalendarGridView: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialCalendarGridView;
	type MaterialCalendarGridView = import("ns:native/android/com.google.android.material.datepicker").MaterialCalendarGridView;
	const MaterialDatePicker: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialDatePicker;
	type MaterialDatePicker<S = any> = import("ns:native/android/com.google.android.material.datepicker").MaterialDatePicker<S>;
	const MaterialPickerOnPositiveButtonClickListener: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialPickerOnPositiveButtonClickListener;
	type MaterialPickerOnPositiveButtonClickListener<S = any> = import("ns:native/android/com.google.android.material.datepicker").MaterialPickerOnPositiveButtonClickListener<S>;
	const MaterialStyledDatePickerDialog: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialStyledDatePickerDialog;
	type MaterialStyledDatePickerDialog = import("ns:native/android/com.google.android.material.datepicker").MaterialStyledDatePickerDialog;
	const MaterialTextInputPicker: typeof import("ns:native/android/com.google.android.material.datepicker").MaterialTextInputPicker;
	type MaterialTextInputPicker<S = any> = import("ns:native/android/com.google.android.material.datepicker").MaterialTextInputPicker<S>;
	const Month: typeof import("ns:native/android/com.google.android.material.datepicker").Month;
	type Month = import("ns:native/android/com.google.android.material.datepicker").Month;
	const MonthAdapter: typeof import("ns:native/android/com.google.android.material.datepicker").MonthAdapter;
	type MonthAdapter = import("ns:native/android/com.google.android.material.datepicker").MonthAdapter;
	const MonthsPagerAdapter: typeof import("ns:native/android/com.google.android.material.datepicker").MonthsPagerAdapter;
	type MonthsPagerAdapter = import("ns:native/android/com.google.android.material.datepicker").MonthsPagerAdapter;
	const OnSelectionChangedListener: typeof import("ns:native/android/com.google.android.material.datepicker").OnSelectionChangedListener;
	type OnSelectionChangedListener<S = any> = import("ns:native/android/com.google.android.material.datepicker").OnSelectionChangedListener<S>;
	const PickerFragment: typeof import("ns:native/android/com.google.android.material.datepicker").PickerFragment;
	type PickerFragment<S = any> = import("ns:native/android/com.google.android.material.datepicker").PickerFragment<S>;
	const RangeDateSelector: typeof import("ns:native/android/com.google.android.material.datepicker").RangeDateSelector;
	type RangeDateSelector = import("ns:native/android/com.google.android.material.datepicker").RangeDateSelector;
	const SingleDateSelector: typeof import("ns:native/android/com.google.android.material.datepicker").SingleDateSelector;
	type SingleDateSelector = import("ns:native/android/com.google.android.material.datepicker").SingleDateSelector;
	const SmoothCalendarLayoutManager: typeof import("ns:native/android/com.google.android.material.datepicker").SmoothCalendarLayoutManager;
	type SmoothCalendarLayoutManager = import("ns:native/android/com.google.android.material.datepicker").SmoothCalendarLayoutManager;
	const TimeSource: typeof import("ns:native/android/com.google.android.material.datepicker").TimeSource;
	type TimeSource = import("ns:native/android/com.google.android.material.datepicker").TimeSource;
	const UtcDates: typeof import("ns:native/android/com.google.android.material.datepicker").UtcDates;
	type UtcDates = import("ns:native/android/com.google.android.material.datepicker").UtcDates;
	const YearGridAdapter: typeof import("ns:native/android/com.google.android.material.datepicker").YearGridAdapter;
	type YearGridAdapter = import("ns:native/android/com.google.android.material.datepicker").YearGridAdapter;
	namespace CalendarConstraints {
		type Builder = import("ns:native/android/com.google.android.material.datepicker").CalendarConstraints.Builder;
		type DateValidator = import("ns:native/android/com.google.android.material.datepicker").CalendarConstraints.DateValidator;
	}
	namespace MaterialCalendar {
		type CalendarSelector = import("ns:native/android/com.google.android.material.datepicker").MaterialCalendar.CalendarSelector;
		type OnDayClickListener = import("ns:native/android/com.google.android.material.datepicker").MaterialCalendar.OnDayClickListener;
	}
	namespace MaterialDatePicker {
		type Builder<S = any> = import("ns:native/android/com.google.android.material.datepicker").MaterialDatePicker.Builder<S>;
		type InputMode = import("ns:native/android/com.google.android.material.datepicker").MaterialDatePicker.InputMode;
	}
}

declare namespace com.google.android.material.dialog {
	const InsetDialogOnTouchListener: typeof import("ns:native/android/com.google.android.material.dialog").InsetDialogOnTouchListener;
	type InsetDialogOnTouchListener = import("ns:native/android/com.google.android.material.dialog").InsetDialogOnTouchListener;
	const MaterialAlertDialogBuilder: typeof import("ns:native/android/com.google.android.material.dialog").MaterialAlertDialogBuilder;
	type MaterialAlertDialogBuilder = import("ns:native/android/com.google.android.material.dialog").MaterialAlertDialogBuilder;
	const MaterialDialogs: typeof import("ns:native/android/com.google.android.material.dialog").MaterialDialogs;
	type MaterialDialogs = import("ns:native/android/com.google.android.material.dialog").MaterialDialogs;
}

declare namespace com.google.android.material.divider {
	const MaterialDivider: typeof import("ns:native/android/com.google.android.material.divider").MaterialDivider;
	type MaterialDivider = import("ns:native/android/com.google.android.material.divider").MaterialDivider;
	const MaterialDividerItemDecoration: typeof import("ns:native/android/com.google.android.material.divider").MaterialDividerItemDecoration;
	type MaterialDividerItemDecoration = import("ns:native/android/com.google.android.material.divider").MaterialDividerItemDecoration;
}

declare namespace com.google.android.material.drawable {
	const DrawableUtils: typeof import("ns:native/android/com.google.android.material.drawable").DrawableUtils;
	type DrawableUtils = import("ns:native/android/com.google.android.material.drawable").DrawableUtils;
}

declare namespace com.google.android.material.elevation {
	const ElevationOverlayProvider: typeof import("ns:native/android/com.google.android.material.elevation").ElevationOverlayProvider;
	type ElevationOverlayProvider = import("ns:native/android/com.google.android.material.elevation").ElevationOverlayProvider;
	const SurfaceColors: typeof import("ns:native/android/com.google.android.material.elevation").SurfaceColors;
	type SurfaceColors = import("ns:native/android/com.google.android.material.elevation").SurfaceColors;
}

declare namespace com.google.android.material.expandable {
	const ExpandableTransformationWidget: typeof import("ns:native/android/com.google.android.material.expandable").ExpandableTransformationWidget;
	type ExpandableTransformationWidget = import("ns:native/android/com.google.android.material.expandable").ExpandableTransformationWidget;
	const ExpandableWidget: typeof import("ns:native/android/com.google.android.material.expandable").ExpandableWidget;
	type ExpandableWidget = import("ns:native/android/com.google.android.material.expandable").ExpandableWidget;
	const ExpandableWidgetHelper: typeof import("ns:native/android/com.google.android.material.expandable").ExpandableWidgetHelper;
	type ExpandableWidgetHelper = import("ns:native/android/com.google.android.material.expandable").ExpandableWidgetHelper;
}

declare namespace com.google.android.material.floatingactionbutton {
	const AnimatorTracker: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").AnimatorTracker;
	type AnimatorTracker = import("ns:native/android/com.google.android.material.floatingactionbutton").AnimatorTracker;
	const BaseMotionStrategy: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").BaseMotionStrategy;
	type BaseMotionStrategy = import("ns:native/android/com.google.android.material.floatingactionbutton").BaseMotionStrategy;
	const BorderDrawable: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").BorderDrawable;
	type BorderDrawable = import("ns:native/android/com.google.android.material.floatingactionbutton").BorderDrawable;
	const ExtendedFloatingActionButton: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton;
	type ExtendedFloatingActionButton = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton;
	const FloatingActionButton: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton;
	type FloatingActionButton = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton;
	const FloatingActionButtonImpl: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButtonImpl;
	type FloatingActionButtonImpl = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButtonImpl;
	const FloatingActionButtonImplLollipop: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButtonImplLollipop;
	type FloatingActionButtonImplLollipop = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButtonImplLollipop;
	const MotionStrategy: typeof import("ns:native/android/com.google.android.material.floatingactionbutton").MotionStrategy;
	type MotionStrategy = import("ns:native/android/com.google.android.material.floatingactionbutton").MotionStrategy;
	namespace ExtendedFloatingActionButton {
		type ChangeSizeStrategy = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.ChangeSizeStrategy;
		type ExtendedFloatingActionButtonBehavior<T = any> = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.ExtendedFloatingActionButtonBehavior<T>;
		type HideStrategy = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.HideStrategy;
		type OnChangedCallback = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.OnChangedCallback;
		type ShowStrategy = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.ShowStrategy;
		type Size = import("ns:native/android/com.google.android.material.floatingactionbutton").ExtendedFloatingActionButton.Size;
	}
	namespace FloatingActionButton {
		type BaseBehavior<T = any> = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton.BaseBehavior<T>;
		type Behavior = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton.Behavior;
		type OnVisibilityChangedListener = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton.OnVisibilityChangedListener;
		type Size = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton.Size;
		type TransformationCallbackWrapper<T = any> = import("ns:native/android/com.google.android.material.floatingactionbutton").FloatingActionButton.TransformationCallbackWrapper<T>;
	}
}

declare namespace com.google.android.material.imageview {
	const ShapeableImageView: typeof import("ns:native/android/com.google.android.material.imageview").ShapeableImageView;
	type ShapeableImageView = import("ns:native/android/com.google.android.material.imageview").ShapeableImageView;
	namespace ShapeableImageView {
		type OutlineProvider = import("ns:native/android/com.google.android.material.imageview").ShapeableImageView.OutlineProvider;
	}
}

declare namespace com.google.android.material.internal {
	const BaselineLayout: typeof import("ns:native/android/com.google.android.material.internal").BaselineLayout;
	type BaselineLayout = import("ns:native/android/com.google.android.material.internal").BaselineLayout;
	const CheckableGroup: typeof import("ns:native/android/com.google.android.material.internal").CheckableGroup;
	type CheckableGroup<T = any> = import("ns:native/android/com.google.android.material.internal").CheckableGroup<T>;
	const CheckableImageButton: typeof import("ns:native/android/com.google.android.material.internal").CheckableImageButton;
	type CheckableImageButton = import("ns:native/android/com.google.android.material.internal").CheckableImageButton;
	const ClippableRoundedCornerLayout: typeof import("ns:native/android/com.google.android.material.internal").ClippableRoundedCornerLayout;
	type ClippableRoundedCornerLayout = import("ns:native/android/com.google.android.material.internal").ClippableRoundedCornerLayout;
	const CollapsingTextHelper: typeof import("ns:native/android/com.google.android.material.internal").CollapsingTextHelper;
	type CollapsingTextHelper = import("ns:native/android/com.google.android.material.internal").CollapsingTextHelper;
	const ContextUtils: typeof import("ns:native/android/com.google.android.material.internal").ContextUtils;
	type ContextUtils = import("ns:native/android/com.google.android.material.internal").ContextUtils;
	const DescendantOffsetUtils: typeof import("ns:native/android/com.google.android.material.internal").DescendantOffsetUtils;
	type DescendantOffsetUtils = import("ns:native/android/com.google.android.material.internal").DescendantOffsetUtils;
	const EdgeToEdgeUtils: typeof import("ns:native/android/com.google.android.material.internal").EdgeToEdgeUtils;
	type EdgeToEdgeUtils = import("ns:native/android/com.google.android.material.internal").EdgeToEdgeUtils;
	const ExpandCollapseAnimationHelper: typeof import("ns:native/android/com.google.android.material.internal").ExpandCollapseAnimationHelper;
	type ExpandCollapseAnimationHelper = import("ns:native/android/com.google.android.material.internal").ExpandCollapseAnimationHelper;
	const Experimental: typeof import("ns:native/android/com.google.android.material.internal").Experimental;
	type Experimental = import("ns:native/android/com.google.android.material.internal").Experimental;
	const FadeThroughDrawable: typeof import("ns:native/android/com.google.android.material.internal").FadeThroughDrawable;
	type FadeThroughDrawable = import("ns:native/android/com.google.android.material.internal").FadeThroughDrawable;
	const FadeThroughUpdateListener: typeof import("ns:native/android/com.google.android.material.internal").FadeThroughUpdateListener;
	type FadeThroughUpdateListener = import("ns:native/android/com.google.android.material.internal").FadeThroughUpdateListener;
	const FadeThroughUtils: typeof import("ns:native/android/com.google.android.material.internal").FadeThroughUtils;
	type FadeThroughUtils = import("ns:native/android/com.google.android.material.internal").FadeThroughUtils;
	const FlowLayout: typeof import("ns:native/android/com.google.android.material.internal").FlowLayout;
	type FlowLayout = import("ns:native/android/com.google.android.material.internal").FlowLayout;
	const ForegroundLinearLayout: typeof import("ns:native/android/com.google.android.material.internal").ForegroundLinearLayout;
	type ForegroundLinearLayout = import("ns:native/android/com.google.android.material.internal").ForegroundLinearLayout;
	const ManufacturerUtils: typeof import("ns:native/android/com.google.android.material.internal").ManufacturerUtils;
	type ManufacturerUtils = import("ns:native/android/com.google.android.material.internal").ManufacturerUtils;
	const MaterialCheckable: typeof import("ns:native/android/com.google.android.material.internal").MaterialCheckable;
	type MaterialCheckable<T = any> = import("ns:native/android/com.google.android.material.internal").MaterialCheckable<T>;
	const MultiViewUpdateListener: typeof import("ns:native/android/com.google.android.material.internal").MultiViewUpdateListener;
	type MultiViewUpdateListener = import("ns:native/android/com.google.android.material.internal").MultiViewUpdateListener;
	const NavigationMenu: typeof import("ns:native/android/com.google.android.material.internal").NavigationMenu;
	type NavigationMenu = import("ns:native/android/com.google.android.material.internal").NavigationMenu;
	const NavigationMenuItemView: typeof import("ns:native/android/com.google.android.material.internal").NavigationMenuItemView;
	type NavigationMenuItemView = import("ns:native/android/com.google.android.material.internal").NavigationMenuItemView;
	const NavigationMenuPresenter: typeof import("ns:native/android/com.google.android.material.internal").NavigationMenuPresenter;
	type NavigationMenuPresenter = import("ns:native/android/com.google.android.material.internal").NavigationMenuPresenter;
	const NavigationMenuView: typeof import("ns:native/android/com.google.android.material.internal").NavigationMenuView;
	type NavigationMenuView = import("ns:native/android/com.google.android.material.internal").NavigationMenuView;
	const NavigationSubMenu: typeof import("ns:native/android/com.google.android.material.internal").NavigationSubMenu;
	type NavigationSubMenu = import("ns:native/android/com.google.android.material.internal").NavigationSubMenu;
	const ParcelableSparseArray: typeof import("ns:native/android/com.google.android.material.internal").ParcelableSparseArray;
	type ParcelableSparseArray = import("ns:native/android/com.google.android.material.internal").ParcelableSparseArray;
	const ParcelableSparseBooleanArray: typeof import("ns:native/android/com.google.android.material.internal").ParcelableSparseBooleanArray;
	type ParcelableSparseBooleanArray = import("ns:native/android/com.google.android.material.internal").ParcelableSparseBooleanArray;
	const ParcelableSparseIntArray: typeof import("ns:native/android/com.google.android.material.internal").ParcelableSparseIntArray;
	type ParcelableSparseIntArray = import("ns:native/android/com.google.android.material.internal").ParcelableSparseIntArray;
	const RectEvaluator: typeof import("ns:native/android/com.google.android.material.internal").RectEvaluator;
	type RectEvaluator = import("ns:native/android/com.google.android.material.internal").RectEvaluator;
	const ReversableAnimatedValueInterpolator: typeof import("ns:native/android/com.google.android.material.internal").ReversableAnimatedValueInterpolator;
	type ReversableAnimatedValueInterpolator = import("ns:native/android/com.google.android.material.internal").ReversableAnimatedValueInterpolator;
	const ScrimInsetsFrameLayout: typeof import("ns:native/android/com.google.android.material.internal").ScrimInsetsFrameLayout;
	type ScrimInsetsFrameLayout = import("ns:native/android/com.google.android.material.internal").ScrimInsetsFrameLayout;
	const StateListAnimator: typeof import("ns:native/android/com.google.android.material.internal").StateListAnimator;
	type StateListAnimator = import("ns:native/android/com.google.android.material.internal").StateListAnimator;
	const StaticLayoutBuilderCompat: typeof import("ns:native/android/com.google.android.material.internal").StaticLayoutBuilderCompat;
	type StaticLayoutBuilderCompat = import("ns:native/android/com.google.android.material.internal").StaticLayoutBuilderCompat;
	const StaticLayoutBuilderConfigurer: typeof import("ns:native/android/com.google.android.material.internal").StaticLayoutBuilderConfigurer;
	type StaticLayoutBuilderConfigurer = import("ns:native/android/com.google.android.material.internal").StaticLayoutBuilderConfigurer;
	const TextDrawableHelper: typeof import("ns:native/android/com.google.android.material.internal").TextDrawableHelper;
	type TextDrawableHelper = import("ns:native/android/com.google.android.material.internal").TextDrawableHelper;
	const TextScale: typeof import("ns:native/android/com.google.android.material.internal").TextScale;
	type TextScale = import("ns:native/android/com.google.android.material.internal").TextScale;
	const TextWatcherAdapter: typeof import("ns:native/android/com.google.android.material.internal").TextWatcherAdapter;
	type TextWatcherAdapter = import("ns:native/android/com.google.android.material.internal").TextWatcherAdapter;
	const ThemeEnforcement: typeof import("ns:native/android/com.google.android.material.internal").ThemeEnforcement;
	type ThemeEnforcement = import("ns:native/android/com.google.android.material.internal").ThemeEnforcement;
	const ToolbarUtils: typeof import("ns:native/android/com.google.android.material.internal").ToolbarUtils;
	type ToolbarUtils = import("ns:native/android/com.google.android.material.internal").ToolbarUtils;
	const TouchObserverFrameLayout: typeof import("ns:native/android/com.google.android.material.internal").TouchObserverFrameLayout;
	type TouchObserverFrameLayout = import("ns:native/android/com.google.android.material.internal").TouchObserverFrameLayout;
	const ViewGroupOverlayApi14: typeof import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayApi14;
	type ViewGroupOverlayApi14 = import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayApi14;
	const ViewGroupOverlayApi18: typeof import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayApi18;
	type ViewGroupOverlayApi18 = import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayApi18;
	const ViewGroupOverlayImpl: typeof import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayImpl;
	type ViewGroupOverlayImpl = import("ns:native/android/com.google.android.material.internal").ViewGroupOverlayImpl;
	const ViewOverlayApi14: typeof import("ns:native/android/com.google.android.material.internal").ViewOverlayApi14;
	type ViewOverlayApi14 = import("ns:native/android/com.google.android.material.internal").ViewOverlayApi14;
	const ViewOverlayApi18: typeof import("ns:native/android/com.google.android.material.internal").ViewOverlayApi18;
	type ViewOverlayApi18 = import("ns:native/android/com.google.android.material.internal").ViewOverlayApi18;
	const ViewOverlayImpl: typeof import("ns:native/android/com.google.android.material.internal").ViewOverlayImpl;
	type ViewOverlayImpl = import("ns:native/android/com.google.android.material.internal").ViewOverlayImpl;
	const ViewUtils: typeof import("ns:native/android/com.google.android.material.internal").ViewUtils;
	type ViewUtils = import("ns:native/android/com.google.android.material.internal").ViewUtils;
	const VisibilityAwareImageButton: typeof import("ns:native/android/com.google.android.material.internal").VisibilityAwareImageButton;
	type VisibilityAwareImageButton = import("ns:native/android/com.google.android.material.internal").VisibilityAwareImageButton;
	namespace CheckableGroup {
		type OnCheckedStateChangeListener = import("ns:native/android/com.google.android.material.internal").CheckableGroup.OnCheckedStateChangeListener;
	}
	namespace CheckableImageButton {
		type SavedState = import("ns:native/android/com.google.android.material.internal").CheckableImageButton.SavedState;
	}
	namespace MaterialCheckable {
		type OnCheckedChangeListener<C = any> = import("ns:native/android/com.google.android.material.internal").MaterialCheckable.OnCheckedChangeListener<C>;
	}
	namespace MultiViewUpdateListener {
		type Listener = import("ns:native/android/com.google.android.material.internal").MultiViewUpdateListener.Listener;
	}
	namespace StateListAnimator {
		type Tuple = import("ns:native/android/com.google.android.material.internal").StateListAnimator.Tuple;
	}
	namespace TextDrawableHelper {
		type TextDrawableDelegate = import("ns:native/android/com.google.android.material.internal").TextDrawableHelper.TextDrawableDelegate;
	}
	namespace ViewUtils {
		type OnApplyWindowInsetsListener = import("ns:native/android/com.google.android.material.internal").ViewUtils.OnApplyWindowInsetsListener;
		type RelativePadding = import("ns:native/android/com.google.android.material.internal").ViewUtils.RelativePadding;
	}
}

declare namespace com.google.android.material.materialswitch {
	const MaterialSwitch: typeof import("ns:native/android/com.google.android.material.materialswitch").MaterialSwitch;
	type MaterialSwitch = import("ns:native/android/com.google.android.material.materialswitch").MaterialSwitch;
}

declare namespace com.google.android.material.math {
	const MathUtils: typeof import("ns:native/android/com.google.android.material.math").MathUtils;
	type MathUtils = import("ns:native/android/com.google.android.material.math").MathUtils;
}

declare namespace com.google.android.material.motion {
	const MotionUtils: typeof import("ns:native/android/com.google.android.material.motion").MotionUtils;
	type MotionUtils = import("ns:native/android/com.google.android.material.motion").MotionUtils;
}

declare namespace com.google.android.material.navigation {
	const NavigationBarItemView: typeof import("ns:native/android/com.google.android.material.navigation").NavigationBarItemView;
	type NavigationBarItemView = import("ns:native/android/com.google.android.material.navigation").NavigationBarItemView;
	const NavigationBarMenu: typeof import("ns:native/android/com.google.android.material.navigation").NavigationBarMenu;
	type NavigationBarMenu = import("ns:native/android/com.google.android.material.navigation").NavigationBarMenu;
	const NavigationBarMenuView: typeof import("ns:native/android/com.google.android.material.navigation").NavigationBarMenuView;
	type NavigationBarMenuView = import("ns:native/android/com.google.android.material.navigation").NavigationBarMenuView;
	const NavigationBarPresenter: typeof import("ns:native/android/com.google.android.material.navigation").NavigationBarPresenter;
	type NavigationBarPresenter = import("ns:native/android/com.google.android.material.navigation").NavigationBarPresenter;
	const NavigationBarView: typeof import("ns:native/android/com.google.android.material.navigation").NavigationBarView;
	type NavigationBarView = import("ns:native/android/com.google.android.material.navigation").NavigationBarView;
	const NavigationView: typeof import("ns:native/android/com.google.android.material.navigation").NavigationView;
	type NavigationView = import("ns:native/android/com.google.android.material.navigation").NavigationView;
	namespace NavigationBarPresenter {
		type SavedState = import("ns:native/android/com.google.android.material.navigation").NavigationBarPresenter.SavedState;
	}
	namespace NavigationBarView {
		type LabelVisibility = import("ns:native/android/com.google.android.material.navigation").NavigationBarView.LabelVisibility;
		type OnItemReselectedListener = import("ns:native/android/com.google.android.material.navigation").NavigationBarView.OnItemReselectedListener;
		type OnItemSelectedListener = import("ns:native/android/com.google.android.material.navigation").NavigationBarView.OnItemSelectedListener;
		type SavedState = import("ns:native/android/com.google.android.material.navigation").NavigationBarView.SavedState;
	}
	namespace NavigationView {
		type OnNavigationItemSelectedListener = import("ns:native/android/com.google.android.material.navigation").NavigationView.OnNavigationItemSelectedListener;
		type SavedState = import("ns:native/android/com.google.android.material.navigation").NavigationView.SavedState;
	}
}

declare namespace com.google.android.material.navigationrail {
	const NavigationRailItemView: typeof import("ns:native/android/com.google.android.material.navigationrail").NavigationRailItemView;
	type NavigationRailItemView = import("ns:native/android/com.google.android.material.navigationrail").NavigationRailItemView;
	const NavigationRailMenuView: typeof import("ns:native/android/com.google.android.material.navigationrail").NavigationRailMenuView;
	type NavigationRailMenuView = import("ns:native/android/com.google.android.material.navigationrail").NavigationRailMenuView;
	const NavigationRailView: typeof import("ns:native/android/com.google.android.material.navigationrail").NavigationRailView;
	type NavigationRailView = import("ns:native/android/com.google.android.material.navigationrail").NavigationRailView;
}

declare namespace com.google.android.material.progressindicator {
	const AnimatorDurationScaleProvider: typeof import("ns:native/android/com.google.android.material.progressindicator").AnimatorDurationScaleProvider;
	type AnimatorDurationScaleProvider = import("ns:native/android/com.google.android.material.progressindicator").AnimatorDurationScaleProvider;
	const BaseProgressIndicator: typeof import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicator;
	type BaseProgressIndicator<S = any> = import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicator<S>;
	const BaseProgressIndicatorSpec: typeof import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicatorSpec;
	type BaseProgressIndicatorSpec = import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicatorSpec;
	const CircularDrawingDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").CircularDrawingDelegate;
	type CircularDrawingDelegate = import("ns:native/android/com.google.android.material.progressindicator").CircularDrawingDelegate;
	const CircularIndeterminateAnimatorDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").CircularIndeterminateAnimatorDelegate;
	type CircularIndeterminateAnimatorDelegate = import("ns:native/android/com.google.android.material.progressindicator").CircularIndeterminateAnimatorDelegate;
	const CircularProgressIndicator: typeof import("ns:native/android/com.google.android.material.progressindicator").CircularProgressIndicator;
	type CircularProgressIndicator = import("ns:native/android/com.google.android.material.progressindicator").CircularProgressIndicator;
	const CircularProgressIndicatorSpec: typeof import("ns:native/android/com.google.android.material.progressindicator").CircularProgressIndicatorSpec;
	type CircularProgressIndicatorSpec = import("ns:native/android/com.google.android.material.progressindicator").CircularProgressIndicatorSpec;
	const DeterminateDrawable: typeof import("ns:native/android/com.google.android.material.progressindicator").DeterminateDrawable;
	type DeterminateDrawable<S = any> = import("ns:native/android/com.google.android.material.progressindicator").DeterminateDrawable<S>;
	const DrawableWithAnimatedVisibilityChange: typeof import("ns:native/android/com.google.android.material.progressindicator").DrawableWithAnimatedVisibilityChange;
	type DrawableWithAnimatedVisibilityChange = import("ns:native/android/com.google.android.material.progressindicator").DrawableWithAnimatedVisibilityChange;
	const DrawingDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").DrawingDelegate;
	type DrawingDelegate<S = any> = import("ns:native/android/com.google.android.material.progressindicator").DrawingDelegate<S>;
	const IndeterminateAnimatorDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").IndeterminateAnimatorDelegate;
	type IndeterminateAnimatorDelegate<T = any> = import("ns:native/android/com.google.android.material.progressindicator").IndeterminateAnimatorDelegate<T>;
	const IndeterminateDrawable: typeof import("ns:native/android/com.google.android.material.progressindicator").IndeterminateDrawable;
	type IndeterminateDrawable<S = any> = import("ns:native/android/com.google.android.material.progressindicator").IndeterminateDrawable<S>;
	const LinearDrawingDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").LinearDrawingDelegate;
	type LinearDrawingDelegate = import("ns:native/android/com.google.android.material.progressindicator").LinearDrawingDelegate;
	const LinearIndeterminateContiguousAnimatorDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").LinearIndeterminateContiguousAnimatorDelegate;
	type LinearIndeterminateContiguousAnimatorDelegate = import("ns:native/android/com.google.android.material.progressindicator").LinearIndeterminateContiguousAnimatorDelegate;
	const LinearIndeterminateDisjointAnimatorDelegate: typeof import("ns:native/android/com.google.android.material.progressindicator").LinearIndeterminateDisjointAnimatorDelegate;
	type LinearIndeterminateDisjointAnimatorDelegate = import("ns:native/android/com.google.android.material.progressindicator").LinearIndeterminateDisjointAnimatorDelegate;
	const LinearProgressIndicator: typeof import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicator;
	type LinearProgressIndicator = import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicator;
	const LinearProgressIndicatorSpec: typeof import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicatorSpec;
	type LinearProgressIndicatorSpec = import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicatorSpec;
	namespace BaseProgressIndicator {
		type HideAnimationBehavior = import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicator.HideAnimationBehavior;
		type ShowAnimationBehavior = import("ns:native/android/com.google.android.material.progressindicator").BaseProgressIndicator.ShowAnimationBehavior;
	}
	namespace CircularProgressIndicator {
		type IndicatorDirection = import("ns:native/android/com.google.android.material.progressindicator").CircularProgressIndicator.IndicatorDirection;
	}
	namespace LinearProgressIndicator {
		type IndeterminateAnimationType = import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicator.IndeterminateAnimationType;
		type IndicatorDirection = import("ns:native/android/com.google.android.material.progressindicator").LinearProgressIndicator.IndicatorDirection;
	}
}

declare namespace com.google.android.material.radiobutton {
	const MaterialRadioButton: typeof import("ns:native/android/com.google.android.material.radiobutton").MaterialRadioButton;
	type MaterialRadioButton = import("ns:native/android/com.google.android.material.radiobutton").MaterialRadioButton;
}

declare namespace com.google.android.material.resources {
	const CancelableFontCallback: typeof import("ns:native/android/com.google.android.material.resources").CancelableFontCallback;
	type CancelableFontCallback = import("ns:native/android/com.google.android.material.resources").CancelableFontCallback;
	const MaterialAttributes: typeof import("ns:native/android/com.google.android.material.resources").MaterialAttributes;
	type MaterialAttributes = import("ns:native/android/com.google.android.material.resources").MaterialAttributes;
	const MaterialResources: typeof import("ns:native/android/com.google.android.material.resources").MaterialResources;
	type MaterialResources = import("ns:native/android/com.google.android.material.resources").MaterialResources;
	const TextAppearance: typeof import("ns:native/android/com.google.android.material.resources").TextAppearance;
	type TextAppearance = import("ns:native/android/com.google.android.material.resources").TextAppearance;
	const TextAppearanceConfig: typeof import("ns:native/android/com.google.android.material.resources").TextAppearanceConfig;
	type TextAppearanceConfig = import("ns:native/android/com.google.android.material.resources").TextAppearanceConfig;
	const TextAppearanceFontCallback: typeof import("ns:native/android/com.google.android.material.resources").TextAppearanceFontCallback;
	type TextAppearanceFontCallback = import("ns:native/android/com.google.android.material.resources").TextAppearanceFontCallback;
	const TypefaceUtils: typeof import("ns:native/android/com.google.android.material.resources").TypefaceUtils;
	type TypefaceUtils = import("ns:native/android/com.google.android.material.resources").TypefaceUtils;
	namespace CancelableFontCallback {
		type ApplyFont = import("ns:native/android/com.google.android.material.resources").CancelableFontCallback.ApplyFont;
	}
}

declare namespace com.google.android.material.ripple {
	const RippleDrawableCompat: typeof import("ns:native/android/com.google.android.material.ripple").RippleDrawableCompat;
	type RippleDrawableCompat = import("ns:native/android/com.google.android.material.ripple").RippleDrawableCompat;
	const RippleUtils: typeof import("ns:native/android/com.google.android.material.ripple").RippleUtils;
	type RippleUtils = import("ns:native/android/com.google.android.material.ripple").RippleUtils;
	namespace RippleDrawableCompat {
		type RippleDrawableCompatState = import("ns:native/android/com.google.android.material.ripple").RippleDrawableCompat.RippleDrawableCompatState;
	}
}

declare namespace com.google.android.material.search {
	const SearchBar: typeof import("ns:native/android/com.google.android.material.search").SearchBar;
	type SearchBar = import("ns:native/android/com.google.android.material.search").SearchBar;
	const SearchBarAnimationHelper: typeof import("ns:native/android/com.google.android.material.search").SearchBarAnimationHelper;
	type SearchBarAnimationHelper = import("ns:native/android/com.google.android.material.search").SearchBarAnimationHelper;
	const SearchView: typeof import("ns:native/android/com.google.android.material.search").SearchView;
	type SearchView = import("ns:native/android/com.google.android.material.search").SearchView;
	const SearchViewAnimationHelper: typeof import("ns:native/android/com.google.android.material.search").SearchViewAnimationHelper;
	type SearchViewAnimationHelper = import("ns:native/android/com.google.android.material.search").SearchViewAnimationHelper;
	namespace SearchBar {
		type OnLoadAnimationCallback = import("ns:native/android/com.google.android.material.search").SearchBar.OnLoadAnimationCallback;
		type SavedState = import("ns:native/android/com.google.android.material.search").SearchBar.SavedState;
		type ScrollingViewBehavior = import("ns:native/android/com.google.android.material.search").SearchBar.ScrollingViewBehavior;
	}
	namespace SearchView {
		type Behavior = import("ns:native/android/com.google.android.material.search").SearchView.Behavior;
		type SavedState = import("ns:native/android/com.google.android.material.search").SearchView.SavedState;
		type TransitionListener = import("ns:native/android/com.google.android.material.search").SearchView.TransitionListener;
		type TransitionState = import("ns:native/android/com.google.android.material.search").SearchView.TransitionState;
	}
}

declare namespace com.google.android.material.shadow {
	const ShadowDrawableWrapper: typeof import("ns:native/android/com.google.android.material.shadow").ShadowDrawableWrapper;
	type ShadowDrawableWrapper = import("ns:native/android/com.google.android.material.shadow").ShadowDrawableWrapper;
	const ShadowRenderer: typeof import("ns:native/android/com.google.android.material.shadow").ShadowRenderer;
	type ShadowRenderer = import("ns:native/android/com.google.android.material.shadow").ShadowRenderer;
	const ShadowViewDelegate: typeof import("ns:native/android/com.google.android.material.shadow").ShadowViewDelegate;
	type ShadowViewDelegate = import("ns:native/android/com.google.android.material.shadow").ShadowViewDelegate;
}

declare namespace com.google.android.material.shape {
	const AbsoluteCornerSize: typeof import("ns:native/android/com.google.android.material.shape").AbsoluteCornerSize;
	type AbsoluteCornerSize = import("ns:native/android/com.google.android.material.shape").AbsoluteCornerSize;
	const AdjustedCornerSize: typeof import("ns:native/android/com.google.android.material.shape").AdjustedCornerSize;
	type AdjustedCornerSize = import("ns:native/android/com.google.android.material.shape").AdjustedCornerSize;
	const CornerFamily: typeof import("ns:native/android/com.google.android.material.shape").CornerFamily;
	type CornerFamily = import("ns:native/android/com.google.android.material.shape").CornerFamily;
	const CornerSize: typeof import("ns:native/android/com.google.android.material.shape").CornerSize;
	type CornerSize = import("ns:native/android/com.google.android.material.shape").CornerSize;
	const CornerTreatment: typeof import("ns:native/android/com.google.android.material.shape").CornerTreatment;
	type CornerTreatment = import("ns:native/android/com.google.android.material.shape").CornerTreatment;
	const CutCornerTreatment: typeof import("ns:native/android/com.google.android.material.shape").CutCornerTreatment;
	type CutCornerTreatment = import("ns:native/android/com.google.android.material.shape").CutCornerTreatment;
	const EdgeTreatment: typeof import("ns:native/android/com.google.android.material.shape").EdgeTreatment;
	type EdgeTreatment = import("ns:native/android/com.google.android.material.shape").EdgeTreatment;
	const InterpolateOnScrollPositionChangeHelper: typeof import("ns:native/android/com.google.android.material.shape").InterpolateOnScrollPositionChangeHelper;
	type InterpolateOnScrollPositionChangeHelper = import("ns:native/android/com.google.android.material.shape").InterpolateOnScrollPositionChangeHelper;
	const MarkerEdgeTreatment: typeof import("ns:native/android/com.google.android.material.shape").MarkerEdgeTreatment;
	type MarkerEdgeTreatment = import("ns:native/android/com.google.android.material.shape").MarkerEdgeTreatment;
	const MaterialShapeDrawable: typeof import("ns:native/android/com.google.android.material.shape").MaterialShapeDrawable;
	type MaterialShapeDrawable = import("ns:native/android/com.google.android.material.shape").MaterialShapeDrawable;
	const MaterialShapeUtils: typeof import("ns:native/android/com.google.android.material.shape").MaterialShapeUtils;
	type MaterialShapeUtils = import("ns:native/android/com.google.android.material.shape").MaterialShapeUtils;
	const OffsetEdgeTreatment: typeof import("ns:native/android/com.google.android.material.shape").OffsetEdgeTreatment;
	type OffsetEdgeTreatment = import("ns:native/android/com.google.android.material.shape").OffsetEdgeTreatment;
	const RelativeCornerSize: typeof import("ns:native/android/com.google.android.material.shape").RelativeCornerSize;
	type RelativeCornerSize = import("ns:native/android/com.google.android.material.shape").RelativeCornerSize;
	const RoundedCornerTreatment: typeof import("ns:native/android/com.google.android.material.shape").RoundedCornerTreatment;
	type RoundedCornerTreatment = import("ns:native/android/com.google.android.material.shape").RoundedCornerTreatment;
	const ShapeAppearanceModel: typeof import("ns:native/android/com.google.android.material.shape").ShapeAppearanceModel;
	type ShapeAppearanceModel = import("ns:native/android/com.google.android.material.shape").ShapeAppearanceModel;
	const ShapeAppearancePathProvider: typeof import("ns:native/android/com.google.android.material.shape").ShapeAppearancePathProvider;
	type ShapeAppearancePathProvider = import("ns:native/android/com.google.android.material.shape").ShapeAppearancePathProvider;
	const ShapePath: typeof import("ns:native/android/com.google.android.material.shape").ShapePath;
	type ShapePath = import("ns:native/android/com.google.android.material.shape").ShapePath;
	const ShapePathModel: typeof import("ns:native/android/com.google.android.material.shape").ShapePathModel;
	type ShapePathModel = import("ns:native/android/com.google.android.material.shape").ShapePathModel;
	const Shapeable: typeof import("ns:native/android/com.google.android.material.shape").Shapeable;
	type Shapeable = import("ns:native/android/com.google.android.material.shape").Shapeable;
	const TriangleEdgeTreatment: typeof import("ns:native/android/com.google.android.material.shape").TriangleEdgeTreatment;
	type TriangleEdgeTreatment = import("ns:native/android/com.google.android.material.shape").TriangleEdgeTreatment;
	namespace MaterialShapeDrawable {
		type CompatibilityShadowMode = import("ns:native/android/com.google.android.material.shape").MaterialShapeDrawable.CompatibilityShadowMode;
		type MaterialShapeDrawableState = import("ns:native/android/com.google.android.material.shape").MaterialShapeDrawable.MaterialShapeDrawableState;
	}
	namespace ShapeAppearanceModel {
		type Builder = import("ns:native/android/com.google.android.material.shape").ShapeAppearanceModel.Builder;
		type CornerSizeUnaryOperator = import("ns:native/android/com.google.android.material.shape").ShapeAppearanceModel.CornerSizeUnaryOperator;
	}
	namespace ShapeAppearancePathProvider {
		type PathListener = import("ns:native/android/com.google.android.material.shape").ShapeAppearancePathProvider.PathListener;
		type ShapeAppearancePathSpec = import("ns:native/android/com.google.android.material.shape").ShapeAppearancePathProvider.ShapeAppearancePathSpec;
	}
	namespace ShapePath {
		type ArcShadowOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.ArcShadowOperation;
		type InnerCornerShadowOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.InnerCornerShadowOperation;
		type LineShadowOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.LineShadowOperation;
		type PathArcOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.PathArcOperation;
		type PathCubicOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.PathCubicOperation;
		type PathLineOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.PathLineOperation;
		type PathOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.PathOperation;
		type PathQuadOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.PathQuadOperation;
		type ShadowCompatOperation = import("ns:native/android/com.google.android.material.shape").ShapePath.ShadowCompatOperation;
	}
}

declare namespace com.google.android.material.sidesheet {
	const RightSheetDelegate: typeof import("ns:native/android/com.google.android.material.sidesheet").RightSheetDelegate;
	type RightSheetDelegate = import("ns:native/android/com.google.android.material.sidesheet").RightSheetDelegate;
	const Sheet: typeof import("ns:native/android/com.google.android.material.sidesheet").Sheet;
	type Sheet<C = any> = import("ns:native/android/com.google.android.material.sidesheet").Sheet<C>;
	const SheetCallback: typeof import("ns:native/android/com.google.android.material.sidesheet").SheetCallback;
	type SheetCallback = import("ns:native/android/com.google.android.material.sidesheet").SheetCallback;
	const SheetDelegate: typeof import("ns:native/android/com.google.android.material.sidesheet").SheetDelegate;
	type SheetDelegate = import("ns:native/android/com.google.android.material.sidesheet").SheetDelegate;
	const SheetDialog: typeof import("ns:native/android/com.google.android.material.sidesheet").SheetDialog;
	type SheetDialog<C = any> = import("ns:native/android/com.google.android.material.sidesheet").SheetDialog<C>;
	const SheetUtils: typeof import("ns:native/android/com.google.android.material.sidesheet").SheetUtils;
	type SheetUtils = import("ns:native/android/com.google.android.material.sidesheet").SheetUtils;
	const SideSheetBehavior: typeof import("ns:native/android/com.google.android.material.sidesheet").SideSheetBehavior;
	type SideSheetBehavior<V = any> = import("ns:native/android/com.google.android.material.sidesheet").SideSheetBehavior<V>;
	const SideSheetCallback: typeof import("ns:native/android/com.google.android.material.sidesheet").SideSheetCallback;
	type SideSheetCallback = import("ns:native/android/com.google.android.material.sidesheet").SideSheetCallback;
	const SideSheetDialog: typeof import("ns:native/android/com.google.android.material.sidesheet").SideSheetDialog;
	type SideSheetDialog = import("ns:native/android/com.google.android.material.sidesheet").SideSheetDialog;
	namespace SideSheetBehavior {
		type SavedState = import("ns:native/android/com.google.android.material.sidesheet").SideSheetBehavior.SavedState;
		type StateSettlingTracker = import("ns:native/android/com.google.android.material.sidesheet").SideSheetBehavior.StateSettlingTracker;
	}
}

declare namespace com.google.android.material.slider {
	const BaseOnChangeListener: typeof import("ns:native/android/com.google.android.material.slider").BaseOnChangeListener;
	type BaseOnChangeListener<S = any> = import("ns:native/android/com.google.android.material.slider").BaseOnChangeListener<S>;
	const BaseOnSliderTouchListener: typeof import("ns:native/android/com.google.android.material.slider").BaseOnSliderTouchListener;
	type BaseOnSliderTouchListener<S = any> = import("ns:native/android/com.google.android.material.slider").BaseOnSliderTouchListener<S>;
	const BaseSlider: typeof import("ns:native/android/com.google.android.material.slider").BaseSlider;
	type BaseSlider<S = any, L = any, T = any> = import("ns:native/android/com.google.android.material.slider").BaseSlider<S, L, T>;
	const BasicLabelFormatter: typeof import("ns:native/android/com.google.android.material.slider").BasicLabelFormatter;
	type BasicLabelFormatter = import("ns:native/android/com.google.android.material.slider").BasicLabelFormatter;
	const LabelFormatter: typeof import("ns:native/android/com.google.android.material.slider").LabelFormatter;
	type LabelFormatter = import("ns:native/android/com.google.android.material.slider").LabelFormatter;
	const RangeSlider: typeof import("ns:native/android/com.google.android.material.slider").RangeSlider;
	type RangeSlider = import("ns:native/android/com.google.android.material.slider").RangeSlider;
	const Slider: typeof import("ns:native/android/com.google.android.material.slider").Slider;
	type Slider = import("ns:native/android/com.google.android.material.slider").Slider;
	namespace RangeSlider {
		type OnChangeListener = import("ns:native/android/com.google.android.material.slider").RangeSlider.OnChangeListener;
		type OnSliderTouchListener = import("ns:native/android/com.google.android.material.slider").RangeSlider.OnSliderTouchListener;
		type RangeSliderState = import("ns:native/android/com.google.android.material.slider").RangeSlider.RangeSliderState;
	}
	namespace Slider {
		type OnChangeListener = import("ns:native/android/com.google.android.material.slider").Slider.OnChangeListener;
		type OnSliderTouchListener = import("ns:native/android/com.google.android.material.slider").Slider.OnSliderTouchListener;
	}
}

declare namespace com.google.android.material.snackbar {
	const BaseTransientBottomBar: typeof import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar;
	type BaseTransientBottomBar<B = any> = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar<B>;
	const ContentViewCallback: typeof import("ns:native/android/com.google.android.material.snackbar").ContentViewCallback;
	type ContentViewCallback = import("ns:native/android/com.google.android.material.snackbar").ContentViewCallback;
	const Snackbar: typeof import("ns:native/android/com.google.android.material.snackbar").Snackbar;
	type Snackbar = import("ns:native/android/com.google.android.material.snackbar").Snackbar;
	const SnackbarContentLayout: typeof import("ns:native/android/com.google.android.material.snackbar").SnackbarContentLayout;
	type SnackbarContentLayout = import("ns:native/android/com.google.android.material.snackbar").SnackbarContentLayout;
	const SnackbarManager: typeof import("ns:native/android/com.google.android.material.snackbar").SnackbarManager;
	type SnackbarManager = import("ns:native/android/com.google.android.material.snackbar").SnackbarManager;
	namespace BaseTransientBottomBar {
		type Anchor = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.Anchor;
		type AnimationMode = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.AnimationMode;
		type BaseCallback<B = any> = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.BaseCallback<B>;
		type Behavior = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.Behavior;
		type BehaviorDelegate = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.BehaviorDelegate;
		type ContentViewCallback = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.ContentViewCallback;
		type Duration = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.Duration;
		type SnackbarBaseLayout = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.SnackbarBaseLayout;
		namespace BaseCallback {
			type DismissEvent = import("ns:native/android/com.google.android.material.snackbar").BaseTransientBottomBar.BaseCallback.DismissEvent;
		}
	}
	namespace Snackbar {
		type Callback = import("ns:native/android/com.google.android.material.snackbar").Snackbar.Callback;
		type SnackbarLayout = import("ns:native/android/com.google.android.material.snackbar").Snackbar.SnackbarLayout;
	}
}

declare namespace com.google.android.material.stateful {
	const ExtendableSavedState: typeof import("ns:native/android/com.google.android.material.stateful").ExtendableSavedState;
	type ExtendableSavedState = import("ns:native/android/com.google.android.material.stateful").ExtendableSavedState;
}

declare namespace com.google.android.material.switchmaterial {
	const SwitchMaterial: typeof import("ns:native/android/com.google.android.material.switchmaterial").SwitchMaterial;
	type SwitchMaterial = import("ns:native/android/com.google.android.material.switchmaterial").SwitchMaterial;
}

declare namespace com.google.android.material.tabs {
	const ElasticTabIndicatorInterpolator: typeof import("ns:native/android/com.google.android.material.tabs").ElasticTabIndicatorInterpolator;
	type ElasticTabIndicatorInterpolator = import("ns:native/android/com.google.android.material.tabs").ElasticTabIndicatorInterpolator;
	const FadeTabIndicatorInterpolator: typeof import("ns:native/android/com.google.android.material.tabs").FadeTabIndicatorInterpolator;
	type FadeTabIndicatorInterpolator = import("ns:native/android/com.google.android.material.tabs").FadeTabIndicatorInterpolator;
	const TabIndicatorInterpolator: typeof import("ns:native/android/com.google.android.material.tabs").TabIndicatorInterpolator;
	type TabIndicatorInterpolator = import("ns:native/android/com.google.android.material.tabs").TabIndicatorInterpolator;
	const TabItem: typeof import("ns:native/android/com.google.android.material.tabs").TabItem;
	type TabItem = import("ns:native/android/com.google.android.material.tabs").TabItem;
	const TabLayout: typeof import("ns:native/android/com.google.android.material.tabs").TabLayout;
	type TabLayout = import("ns:native/android/com.google.android.material.tabs").TabLayout;
	const TabLayoutMediator: typeof import("ns:native/android/com.google.android.material.tabs").TabLayoutMediator;
	type TabLayoutMediator = import("ns:native/android/com.google.android.material.tabs").TabLayoutMediator;
	namespace TabLayout {
		type BaseOnTabSelectedListener<T = any> = import("ns:native/android/com.google.android.material.tabs").TabLayout.BaseOnTabSelectedListener<T>;
		type LabelVisibility = import("ns:native/android/com.google.android.material.tabs").TabLayout.LabelVisibility;
		type Mode = import("ns:native/android/com.google.android.material.tabs").TabLayout.Mode;
		type OnTabSelectedListener = import("ns:native/android/com.google.android.material.tabs").TabLayout.OnTabSelectedListener;
		type SlidingTabIndicator = import("ns:native/android/com.google.android.material.tabs").TabLayout.SlidingTabIndicator;
		type Tab = import("ns:native/android/com.google.android.material.tabs").TabLayout.Tab;
		type TabGravity = import("ns:native/android/com.google.android.material.tabs").TabLayout.TabGravity;
		type TabIndicatorAnimationMode = import("ns:native/android/com.google.android.material.tabs").TabLayout.TabIndicatorAnimationMode;
		type TabIndicatorGravity = import("ns:native/android/com.google.android.material.tabs").TabLayout.TabIndicatorGravity;
		type TabLayoutOnPageChangeListener = import("ns:native/android/com.google.android.material.tabs").TabLayout.TabLayoutOnPageChangeListener;
		type TabView = import("ns:native/android/com.google.android.material.tabs").TabLayout.TabView;
		type ViewPagerOnTabSelectedListener = import("ns:native/android/com.google.android.material.tabs").TabLayout.ViewPagerOnTabSelectedListener;
	}
	namespace TabLayoutMediator {
		type TabConfigurationStrategy = import("ns:native/android/com.google.android.material.tabs").TabLayoutMediator.TabConfigurationStrategy;
	}
}

declare namespace com.google.android.material.textfield {
	const ClearTextEndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").ClearTextEndIconDelegate;
	type ClearTextEndIconDelegate = import("ns:native/android/com.google.android.material.textfield").ClearTextEndIconDelegate;
	const CustomEndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").CustomEndIconDelegate;
	type CustomEndIconDelegate = import("ns:native/android/com.google.android.material.textfield").CustomEndIconDelegate;
	const CutoutDrawable: typeof import("ns:native/android/com.google.android.material.textfield").CutoutDrawable;
	type CutoutDrawable = import("ns:native/android/com.google.android.material.textfield").CutoutDrawable;
	const DropdownMenuEndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").DropdownMenuEndIconDelegate;
	type DropdownMenuEndIconDelegate = import("ns:native/android/com.google.android.material.textfield").DropdownMenuEndIconDelegate;
	const EditTextUtils: typeof import("ns:native/android/com.google.android.material.textfield").EditTextUtils;
	type EditTextUtils = import("ns:native/android/com.google.android.material.textfield").EditTextUtils;
	const EndCompoundLayout: typeof import("ns:native/android/com.google.android.material.textfield").EndCompoundLayout;
	type EndCompoundLayout = import("ns:native/android/com.google.android.material.textfield").EndCompoundLayout;
	const EndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").EndIconDelegate;
	type EndIconDelegate = import("ns:native/android/com.google.android.material.textfield").EndIconDelegate;
	const IconHelper: typeof import("ns:native/android/com.google.android.material.textfield").IconHelper;
	type IconHelper = import("ns:native/android/com.google.android.material.textfield").IconHelper;
	const IndicatorViewController: typeof import("ns:native/android/com.google.android.material.textfield").IndicatorViewController;
	type IndicatorViewController = import("ns:native/android/com.google.android.material.textfield").IndicatorViewController;
	const MaterialAutoCompleteTextView: typeof import("ns:native/android/com.google.android.material.textfield").MaterialAutoCompleteTextView;
	type MaterialAutoCompleteTextView = import("ns:native/android/com.google.android.material.textfield").MaterialAutoCompleteTextView;
	const NoEndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").NoEndIconDelegate;
	type NoEndIconDelegate = import("ns:native/android/com.google.android.material.textfield").NoEndIconDelegate;
	const PasswordToggleEndIconDelegate: typeof import("ns:native/android/com.google.android.material.textfield").PasswordToggleEndIconDelegate;
	type PasswordToggleEndIconDelegate = import("ns:native/android/com.google.android.material.textfield").PasswordToggleEndIconDelegate;
	const StartCompoundLayout: typeof import("ns:native/android/com.google.android.material.textfield").StartCompoundLayout;
	type StartCompoundLayout = import("ns:native/android/com.google.android.material.textfield").StartCompoundLayout;
	const TextInputEditText: typeof import("ns:native/android/com.google.android.material.textfield").TextInputEditText;
	type TextInputEditText = import("ns:native/android/com.google.android.material.textfield").TextInputEditText;
	const TextInputLayout: typeof import("ns:native/android/com.google.android.material.textfield").TextInputLayout;
	type TextInputLayout = import("ns:native/android/com.google.android.material.textfield").TextInputLayout;
	namespace TextInputLayout {
		type comgoogleandroidmaterialtextfieldTextInputLayoutAccessibilityDelegate = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.comgoogleandroidmaterialtextfieldTextInputLayoutAccessibilityDelegate;
		type AccessibilityDelegate = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.AccessibilityDelegate;
		type BoxBackgroundMode = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.BoxBackgroundMode;
		type EndIconMode = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.EndIconMode;
		type LengthCounter = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.LengthCounter;
		type OnEditTextAttachedListener = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.OnEditTextAttachedListener;
		type OnEndIconChangedListener = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.OnEndIconChangedListener;
		type SavedState = import("ns:native/android/com.google.android.material.textfield").TextInputLayout.SavedState;
	}
}

declare namespace com.google.android.material.textview {
	const MaterialTextView: typeof import("ns:native/android/com.google.android.material.textview").MaterialTextView;
	type MaterialTextView = import("ns:native/android/com.google.android.material.textview").MaterialTextView;
}

declare namespace com.google.android.material.theme {
	const MaterialComponentsViewInflater: typeof import("ns:native/android/com.google.android.material.theme").MaterialComponentsViewInflater;
	type MaterialComponentsViewInflater = import("ns:native/android/com.google.android.material.theme").MaterialComponentsViewInflater;
}

declare namespace com.google.android.material.theme.overlay {
	const MaterialThemeOverlay: typeof import("ns:native/android/com.google.android.material.theme.overlay").MaterialThemeOverlay;
	type MaterialThemeOverlay = import("ns:native/android/com.google.android.material.theme.overlay").MaterialThemeOverlay;
}

declare namespace com.google.android.material.timepicker {
	const ChipTextInputComboView: typeof import("ns:native/android/com.google.android.material.timepicker").ChipTextInputComboView;
	type ChipTextInputComboView = import("ns:native/android/com.google.android.material.timepicker").ChipTextInputComboView;
	const ClickActionDelegate: typeof import("ns:native/android/com.google.android.material.timepicker").ClickActionDelegate;
	type ClickActionDelegate = import("ns:native/android/com.google.android.material.timepicker").ClickActionDelegate;
	const ClockFaceView: typeof import("ns:native/android/com.google.android.material.timepicker").ClockFaceView;
	type ClockFaceView = import("ns:native/android/com.google.android.material.timepicker").ClockFaceView;
	const ClockHandView: typeof import("ns:native/android/com.google.android.material.timepicker").ClockHandView;
	type ClockHandView = import("ns:native/android/com.google.android.material.timepicker").ClockHandView;
	const MaterialTimePicker: typeof import("ns:native/android/com.google.android.material.timepicker").MaterialTimePicker;
	type MaterialTimePicker = import("ns:native/android/com.google.android.material.timepicker").MaterialTimePicker;
	const MaxInputValidator: typeof import("ns:native/android/com.google.android.material.timepicker").MaxInputValidator;
	type MaxInputValidator = import("ns:native/android/com.google.android.material.timepicker").MaxInputValidator;
	const RadialViewGroup: typeof import("ns:native/android/com.google.android.material.timepicker").RadialViewGroup;
	type RadialViewGroup = import("ns:native/android/com.google.android.material.timepicker").RadialViewGroup;
	const TimeFormat: typeof import("ns:native/android/com.google.android.material.timepicker").TimeFormat;
	type TimeFormat = import("ns:native/android/com.google.android.material.timepicker").TimeFormat;
	const TimeModel: typeof import("ns:native/android/com.google.android.material.timepicker").TimeModel;
	type TimeModel = import("ns:native/android/com.google.android.material.timepicker").TimeModel;
	const TimePickerClockPresenter: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerClockPresenter;
	type TimePickerClockPresenter = import("ns:native/android/com.google.android.material.timepicker").TimePickerClockPresenter;
	const TimePickerControls: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerControls;
	type TimePickerControls = import("ns:native/android/com.google.android.material.timepicker").TimePickerControls;
	const TimePickerPresenter: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerPresenter;
	type TimePickerPresenter = import("ns:native/android/com.google.android.material.timepicker").TimePickerPresenter;
	const TimePickerTextInputKeyController: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerTextInputKeyController;
	type TimePickerTextInputKeyController = import("ns:native/android/com.google.android.material.timepicker").TimePickerTextInputKeyController;
	const TimePickerTextInputPresenter: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerTextInputPresenter;
	type TimePickerTextInputPresenter = import("ns:native/android/com.google.android.material.timepicker").TimePickerTextInputPresenter;
	const TimePickerView: typeof import("ns:native/android/com.google.android.material.timepicker").TimePickerView;
	type TimePickerView = import("ns:native/android/com.google.android.material.timepicker").TimePickerView;
	namespace MaterialTimePicker {
		type Builder = import("ns:native/android/com.google.android.material.timepicker").MaterialTimePicker.Builder;
	}
}

declare namespace com.google.android.material.tooltip {
	const TooltipDrawable: typeof import("ns:native/android/com.google.android.material.tooltip").TooltipDrawable;
	type TooltipDrawable = import("ns:native/android/com.google.android.material.tooltip").TooltipDrawable;
}

declare namespace com.google.android.material.transformation {
	const ExpandableBehavior: typeof import("ns:native/android/com.google.android.material.transformation").ExpandableBehavior;
	type ExpandableBehavior = import("ns:native/android/com.google.android.material.transformation").ExpandableBehavior;
	const ExpandableTransformationBehavior: typeof import("ns:native/android/com.google.android.material.transformation").ExpandableTransformationBehavior;
	type ExpandableTransformationBehavior = import("ns:native/android/com.google.android.material.transformation").ExpandableTransformationBehavior;
	const FabTransformationBehavior: typeof import("ns:native/android/com.google.android.material.transformation").FabTransformationBehavior;
	type FabTransformationBehavior = import("ns:native/android/com.google.android.material.transformation").FabTransformationBehavior;
	const FabTransformationScrimBehavior: typeof import("ns:native/android/com.google.android.material.transformation").FabTransformationScrimBehavior;
	type FabTransformationScrimBehavior = import("ns:native/android/com.google.android.material.transformation").FabTransformationScrimBehavior;
	const FabTransformationSheetBehavior: typeof import("ns:native/android/com.google.android.material.transformation").FabTransformationSheetBehavior;
	type FabTransformationSheetBehavior = import("ns:native/android/com.google.android.material.transformation").FabTransformationSheetBehavior;
	const TransformationChildCard: typeof import("ns:native/android/com.google.android.material.transformation").TransformationChildCard;
	type TransformationChildCard = import("ns:native/android/com.google.android.material.transformation").TransformationChildCard;
	const TransformationChildLayout: typeof import("ns:native/android/com.google.android.material.transformation").TransformationChildLayout;
	type TransformationChildLayout = import("ns:native/android/com.google.android.material.transformation").TransformationChildLayout;
	namespace FabTransformationBehavior {
		type FabTransformationSpec = import("ns:native/android/com.google.android.material.transformation").FabTransformationBehavior.FabTransformationSpec;
	}
}

declare namespace com.google.android.material.transition {
	const FadeModeEvaluator: typeof import("ns:native/android/com.google.android.material.transition").FadeModeEvaluator;
	type FadeModeEvaluator = import("ns:native/android/com.google.android.material.transition").FadeModeEvaluator;
	const FadeModeEvaluators: typeof import("ns:native/android/com.google.android.material.transition").FadeModeEvaluators;
	type FadeModeEvaluators = import("ns:native/android/com.google.android.material.transition").FadeModeEvaluators;
	const FadeModeResult: typeof import("ns:native/android/com.google.android.material.transition").FadeModeResult;
	type FadeModeResult = import("ns:native/android/com.google.android.material.transition").FadeModeResult;
	const FadeProvider: typeof import("ns:native/android/com.google.android.material.transition").FadeProvider;
	type FadeProvider = import("ns:native/android/com.google.android.material.transition").FadeProvider;
	const FadeThroughProvider: typeof import("ns:native/android/com.google.android.material.transition").FadeThroughProvider;
	type FadeThroughProvider = import("ns:native/android/com.google.android.material.transition").FadeThroughProvider;
	const FitModeEvaluator: typeof import("ns:native/android/com.google.android.material.transition").FitModeEvaluator;
	type FitModeEvaluator = import("ns:native/android/com.google.android.material.transition").FitModeEvaluator;
	const FitModeEvaluators: typeof import("ns:native/android/com.google.android.material.transition").FitModeEvaluators;
	type FitModeEvaluators = import("ns:native/android/com.google.android.material.transition").FitModeEvaluators;
	const FitModeResult: typeof import("ns:native/android/com.google.android.material.transition").FitModeResult;
	type FitModeResult = import("ns:native/android/com.google.android.material.transition").FitModeResult;
	const Hold: typeof import("ns:native/android/com.google.android.material.transition").Hold;
	type Hold = import("ns:native/android/com.google.android.material.transition").Hold;
	const MaskEvaluator: typeof import("ns:native/android/com.google.android.material.transition").MaskEvaluator;
	type MaskEvaluator = import("ns:native/android/com.google.android.material.transition").MaskEvaluator;
	const MaterialArcMotion: typeof import("ns:native/android/com.google.android.material.transition").MaterialArcMotion;
	type MaterialArcMotion = import("ns:native/android/com.google.android.material.transition").MaterialArcMotion;
	const MaterialContainerTransform: typeof import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform;
	type MaterialContainerTransform = import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform;
	const MaterialElevationScale: typeof import("ns:native/android/com.google.android.material.transition").MaterialElevationScale;
	type MaterialElevationScale = import("ns:native/android/com.google.android.material.transition").MaterialElevationScale;
	const MaterialFade: typeof import("ns:native/android/com.google.android.material.transition").MaterialFade;
	type MaterialFade = import("ns:native/android/com.google.android.material.transition").MaterialFade;
	const MaterialFadeThrough: typeof import("ns:native/android/com.google.android.material.transition").MaterialFadeThrough;
	type MaterialFadeThrough = import("ns:native/android/com.google.android.material.transition").MaterialFadeThrough;
	const MaterialSharedAxis: typeof import("ns:native/android/com.google.android.material.transition").MaterialSharedAxis;
	type MaterialSharedAxis = import("ns:native/android/com.google.android.material.transition").MaterialSharedAxis;
	const MaterialVisibility: typeof import("ns:native/android/com.google.android.material.transition").MaterialVisibility;
	type MaterialVisibility<P = any> = import("ns:native/android/com.google.android.material.transition").MaterialVisibility<P>;
	const ScaleProvider: typeof import("ns:native/android/com.google.android.material.transition").ScaleProvider;
	type ScaleProvider = import("ns:native/android/com.google.android.material.transition").ScaleProvider;
	const SlideDistanceProvider: typeof import("ns:native/android/com.google.android.material.transition").SlideDistanceProvider;
	type SlideDistanceProvider = import("ns:native/android/com.google.android.material.transition").SlideDistanceProvider;
	const TransitionListenerAdapter: typeof import("ns:native/android/com.google.android.material.transition").TransitionListenerAdapter;
	type TransitionListenerAdapter = import("ns:native/android/com.google.android.material.transition").TransitionListenerAdapter;
	const TransitionUtils: typeof import("ns:native/android/com.google.android.material.transition").TransitionUtils;
	type TransitionUtils = import("ns:native/android/com.google.android.material.transition").TransitionUtils;
	const VisibilityAnimatorProvider: typeof import("ns:native/android/com.google.android.material.transition").VisibilityAnimatorProvider;
	type VisibilityAnimatorProvider = import("ns:native/android/com.google.android.material.transition").VisibilityAnimatorProvider;
	namespace MaterialContainerTransform {
		type FadeMode = import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform.FadeMode;
		type FitMode = import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform.FitMode;
		type ProgressThresholds = import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform.ProgressThresholds;
		type TransitionDirection = import("ns:native/android/com.google.android.material.transition").MaterialContainerTransform.TransitionDirection;
	}
	namespace MaterialSharedAxis {
		type Axis = import("ns:native/android/com.google.android.material.transition").MaterialSharedAxis.Axis;
	}
	namespace SlideDistanceProvider {
		type GravityFlag = import("ns:native/android/com.google.android.material.transition").SlideDistanceProvider.GravityFlag;
	}
}

declare namespace com.google.android.material.transition.platform {
	const FadeModeEvaluator: typeof import("ns:native/android/com.google.android.material.transition.platform").FadeModeEvaluator;
	type FadeModeEvaluator = import("ns:native/android/com.google.android.material.transition.platform").FadeModeEvaluator;
	const FadeModeEvaluators: typeof import("ns:native/android/com.google.android.material.transition.platform").FadeModeEvaluators;
	type FadeModeEvaluators = import("ns:native/android/com.google.android.material.transition.platform").FadeModeEvaluators;
	const FadeModeResult: typeof import("ns:native/android/com.google.android.material.transition.platform").FadeModeResult;
	type FadeModeResult = import("ns:native/android/com.google.android.material.transition.platform").FadeModeResult;
	const FadeProvider: typeof import("ns:native/android/com.google.android.material.transition.platform").FadeProvider;
	type FadeProvider = import("ns:native/android/com.google.android.material.transition.platform").FadeProvider;
	const FadeThroughProvider: typeof import("ns:native/android/com.google.android.material.transition.platform").FadeThroughProvider;
	type FadeThroughProvider = import("ns:native/android/com.google.android.material.transition.platform").FadeThroughProvider;
	const FitModeEvaluator: typeof import("ns:native/android/com.google.android.material.transition.platform").FitModeEvaluator;
	type FitModeEvaluator = import("ns:native/android/com.google.android.material.transition.platform").FitModeEvaluator;
	const FitModeEvaluators: typeof import("ns:native/android/com.google.android.material.transition.platform").FitModeEvaluators;
	type FitModeEvaluators = import("ns:native/android/com.google.android.material.transition.platform").FitModeEvaluators;
	const FitModeResult: typeof import("ns:native/android/com.google.android.material.transition.platform").FitModeResult;
	type FitModeResult = import("ns:native/android/com.google.android.material.transition.platform").FitModeResult;
	const Hold: typeof import("ns:native/android/com.google.android.material.transition.platform").Hold;
	type Hold = import("ns:native/android/com.google.android.material.transition.platform").Hold;
	const MaskEvaluator: typeof import("ns:native/android/com.google.android.material.transition.platform").MaskEvaluator;
	type MaskEvaluator = import("ns:native/android/com.google.android.material.transition.platform").MaskEvaluator;
	const MaterialArcMotion: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialArcMotion;
	type MaterialArcMotion = import("ns:native/android/com.google.android.material.transition.platform").MaterialArcMotion;
	const MaterialContainerTransform: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform;
	type MaterialContainerTransform = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform;
	const MaterialContainerTransformSharedElementCallback: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransformSharedElementCallback;
	type MaterialContainerTransformSharedElementCallback = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransformSharedElementCallback;
	const MaterialElevationScale: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialElevationScale;
	type MaterialElevationScale = import("ns:native/android/com.google.android.material.transition.platform").MaterialElevationScale;
	const MaterialFade: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialFade;
	type MaterialFade = import("ns:native/android/com.google.android.material.transition.platform").MaterialFade;
	const MaterialFadeThrough: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialFadeThrough;
	type MaterialFadeThrough = import("ns:native/android/com.google.android.material.transition.platform").MaterialFadeThrough;
	const MaterialSharedAxis: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialSharedAxis;
	type MaterialSharedAxis = import("ns:native/android/com.google.android.material.transition.platform").MaterialSharedAxis;
	const MaterialVisibility: typeof import("ns:native/android/com.google.android.material.transition.platform").MaterialVisibility;
	type MaterialVisibility<P = any> = import("ns:native/android/com.google.android.material.transition.platform").MaterialVisibility<P>;
	const ScaleProvider: typeof import("ns:native/android/com.google.android.material.transition.platform").ScaleProvider;
	type ScaleProvider = import("ns:native/android/com.google.android.material.transition.platform").ScaleProvider;
	const SlideDistanceProvider: typeof import("ns:native/android/com.google.android.material.transition.platform").SlideDistanceProvider;
	type SlideDistanceProvider = import("ns:native/android/com.google.android.material.transition.platform").SlideDistanceProvider;
	const TransitionListenerAdapter: typeof import("ns:native/android/com.google.android.material.transition.platform").TransitionListenerAdapter;
	type TransitionListenerAdapter = import("ns:native/android/com.google.android.material.transition.platform").TransitionListenerAdapter;
	const TransitionUtils: typeof import("ns:native/android/com.google.android.material.transition.platform").TransitionUtils;
	type TransitionUtils = import("ns:native/android/com.google.android.material.transition.platform").TransitionUtils;
	const VisibilityAnimatorProvider: typeof import("ns:native/android/com.google.android.material.transition.platform").VisibilityAnimatorProvider;
	type VisibilityAnimatorProvider = import("ns:native/android/com.google.android.material.transition.platform").VisibilityAnimatorProvider;
	namespace MaterialContainerTransform {
		type FadeMode = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform.FadeMode;
		type FitMode = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform.FitMode;
		type ProgressThresholds = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform.ProgressThresholds;
		type TransitionDirection = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransform.TransitionDirection;
	}
	namespace MaterialContainerTransformSharedElementCallback {
		type ShapeProvider = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransformSharedElementCallback.ShapeProvider;
		type ShapeableViewShapeProvider = import("ns:native/android/com.google.android.material.transition.platform").MaterialContainerTransformSharedElementCallback.ShapeableViewShapeProvider;
	}
	namespace MaterialSharedAxis {
		type Axis = import("ns:native/android/com.google.android.material.transition.platform").MaterialSharedAxis.Axis;
	}
	namespace SlideDistanceProvider {
		type GravityFlag = import("ns:native/android/com.google.android.material.transition.platform").SlideDistanceProvider.GravityFlag;
	}
}

declare namespace com.google.common.util.concurrent {
	const ListenableFuture: typeof import("ns:native/android/com.google.common.util.concurrent").ListenableFuture;
	type ListenableFuture<V = any> = import("ns:native/android/com.google.common.util.concurrent").ListenableFuture<V>;
}


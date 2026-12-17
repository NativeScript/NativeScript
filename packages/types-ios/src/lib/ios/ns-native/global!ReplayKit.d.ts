/// <reference path="./ns!ReplayKit.d.ts" />
/// <reference path="./global!AVFoundation.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var RPApplicationInfoBundleIdentifierKey: typeof import("ns:native/ios/ReplayKit").RPApplicationInfoBundleIdentifierKey;
declare var RPBroadcastActivityViewController: typeof import("ns:native/ios/ReplayKit").RPBroadcastActivityViewController;
type RPBroadcastActivityViewController = import("ns:native/ios/ReplayKit").RPBroadcastActivityViewController;
declare namespace RPBroadcastActivityViewController { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastActivityViewController.Initializers; }
declare var RPBroadcastActivityViewControllerDelegate: typeof import("ns:native/ios/ReplayKit").RPBroadcastActivityViewControllerDelegate;
type RPBroadcastActivityViewControllerDelegate = import("ns:native/ios/ReplayKit").RPBroadcastActivityViewControllerDelegate;
declare var RPBroadcastConfiguration: typeof import("ns:native/ios/ReplayKit").RPBroadcastConfiguration;
type RPBroadcastConfiguration = import("ns:native/ios/ReplayKit").RPBroadcastConfiguration;
declare namespace RPBroadcastConfiguration { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastConfiguration.Initializers; }
declare var RPBroadcastController: typeof import("ns:native/ios/ReplayKit").RPBroadcastController;
type RPBroadcastController = import("ns:native/ios/ReplayKit").RPBroadcastController;
declare namespace RPBroadcastController { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastController.Initializers; }
declare var RPBroadcastControllerDelegate: typeof import("ns:native/ios/ReplayKit").RPBroadcastControllerDelegate;
type RPBroadcastControllerDelegate = import("ns:native/ios/ReplayKit").RPBroadcastControllerDelegate;
declare var RPBroadcastHandler: typeof import("ns:native/ios/ReplayKit").RPBroadcastHandler;
type RPBroadcastHandler = import("ns:native/ios/ReplayKit").RPBroadcastHandler;
declare namespace RPBroadcastHandler { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastHandler.Initializers; }
declare var RPBroadcastMP4ClipHandler: typeof import("ns:native/ios/ReplayKit").RPBroadcastMP4ClipHandler;
type RPBroadcastMP4ClipHandler = import("ns:native/ios/ReplayKit").RPBroadcastMP4ClipHandler;
declare namespace RPBroadcastMP4ClipHandler { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastMP4ClipHandler.Initializers; }
declare var RPBroadcastSampleHandler: typeof import("ns:native/ios/ReplayKit").RPBroadcastSampleHandler;
type RPBroadcastSampleHandler = import("ns:native/ios/ReplayKit").RPBroadcastSampleHandler;
declare namespace RPBroadcastSampleHandler { type Initializers = import("ns:native/ios/ReplayKit").RPBroadcastSampleHandler.Initializers; }
declare var RPCameraPosition: typeof import("ns:native/ios/ReplayKit").RPCameraPosition;
type RPCameraPosition = import("ns:native/ios/ReplayKit").RPCameraPosition;
declare namespace RPCameraPosition { type Front = import("ns:native/ios/ReplayKit").RPCameraPosition.Front; type Back = import("ns:native/ios/ReplayKit").RPCameraPosition.Back; }
declare var RPPreviewViewController: typeof import("ns:native/ios/ReplayKit").RPPreviewViewController;
type RPPreviewViewController = import("ns:native/ios/ReplayKit").RPPreviewViewController;
declare namespace RPPreviewViewController { type Initializers = import("ns:native/ios/ReplayKit").RPPreviewViewController.Initializers; }
declare var RPPreviewViewControllerDelegate: typeof import("ns:native/ios/ReplayKit").RPPreviewViewControllerDelegate;
type RPPreviewViewControllerDelegate = import("ns:native/ios/ReplayKit").RPPreviewViewControllerDelegate;
declare var RPRecordingErrorCode: typeof import("ns:native/ios/ReplayKit").RPRecordingErrorCode;
type RPRecordingErrorCode = import("ns:native/ios/ReplayKit").RPRecordingErrorCode;
declare namespace RPRecordingErrorCode { type Unknown = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.Unknown; type UserDeclined = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.UserDeclined; type Disabled = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.Disabled; type FailedToStart = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToStart; type Failed = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.Failed; type InsufficientStorage = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.InsufficientStorage; type Interrupted = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.Interrupted; type ContentResize = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.ContentResize; type BroadcastInvalidSession = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.BroadcastInvalidSession; type SystemDormancy = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.SystemDormancy; type Entitlements = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.Entitlements; type ActivePhoneCall = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.ActivePhoneCall; type FailedToSave = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToSave; type CarPlay = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.CarPlay; type FailedApplicationConnectionInvalid = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedApplicationConnectionInvalid; type FailedApplicationConnectionInterrupted = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedApplicationConnectionInterrupted; type FailedNoMatchingApplicationContext = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedNoMatchingApplicationContext; type FailedMediaServicesFailure = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedMediaServicesFailure; type VideoMixingFailure = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.VideoMixingFailure; type BroadcastSetupFailed = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.BroadcastSetupFailed; type FailedToObtainURL = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToObtainURL; type FailedIncorrectTimeStamps = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedIncorrectTimeStamps; type FailedToProcessFirstSample = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToProcessFirstSample; type FailedAssetWriterFailedToSave = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedAssetWriterFailedToSave; type FailedNoAssetWriter = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedNoAssetWriter; type FailedAssetWriterInWrongState = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedAssetWriterInWrongState; type FailedAssetWriterExportFailed = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedAssetWriterExportFailed; type FailedToRemoveFile = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToRemoveFile; type FailedAssetWriterExportCanceled = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedAssetWriterExportCanceled; type AttemptToStopNonRecording = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.AttemptToStopNonRecording; type AttemptToStartInRecordingState = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.AttemptToStartInRecordingState; type PhotoFailure = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.PhotoFailure; type RecordingInvalidSession = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.RecordingInvalidSession; type FailedToStartCaptureStack = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FailedToStartCaptureStack; type InvalidParameter = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.InvalidParameter; type FilePermissions = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.FilePermissions; type ExportClipToURLInProgress = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.ExportClipToURLInProgress; type CodeSuccessful = import("ns:native/ios/ReplayKit").RPRecordingErrorCode.CodeSuccessful; }
declare var RPRecordingErrorDomain: typeof import("ns:native/ios/ReplayKit").RPRecordingErrorDomain;
declare var RPSampleBufferType: typeof import("ns:native/ios/ReplayKit").RPSampleBufferType;
type RPSampleBufferType = import("ns:native/ios/ReplayKit").RPSampleBufferType;
declare namespace RPSampleBufferType { type Video = import("ns:native/ios/ReplayKit").RPSampleBufferType.Video; type AudioApp = import("ns:native/ios/ReplayKit").RPSampleBufferType.AudioApp; type AudioMic = import("ns:native/ios/ReplayKit").RPSampleBufferType.AudioMic; }
declare var RPScreenRecorder: typeof import("ns:native/ios/ReplayKit").RPScreenRecorder;
type RPScreenRecorder = import("ns:native/ios/ReplayKit").RPScreenRecorder;
declare namespace RPScreenRecorder { type Initializers = import("ns:native/ios/ReplayKit").RPScreenRecorder.Initializers; }
declare var RPScreenRecorderDelegate: typeof import("ns:native/ios/ReplayKit").RPScreenRecorderDelegate;
type RPScreenRecorderDelegate = import("ns:native/ios/ReplayKit").RPScreenRecorderDelegate;
declare var RPSystemBroadcastPickerView: typeof import("ns:native/ios/ReplayKit").RPSystemBroadcastPickerView;
type RPSystemBroadcastPickerView = import("ns:native/ios/ReplayKit").RPSystemBroadcastPickerView;
declare namespace RPSystemBroadcastPickerView { type Initializers = import("ns:native/ios/ReplayKit").RPSystemBroadcastPickerView.Initializers; }
declare var RPVideoSampleOrientationKey: typeof import("ns:native/ios/ReplayKit").RPVideoSampleOrientationKey;
declare var SCStreamErrorDomain: typeof import("ns:native/ios/ReplayKit").SCStreamErrorDomain;

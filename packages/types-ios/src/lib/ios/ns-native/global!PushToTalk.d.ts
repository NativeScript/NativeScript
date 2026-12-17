/// <reference path="./ns!PushToTalk.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var PTChannelDescriptor: typeof import("ns:native/ios/PushToTalk").PTChannelDescriptor;
type PTChannelDescriptor = import("ns:native/ios/PushToTalk").PTChannelDescriptor;
declare namespace PTChannelDescriptor { type Initializers = import("ns:native/ios/PushToTalk").PTChannelDescriptor.Initializers; }
declare var PTChannelError: typeof import("ns:native/ios/PushToTalk").PTChannelError;
type PTChannelError = import("ns:native/ios/PushToTalk").PTChannelError;
declare namespace PTChannelError { type Unknown = import("ns:native/ios/PushToTalk").PTChannelError.Unknown; type ChannelNotFound = import("ns:native/ios/PushToTalk").PTChannelError.ChannelNotFound; type ChannelLimitReached = import("ns:native/ios/PushToTalk").PTChannelError.ChannelLimitReached; type CallActive = import("ns:native/ios/PushToTalk").PTChannelError.CallActive; type TransmissionInProgress = import("ns:native/ios/PushToTalk").PTChannelError.TransmissionInProgress; type TransmissionNotFound = import("ns:native/ios/PushToTalk").PTChannelError.TransmissionNotFound; type AppNotForeground = import("ns:native/ios/PushToTalk").PTChannelError.AppNotForeground; type DeviceManagementRestriction = import("ns:native/ios/PushToTalk").PTChannelError.DeviceManagementRestriction; type ScreenTimeRestriction = import("ns:native/ios/PushToTalk").PTChannelError.ScreenTimeRestriction; type TransmissionNotAllowed = import("ns:native/ios/PushToTalk").PTChannelError.TransmissionNotAllowed; }
declare var PTChannelErrorDomain: typeof import("ns:native/ios/PushToTalk").PTChannelErrorDomain;
declare var PTChannelJoinReason: typeof import("ns:native/ios/PushToTalk").PTChannelJoinReason;
type PTChannelJoinReason = import("ns:native/ios/PushToTalk").PTChannelJoinReason;
declare namespace PTChannelJoinReason { type DeveloperRequest = import("ns:native/ios/PushToTalk").PTChannelJoinReason.DeveloperRequest; type ChannelRestoration = import("ns:native/ios/PushToTalk").PTChannelJoinReason.ChannelRestoration; }
declare var PTChannelLeaveReason: typeof import("ns:native/ios/PushToTalk").PTChannelLeaveReason;
type PTChannelLeaveReason = import("ns:native/ios/PushToTalk").PTChannelLeaveReason;
declare namespace PTChannelLeaveReason { type Unknown = import("ns:native/ios/PushToTalk").PTChannelLeaveReason.Unknown; type UserRequest = import("ns:native/ios/PushToTalk").PTChannelLeaveReason.UserRequest; type DeveloperRequest = import("ns:native/ios/PushToTalk").PTChannelLeaveReason.DeveloperRequest; type SystemPolicy = import("ns:native/ios/PushToTalk").PTChannelLeaveReason.SystemPolicy; }
declare var PTChannelManager: typeof import("ns:native/ios/PushToTalk").PTChannelManager;
type PTChannelManager = import("ns:native/ios/PushToTalk").PTChannelManager;
declare namespace PTChannelManager { type Initializers = import("ns:native/ios/PushToTalk").PTChannelManager.Initializers; }
declare var PTChannelManagerDelegate: typeof import("ns:native/ios/PushToTalk").PTChannelManagerDelegate;
type PTChannelManagerDelegate = import("ns:native/ios/PushToTalk").PTChannelManagerDelegate;
declare var PTChannelRestorationDelegate: typeof import("ns:native/ios/PushToTalk").PTChannelRestorationDelegate;
type PTChannelRestorationDelegate = import("ns:native/ios/PushToTalk").PTChannelRestorationDelegate;
declare var PTChannelTransmitRequestSource: typeof import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource;
type PTChannelTransmitRequestSource = import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource;
declare namespace PTChannelTransmitRequestSource { type Unknown = import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource.Unknown; type UserRequest = import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource.UserRequest; type DeveloperRequest = import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource.DeveloperRequest; type HandsfreeButton = import("ns:native/ios/PushToTalk").PTChannelTransmitRequestSource.HandsfreeButton; }
declare var PTInstantiationError: typeof import("ns:native/ios/PushToTalk").PTInstantiationError;
type PTInstantiationError = import("ns:native/ios/PushToTalk").PTInstantiationError;
declare namespace PTInstantiationError { type Unknown = import("ns:native/ios/PushToTalk").PTInstantiationError.Unknown; type InvalidPlatform = import("ns:native/ios/PushToTalk").PTInstantiationError.InvalidPlatform; type MissingBackgroundMode = import("ns:native/ios/PushToTalk").PTInstantiationError.MissingBackgroundMode; type MissingPushServerEnvironment = import("ns:native/ios/PushToTalk").PTInstantiationError.MissingPushServerEnvironment; type MissingEntitlement = import("ns:native/ios/PushToTalk").PTInstantiationError.MissingEntitlement; type InstantiationAlreadyInProgress = import("ns:native/ios/PushToTalk").PTInstantiationError.InstantiationAlreadyInProgress; }
declare var PTInstantiationErrorDomain: typeof import("ns:native/ios/PushToTalk").PTInstantiationErrorDomain;
declare var PTParticipant: typeof import("ns:native/ios/PushToTalk").PTParticipant;
type PTParticipant = import("ns:native/ios/PushToTalk").PTParticipant;
declare namespace PTParticipant { type Initializers = import("ns:native/ios/PushToTalk").PTParticipant.Initializers; }
declare var PTPushResult: typeof import("ns:native/ios/PushToTalk").PTPushResult;
type PTPushResult = import("ns:native/ios/PushToTalk").PTPushResult;
declare namespace PTPushResult { type Initializers = import("ns:native/ios/PushToTalk").PTPushResult.Initializers; }
declare var PTServiceStatus: typeof import("ns:native/ios/PushToTalk").PTServiceStatus;
type PTServiceStatus = import("ns:native/ios/PushToTalk").PTServiceStatus;
declare namespace PTServiceStatus { type Ready = import("ns:native/ios/PushToTalk").PTServiceStatus.Ready; type Connecting = import("ns:native/ios/PushToTalk").PTServiceStatus.Connecting; type Unavailable = import("ns:native/ios/PushToTalk").PTServiceStatus.Unavailable; }
declare var PTTransmissionMode: typeof import("ns:native/ios/PushToTalk").PTTransmissionMode;
type PTTransmissionMode = import("ns:native/ios/PushToTalk").PTTransmissionMode;
declare namespace PTTransmissionMode { type FullDuplex = import("ns:native/ios/PushToTalk").PTTransmissionMode.FullDuplex; type HalfDuplex = import("ns:native/ios/PushToTalk").PTTransmissionMode.HalfDuplex; type ListenOnly = import("ns:native/ios/PushToTalk").PTTransmissionMode.ListenOnly; }

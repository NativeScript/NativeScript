/// <reference path="./ns!WatchConnectivity.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var WCErrorCode: typeof import("ns:native/ios/WatchConnectivity").WCErrorCode;
type WCErrorCode = import("ns:native/ios/WatchConnectivity").WCErrorCode;
declare namespace WCErrorCode { type GenericError = import("ns:native/ios/WatchConnectivity").WCErrorCode.GenericError; type SessionNotSupported = import("ns:native/ios/WatchConnectivity").WCErrorCode.SessionNotSupported; type SessionMissingDelegate = import("ns:native/ios/WatchConnectivity").WCErrorCode.SessionMissingDelegate; type SessionNotActivated = import("ns:native/ios/WatchConnectivity").WCErrorCode.SessionNotActivated; type DeviceNotPaired = import("ns:native/ios/WatchConnectivity").WCErrorCode.DeviceNotPaired; type WatchAppNotInstalled = import("ns:native/ios/WatchConnectivity").WCErrorCode.WatchAppNotInstalled; type NotReachable = import("ns:native/ios/WatchConnectivity").WCErrorCode.NotReachable; type InvalidParameter = import("ns:native/ios/WatchConnectivity").WCErrorCode.InvalidParameter; type PayloadTooLarge = import("ns:native/ios/WatchConnectivity").WCErrorCode.PayloadTooLarge; type PayloadUnsupportedTypes = import("ns:native/ios/WatchConnectivity").WCErrorCode.PayloadUnsupportedTypes; type MessageReplyFailed = import("ns:native/ios/WatchConnectivity").WCErrorCode.MessageReplyFailed; type MessageReplyTimedOut = import("ns:native/ios/WatchConnectivity").WCErrorCode.MessageReplyTimedOut; type FileAccessDenied = import("ns:native/ios/WatchConnectivity").WCErrorCode.FileAccessDenied; type DeliveryFailed = import("ns:native/ios/WatchConnectivity").WCErrorCode.DeliveryFailed; type InsufficientSpace = import("ns:native/ios/WatchConnectivity").WCErrorCode.InsufficientSpace; type SessionInactive = import("ns:native/ios/WatchConnectivity").WCErrorCode.SessionInactive; type TransferTimedOut = import("ns:native/ios/WatchConnectivity").WCErrorCode.TransferTimedOut; type CompanionAppNotInstalled = import("ns:native/ios/WatchConnectivity").WCErrorCode.CompanionAppNotInstalled; type WatchOnlyApp = import("ns:native/ios/WatchConnectivity").WCErrorCode.WatchOnlyApp; }
declare var WCErrorDomain: typeof import("ns:native/ios/WatchConnectivity").WCErrorDomain;
declare var WCSession: typeof import("ns:native/ios/WatchConnectivity").WCSession;
type WCSession = import("ns:native/ios/WatchConnectivity").WCSession;
declare namespace WCSession { type Initializers = import("ns:native/ios/WatchConnectivity").WCSession.Initializers; }
declare var WCSessionActivationState: typeof import("ns:native/ios/WatchConnectivity").WCSessionActivationState;
type WCSessionActivationState = import("ns:native/ios/WatchConnectivity").WCSessionActivationState;
declare namespace WCSessionActivationState { type NotActivated = import("ns:native/ios/WatchConnectivity").WCSessionActivationState.NotActivated; type Inactive = import("ns:native/ios/WatchConnectivity").WCSessionActivationState.Inactive; type Activated = import("ns:native/ios/WatchConnectivity").WCSessionActivationState.Activated; }
declare var WCSessionDelegate: typeof import("ns:native/ios/WatchConnectivity").WCSessionDelegate;
type WCSessionDelegate = import("ns:native/ios/WatchConnectivity").WCSessionDelegate;
declare var WCSessionFile: typeof import("ns:native/ios/WatchConnectivity").WCSessionFile;
type WCSessionFile = import("ns:native/ios/WatchConnectivity").WCSessionFile;
declare namespace WCSessionFile { type Initializers = import("ns:native/ios/WatchConnectivity").WCSessionFile.Initializers; }
declare var WCSessionFileTransfer: typeof import("ns:native/ios/WatchConnectivity").WCSessionFileTransfer;
type WCSessionFileTransfer = import("ns:native/ios/WatchConnectivity").WCSessionFileTransfer;
declare namespace WCSessionFileTransfer { type Initializers = import("ns:native/ios/WatchConnectivity").WCSessionFileTransfer.Initializers; }
declare var WCSessionUserInfoTransfer: typeof import("ns:native/ios/WatchConnectivity").WCSessionUserInfoTransfer;
type WCSessionUserInfoTransfer = import("ns:native/ios/WatchConnectivity").WCSessionUserInfoTransfer;
declare namespace WCSessionUserInfoTransfer { type Initializers = import("ns:native/ios/WatchConnectivity").WCSessionUserInfoTransfer.Initializers; }

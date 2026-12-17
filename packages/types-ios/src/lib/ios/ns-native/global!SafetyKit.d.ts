/// <reference path="./ns!SafetyKit.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
declare var SAAuthorizationStatus: typeof import("ns:native/ios/SafetyKit").SAAuthorizationStatus;
type SAAuthorizationStatus = import("ns:native/ios/SafetyKit").SAAuthorizationStatus;
declare namespace SAAuthorizationStatus { type NotDetermined = import("ns:native/ios/SafetyKit").SAAuthorizationStatus.NotDetermined; type Denied = import("ns:native/ios/SafetyKit").SAAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/SafetyKit").SAAuthorizationStatus.Authorized; }
declare var SACrashDetectionDelegate: typeof import("ns:native/ios/SafetyKit").SACrashDetectionDelegate;
type SACrashDetectionDelegate = import("ns:native/ios/SafetyKit").SACrashDetectionDelegate;
declare var SACrashDetectionEvent: typeof import("ns:native/ios/SafetyKit").SACrashDetectionEvent;
type SACrashDetectionEvent = import("ns:native/ios/SafetyKit").SACrashDetectionEvent;
declare namespace SACrashDetectionEvent { type Initializers = import("ns:native/ios/SafetyKit").SACrashDetectionEvent.Initializers; }
declare var SACrashDetectionEventResponse: typeof import("ns:native/ios/SafetyKit").SACrashDetectionEventResponse;
type SACrashDetectionEventResponse = import("ns:native/ios/SafetyKit").SACrashDetectionEventResponse;
declare namespace SACrashDetectionEventResponse { type Attempted = import("ns:native/ios/SafetyKit").SACrashDetectionEventResponse.Attempted; type Disabled = import("ns:native/ios/SafetyKit").SACrashDetectionEventResponse.Disabled; }
declare var SACrashDetectionManager: typeof import("ns:native/ios/SafetyKit").SACrashDetectionManager;
type SACrashDetectionManager = import("ns:native/ios/SafetyKit").SACrashDetectionManager;
declare namespace SACrashDetectionManager { type Initializers = import("ns:native/ios/SafetyKit").SACrashDetectionManager.Initializers; }
declare var SAEmergencyResponseDelegate: typeof import("ns:native/ios/SafetyKit").SAEmergencyResponseDelegate;
type SAEmergencyResponseDelegate = import("ns:native/ios/SafetyKit").SAEmergencyResponseDelegate;
declare var SAEmergencyResponseManager: typeof import("ns:native/ios/SafetyKit").SAEmergencyResponseManager;
type SAEmergencyResponseManager = import("ns:native/ios/SafetyKit").SAEmergencyResponseManager;
declare namespace SAEmergencyResponseManager { type Initializers = import("ns:native/ios/SafetyKit").SAEmergencyResponseManager.Initializers; }
declare var SAEmergencyResponseManagerVoiceCallStatus: typeof import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus;
type SAEmergencyResponseManagerVoiceCallStatus = import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus;
declare namespace SAEmergencyResponseManagerVoiceCallStatus { type Dialing = import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus.Dialing; type Active = import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus.Active; type Disconnected = import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus.Disconnected; type Failed = import("ns:native/ios/SafetyKit").SAEmergencyResponseManagerVoiceCallStatus.Failed; }
declare var SAErrorCode: typeof import("ns:native/ios/SafetyKit").SAErrorCode;
type SAErrorCode = import("ns:native/ios/SafetyKit").SAErrorCode;
declare namespace SAErrorCode { type NotAuthorized = import("ns:native/ios/SafetyKit").SAErrorCode.NotAuthorized; type NotAllowed = import("ns:native/ios/SafetyKit").SAErrorCode.NotAllowed; type InvalidArgument = import("ns:native/ios/SafetyKit").SAErrorCode.InvalidArgument; type OperationFailed = import("ns:native/ios/SafetyKit").SAErrorCode.OperationFailed; }
declare var SAErrorDomain: typeof import("ns:native/ios/SafetyKit").SAErrorDomain;

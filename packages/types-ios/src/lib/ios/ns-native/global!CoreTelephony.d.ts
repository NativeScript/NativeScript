/// <reference path="./ns!CoreTelephony.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var CTCall: typeof import("ns:native/ios/CoreTelephony").CTCall;
type CTCall = import("ns:native/ios/CoreTelephony").CTCall;
declare namespace CTCall { type Initializers = import("ns:native/ios/CoreTelephony").CTCall.Initializers; }
declare var CTCallCenter: typeof import("ns:native/ios/CoreTelephony").CTCallCenter;
type CTCallCenter = import("ns:native/ios/CoreTelephony").CTCallCenter;
declare namespace CTCallCenter { type Initializers = import("ns:native/ios/CoreTelephony").CTCallCenter.Initializers; }
declare var CTCallStateConnected: typeof import("ns:native/ios/CoreTelephony").CTCallStateConnected;
declare var CTCallStateDialing: typeof import("ns:native/ios/CoreTelephony").CTCallStateDialing;
declare var CTCallStateDisconnected: typeof import("ns:native/ios/CoreTelephony").CTCallStateDisconnected;
declare var CTCallStateIncoming: typeof import("ns:native/ios/CoreTelephony").CTCallStateIncoming;
declare var CTCarrier: typeof import("ns:native/ios/CoreTelephony").CTCarrier;
type CTCarrier = import("ns:native/ios/CoreTelephony").CTCarrier;
declare namespace CTCarrier { type Initializers = import("ns:native/ios/CoreTelephony").CTCarrier.Initializers; }
declare var CTCellularData: typeof import("ns:native/ios/CoreTelephony").CTCellularData;
type CTCellularData = import("ns:native/ios/CoreTelephony").CTCellularData;
declare namespace CTCellularData { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularData.Initializers; }
declare var CTCellularDataRestrictedState: typeof import("ns:native/ios/CoreTelephony").CTCellularDataRestrictedState;
type CTCellularDataRestrictedState = import("ns:native/ios/CoreTelephony").CTCellularDataRestrictedState;
declare namespace CTCellularDataRestrictedState { type kCTCellularDataRestrictedStateUnknown = import("ns:native/ios/CoreTelephony").CTCellularDataRestrictedState.kCTCellularDataRestrictedStateUnknown; type kCTCellularDataRestricted = import("ns:native/ios/CoreTelephony").CTCellularDataRestrictedState.kCTCellularDataRestricted; type kCTCellularDataNotRestricted = import("ns:native/ios/CoreTelephony").CTCellularDataRestrictedState.kCTCellularDataNotRestricted; }
declare var CTCellularPlanCapability: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanCapability;
type CTCellularPlanCapability = import("ns:native/ios/CoreTelephony").CTCellularPlanCapability;
declare namespace CTCellularPlanCapability { type DataOnly = import("ns:native/ios/CoreTelephony").CTCellularPlanCapability.DataOnly; type DataAndVoice = import("ns:native/ios/CoreTelephony").CTCellularPlanCapability.DataAndVoice; }
declare var CTCellularPlanLifecycleProperties: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanLifecycleProperties;
type CTCellularPlanLifecycleProperties = import("ns:native/ios/CoreTelephony").CTCellularPlanLifecycleProperties;
declare namespace CTCellularPlanLifecycleProperties { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularPlanLifecycleProperties.Initializers; }
declare var CTCellularPlanProperties: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanProperties;
type CTCellularPlanProperties = import("ns:native/ios/CoreTelephony").CTCellularPlanProperties;
declare namespace CTCellularPlanProperties { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularPlanProperties.Initializers; }
declare var CTCellularPlanProvisioning: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioning;
type CTCellularPlanProvisioning = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioning;
declare namespace CTCellularPlanProvisioning { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioning.Initializers; }
declare var CTCellularPlanProvisioningAddPlanResult: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult;
type CTCellularPlanProvisioningAddPlanResult = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult;
declare namespace CTCellularPlanProvisioningAddPlanResult { type Unknown = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult.Unknown; type Fail = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult.Fail; type Success = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult.Success; type Cancel = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningAddPlanResult.Cancel; }
declare var CTCellularPlanProvisioningRequest: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningRequest;
type CTCellularPlanProvisioningRequest = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningRequest;
declare namespace CTCellularPlanProvisioningRequest { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularPlanProvisioningRequest.Initializers; }
declare var CTCellularPlanStatus: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanStatus;
type CTCellularPlanStatus = import("ns:native/ios/CoreTelephony").CTCellularPlanStatus;
declare namespace CTCellularPlanStatus { type Initializers = import("ns:native/ios/CoreTelephony").CTCellularPlanStatus.Initializers; }
declare var CTCellularPlanStatusAuthorization: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization;
type CTCellularPlanStatusAuthorization = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization;
declare namespace CTCellularPlanStatusAuthorization { type NotAuthorized = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization.NotAuthorized; type Authorized = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization.Authorized; type Restricted = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization.Restricted; type NotSupported = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAuthorization.NotSupported; }
declare var CTCellularPlanStatusAvailability: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailability;
type CTCellularPlanStatusAvailability = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailability;
declare namespace CTCellularPlanStatusAvailability { type Unavailable = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailability.Unavailable; type Available = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailability.Available; }
declare var CTCellularPlanStatusAvailabilityConfidence: typeof import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailabilityConfidence;
type CTCellularPlanStatusAvailabilityConfidence = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailabilityConfidence;
declare namespace CTCellularPlanStatusAvailabilityConfidence { type Low = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailabilityConfidence.Low; type High = import("ns:native/ios/CoreTelephony").CTCellularPlanStatusAvailabilityConfidence.High; }
declare var CTError: typeof import("ns:native/ios/CoreTelephony").CTError;
type CTError = import("ns:native/ios/CoreTelephony").CTError;
declare var CTQuickSwitchManager: typeof import("ns:native/ios/CoreTelephony").CTQuickSwitchManager;
type CTQuickSwitchManager = import("ns:native/ios/CoreTelephony").CTQuickSwitchManager;
declare namespace CTQuickSwitchManager { type Initializers = import("ns:native/ios/CoreTelephony").CTQuickSwitchManager.Initializers; }
declare var CTQuickSwitchManagerDelegate: typeof import("ns:native/ios/CoreTelephony").CTQuickSwitchManagerDelegate;
type CTQuickSwitchManagerDelegate = import("ns:native/ios/CoreTelephony").CTQuickSwitchManagerDelegate;
declare var CTQuickSwitchState: typeof import("ns:native/ios/CoreTelephony").CTQuickSwitchState;
type CTQuickSwitchState = import("ns:native/ios/CoreTelephony").CTQuickSwitchState;
declare namespace CTQuickSwitchState { type Failed = import("ns:native/ios/CoreTelephony").CTQuickSwitchState.Failed; type NotEnrolled = import("ns:native/ios/CoreTelephony").CTQuickSwitchState.NotEnrolled; type Active = import("ns:native/ios/CoreTelephony").CTQuickSwitchState.Active; type Passive = import("ns:native/ios/CoreTelephony").CTQuickSwitchState.Passive; }
declare var CTRadioAccessTechnologyCDMA1x: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyCDMA1x;
declare var CTRadioAccessTechnologyCDMAEVDORev0: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyCDMAEVDORev0;
declare var CTRadioAccessTechnologyCDMAEVDORevA: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyCDMAEVDORevA;
declare var CTRadioAccessTechnologyCDMAEVDORevB: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyCDMAEVDORevB;
declare var CTRadioAccessTechnologyDidChangeNotification: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyDidChangeNotification;
declare var CTRadioAccessTechnologyEdge: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyEdge;
declare var CTRadioAccessTechnologyGPRS: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyGPRS;
declare var CTRadioAccessTechnologyHSDPA: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyHSDPA;
declare var CTRadioAccessTechnologyHSUPA: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyHSUPA;
declare var CTRadioAccessTechnologyLTE: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyLTE;
declare var CTRadioAccessTechnologyNR: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyNR;
declare var CTRadioAccessTechnologyNRNSA: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyNRNSA;
declare var CTRadioAccessTechnologyWCDMA: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyWCDMA;
declare var CTRadioAccessTechnologyeHRPD: typeof import("ns:native/ios/CoreTelephony").CTRadioAccessTechnologyeHRPD;
declare var CTServiceRadioAccessTechnologyDidChangeNotification: typeof import("ns:native/ios/CoreTelephony").CTServiceRadioAccessTechnologyDidChangeNotification;
declare var CTSubscriber: typeof import("ns:native/ios/CoreTelephony").CTSubscriber;
type CTSubscriber = import("ns:native/ios/CoreTelephony").CTSubscriber;
declare namespace CTSubscriber { type Initializers = import("ns:native/ios/CoreTelephony").CTSubscriber.Initializers; }
declare var CTSubscriberDelegate: typeof import("ns:native/ios/CoreTelephony").CTSubscriberDelegate;
type CTSubscriberDelegate = import("ns:native/ios/CoreTelephony").CTSubscriberDelegate;
declare var CTSubscriberInfo: typeof import("ns:native/ios/CoreTelephony").CTSubscriberInfo;
type CTSubscriberInfo = import("ns:native/ios/CoreTelephony").CTSubscriberInfo;
declare namespace CTSubscriberInfo { type Initializers = import("ns:native/ios/CoreTelephony").CTSubscriberInfo.Initializers; }
declare var CTSubscriberTokenRefreshed: typeof import("ns:native/ios/CoreTelephony").CTSubscriberTokenRefreshed;
declare var CTTelephonyNetworkInfo: typeof import("ns:native/ios/CoreTelephony").CTTelephonyNetworkInfo;
type CTTelephonyNetworkInfo = import("ns:native/ios/CoreTelephony").CTTelephonyNetworkInfo;
declare namespace CTTelephonyNetworkInfo { type Initializers = import("ns:native/ios/CoreTelephony").CTTelephonyNetworkInfo.Initializers; }
declare var CTTelephonyNetworkInfoDelegate: typeof import("ns:native/ios/CoreTelephony").CTTelephonyNetworkInfoDelegate;
type CTTelephonyNetworkInfoDelegate = import("ns:native/ios/CoreTelephony").CTTelephonyNetworkInfoDelegate;
declare var kCTErrorDomainMach: typeof import("ns:native/ios/CoreTelephony").kCTErrorDomainMach;
declare var kCTErrorDomainNoError: typeof import("ns:native/ios/CoreTelephony").kCTErrorDomainNoError;
declare var kCTErrorDomainPOSIX: typeof import("ns:native/ios/CoreTelephony").kCTErrorDomainPOSIX;

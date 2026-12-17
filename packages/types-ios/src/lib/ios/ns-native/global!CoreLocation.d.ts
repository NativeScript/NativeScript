/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./global!_LocationEssentials.d.ts" />
declare var CLAccuracyAuthorization: typeof import("ns:native/ios/CoreLocation").CLAccuracyAuthorization;
type CLAccuracyAuthorization = import("ns:native/ios/CoreLocation").CLAccuracyAuthorization;
declare namespace CLAccuracyAuthorization { type FullAccuracy = import("ns:native/ios/CoreLocation").CLAccuracyAuthorization.FullAccuracy; type ReducedAccuracy = import("ns:native/ios/CoreLocation").CLAccuracyAuthorization.ReducedAccuracy; }
declare var CLActivityType: typeof import("ns:native/ios/CoreLocation").CLActivityType;
type CLActivityType = import("ns:native/ios/CoreLocation").CLActivityType;
declare namespace CLActivityType { type Other = import("ns:native/ios/CoreLocation").CLActivityType.Other; type AutomotiveNavigation = import("ns:native/ios/CoreLocation").CLActivityType.AutomotiveNavigation; type Fitness = import("ns:native/ios/CoreLocation").CLActivityType.Fitness; type OtherNavigation = import("ns:native/ios/CoreLocation").CLActivityType.OtherNavigation; type Airborne = import("ns:native/ios/CoreLocation").CLActivityType.Airborne; type Maritime = import("ns:native/ios/CoreLocation").CLActivityType.Maritime; }
declare var CLAuthorizationStatus: typeof import("ns:native/ios/CoreLocation").CLAuthorizationStatus;
type CLAuthorizationStatus = import("ns:native/ios/CoreLocation").CLAuthorizationStatus;
declare namespace CLAuthorizationStatus { type kCLAuthorizationStatusNotDetermined = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusNotDetermined; type kCLAuthorizationStatusRestricted = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusRestricted; type kCLAuthorizationStatusDenied = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusDenied; type kCLAuthorizationStatusAuthorizedAlways = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusAuthorizedAlways; type kCLAuthorizationStatusAuthorizedWhenInUse = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusAuthorizedWhenInUse; type kCLAuthorizationStatusAuthorized = import("ns:native/ios/CoreLocation").CLAuthorizationStatus.kCLAuthorizationStatusAuthorized; }
declare var CLBackgroundActivitySession: typeof import("ns:native/ios/CoreLocation").CLBackgroundActivitySession;
type CLBackgroundActivitySession = import("ns:native/ios/CoreLocation").CLBackgroundActivitySession;
declare namespace CLBackgroundActivitySession { type Initializers = import("ns:native/ios/CoreLocation").CLBackgroundActivitySession.Initializers; }
declare var CLBackgroundActivitySessionDiagnostic: typeof import("ns:native/ios/CoreLocation").CLBackgroundActivitySessionDiagnostic;
type CLBackgroundActivitySessionDiagnostic = import("ns:native/ios/CoreLocation").CLBackgroundActivitySessionDiagnostic;
declare namespace CLBackgroundActivitySessionDiagnostic { type Initializers = import("ns:native/ios/CoreLocation").CLBackgroundActivitySessionDiagnostic.Initializers; }
declare var CLBeacon: typeof import("ns:native/ios/CoreLocation").CLBeacon;
type CLBeacon = import("ns:native/ios/CoreLocation").CLBeacon;
declare namespace CLBeacon { type Initializers = import("ns:native/ios/CoreLocation").CLBeacon.Initializers; }
declare var CLBeaconIdentityCondition: typeof import("ns:native/ios/CoreLocation").CLBeaconIdentityCondition;
type CLBeaconIdentityCondition = import("ns:native/ios/CoreLocation").CLBeaconIdentityCondition;
declare namespace CLBeaconIdentityCondition { type Initializers = import("ns:native/ios/CoreLocation").CLBeaconIdentityCondition.Initializers; }
declare var CLBeaconIdentityConstraint: typeof import("ns:native/ios/CoreLocation").CLBeaconIdentityConstraint;
type CLBeaconIdentityConstraint = import("ns:native/ios/CoreLocation").CLBeaconIdentityConstraint;
declare namespace CLBeaconIdentityConstraint { type Initializers = import("ns:native/ios/CoreLocation").CLBeaconIdentityConstraint.Initializers; }
declare var CLBeaconRegion: typeof import("ns:native/ios/CoreLocation").CLBeaconRegion;
type CLBeaconRegion = import("ns:native/ios/CoreLocation").CLBeaconRegion;
declare namespace CLBeaconRegion { type Initializers = import("ns:native/ios/CoreLocation").CLBeaconRegion.Initializers; }
declare var CLBodyIdentifiable: typeof import("ns:native/ios/CoreLocation").CLBodyIdentifiable;
type CLBodyIdentifiable = import("ns:native/ios/CoreLocation").CLBodyIdentifiable;
declare var CLCircularGeographicCondition: typeof import("ns:native/ios/CoreLocation").CLCircularGeographicCondition;
type CLCircularGeographicCondition = import("ns:native/ios/CoreLocation").CLCircularGeographicCondition;
declare namespace CLCircularGeographicCondition { type Initializers = import("ns:native/ios/CoreLocation").CLCircularGeographicCondition.Initializers; }
declare var CLCircularRegion: typeof import("ns:native/ios/CoreLocation").CLCircularRegion;
type CLCircularRegion = import("ns:native/ios/CoreLocation").CLCircularRegion;
declare namespace CLCircularRegion { type Initializers = import("ns:native/ios/CoreLocation").CLCircularRegion.Initializers; }
declare var CLCondition: typeof import("ns:native/ios/CoreLocation").CLCondition;
type CLCondition = import("ns:native/ios/CoreLocation").CLCondition;
declare namespace CLCondition { type Initializers = import("ns:native/ios/CoreLocation").CLCondition.Initializers; }
declare var CLDeviceOrientation: typeof import("ns:native/ios/CoreLocation").CLDeviceOrientation;
type CLDeviceOrientation = import("ns:native/ios/CoreLocation").CLDeviceOrientation;
declare namespace CLDeviceOrientation { type Unknown = import("ns:native/ios/CoreLocation").CLDeviceOrientation.Unknown; type Portrait = import("ns:native/ios/CoreLocation").CLDeviceOrientation.Portrait; type PortraitUpsideDown = import("ns:native/ios/CoreLocation").CLDeviceOrientation.PortraitUpsideDown; type LandscapeLeft = import("ns:native/ios/CoreLocation").CLDeviceOrientation.LandscapeLeft; type LandscapeRight = import("ns:native/ios/CoreLocation").CLDeviceOrientation.LandscapeRight; type FaceUp = import("ns:native/ios/CoreLocation").CLDeviceOrientation.FaceUp; type FaceDown = import("ns:native/ios/CoreLocation").CLDeviceOrientation.FaceDown; }
declare var CLError: typeof import("ns:native/ios/CoreLocation").CLError;
type CLError = import("ns:native/ios/CoreLocation").CLError;
declare namespace CLError { type kCLErrorLocationUnknown = import("ns:native/ios/CoreLocation").CLError.kCLErrorLocationUnknown; type kCLErrorDenied = import("ns:native/ios/CoreLocation").CLError.kCLErrorDenied; type kCLErrorNetwork = import("ns:native/ios/CoreLocation").CLError.kCLErrorNetwork; type kCLErrorHeadingFailure = import("ns:native/ios/CoreLocation").CLError.kCLErrorHeadingFailure; type kCLErrorRegionMonitoringDenied = import("ns:native/ios/CoreLocation").CLError.kCLErrorRegionMonitoringDenied; type kCLErrorRegionMonitoringFailure = import("ns:native/ios/CoreLocation").CLError.kCLErrorRegionMonitoringFailure; type kCLErrorRegionMonitoringSetupDelayed = import("ns:native/ios/CoreLocation").CLError.kCLErrorRegionMonitoringSetupDelayed; type kCLErrorRegionMonitoringResponseDelayed = import("ns:native/ios/CoreLocation").CLError.kCLErrorRegionMonitoringResponseDelayed; type kCLErrorGeocodeFoundNoResult = import("ns:native/ios/CoreLocation").CLError.kCLErrorGeocodeFoundNoResult; type kCLErrorGeocodeFoundPartialResult = import("ns:native/ios/CoreLocation").CLError.kCLErrorGeocodeFoundPartialResult; type kCLErrorGeocodeCanceled = import("ns:native/ios/CoreLocation").CLError.kCLErrorGeocodeCanceled; type kCLErrorDeferredFailed = import("ns:native/ios/CoreLocation").CLError.kCLErrorDeferredFailed; type kCLErrorDeferredNotUpdatingLocation = import("ns:native/ios/CoreLocation").CLError.kCLErrorDeferredNotUpdatingLocation; type kCLErrorDeferredAccuracyTooLow = import("ns:native/ios/CoreLocation").CLError.kCLErrorDeferredAccuracyTooLow; type kCLErrorDeferredDistanceFiltered = import("ns:native/ios/CoreLocation").CLError.kCLErrorDeferredDistanceFiltered; type kCLErrorDeferredCanceled = import("ns:native/ios/CoreLocation").CLError.kCLErrorDeferredCanceled; type kCLErrorRangingUnavailable = import("ns:native/ios/CoreLocation").CLError.kCLErrorRangingUnavailable; type kCLErrorRangingFailure = import("ns:native/ios/CoreLocation").CLError.kCLErrorRangingFailure; type kCLErrorPromptDeclined = import("ns:native/ios/CoreLocation").CLError.kCLErrorPromptDeclined; type kCLErrorHistoricalLocationError = import("ns:native/ios/CoreLocation").CLError.kCLErrorHistoricalLocationError; }
declare var CLGeocoder: typeof import("ns:native/ios/CoreLocation").CLGeocoder;
type CLGeocoder = import("ns:native/ios/CoreLocation").CLGeocoder;
declare namespace CLGeocoder { type Initializers = import("ns:native/ios/CoreLocation").CLGeocoder.Initializers; }
declare var CLHeading: typeof import("ns:native/ios/CoreLocation").CLHeading;
type CLHeading = import("ns:native/ios/CoreLocation").CLHeading;
declare namespace CLHeading { type Initializers = import("ns:native/ios/CoreLocation").CLHeading.Initializers; }
declare var CLLiveUpdateConfiguration: typeof import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration;
type CLLiveUpdateConfiguration = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration;
declare namespace CLLiveUpdateConfiguration { type Default = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.Default; type AutomotiveNavigation = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.AutomotiveNavigation; type OtherNavigation = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.OtherNavigation; type Fitness = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.Fitness; type Airborne = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.Airborne; type Maritime = import("ns:native/ios/CoreLocation").CLLiveUpdateConfiguration.Maritime; }
declare var CLLocationManager: typeof import("ns:native/ios/CoreLocation").CLLocationManager;
type CLLocationManager = import("ns:native/ios/CoreLocation").CLLocationManager;
declare namespace CLLocationManager { type Initializers = import("ns:native/ios/CoreLocation").CLLocationManager.Initializers; }
declare var CLLocationManagerDelegate: typeof import("ns:native/ios/CoreLocation").CLLocationManagerDelegate;
type CLLocationManagerDelegate = import("ns:native/ios/CoreLocation").CLLocationManagerDelegate;
declare var CLLocationPushServiceError: typeof import("ns:native/ios/CoreLocation").CLLocationPushServiceError;
type CLLocationPushServiceError = import("ns:native/ios/CoreLocation").CLLocationPushServiceError;
declare namespace CLLocationPushServiceError { type Unknown = import("ns:native/ios/CoreLocation").CLLocationPushServiceError.Unknown; type MissingPushExtension = import("ns:native/ios/CoreLocation").CLLocationPushServiceError.MissingPushExtension; type MissingPushServerEnvironment = import("ns:native/ios/CoreLocation").CLLocationPushServiceError.MissingPushServerEnvironment; type MissingEntitlement = import("ns:native/ios/CoreLocation").CLLocationPushServiceError.MissingEntitlement; type UnsupportedPlatform = import("ns:native/ios/CoreLocation").CLLocationPushServiceError.UnsupportedPlatform; }
declare var CLLocationPushServiceErrorDomain: typeof import("ns:native/ios/CoreLocation").CLLocationPushServiceErrorDomain;
declare var CLLocationPushServiceExtension: typeof import("ns:native/ios/CoreLocation").CLLocationPushServiceExtension;
type CLLocationPushServiceExtension = import("ns:native/ios/CoreLocation").CLLocationPushServiceExtension;
declare var CLLocationUpdater: typeof import("ns:native/ios/CoreLocation").CLLocationUpdater;
type CLLocationUpdater = import("ns:native/ios/CoreLocation").CLLocationUpdater;
declare namespace CLLocationUpdater { type Initializers = import("ns:native/ios/CoreLocation").CLLocationUpdater.Initializers; }
declare var CLMonitor: typeof import("ns:native/ios/CoreLocation").CLMonitor;
type CLMonitor = import("ns:native/ios/CoreLocation").CLMonitor;
declare namespace CLMonitor { type Initializers = import("ns:native/ios/CoreLocation").CLMonitor.Initializers; }
declare var CLMonitorConfiguration: typeof import("ns:native/ios/CoreLocation").CLMonitorConfiguration;
type CLMonitorConfiguration = import("ns:native/ios/CoreLocation").CLMonitorConfiguration;
declare namespace CLMonitorConfiguration { type Initializers = import("ns:native/ios/CoreLocation").CLMonitorConfiguration.Initializers; }
declare var CLMonitoringEvent: typeof import("ns:native/ios/CoreLocation").CLMonitoringEvent;
type CLMonitoringEvent = import("ns:native/ios/CoreLocation").CLMonitoringEvent;
declare namespace CLMonitoringEvent { type Initializers = import("ns:native/ios/CoreLocation").CLMonitoringEvent.Initializers; }
declare var CLMonitoringRecord: typeof import("ns:native/ios/CoreLocation").CLMonitoringRecord;
type CLMonitoringRecord = import("ns:native/ios/CoreLocation").CLMonitoringRecord;
declare namespace CLMonitoringRecord { type Initializers = import("ns:native/ios/CoreLocation").CLMonitoringRecord.Initializers; }
declare var CLMonitoringState: typeof import("ns:native/ios/CoreLocation").CLMonitoringState;
type CLMonitoringState = import("ns:native/ios/CoreLocation").CLMonitoringState;
declare namespace CLMonitoringState { type Unknown = import("ns:native/ios/CoreLocation").CLMonitoringState.Unknown; type Satisfied = import("ns:native/ios/CoreLocation").CLMonitoringState.Satisfied; type Unsatisfied = import("ns:native/ios/CoreLocation").CLMonitoringState.Unsatisfied; type Unmonitored = import("ns:native/ios/CoreLocation").CLMonitoringState.Unmonitored; }
declare var CLPlacemark: typeof import("ns:native/ios/CoreLocation").CLPlacemark;
type CLPlacemark = import("ns:native/ios/CoreLocation").CLPlacemark;
declare namespace CLPlacemark { type Initializers = import("ns:native/ios/CoreLocation").CLPlacemark.Initializers; }
declare var CLProximity: typeof import("ns:native/ios/CoreLocation").CLProximity;
type CLProximity = import("ns:native/ios/CoreLocation").CLProximity;
declare namespace CLProximity { type Unknown = import("ns:native/ios/CoreLocation").CLProximity.Unknown; type Immediate = import("ns:native/ios/CoreLocation").CLProximity.Immediate; type Near = import("ns:native/ios/CoreLocation").CLProximity.Near; type Far = import("ns:native/ios/CoreLocation").CLProximity.Far; }
declare var CLRegion: typeof import("ns:native/ios/CoreLocation").CLRegion;
type CLRegion = import("ns:native/ios/CoreLocation").CLRegion;
declare namespace CLRegion { type Initializers = import("ns:native/ios/CoreLocation").CLRegion.Initializers; }
declare var CLRegionState: typeof import("ns:native/ios/CoreLocation").CLRegionState;
type CLRegionState = import("ns:native/ios/CoreLocation").CLRegionState;
declare namespace CLRegionState { type Unknown = import("ns:native/ios/CoreLocation").CLRegionState.Unknown; type Inside = import("ns:native/ios/CoreLocation").CLRegionState.Inside; type Outside = import("ns:native/ios/CoreLocation").CLRegionState.Outside; }
declare var CLServiceSession: typeof import("ns:native/ios/CoreLocation").CLServiceSession;
type CLServiceSession = import("ns:native/ios/CoreLocation").CLServiceSession;
declare namespace CLServiceSession { type Initializers = import("ns:native/ios/CoreLocation").CLServiceSession.Initializers; }
declare var CLServiceSessionAuthorizationRequirement: typeof import("ns:native/ios/CoreLocation").CLServiceSessionAuthorizationRequirement;
type CLServiceSessionAuthorizationRequirement = import("ns:native/ios/CoreLocation").CLServiceSessionAuthorizationRequirement;
declare namespace CLServiceSessionAuthorizationRequirement { type None = import("ns:native/ios/CoreLocation").CLServiceSessionAuthorizationRequirement.None; type WhenInUse = import("ns:native/ios/CoreLocation").CLServiceSessionAuthorizationRequirement.WhenInUse; type Always = import("ns:native/ios/CoreLocation").CLServiceSessionAuthorizationRequirement.Always; }
declare var CLServiceSessionDiagnostic: typeof import("ns:native/ios/CoreLocation").CLServiceSessionDiagnostic;
type CLServiceSessionDiagnostic = import("ns:native/ios/CoreLocation").CLServiceSessionDiagnostic;
declare namespace CLServiceSessionDiagnostic { type Initializers = import("ns:native/ios/CoreLocation").CLServiceSessionDiagnostic.Initializers; }
declare var CLUpdate: typeof import("ns:native/ios/CoreLocation").CLUpdate;
type CLUpdate = import("ns:native/ios/CoreLocation").CLUpdate;
declare namespace CLUpdate { type Initializers = import("ns:native/ios/CoreLocation").CLUpdate.Initializers; }
declare var CLVisit: typeof import("ns:native/ios/CoreLocation").CLVisit;
type CLVisit = import("ns:native/ios/CoreLocation").CLVisit;
declare namespace CLVisit { type Initializers = import("ns:native/ios/CoreLocation").CLVisit.Initializers; }
declare var kCLErrorDomain: typeof import("ns:native/ios/CoreLocation").kCLErrorDomain;
declare var kCLErrorUserInfoAlternateRegionKey: typeof import("ns:native/ios/CoreLocation").kCLErrorUserInfoAlternateRegionKey;
declare var kCLHeadingFilterNone: typeof import("ns:native/ios/CoreLocation").kCLHeadingFilterNone;

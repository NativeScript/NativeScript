/// <reference path="./ns!NearbyInteraction.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
/// <reference path="./global!simd.d.ts" />
declare var NIAlgorithmConvergence: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergence;
type NIAlgorithmConvergence = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergence;
declare namespace NIAlgorithmConvergence { type Initializers = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergence.Initializers; }
declare var NIAlgorithmConvergenceStatus: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatus;
type NIAlgorithmConvergenceStatus = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatus;
declare namespace NIAlgorithmConvergenceStatus { type Unknown = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatus.Unknown; type NotConverged = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatus.NotConverged; type Converged = import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatus.Converged; }
declare function NIAlgorithmConvergenceStatusReasonDescription(...args: Parameters<typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonDescription>): ReturnType<typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonDescription>;
declare var NIAlgorithmConvergenceStatusReasonInsufficientHorizontalSweep: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonInsufficientHorizontalSweep;
declare var NIAlgorithmConvergenceStatusReasonInsufficientLighting: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonInsufficientLighting;
declare var NIAlgorithmConvergenceStatusReasonInsufficientMovement: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonInsufficientMovement;
declare var NIAlgorithmConvergenceStatusReasonInsufficientVerticalSweep: typeof import("ns:native/ios/NearbyInteraction").NIAlgorithmConvergenceStatusReasonInsufficientVerticalSweep;
declare var NIConfiguration: typeof import("ns:native/ios/NearbyInteraction").NIConfiguration;
type NIConfiguration = import("ns:native/ios/NearbyInteraction").NIConfiguration;
declare namespace NIConfiguration { type Initializers = import("ns:native/ios/NearbyInteraction").NIConfiguration.Initializers; }
declare var NIDLTDOAConfiguration: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOAConfiguration;
type NIDLTDOAConfiguration = import("ns:native/ios/NearbyInteraction").NIDLTDOAConfiguration;
declare namespace NIDLTDOAConfiguration { type Initializers = import("ns:native/ios/NearbyInteraction").NIDLTDOAConfiguration.Initializers; }
declare var NIDLTDOACoordinatesType: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOACoordinatesType;
type NIDLTDOACoordinatesType = import("ns:native/ios/NearbyInteraction").NIDLTDOACoordinatesType;
declare namespace NIDLTDOACoordinatesType { type Geodetic = import("ns:native/ios/NearbyInteraction").NIDLTDOACoordinatesType.Geodetic; type Relative = import("ns:native/ios/NearbyInteraction").NIDLTDOACoordinatesType.Relative; }
declare var NIDLTDOADiscoveryMethod: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOADiscoveryMethod;
type NIDLTDOADiscoveryMethod = import("ns:native/ios/NearbyInteraction").NIDLTDOADiscoveryMethod;
declare namespace NIDLTDOADiscoveryMethod { type WiFi = import("ns:native/ios/NearbyInteraction").NIDLTDOADiscoveryMethod.WiFi; type BluetoothLowEnergy = import("ns:native/ios/NearbyInteraction").NIDLTDOADiscoveryMethod.BluetoothLowEnergy; }
declare var NIDLTDOAMeasurement: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurement;
type NIDLTDOAMeasurement = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurement;
declare namespace NIDLTDOAMeasurement { type Initializers = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurement.Initializers; }
declare var NIDLTDOAMeasurementFloorElevation: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementFloorElevation;
type NIDLTDOAMeasurementFloorElevation = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementFloorElevation;
declare namespace NIDLTDOAMeasurementFloorElevation { type Initializers = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementFloorElevation.Initializers; }
declare var NIDLTDOAMeasurementType: typeof import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementType;
type NIDLTDOAMeasurementType = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementType;
declare namespace NIDLTDOAMeasurementType { type Poll = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementType.Poll; type Response = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementType.Response; type Final = import("ns:native/ios/NearbyInteraction").NIDLTDOAMeasurementType.Final; }
declare var NIDeviceCapability: typeof import("ns:native/ios/NearbyInteraction").NIDeviceCapability;
type NIDeviceCapability = import("ns:native/ios/NearbyInteraction").NIDeviceCapability;
declare var NIDiscoveryToken: typeof import("ns:native/ios/NearbyInteraction").NIDiscoveryToken;
type NIDiscoveryToken = import("ns:native/ios/NearbyInteraction").NIDiscoveryToken;
declare namespace NIDiscoveryToken { type Initializers = import("ns:native/ios/NearbyInteraction").NIDiscoveryToken.Initializers; }
declare var NIErrorCode: typeof import("ns:native/ios/NearbyInteraction").NIErrorCode;
type NIErrorCode = import("ns:native/ios/NearbyInteraction").NIErrorCode;
declare namespace NIErrorCode { type UnsupportedPlatform = import("ns:native/ios/NearbyInteraction").NIErrorCode.UnsupportedPlatform; type InvalidConfiguration = import("ns:native/ios/NearbyInteraction").NIErrorCode.InvalidConfiguration; type SessionFailed = import("ns:native/ios/NearbyInteraction").NIErrorCode.SessionFailed; type ResourceUsageTimeout = import("ns:native/ios/NearbyInteraction").NIErrorCode.ResourceUsageTimeout; type ActiveSessionsLimitExceeded = import("ns:native/ios/NearbyInteraction").NIErrorCode.ActiveSessionsLimitExceeded; type UserDidNotAllow = import("ns:native/ios/NearbyInteraction").NIErrorCode.UserDidNotAllow; type InvalidARConfiguration = import("ns:native/ios/NearbyInteraction").NIErrorCode.InvalidARConfiguration; type AccessoryPeerDeviceUnavailable = import("ns:native/ios/NearbyInteraction").NIErrorCode.AccessoryPeerDeviceUnavailable; type IncompatiblePeerDevice = import("ns:native/ios/NearbyInteraction").NIErrorCode.IncompatiblePeerDevice; type ActiveExtendedDistanceSessionsLimitExceeded = import("ns:native/ios/NearbyInteraction").NIErrorCode.ActiveExtendedDistanceSessionsLimitExceeded; }
declare var NIErrorDomain: typeof import("ns:native/ios/NearbyInteraction").NIErrorDomain;
declare var NIMotionActivityState: typeof import("ns:native/ios/NearbyInteraction").NIMotionActivityState;
type NIMotionActivityState = import("ns:native/ios/NearbyInteraction").NIMotionActivityState;
declare namespace NIMotionActivityState { type Unknown = import("ns:native/ios/NearbyInteraction").NIMotionActivityState.Unknown; type Stationary = import("ns:native/ios/NearbyInteraction").NIMotionActivityState.Stationary; type Moving = import("ns:native/ios/NearbyInteraction").NIMotionActivityState.Moving; }
declare var NINearbyAccessoryConfiguration: typeof import("ns:native/ios/NearbyInteraction").NINearbyAccessoryConfiguration;
type NINearbyAccessoryConfiguration = import("ns:native/ios/NearbyInteraction").NINearbyAccessoryConfiguration;
declare namespace NINearbyAccessoryConfiguration { type Initializers = import("ns:native/ios/NearbyInteraction").NINearbyAccessoryConfiguration.Initializers; }
declare var NINearbyObject: typeof import("ns:native/ios/NearbyInteraction").NINearbyObject;
type NINearbyObject = import("ns:native/ios/NearbyInteraction").NINearbyObject;
declare namespace NINearbyObject { type Initializers = import("ns:native/ios/NearbyInteraction").NINearbyObject.Initializers; }
declare var NINearbyObjectAngleNotAvailable: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectAngleNotAvailable;
declare var NINearbyObjectDirectionNotAvailable: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectDirectionNotAvailable;
declare var NINearbyObjectDistanceNotAvailable: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectDistanceNotAvailable;
declare var NINearbyObjectRemovalReason: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectRemovalReason;
type NINearbyObjectRemovalReason = import("ns:native/ios/NearbyInteraction").NINearbyObjectRemovalReason;
declare namespace NINearbyObjectRemovalReason { type Timeout = import("ns:native/ios/NearbyInteraction").NINearbyObjectRemovalReason.Timeout; type PeerEnded = import("ns:native/ios/NearbyInteraction").NINearbyObjectRemovalReason.PeerEnded; }
declare var NINearbyObjectVerticalDirectionEstimate: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate;
type NINearbyObjectVerticalDirectionEstimate = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate;
declare namespace NINearbyObjectVerticalDirectionEstimate { type Unknown = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate.Unknown; type Same = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate.Same; type Above = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate.Above; type Below = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate.Below; type AboveOrBelow = import("ns:native/ios/NearbyInteraction").NINearbyObjectVerticalDirectionEstimate.AboveOrBelow; }
declare var NINearbyObjectWorldTransformNotAvailable: typeof import("ns:native/ios/NearbyInteraction").NINearbyObjectWorldTransformNotAvailable;
declare var NINearbyPeerConfiguration: typeof import("ns:native/ios/NearbyInteraction").NINearbyPeerConfiguration;
type NINearbyPeerConfiguration = import("ns:native/ios/NearbyInteraction").NINearbyPeerConfiguration;
declare namespace NINearbyPeerConfiguration { type Initializers = import("ns:native/ios/NearbyInteraction").NINearbyPeerConfiguration.Initializers; }
declare var NISession: typeof import("ns:native/ios/NearbyInteraction").NISession;
type NISession = import("ns:native/ios/NearbyInteraction").NISession;
declare namespace NISession { type Initializers = import("ns:native/ios/NearbyInteraction").NISession.Initializers; }
declare var NISessionDelegate: typeof import("ns:native/ios/NearbyInteraction").NISessionDelegate;
type NISessionDelegate = import("ns:native/ios/NearbyInteraction").NISessionDelegate;

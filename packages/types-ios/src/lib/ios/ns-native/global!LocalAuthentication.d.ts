/// <reference path="./ns!LocalAuthentication.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var LAAccessControlOperation: typeof import("ns:native/ios/LocalAuthentication").LAAccessControlOperation;
type LAAccessControlOperation = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation;
declare namespace LAAccessControlOperation { type CreateItem = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.CreateItem; type UseItem = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.UseItem; type CreateKey = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.CreateKey; type UseKeySign = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.UseKeySign; type UseKeyDecrypt = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.UseKeyDecrypt; type UseKeyKeyExchange = import("ns:native/ios/LocalAuthentication").LAAccessControlOperation.UseKeyKeyExchange; }
declare var LAAuthenticationRequirement: typeof import("ns:native/ios/LocalAuthentication").LAAuthenticationRequirement;
type LAAuthenticationRequirement = import("ns:native/ios/LocalAuthentication").LAAuthenticationRequirement;
declare namespace LAAuthenticationRequirement { type Initializers = import("ns:native/ios/LocalAuthentication").LAAuthenticationRequirement.Initializers; }
declare var LABiometryFallbackRequirement: typeof import("ns:native/ios/LocalAuthentication").LABiometryFallbackRequirement;
type LABiometryFallbackRequirement = import("ns:native/ios/LocalAuthentication").LABiometryFallbackRequirement;
declare namespace LABiometryFallbackRequirement { type Initializers = import("ns:native/ios/LocalAuthentication").LABiometryFallbackRequirement.Initializers; }
declare var LABiometryType: typeof import("ns:native/ios/LocalAuthentication").LABiometryType;
type LABiometryType = import("ns:native/ios/LocalAuthentication").LABiometryType;
declare namespace LABiometryType { type TypeNone = import("ns:native/ios/LocalAuthentication").LABiometryType.TypeNone; type None = import("ns:native/ios/LocalAuthentication").LABiometryType.None; type TypeTouchID = import("ns:native/ios/LocalAuthentication").LABiometryType.TypeTouchID; type TypeFaceID = import("ns:native/ios/LocalAuthentication").LABiometryType.TypeFaceID; type TypeOpticID = import("ns:native/ios/LocalAuthentication").LABiometryType.TypeOpticID; }
declare var LACompanionType: typeof import("ns:native/ios/LocalAuthentication").LACompanionType;
type LACompanionType = import("ns:native/ios/LocalAuthentication").LACompanionType;
declare namespace LACompanionType { type Watch = import("ns:native/ios/LocalAuthentication").LACompanionType.Watch; type Mac = import("ns:native/ios/LocalAuthentication").LACompanionType.Mac; type Vision = import("ns:native/ios/LocalAuthentication").LACompanionType.Vision; }
declare var LAContext: typeof import("ns:native/ios/LocalAuthentication").LAContext;
type LAContext = import("ns:native/ios/LocalAuthentication").LAContext;
declare namespace LAContext { type Initializers = import("ns:native/ios/LocalAuthentication").LAContext.Initializers; }
declare var LACredentialType: typeof import("ns:native/ios/LocalAuthentication").LACredentialType;
type LACredentialType = import("ns:native/ios/LocalAuthentication").LACredentialType;
declare namespace LACredentialType { type ApplicationPassword = import("ns:native/ios/LocalAuthentication").LACredentialType.ApplicationPassword; type SmartCardPIN = import("ns:native/ios/LocalAuthentication").LACredentialType.SmartCardPIN; }
declare var LADomainState: typeof import("ns:native/ios/LocalAuthentication").LADomainState;
type LADomainState = import("ns:native/ios/LocalAuthentication").LADomainState;
declare namespace LADomainState { type Initializers = import("ns:native/ios/LocalAuthentication").LADomainState.Initializers; }
declare var LADomainStateBiometry: typeof import("ns:native/ios/LocalAuthentication").LADomainStateBiometry;
type LADomainStateBiometry = import("ns:native/ios/LocalAuthentication").LADomainStateBiometry;
declare namespace LADomainStateBiometry { type Initializers = import("ns:native/ios/LocalAuthentication").LADomainStateBiometry.Initializers; }
declare var LADomainStateCompanion: typeof import("ns:native/ios/LocalAuthentication").LADomainStateCompanion;
type LADomainStateCompanion = import("ns:native/ios/LocalAuthentication").LADomainStateCompanion;
declare namespace LADomainStateCompanion { type Initializers = import("ns:native/ios/LocalAuthentication").LADomainStateCompanion.Initializers; }
declare var LAEnvironment: typeof import("ns:native/ios/LocalAuthentication").LAEnvironment;
type LAEnvironment = import("ns:native/ios/LocalAuthentication").LAEnvironment;
declare namespace LAEnvironment { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironment.Initializers; }
declare var LAEnvironmentMechanism: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanism;
type LAEnvironmentMechanism = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanism;
declare namespace LAEnvironmentMechanism { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanism.Initializers; }
declare var LAEnvironmentMechanismBiometry: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismBiometry;
type LAEnvironmentMechanismBiometry = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismBiometry;
declare namespace LAEnvironmentMechanismBiometry { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismBiometry.Initializers; }
declare var LAEnvironmentMechanismCompanion: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismCompanion;
type LAEnvironmentMechanismCompanion = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismCompanion;
declare namespace LAEnvironmentMechanismCompanion { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismCompanion.Initializers; }
declare var LAEnvironmentMechanismUserPassword: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismUserPassword;
type LAEnvironmentMechanismUserPassword = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismUserPassword;
declare namespace LAEnvironmentMechanismUserPassword { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironmentMechanismUserPassword.Initializers; }
declare var LAEnvironmentObserver: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentObserver;
type LAEnvironmentObserver = import("ns:native/ios/LocalAuthentication").LAEnvironmentObserver;
declare var LAEnvironmentState: typeof import("ns:native/ios/LocalAuthentication").LAEnvironmentState;
type LAEnvironmentState = import("ns:native/ios/LocalAuthentication").LAEnvironmentState;
declare namespace LAEnvironmentState { type Initializers = import("ns:native/ios/LocalAuthentication").LAEnvironmentState.Initializers; }
declare var LAError: typeof import("ns:native/ios/LocalAuthentication").LAError;
type LAError = import("ns:native/ios/LocalAuthentication").LAError;
declare namespace LAError { type AuthenticationFailed = import("ns:native/ios/LocalAuthentication").LAError.AuthenticationFailed; type UserCancel = import("ns:native/ios/LocalAuthentication").LAError.UserCancel; type UserFallback = import("ns:native/ios/LocalAuthentication").LAError.UserFallback; type SystemCancel = import("ns:native/ios/LocalAuthentication").LAError.SystemCancel; type PasscodeNotSet = import("ns:native/ios/LocalAuthentication").LAError.PasscodeNotSet; type TouchIDNotAvailable = import("ns:native/ios/LocalAuthentication").LAError.TouchIDNotAvailable; type TouchIDNotEnrolled = import("ns:native/ios/LocalAuthentication").LAError.TouchIDNotEnrolled; type TouchIDLockout = import("ns:native/ios/LocalAuthentication").LAError.TouchIDLockout; type AppCancel = import("ns:native/ios/LocalAuthentication").LAError.AppCancel; type InvalidContext = import("ns:native/ios/LocalAuthentication").LAError.InvalidContext; type BiometryNotAvailable = import("ns:native/ios/LocalAuthentication").LAError.BiometryNotAvailable; type BiometryNotEnrolled = import("ns:native/ios/LocalAuthentication").LAError.BiometryNotEnrolled; type BiometryLockout = import("ns:native/ios/LocalAuthentication").LAError.BiometryLockout; type NotInteractive = import("ns:native/ios/LocalAuthentication").LAError.NotInteractive; type WatchNotAvailable = import("ns:native/ios/LocalAuthentication").LAError.WatchNotAvailable; type CompanionNotAvailable = import("ns:native/ios/LocalAuthentication").LAError.CompanionNotAvailable; type BiometryNotPaired = import("ns:native/ios/LocalAuthentication").LAError.BiometryNotPaired; type BiometryDisconnected = import("ns:native/ios/LocalAuthentication").LAError.BiometryDisconnected; type InvalidDimensions = import("ns:native/ios/LocalAuthentication").LAError.InvalidDimensions; }
declare var LAErrorDomain: typeof import("ns:native/ios/LocalAuthentication").LAErrorDomain;
declare var LAPersistedRight: typeof import("ns:native/ios/LocalAuthentication").LAPersistedRight;
type LAPersistedRight = import("ns:native/ios/LocalAuthentication").LAPersistedRight;
declare namespace LAPersistedRight { type Initializers = import("ns:native/ios/LocalAuthentication").LAPersistedRight.Initializers; }
declare var LAPolicy: typeof import("ns:native/ios/LocalAuthentication").LAPolicy;
type LAPolicy = import("ns:native/ios/LocalAuthentication").LAPolicy;
declare namespace LAPolicy { type DeviceOwnerAuthenticationWithBiometrics = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithBiometrics; type DeviceOwnerAuthentication = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthentication; type DeviceOwnerAuthenticationWithCompanion = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithCompanion; type DeviceOwnerAuthenticationWithBiometricsOrCompanion = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithBiometricsOrCompanion; type DeviceOwnerAuthenticationWithWristDetection = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithWristDetection; type DeviceOwnerAuthenticationWithWatch = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithWatch; type DeviceOwnerAuthenticationWithBiometricsOrWatch = import("ns:native/ios/LocalAuthentication").LAPolicy.DeviceOwnerAuthenticationWithBiometricsOrWatch; }
declare var LAPrivateKey: typeof import("ns:native/ios/LocalAuthentication").LAPrivateKey;
type LAPrivateKey = import("ns:native/ios/LocalAuthentication").LAPrivateKey;
declare namespace LAPrivateKey { type Initializers = import("ns:native/ios/LocalAuthentication").LAPrivateKey.Initializers; }
declare var LAPublicKey: typeof import("ns:native/ios/LocalAuthentication").LAPublicKey;
type LAPublicKey = import("ns:native/ios/LocalAuthentication").LAPublicKey;
declare namespace LAPublicKey { type Initializers = import("ns:native/ios/LocalAuthentication").LAPublicKey.Initializers; }
declare var LARight: typeof import("ns:native/ios/LocalAuthentication").LARight;
type LARight = import("ns:native/ios/LocalAuthentication").LARight;
declare namespace LARight { type Initializers = import("ns:native/ios/LocalAuthentication").LARight.Initializers; }
declare var LARightState: typeof import("ns:native/ios/LocalAuthentication").LARightState;
type LARightState = import("ns:native/ios/LocalAuthentication").LARightState;
declare namespace LARightState { type Unknown = import("ns:native/ios/LocalAuthentication").LARightState.Unknown; type Authorizing = import("ns:native/ios/LocalAuthentication").LARightState.Authorizing; type Authorized = import("ns:native/ios/LocalAuthentication").LARightState.Authorized; type NotAuthorized = import("ns:native/ios/LocalAuthentication").LARightState.NotAuthorized; }
declare var LARightStore: typeof import("ns:native/ios/LocalAuthentication").LARightStore;
type LARightStore = import("ns:native/ios/LocalAuthentication").LARightStore;
declare namespace LARightStore { type Initializers = import("ns:native/ios/LocalAuthentication").LARightStore.Initializers; }
declare var LASecret: typeof import("ns:native/ios/LocalAuthentication").LASecret;
type LASecret = import("ns:native/ios/LocalAuthentication").LASecret;
declare namespace LASecret { type Initializers = import("ns:native/ios/LocalAuthentication").LASecret.Initializers; }
declare var LATouchIDAuthenticationMaximumAllowableReuseDuration: typeof import("ns:native/ios/LocalAuthentication").LATouchIDAuthenticationMaximumAllowableReuseDuration;

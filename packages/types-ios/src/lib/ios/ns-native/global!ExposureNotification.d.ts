/// <reference path="./ns!ExposureNotification.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var ENActivityFlags: typeof import("ns:native/ios/ExposureNotification").ENActivityFlags;
type ENActivityFlags = import("ns:native/ios/ExposureNotification").ENActivityFlags;
declare namespace ENActivityFlags { type Reserved1 = import("ns:native/ios/ExposureNotification").ENActivityFlags.Reserved1; type Reserved2 = import("ns:native/ios/ExposureNotification").ENActivityFlags.Reserved2; type PeriodicRun = import("ns:native/ios/ExposureNotification").ENActivityFlags.PeriodicRun; type PreAuthorizedKeyReleaseNotificationTapped = import("ns:native/ios/ExposureNotification").ENActivityFlags.PreAuthorizedKeyReleaseNotificationTapped; }
declare var ENAttenuationMax: typeof import("ns:native/ios/ExposureNotification").ENAttenuationMax;
declare var ENAttenuationMin: typeof import("ns:native/ios/ExposureNotification").ENAttenuationMin;
declare var ENAuthorizationStatus: typeof import("ns:native/ios/ExposureNotification").ENAuthorizationStatus;
type ENAuthorizationStatus = import("ns:native/ios/ExposureNotification").ENAuthorizationStatus;
declare namespace ENAuthorizationStatus { type Unknown = import("ns:native/ios/ExposureNotification").ENAuthorizationStatus.Unknown; type Restricted = import("ns:native/ios/ExposureNotification").ENAuthorizationStatus.Restricted; type NotAuthorized = import("ns:native/ios/ExposureNotification").ENAuthorizationStatus.NotAuthorized; type Authorized = import("ns:native/ios/ExposureNotification").ENAuthorizationStatus.Authorized; }
declare var ENCalibrationConfidence: typeof import("ns:native/ios/ExposureNotification").ENCalibrationConfidence;
type ENCalibrationConfidence = import("ns:native/ios/ExposureNotification").ENCalibrationConfidence;
declare namespace ENCalibrationConfidence { type Lowest = import("ns:native/ios/ExposureNotification").ENCalibrationConfidence.Lowest; type Low = import("ns:native/ios/ExposureNotification").ENCalibrationConfidence.Low; type Medium = import("ns:native/ios/ExposureNotification").ENCalibrationConfidence.Medium; type High = import("ns:native/ios/ExposureNotification").ENCalibrationConfidence.High; }
declare var ENDaysSinceOnsetOfSymptomsUnknown: typeof import("ns:native/ios/ExposureNotification").ENDaysSinceOnsetOfSymptomsUnknown;
declare var ENDiagnosisReportType: typeof import("ns:native/ios/ExposureNotification").ENDiagnosisReportType;
type ENDiagnosisReportType = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType;
declare namespace ENDiagnosisReportType { type Unknown = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.Unknown; type ConfirmedTest = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.ConfirmedTest; type ConfirmedClinicalDiagnosis = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.ConfirmedClinicalDiagnosis; type SelfReported = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.SelfReported; type Recursive = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.Recursive; type Revoked = import("ns:native/ios/ExposureNotification").ENDiagnosisReportType.Revoked; }
declare var ENErrorCode: typeof import("ns:native/ios/ExposureNotification").ENErrorCode;
type ENErrorCode = import("ns:native/ios/ExposureNotification").ENErrorCode;
declare namespace ENErrorCode { type Unknown = import("ns:native/ios/ExposureNotification").ENErrorCode.Unknown; type BadParameter = import("ns:native/ios/ExposureNotification").ENErrorCode.BadParameter; type NotEntitled = import("ns:native/ios/ExposureNotification").ENErrorCode.NotEntitled; type NotAuthorized = import("ns:native/ios/ExposureNotification").ENErrorCode.NotAuthorized; type Unsupported = import("ns:native/ios/ExposureNotification").ENErrorCode.Unsupported; type Invalidated = import("ns:native/ios/ExposureNotification").ENErrorCode.Invalidated; type BluetoothOff = import("ns:native/ios/ExposureNotification").ENErrorCode.BluetoothOff; type InsufficientStorage = import("ns:native/ios/ExposureNotification").ENErrorCode.InsufficientStorage; type NotEnabled = import("ns:native/ios/ExposureNotification").ENErrorCode.NotEnabled; type APIMisuse = import("ns:native/ios/ExposureNotification").ENErrorCode.APIMisuse; type Internal = import("ns:native/ios/ExposureNotification").ENErrorCode.Internal; type InsufficientMemory = import("ns:native/ios/ExposureNotification").ENErrorCode.InsufficientMemory; type RateLimited = import("ns:native/ios/ExposureNotification").ENErrorCode.RateLimited; type Restricted = import("ns:native/ios/ExposureNotification").ENErrorCode.Restricted; type BadFormat = import("ns:native/ios/ExposureNotification").ENErrorCode.BadFormat; type DataInaccessible = import("ns:native/ios/ExposureNotification").ENErrorCode.DataInaccessible; type TravelStatusNotAvailable = import("ns:native/ios/ExposureNotification").ENErrorCode.TravelStatusNotAvailable; }
declare var ENErrorDomain: typeof import("ns:native/ios/ExposureNotification").ENErrorDomain;
declare var ENExposureConfiguration: typeof import("ns:native/ios/ExposureNotification").ENExposureConfiguration;
type ENExposureConfiguration = import("ns:native/ios/ExposureNotification").ENExposureConfiguration;
declare namespace ENExposureConfiguration { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureConfiguration.Initializers; }
declare var ENExposureDaySummary: typeof import("ns:native/ios/ExposureNotification").ENExposureDaySummary;
type ENExposureDaySummary = import("ns:native/ios/ExposureNotification").ENExposureDaySummary;
declare namespace ENExposureDaySummary { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureDaySummary.Initializers; }
declare var ENExposureDetectionSummary: typeof import("ns:native/ios/ExposureNotification").ENExposureDetectionSummary;
type ENExposureDetectionSummary = import("ns:native/ios/ExposureNotification").ENExposureDetectionSummary;
declare namespace ENExposureDetectionSummary { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureDetectionSummary.Initializers; }
declare var ENExposureInfo: typeof import("ns:native/ios/ExposureNotification").ENExposureInfo;
type ENExposureInfo = import("ns:native/ios/ExposureNotification").ENExposureInfo;
declare namespace ENExposureInfo { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureInfo.Initializers; }
declare var ENExposureSummaryItem: typeof import("ns:native/ios/ExposureNotification").ENExposureSummaryItem;
type ENExposureSummaryItem = import("ns:native/ios/ExposureNotification").ENExposureSummaryItem;
declare namespace ENExposureSummaryItem { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureSummaryItem.Initializers; }
declare var ENExposureWindow: typeof import("ns:native/ios/ExposureNotification").ENExposureWindow;
type ENExposureWindow = import("ns:native/ios/ExposureNotification").ENExposureWindow;
declare namespace ENExposureWindow { type Initializers = import("ns:native/ios/ExposureNotification").ENExposureWindow.Initializers; }
declare var ENInfectiousness: typeof import("ns:native/ios/ExposureNotification").ENInfectiousness;
type ENInfectiousness = import("ns:native/ios/ExposureNotification").ENInfectiousness;
declare namespace ENInfectiousness { type None = import("ns:native/ios/ExposureNotification").ENInfectiousness.None; type Standard = import("ns:native/ios/ExposureNotification").ENInfectiousness.Standard; type High = import("ns:native/ios/ExposureNotification").ENInfectiousness.High; }
declare var ENManager: typeof import("ns:native/ios/ExposureNotification").ENManager;
type ENManager = import("ns:native/ios/ExposureNotification").ENManager;
declare namespace ENManager { type Initializers = import("ns:native/ios/ExposureNotification").ENManager.Initializers; }
declare var ENRiskLevelMax: typeof import("ns:native/ios/ExposureNotification").ENRiskLevelMax;
declare var ENRiskLevelMin: typeof import("ns:native/ios/ExposureNotification").ENRiskLevelMin;
declare var ENRiskLevelValueMax: typeof import("ns:native/ios/ExposureNotification").ENRiskLevelValueMax;
declare var ENRiskLevelValueMin: typeof import("ns:native/ios/ExposureNotification").ENRiskLevelValueMin;
declare var ENRiskScoreMax: typeof import("ns:native/ios/ExposureNotification").ENRiskScoreMax;
declare var ENRiskScoreMin: typeof import("ns:native/ios/ExposureNotification").ENRiskScoreMin;
declare var ENRiskWeightDefault: typeof import("ns:native/ios/ExposureNotification").ENRiskWeightDefault;
declare var ENRiskWeightDefaultV2: typeof import("ns:native/ios/ExposureNotification").ENRiskWeightDefaultV2;
declare var ENRiskWeightMax: typeof import("ns:native/ios/ExposureNotification").ENRiskWeightMax;
declare var ENRiskWeightMaxV2: typeof import("ns:native/ios/ExposureNotification").ENRiskWeightMaxV2;
declare var ENRiskWeightMin: typeof import("ns:native/ios/ExposureNotification").ENRiskWeightMin;
declare var ENScanInstance: typeof import("ns:native/ios/ExposureNotification").ENScanInstance;
type ENScanInstance = import("ns:native/ios/ExposureNotification").ENScanInstance;
declare namespace ENScanInstance { type Initializers = import("ns:native/ios/ExposureNotification").ENScanInstance.Initializers; }
declare var ENStatus: typeof import("ns:native/ios/ExposureNotification").ENStatus;
type ENStatus = import("ns:native/ios/ExposureNotification").ENStatus;
declare namespace ENStatus { type Unknown = import("ns:native/ios/ExposureNotification").ENStatus.Unknown; type Active = import("ns:native/ios/ExposureNotification").ENStatus.Active; type Disabled = import("ns:native/ios/ExposureNotification").ENStatus.Disabled; type BluetoothOff = import("ns:native/ios/ExposureNotification").ENStatus.BluetoothOff; type Restricted = import("ns:native/ios/ExposureNotification").ENStatus.Restricted; type Paused = import("ns:native/ios/ExposureNotification").ENStatus.Paused; type Unauthorized = import("ns:native/ios/ExposureNotification").ENStatus.Unauthorized; }
declare var ENTemporaryExposureKey: typeof import("ns:native/ios/ExposureNotification").ENTemporaryExposureKey;
type ENTemporaryExposureKey = import("ns:native/ios/ExposureNotification").ENTemporaryExposureKey;
declare namespace ENTemporaryExposureKey { type Initializers = import("ns:native/ios/ExposureNotification").ENTemporaryExposureKey.Initializers; }
declare var ENVariantOfConcernType: typeof import("ns:native/ios/ExposureNotification").ENVariantOfConcernType;
type ENVariantOfConcernType = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType;
declare namespace ENVariantOfConcernType { type TypeUnknown = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType.TypeUnknown; type Type1 = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType.Type1; type Type2 = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType.Type2; type Type3 = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType.Type3; type Type4 = import("ns:native/ios/ExposureNotification").ENVariantOfConcernType.Type4; }

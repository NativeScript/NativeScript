/// <reference path="./ns!CoreMotion.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
declare var CMAbsoluteAltitudeData: typeof import("ns:native/ios/CoreMotion").CMAbsoluteAltitudeData;
type CMAbsoluteAltitudeData = import("ns:native/ios/CoreMotion").CMAbsoluteAltitudeData;
declare namespace CMAbsoluteAltitudeData { type Initializers = import("ns:native/ios/CoreMotion").CMAbsoluteAltitudeData.Initializers; }
declare var CMAcceleration: typeof import("ns:native/ios/CoreMotion").CMAcceleration;
type CMAcceleration = import("ns:native/ios/CoreMotion").CMAcceleration;
declare var CMAccelerometerData: typeof import("ns:native/ios/CoreMotion").CMAccelerometerData;
type CMAccelerometerData = import("ns:native/ios/CoreMotion").CMAccelerometerData;
declare namespace CMAccelerometerData { type Initializers = import("ns:native/ios/CoreMotion").CMAccelerometerData.Initializers; }
declare var CMAltimeter: typeof import("ns:native/ios/CoreMotion").CMAltimeter;
type CMAltimeter = import("ns:native/ios/CoreMotion").CMAltimeter;
declare namespace CMAltimeter { type Initializers = import("ns:native/ios/CoreMotion").CMAltimeter.Initializers; }
declare var CMAltitudeData: typeof import("ns:native/ios/CoreMotion").CMAltitudeData;
type CMAltitudeData = import("ns:native/ios/CoreMotion").CMAltitudeData;
declare namespace CMAltitudeData { type Initializers = import("ns:native/ios/CoreMotion").CMAltitudeData.Initializers; }
declare var CMAmbientPressureData: typeof import("ns:native/ios/CoreMotion").CMAmbientPressureData;
type CMAmbientPressureData = import("ns:native/ios/CoreMotion").CMAmbientPressureData;
declare namespace CMAmbientPressureData { type Initializers = import("ns:native/ios/CoreMotion").CMAmbientPressureData.Initializers; }
declare var CMAttitude: typeof import("ns:native/ios/CoreMotion").CMAttitude;
type CMAttitude = import("ns:native/ios/CoreMotion").CMAttitude;
declare namespace CMAttitude { type Initializers = import("ns:native/ios/CoreMotion").CMAttitude.Initializers; }
declare var CMAttitudeReferenceFrame: typeof import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame;
type CMAttitudeReferenceFrame = import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame;
declare namespace CMAttitudeReferenceFrame { type XArbitraryZVertical = import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame.XArbitraryZVertical; type XArbitraryCorrectedZVertical = import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame.XArbitraryCorrectedZVertical; type XMagneticNorthZVertical = import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame.XMagneticNorthZVertical; type XTrueNorthZVertical = import("ns:native/ios/CoreMotion").CMAttitudeReferenceFrame.XTrueNorthZVertical; }
declare var CMAuthorizationStatus: typeof import("ns:native/ios/CoreMotion").CMAuthorizationStatus;
type CMAuthorizationStatus = import("ns:native/ios/CoreMotion").CMAuthorizationStatus;
declare namespace CMAuthorizationStatus { type NotDetermined = import("ns:native/ios/CoreMotion").CMAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/CoreMotion").CMAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/CoreMotion").CMAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/CoreMotion").CMAuthorizationStatus.Authorized; }
declare var CMBatchedSensorManager: typeof import("ns:native/ios/CoreMotion").CMBatchedSensorManager;
type CMBatchedSensorManager = import("ns:native/ios/CoreMotion").CMBatchedSensorManager;
declare namespace CMBatchedSensorManager { type Initializers = import("ns:native/ios/CoreMotion").CMBatchedSensorManager.Initializers; }
declare var CMBodyIdentifiable: typeof import("ns:native/ios/CoreMotion").CMBodyIdentifiable;
type CMBodyIdentifiable = import("ns:native/ios/CoreMotion").CMBodyIdentifiable;
declare var CMCalibratedMagneticField: typeof import("ns:native/ios/CoreMotion").CMCalibratedMagneticField;
type CMCalibratedMagneticField = import("ns:native/ios/CoreMotion").CMCalibratedMagneticField;
declare var CMDeviceMotion: typeof import("ns:native/ios/CoreMotion").CMDeviceMotion;
type CMDeviceMotion = import("ns:native/ios/CoreMotion").CMDeviceMotion;
declare namespace CMDeviceMotion { type Initializers = import("ns:native/ios/CoreMotion").CMDeviceMotion.Initializers; }
declare var CMDeviceMotionSensorLocation: typeof import("ns:native/ios/CoreMotion").CMDeviceMotionSensorLocation;
type CMDeviceMotionSensorLocation = import("ns:native/ios/CoreMotion").CMDeviceMotionSensorLocation;
declare namespace CMDeviceMotionSensorLocation { type Default = import("ns:native/ios/CoreMotion").CMDeviceMotionSensorLocation.Default; type HeadphoneLeft = import("ns:native/ios/CoreMotion").CMDeviceMotionSensorLocation.HeadphoneLeft; type HeadphoneRight = import("ns:native/ios/CoreMotion").CMDeviceMotionSensorLocation.HeadphoneRight; }
declare var CMDyskineticSymptomResult: typeof import("ns:native/ios/CoreMotion").CMDyskineticSymptomResult;
type CMDyskineticSymptomResult = import("ns:native/ios/CoreMotion").CMDyskineticSymptomResult;
declare namespace CMDyskineticSymptomResult { type Initializers = import("ns:native/ios/CoreMotion").CMDyskineticSymptomResult.Initializers; }
declare var CMError: typeof import("ns:native/ios/CoreMotion").CMError;
type CMError = import("ns:native/ios/CoreMotion").CMError;
declare namespace CMError { type NULL = import("ns:native/ios/CoreMotion").CMError.NULL; type DeviceRequiresMovement = import("ns:native/ios/CoreMotion").CMError.DeviceRequiresMovement; type TrueNorthNotAvailable = import("ns:native/ios/CoreMotion").CMError.TrueNorthNotAvailable; type Unknown = import("ns:native/ios/CoreMotion").CMError.Unknown; type MotionActivityNotAvailable = import("ns:native/ios/CoreMotion").CMError.MotionActivityNotAvailable; type MotionActivityNotAuthorized = import("ns:native/ios/CoreMotion").CMError.MotionActivityNotAuthorized; type MotionActivityNotEntitled = import("ns:native/ios/CoreMotion").CMError.MotionActivityNotEntitled; type InvalidParameter = import("ns:native/ios/CoreMotion").CMError.InvalidParameter; type InvalidAction = import("ns:native/ios/CoreMotion").CMError.InvalidAction; type NotAvailable = import("ns:native/ios/CoreMotion").CMError.NotAvailable; type NotEntitled = import("ns:native/ios/CoreMotion").CMError.NotEntitled; type NotAuthorized = import("ns:native/ios/CoreMotion").CMError.NotAuthorized; type NilData = import("ns:native/ios/CoreMotion").CMError.NilData; type Size = import("ns:native/ios/CoreMotion").CMError.Size; }
declare var CMErrorDomain: typeof import("ns:native/ios/CoreMotion").CMErrorDomain;
declare var CMFallDetectionEventUserResolution: typeof import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution;
type CMFallDetectionEventUserResolution = import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution;
declare namespace CMFallDetectionEventUserResolution { type Confirmed = import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution.Confirmed; type Dismissed = import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution.Dismissed; type Rejected = import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution.Rejected; type Unresponsive = import("ns:native/ios/CoreMotion").CMFallDetectionEventUserResolution.Unresponsive; }
declare var CMGyroData: typeof import("ns:native/ios/CoreMotion").CMGyroData;
type CMGyroData = import("ns:native/ios/CoreMotion").CMGyroData;
declare namespace CMGyroData { type Initializers = import("ns:native/ios/CoreMotion").CMGyroData.Initializers; }
declare var CMHeadphoneActivityManager: typeof import("ns:native/ios/CoreMotion").CMHeadphoneActivityManager;
type CMHeadphoneActivityManager = import("ns:native/ios/CoreMotion").CMHeadphoneActivityManager;
declare namespace CMHeadphoneActivityManager { type Initializers = import("ns:native/ios/CoreMotion").CMHeadphoneActivityManager.Initializers; }
declare var CMHeadphoneActivityStatus: typeof import("ns:native/ios/CoreMotion").CMHeadphoneActivityStatus;
type CMHeadphoneActivityStatus = import("ns:native/ios/CoreMotion").CMHeadphoneActivityStatus;
declare namespace CMHeadphoneActivityStatus { type Disconnected = import("ns:native/ios/CoreMotion").CMHeadphoneActivityStatus.Disconnected; type Connected = import("ns:native/ios/CoreMotion").CMHeadphoneActivityStatus.Connected; }
declare var CMHeadphoneMotionManager: typeof import("ns:native/ios/CoreMotion").CMHeadphoneMotionManager;
type CMHeadphoneMotionManager = import("ns:native/ios/CoreMotion").CMHeadphoneMotionManager;
declare namespace CMHeadphoneMotionManager { type Initializers = import("ns:native/ios/CoreMotion").CMHeadphoneMotionManager.Initializers; }
declare var CMHeadphoneMotionManagerDelegate: typeof import("ns:native/ios/CoreMotion").CMHeadphoneMotionManagerDelegate;
type CMHeadphoneMotionManagerDelegate = import("ns:native/ios/CoreMotion").CMHeadphoneMotionManagerDelegate;
declare var CMHighFrequencyHeartRateData: typeof import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateData;
type CMHighFrequencyHeartRateData = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateData;
declare namespace CMHighFrequencyHeartRateData { type Initializers = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateData.Initializers; }
declare var CMHighFrequencyHeartRateDataConfidence: typeof import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence;
type CMHighFrequencyHeartRateDataConfidence = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence;
declare namespace CMHighFrequencyHeartRateDataConfidence { type Low = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence.Low; type Medium = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence.Medium; type High = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence.High; type Highest = import("ns:native/ios/CoreMotion").CMHighFrequencyHeartRateDataConfidence.Highest; }
declare var CMLogItem: typeof import("ns:native/ios/CoreMotion").CMLogItem;
type CMLogItem = import("ns:native/ios/CoreMotion").CMLogItem;
declare namespace CMLogItem { type Initializers = import("ns:native/ios/CoreMotion").CMLogItem.Initializers; }
declare var CMMagneticField: typeof import("ns:native/ios/CoreMotion").CMMagneticField;
type CMMagneticField = import("ns:native/ios/CoreMotion").CMMagneticField;
declare var CMMagneticFieldCalibrationAccuracy: typeof import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy;
type CMMagneticFieldCalibrationAccuracy = import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy;
declare namespace CMMagneticFieldCalibrationAccuracy { type Uncalibrated = import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy.Uncalibrated; type Low = import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy.Low; type Medium = import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy.Medium; type High = import("ns:native/ios/CoreMotion").CMMagneticFieldCalibrationAccuracy.High; }
declare var CMMagnetometerData: typeof import("ns:native/ios/CoreMotion").CMMagnetometerData;
type CMMagnetometerData = import("ns:native/ios/CoreMotion").CMMagnetometerData;
declare namespace CMMagnetometerData { type Initializers = import("ns:native/ios/CoreMotion").CMMagnetometerData.Initializers; }
declare var CMMotionActivity: typeof import("ns:native/ios/CoreMotion").CMMotionActivity;
type CMMotionActivity = import("ns:native/ios/CoreMotion").CMMotionActivity;
declare namespace CMMotionActivity { type Initializers = import("ns:native/ios/CoreMotion").CMMotionActivity.Initializers; }
declare var CMMotionActivityConfidence: typeof import("ns:native/ios/CoreMotion").CMMotionActivityConfidence;
type CMMotionActivityConfidence = import("ns:native/ios/CoreMotion").CMMotionActivityConfidence;
declare namespace CMMotionActivityConfidence { type Low = import("ns:native/ios/CoreMotion").CMMotionActivityConfidence.Low; type Medium = import("ns:native/ios/CoreMotion").CMMotionActivityConfidence.Medium; type High = import("ns:native/ios/CoreMotion").CMMotionActivityConfidence.High; }
declare var CMMotionActivityManager: typeof import("ns:native/ios/CoreMotion").CMMotionActivityManager;
type CMMotionActivityManager = import("ns:native/ios/CoreMotion").CMMotionActivityManager;
declare namespace CMMotionActivityManager { type Initializers = import("ns:native/ios/CoreMotion").CMMotionActivityManager.Initializers; }
declare var CMMotionManager: typeof import("ns:native/ios/CoreMotion").CMMotionManager;
type CMMotionManager = import("ns:native/ios/CoreMotion").CMMotionManager;
declare namespace CMMotionManager { type Initializers = import("ns:native/ios/CoreMotion").CMMotionManager.Initializers; }
declare var CMOdometerData: typeof import("ns:native/ios/CoreMotion").CMOdometerData;
type CMOdometerData = import("ns:native/ios/CoreMotion").CMOdometerData;
declare namespace CMOdometerData { type Initializers = import("ns:native/ios/CoreMotion").CMOdometerData.Initializers; }
declare var CMOdometerOriginDevice: typeof import("ns:native/ios/CoreMotion").CMOdometerOriginDevice;
type CMOdometerOriginDevice = import("ns:native/ios/CoreMotion").CMOdometerOriginDevice;
declare namespace CMOdometerOriginDevice { type Unknown = import("ns:native/ios/CoreMotion").CMOdometerOriginDevice.Unknown; type Local = import("ns:native/ios/CoreMotion").CMOdometerOriginDevice.Local; type Remote = import("ns:native/ios/CoreMotion").CMOdometerOriginDevice.Remote; }
declare var CMPedometer: typeof import("ns:native/ios/CoreMotion").CMPedometer;
type CMPedometer = import("ns:native/ios/CoreMotion").CMPedometer;
declare namespace CMPedometer { type Initializers = import("ns:native/ios/CoreMotion").CMPedometer.Initializers; }
declare var CMPedometerData: typeof import("ns:native/ios/CoreMotion").CMPedometerData;
type CMPedometerData = import("ns:native/ios/CoreMotion").CMPedometerData;
declare namespace CMPedometerData { type Initializers = import("ns:native/ios/CoreMotion").CMPedometerData.Initializers; }
declare var CMPedometerEvent: typeof import("ns:native/ios/CoreMotion").CMPedometerEvent;
type CMPedometerEvent = import("ns:native/ios/CoreMotion").CMPedometerEvent;
declare namespace CMPedometerEvent { type Initializers = import("ns:native/ios/CoreMotion").CMPedometerEvent.Initializers; }
declare var CMPedometerEventType: typeof import("ns:native/ios/CoreMotion").CMPedometerEventType;
type CMPedometerEventType = import("ns:native/ios/CoreMotion").CMPedometerEventType;
declare namespace CMPedometerEventType { type Pause = import("ns:native/ios/CoreMotion").CMPedometerEventType.Pause; type Resume = import("ns:native/ios/CoreMotion").CMPedometerEventType.Resume; }
declare var CMQuaternion: typeof import("ns:native/ios/CoreMotion").CMQuaternion;
type CMQuaternion = import("ns:native/ios/CoreMotion").CMQuaternion;
declare var CMRecordedAccelerometerData: typeof import("ns:native/ios/CoreMotion").CMRecordedAccelerometerData;
type CMRecordedAccelerometerData = import("ns:native/ios/CoreMotion").CMRecordedAccelerometerData;
declare namespace CMRecordedAccelerometerData { type Initializers = import("ns:native/ios/CoreMotion").CMRecordedAccelerometerData.Initializers; }
declare var CMRecordedDeviceMotion: typeof import("ns:native/ios/CoreMotion").CMRecordedDeviceMotion;
type CMRecordedDeviceMotion = import("ns:native/ios/CoreMotion").CMRecordedDeviceMotion;
declare namespace CMRecordedDeviceMotion { type Initializers = import("ns:native/ios/CoreMotion").CMRecordedDeviceMotion.Initializers; }
declare var CMRecordedPressureData: typeof import("ns:native/ios/CoreMotion").CMRecordedPressureData;
type CMRecordedPressureData = import("ns:native/ios/CoreMotion").CMRecordedPressureData;
declare namespace CMRecordedPressureData { type Initializers = import("ns:native/ios/CoreMotion").CMRecordedPressureData.Initializers; }
declare var CMRecordedRotationRateData: typeof import("ns:native/ios/CoreMotion").CMRecordedRotationRateData;
type CMRecordedRotationRateData = import("ns:native/ios/CoreMotion").CMRecordedRotationRateData;
declare namespace CMRecordedRotationRateData { type Initializers = import("ns:native/ios/CoreMotion").CMRecordedRotationRateData.Initializers; }
declare var CMRotationMatrix: typeof import("ns:native/ios/CoreMotion").CMRotationMatrix;
type CMRotationMatrix = import("ns:native/ios/CoreMotion").CMRotationMatrix;
declare var CMRotationRate: typeof import("ns:native/ios/CoreMotion").CMRotationRate;
type CMRotationRate = import("ns:native/ios/CoreMotion").CMRotationRate;
declare var CMRotationRateData: typeof import("ns:native/ios/CoreMotion").CMRotationRateData;
type CMRotationRateData = import("ns:native/ios/CoreMotion").CMRotationRateData;
declare namespace CMRotationRateData { type Initializers = import("ns:native/ios/CoreMotion").CMRotationRateData.Initializers; }
declare var CMSensorDataList: typeof import("ns:native/ios/CoreMotion").CMSensorDataList;
type CMSensorDataList = import("ns:native/ios/CoreMotion").CMSensorDataList;
declare namespace CMSensorDataList { type Initializers = import("ns:native/ios/CoreMotion").CMSensorDataList.Initializers; }
declare var CMSensorRecorder: typeof import("ns:native/ios/CoreMotion").CMSensorRecorder;
type CMSensorRecorder = import("ns:native/ios/CoreMotion").CMSensorRecorder;
declare namespace CMSensorRecorder { type Initializers = import("ns:native/ios/CoreMotion").CMSensorRecorder.Initializers; }
declare var CMStepCounter: typeof import("ns:native/ios/CoreMotion").CMStepCounter;
type CMStepCounter = import("ns:native/ios/CoreMotion").CMStepCounter;
declare namespace CMStepCounter { type Initializers = import("ns:native/ios/CoreMotion").CMStepCounter.Initializers; }
declare var CMTremorResult: typeof import("ns:native/ios/CoreMotion").CMTremorResult;
type CMTremorResult = import("ns:native/ios/CoreMotion").CMTremorResult;
declare namespace CMTremorResult { type Initializers = import("ns:native/ios/CoreMotion").CMTremorResult.Initializers; }
declare var CMWaterSubmersionDepthState: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState;
type CMWaterSubmersionDepthState = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState;
declare namespace CMWaterSubmersionDepthState { type Unknown = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.Unknown; type NotSubmerged = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.NotSubmerged; type SubmergedShallow = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.SubmergedShallow; type SubmergedDeep = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.SubmergedDeep; type ApproachingMaxDepth = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.ApproachingMaxDepth; type PastMaxDepth = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.PastMaxDepth; type SensorDepthError = import("ns:native/ios/CoreMotion").CMWaterSubmersionDepthState.SensorDepthError; }
declare var CMWaterSubmersionEvent: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionEvent;
type CMWaterSubmersionEvent = import("ns:native/ios/CoreMotion").CMWaterSubmersionEvent;
declare namespace CMWaterSubmersionEvent { type Initializers = import("ns:native/ios/CoreMotion").CMWaterSubmersionEvent.Initializers; }
declare var CMWaterSubmersionManager: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionManager;
type CMWaterSubmersionManager = import("ns:native/ios/CoreMotion").CMWaterSubmersionManager;
declare namespace CMWaterSubmersionManager { type Initializers = import("ns:native/ios/CoreMotion").CMWaterSubmersionManager.Initializers; }
declare var CMWaterSubmersionManagerDelegate: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionManagerDelegate;
type CMWaterSubmersionManagerDelegate = import("ns:native/ios/CoreMotion").CMWaterSubmersionManagerDelegate;
declare var CMWaterSubmersionMeasurement: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionMeasurement;
type CMWaterSubmersionMeasurement = import("ns:native/ios/CoreMotion").CMWaterSubmersionMeasurement;
declare namespace CMWaterSubmersionMeasurement { type Initializers = import("ns:native/ios/CoreMotion").CMWaterSubmersionMeasurement.Initializers; }
declare var CMWaterSubmersionState: typeof import("ns:native/ios/CoreMotion").CMWaterSubmersionState;
type CMWaterSubmersionState = import("ns:native/ios/CoreMotion").CMWaterSubmersionState;
declare namespace CMWaterSubmersionState { type Unknown = import("ns:native/ios/CoreMotion").CMWaterSubmersionState.Unknown; type NotSubmerged = import("ns:native/ios/CoreMotion").CMWaterSubmersionState.NotSubmerged; type Submerged = import("ns:native/ios/CoreMotion").CMWaterSubmersionState.Submerged; }
declare var CMWaterTemperature: typeof import("ns:native/ios/CoreMotion").CMWaterTemperature;
type CMWaterTemperature = import("ns:native/ios/CoreMotion").CMWaterTemperature;
declare namespace CMWaterTemperature { type Initializers = import("ns:native/ios/CoreMotion").CMWaterTemperature.Initializers; }

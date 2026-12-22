/// <reference path="./ns!CoreHaptics.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var CHHapticAdvancedPatternPlayer: typeof import("ns:native/ios/CoreHaptics").CHHapticAdvancedPatternPlayer;
type CHHapticAdvancedPatternPlayer = import("ns:native/ios/CoreHaptics").CHHapticAdvancedPatternPlayer;
declare var CHHapticAudioResourceKeyLoopEnabled: typeof import("ns:native/ios/CoreHaptics").CHHapticAudioResourceKeyLoopEnabled;
declare var CHHapticAudioResourceKeyUseVolumeEnvelope: typeof import("ns:native/ios/CoreHaptics").CHHapticAudioResourceKeyUseVolumeEnvelope;
declare var CHHapticDeviceCapability: typeof import("ns:native/ios/CoreHaptics").CHHapticDeviceCapability;
type CHHapticDeviceCapability = import("ns:native/ios/CoreHaptics").CHHapticDeviceCapability;
declare var CHHapticDynamicParameter: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameter;
type CHHapticDynamicParameter = import("ns:native/ios/CoreHaptics").CHHapticDynamicParameter;
declare namespace CHHapticDynamicParameter { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticDynamicParameter.Initializers; }
declare var CHHapticDynamicParameterIDAudioAttackTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioAttackTimeControl;
declare var CHHapticDynamicParameterIDAudioBrightnessControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioBrightnessControl;
declare var CHHapticDynamicParameterIDAudioDecayTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioDecayTimeControl;
declare var CHHapticDynamicParameterIDAudioPanControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioPanControl;
declare var CHHapticDynamicParameterIDAudioPitchControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioPitchControl;
declare var CHHapticDynamicParameterIDAudioReleaseTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioReleaseTimeControl;
declare var CHHapticDynamicParameterIDAudioVolumeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDAudioVolumeControl;
declare var CHHapticDynamicParameterIDHapticAttackTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDHapticAttackTimeControl;
declare var CHHapticDynamicParameterIDHapticDecayTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDHapticDecayTimeControl;
declare var CHHapticDynamicParameterIDHapticIntensityControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDHapticIntensityControl;
declare var CHHapticDynamicParameterIDHapticReleaseTimeControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDHapticReleaseTimeControl;
declare var CHHapticDynamicParameterIDHapticSharpnessControl: typeof import("ns:native/ios/CoreHaptics").CHHapticDynamicParameterIDHapticSharpnessControl;
declare var CHHapticEngine: typeof import("ns:native/ios/CoreHaptics").CHHapticEngine;
type CHHapticEngine = import("ns:native/ios/CoreHaptics").CHHapticEngine;
declare namespace CHHapticEngine { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticEngine.Initializers; }
declare var CHHapticEngineFinishedAction: typeof import("ns:native/ios/CoreHaptics").CHHapticEngineFinishedAction;
type CHHapticEngineFinishedAction = import("ns:native/ios/CoreHaptics").CHHapticEngineFinishedAction;
declare namespace CHHapticEngineFinishedAction { type StopEngine = import("ns:native/ios/CoreHaptics").CHHapticEngineFinishedAction.StopEngine; type LeaveEngineRunning = import("ns:native/ios/CoreHaptics").CHHapticEngineFinishedAction.LeaveEngineRunning; }
declare var CHHapticEngineStoppedReason: typeof import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason;
type CHHapticEngineStoppedReason = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason;
declare namespace CHHapticEngineStoppedReason { type AudioSessionInterrupt = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.AudioSessionInterrupt; type ApplicationSuspended = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.ApplicationSuspended; type IdleTimeout = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.IdleTimeout; type NotifyWhenFinished = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.NotifyWhenFinished; type EngineDestroyed = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.EngineDestroyed; type GameControllerDisconnect = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.GameControllerDisconnect; type SystemError = import("ns:native/ios/CoreHaptics").CHHapticEngineStoppedReason.SystemError; }
declare var CHHapticErrorCode: typeof import("ns:native/ios/CoreHaptics").CHHapticErrorCode;
type CHHapticErrorCode = import("ns:native/ios/CoreHaptics").CHHapticErrorCode;
declare namespace CHHapticErrorCode { type EngineNotRunning = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.EngineNotRunning; type OperationNotPermitted = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.OperationNotPermitted; type EngineStartTimeout = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.EngineStartTimeout; type NotSupported = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.NotSupported; type ServerInitFailed = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.ServerInitFailed; type ServerInterrupted = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.ServerInterrupted; type InvalidPatternPlayer = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidPatternPlayer; type InvalidPatternData = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidPatternData; type InvalidPatternDictionary = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidPatternDictionary; type InvalidAudioSession = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidAudioSession; type InvalidEngineParameter = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidEngineParameter; type InvalidParameterType = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidParameterType; type InvalidEventType = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidEventType; type InvalidEventTime = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidEventTime; type InvalidEventDuration = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidEventDuration; type InvalidAudioResource = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidAudioResource; type ResourceNotAvailable = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.ResourceNotAvailable; type BadEventEntry = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.BadEventEntry; type BadParameterEntry = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.BadParameterEntry; type InvalidTime = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InvalidTime; type FileNotFound = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.FileNotFound; type InsufficientPower = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.InsufficientPower; type UnknownError = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.UnknownError; type MemoryError = import("ns:native/ios/CoreHaptics").CHHapticErrorCode.MemoryError; }
declare var CHHapticEvent: typeof import("ns:native/ios/CoreHaptics").CHHapticEvent;
type CHHapticEvent = import("ns:native/ios/CoreHaptics").CHHapticEvent;
declare namespace CHHapticEvent { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticEvent.Initializers; }
declare var CHHapticEventParameter: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameter;
type CHHapticEventParameter = import("ns:native/ios/CoreHaptics").CHHapticEventParameter;
declare namespace CHHapticEventParameter { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticEventParameter.Initializers; }
declare var CHHapticEventParameterIDAttackTime: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDAttackTime;
declare var CHHapticEventParameterIDAudioBrightness: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDAudioBrightness;
declare var CHHapticEventParameterIDAudioPan: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDAudioPan;
declare var CHHapticEventParameterIDAudioPitch: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDAudioPitch;
declare var CHHapticEventParameterIDAudioVolume: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDAudioVolume;
declare var CHHapticEventParameterIDDecayTime: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDDecayTime;
declare var CHHapticEventParameterIDHapticIntensity: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDHapticIntensity;
declare var CHHapticEventParameterIDHapticSharpness: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDHapticSharpness;
declare var CHHapticEventParameterIDReleaseTime: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDReleaseTime;
declare var CHHapticEventParameterIDSustained: typeof import("ns:native/ios/CoreHaptics").CHHapticEventParameterIDSustained;
declare var CHHapticEventTypeAudioContinuous: typeof import("ns:native/ios/CoreHaptics").CHHapticEventTypeAudioContinuous;
declare var CHHapticEventTypeAudioCustom: typeof import("ns:native/ios/CoreHaptics").CHHapticEventTypeAudioCustom;
declare var CHHapticEventTypeHapticContinuous: typeof import("ns:native/ios/CoreHaptics").CHHapticEventTypeHapticContinuous;
declare var CHHapticEventTypeHapticTransient: typeof import("ns:native/ios/CoreHaptics").CHHapticEventTypeHapticTransient;
declare var CHHapticParameterAttributes: typeof import("ns:native/ios/CoreHaptics").CHHapticParameterAttributes;
type CHHapticParameterAttributes = import("ns:native/ios/CoreHaptics").CHHapticParameterAttributes;
declare var CHHapticParameterCurve: typeof import("ns:native/ios/CoreHaptics").CHHapticParameterCurve;
type CHHapticParameterCurve = import("ns:native/ios/CoreHaptics").CHHapticParameterCurve;
declare namespace CHHapticParameterCurve { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticParameterCurve.Initializers; }
declare var CHHapticParameterCurveControlPoint: typeof import("ns:native/ios/CoreHaptics").CHHapticParameterCurveControlPoint;
type CHHapticParameterCurveControlPoint = import("ns:native/ios/CoreHaptics").CHHapticParameterCurveControlPoint;
declare namespace CHHapticParameterCurveControlPoint { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticParameterCurveControlPoint.Initializers; }
declare var CHHapticPattern: typeof import("ns:native/ios/CoreHaptics").CHHapticPattern;
type CHHapticPattern = import("ns:native/ios/CoreHaptics").CHHapticPattern;
declare namespace CHHapticPattern { type Initializers = import("ns:native/ios/CoreHaptics").CHHapticPattern.Initializers; }
declare var CHHapticPatternKeyEvent: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEvent;
declare var CHHapticPatternKeyEventDuration: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventDuration;
declare var CHHapticPatternKeyEventParameters: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventParameters;
declare var CHHapticPatternKeyEventType: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventType;
declare var CHHapticPatternKeyEventWaveformLoopEnabled: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventWaveformLoopEnabled;
declare var CHHapticPatternKeyEventWaveformPath: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventWaveformPath;
declare var CHHapticPatternKeyEventWaveformUseVolumeEnvelope: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyEventWaveformUseVolumeEnvelope;
declare var CHHapticPatternKeyParameter: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyParameter;
declare var CHHapticPatternKeyParameterCurve: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyParameterCurve;
declare var CHHapticPatternKeyParameterCurveControlPoints: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyParameterCurveControlPoints;
declare var CHHapticPatternKeyParameterID: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyParameterID;
declare var CHHapticPatternKeyParameterValue: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyParameterValue;
declare var CHHapticPatternKeyPattern: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyPattern;
declare var CHHapticPatternKeyTime: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyTime;
declare var CHHapticPatternKeyVersion: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternKeyVersion;
declare var CHHapticPatternPlayer: typeof import("ns:native/ios/CoreHaptics").CHHapticPatternPlayer;
type CHHapticPatternPlayer = import("ns:native/ios/CoreHaptics").CHHapticPatternPlayer;

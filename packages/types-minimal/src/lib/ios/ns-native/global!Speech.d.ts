/// <reference path="./ns!Speech.d.ts" />
/// <reference path="./global!AVFoundation.d.ts" />
declare var SFAcousticFeature: typeof import("ns:native/ios/Speech").SFAcousticFeature;
type SFAcousticFeature = import("ns:native/ios/Speech").SFAcousticFeature;
declare namespace SFAcousticFeature { type Initializers = import("ns:native/ios/Speech").SFAcousticFeature.Initializers; }
declare var SFSpeechAudioBufferRecognitionRequest: typeof import("ns:native/ios/Speech").SFSpeechAudioBufferRecognitionRequest;
type SFSpeechAudioBufferRecognitionRequest = import("ns:native/ios/Speech").SFSpeechAudioBufferRecognitionRequest;
declare namespace SFSpeechAudioBufferRecognitionRequest { type Initializers = import("ns:native/ios/Speech").SFSpeechAudioBufferRecognitionRequest.Initializers; }
declare var SFSpeechErrorCode: typeof import("ns:native/ios/Speech").SFSpeechErrorCode;
type SFSpeechErrorCode = import("ns:native/ios/Speech").SFSpeechErrorCode;
declare namespace SFSpeechErrorCode { type InternalServiceError = import("ns:native/ios/Speech").SFSpeechErrorCode.InternalServiceError; type AudioReadFailed = import("ns:native/ios/Speech").SFSpeechErrorCode.AudioReadFailed; type UndefinedTemplateClassName = import("ns:native/ios/Speech").SFSpeechErrorCode.UndefinedTemplateClassName; type MalformedSupplementalModel = import("ns:native/ios/Speech").SFSpeechErrorCode.MalformedSupplementalModel; type Timeout = import("ns:native/ios/Speech").SFSpeechErrorCode.Timeout; type MissingParameter = import("ns:native/ios/Speech").SFSpeechErrorCode.MissingParameter; }
declare var SFSpeechErrorDomain: typeof import("ns:native/ios/Speech").SFSpeechErrorDomain;
declare var SFSpeechLanguageModel: typeof import("ns:native/ios/Speech").SFSpeechLanguageModel;
type SFSpeechLanguageModel = import("ns:native/ios/Speech").SFSpeechLanguageModel;
declare namespace SFSpeechLanguageModel { type Initializers = import("ns:native/ios/Speech").SFSpeechLanguageModel.Initializers; }
declare var SFSpeechLanguageModelConfiguration: typeof import("ns:native/ios/Speech").SFSpeechLanguageModelConfiguration;
type SFSpeechLanguageModelConfiguration = import("ns:native/ios/Speech").SFSpeechLanguageModelConfiguration;
declare namespace SFSpeechLanguageModelConfiguration { type Initializers = import("ns:native/ios/Speech").SFSpeechLanguageModelConfiguration.Initializers; }
declare var SFSpeechRecognitionMetadata: typeof import("ns:native/ios/Speech").SFSpeechRecognitionMetadata;
type SFSpeechRecognitionMetadata = import("ns:native/ios/Speech").SFSpeechRecognitionMetadata;
declare namespace SFSpeechRecognitionMetadata { type Initializers = import("ns:native/ios/Speech").SFSpeechRecognitionMetadata.Initializers; }
declare var SFSpeechRecognitionRequest: typeof import("ns:native/ios/Speech").SFSpeechRecognitionRequest;
type SFSpeechRecognitionRequest = import("ns:native/ios/Speech").SFSpeechRecognitionRequest;
declare namespace SFSpeechRecognitionRequest { type Initializers = import("ns:native/ios/Speech").SFSpeechRecognitionRequest.Initializers; }
declare var SFSpeechRecognitionResult: typeof import("ns:native/ios/Speech").SFSpeechRecognitionResult;
type SFSpeechRecognitionResult = import("ns:native/ios/Speech").SFSpeechRecognitionResult;
declare namespace SFSpeechRecognitionResult { type Initializers = import("ns:native/ios/Speech").SFSpeechRecognitionResult.Initializers; }
declare var SFSpeechRecognitionTask: typeof import("ns:native/ios/Speech").SFSpeechRecognitionTask;
type SFSpeechRecognitionTask = import("ns:native/ios/Speech").SFSpeechRecognitionTask;
declare namespace SFSpeechRecognitionTask { type Initializers = import("ns:native/ios/Speech").SFSpeechRecognitionTask.Initializers; }
declare var SFSpeechRecognitionTaskDelegate: typeof import("ns:native/ios/Speech").SFSpeechRecognitionTaskDelegate;
type SFSpeechRecognitionTaskDelegate = import("ns:native/ios/Speech").SFSpeechRecognitionTaskDelegate;
declare var SFSpeechRecognitionTaskHint: typeof import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint;
type SFSpeechRecognitionTaskHint = import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint;
declare namespace SFSpeechRecognitionTaskHint { type Unspecified = import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint.Unspecified; type Dictation = import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint.Dictation; type Search = import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint.Search; type Confirmation = import("ns:native/ios/Speech").SFSpeechRecognitionTaskHint.Confirmation; }
declare var SFSpeechRecognitionTaskState: typeof import("ns:native/ios/Speech").SFSpeechRecognitionTaskState;
type SFSpeechRecognitionTaskState = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState;
declare namespace SFSpeechRecognitionTaskState { type Starting = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState.Starting; type Running = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState.Running; type Finishing = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState.Finishing; type Canceling = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState.Canceling; type Completed = import("ns:native/ios/Speech").SFSpeechRecognitionTaskState.Completed; }
declare var SFSpeechRecognizer: typeof import("ns:native/ios/Speech").SFSpeechRecognizer;
type SFSpeechRecognizer = import("ns:native/ios/Speech").SFSpeechRecognizer;
declare namespace SFSpeechRecognizer { type Initializers = import("ns:native/ios/Speech").SFSpeechRecognizer.Initializers; }
declare var SFSpeechRecognizerAuthorizationStatus: typeof import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus;
type SFSpeechRecognizerAuthorizationStatus = import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus;
declare namespace SFSpeechRecognizerAuthorizationStatus { type NotDetermined = import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus.NotDetermined; type Denied = import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus.Denied; type Restricted = import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus.Restricted; type Authorized = import("ns:native/ios/Speech").SFSpeechRecognizerAuthorizationStatus.Authorized; }
declare var SFSpeechRecognizerDelegate: typeof import("ns:native/ios/Speech").SFSpeechRecognizerDelegate;
type SFSpeechRecognizerDelegate = import("ns:native/ios/Speech").SFSpeechRecognizerDelegate;
declare var SFSpeechURLRecognitionRequest: typeof import("ns:native/ios/Speech").SFSpeechURLRecognitionRequest;
type SFSpeechURLRecognitionRequest = import("ns:native/ios/Speech").SFSpeechURLRecognitionRequest;
declare namespace SFSpeechURLRecognitionRequest { type Initializers = import("ns:native/ios/Speech").SFSpeechURLRecognitionRequest.Initializers; }
declare var SFTranscription: typeof import("ns:native/ios/Speech").SFTranscription;
type SFTranscription = import("ns:native/ios/Speech").SFTranscription;
declare namespace SFTranscription { type Initializers = import("ns:native/ios/Speech").SFTranscription.Initializers; }
declare var SFTranscriptionSegment: typeof import("ns:native/ios/Speech").SFTranscriptionSegment;
type SFTranscriptionSegment = import("ns:native/ios/Speech").SFTranscriptionSegment;
declare namespace SFTranscriptionSegment { type Initializers = import("ns:native/ios/Speech").SFTranscriptionSegment.Initializers; }
declare var SFVoiceAnalytics: typeof import("ns:native/ios/Speech").SFVoiceAnalytics;
type SFVoiceAnalytics = import("ns:native/ios/Speech").SFVoiceAnalytics;
declare namespace SFVoiceAnalytics { type Initializers = import("ns:native/ios/Speech").SFVoiceAnalytics.Initializers; }

/// <reference path="./ns!CallKit.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var CXAction: typeof import("ns:native/ios/CallKit").CXAction;
type CXAction = import("ns:native/ios/CallKit").CXAction;
declare namespace CXAction { type Initializers = import("ns:native/ios/CallKit").CXAction.Initializers; }
declare var CXAnswerCallAction: typeof import("ns:native/ios/CallKit").CXAnswerCallAction;
type CXAnswerCallAction = import("ns:native/ios/CallKit").CXAnswerCallAction;
declare namespace CXAnswerCallAction { type Initializers = import("ns:native/ios/CallKit").CXAnswerCallAction.Initializers; }
declare var CXCall: typeof import("ns:native/ios/CallKit").CXCall;
type CXCall = import("ns:native/ios/CallKit").CXCall;
declare namespace CXCall { type Initializers = import("ns:native/ios/CallKit").CXCall.Initializers; }
declare var CXCallAction: typeof import("ns:native/ios/CallKit").CXCallAction;
type CXCallAction = import("ns:native/ios/CallKit").CXCallAction;
declare namespace CXCallAction { type Initializers = import("ns:native/ios/CallKit").CXCallAction.Initializers; }
declare var CXCallController: typeof import("ns:native/ios/CallKit").CXCallController;
type CXCallController = import("ns:native/ios/CallKit").CXCallController;
declare namespace CXCallController { type Initializers = import("ns:native/ios/CallKit").CXCallController.Initializers; }
declare var CXCallDirectoryEnabledStatus: typeof import("ns:native/ios/CallKit").CXCallDirectoryEnabledStatus;
type CXCallDirectoryEnabledStatus = import("ns:native/ios/CallKit").CXCallDirectoryEnabledStatus;
declare namespace CXCallDirectoryEnabledStatus { type Unknown = import("ns:native/ios/CallKit").CXCallDirectoryEnabledStatus.Unknown; type Disabled = import("ns:native/ios/CallKit").CXCallDirectoryEnabledStatus.Disabled; type Enabled = import("ns:native/ios/CallKit").CXCallDirectoryEnabledStatus.Enabled; }
declare var CXCallDirectoryExtensionContext: typeof import("ns:native/ios/CallKit").CXCallDirectoryExtensionContext;
type CXCallDirectoryExtensionContext = import("ns:native/ios/CallKit").CXCallDirectoryExtensionContext;
declare namespace CXCallDirectoryExtensionContext { type Initializers = import("ns:native/ios/CallKit").CXCallDirectoryExtensionContext.Initializers; }
declare var CXCallDirectoryExtensionContextDelegate: typeof import("ns:native/ios/CallKit").CXCallDirectoryExtensionContextDelegate;
type CXCallDirectoryExtensionContextDelegate = import("ns:native/ios/CallKit").CXCallDirectoryExtensionContextDelegate;
declare var CXCallDirectoryManager: typeof import("ns:native/ios/CallKit").CXCallDirectoryManager;
type CXCallDirectoryManager = import("ns:native/ios/CallKit").CXCallDirectoryManager;
declare namespace CXCallDirectoryManager { type Initializers = import("ns:native/ios/CallKit").CXCallDirectoryManager.Initializers; }
declare var CXCallDirectoryPhoneNumberMax: typeof import("ns:native/ios/CallKit").CXCallDirectoryPhoneNumberMax;
declare var CXCallDirectoryProvider: typeof import("ns:native/ios/CallKit").CXCallDirectoryProvider;
type CXCallDirectoryProvider = import("ns:native/ios/CallKit").CXCallDirectoryProvider;
declare namespace CXCallDirectoryProvider { type Initializers = import("ns:native/ios/CallKit").CXCallDirectoryProvider.Initializers; }
declare var CXCallEndedReason: typeof import("ns:native/ios/CallKit").CXCallEndedReason;
type CXCallEndedReason = import("ns:native/ios/CallKit").CXCallEndedReason;
declare namespace CXCallEndedReason { type Failed = import("ns:native/ios/CallKit").CXCallEndedReason.Failed; type RemoteEnded = import("ns:native/ios/CallKit").CXCallEndedReason.RemoteEnded; type Unanswered = import("ns:native/ios/CallKit").CXCallEndedReason.Unanswered; type AnsweredElsewhere = import("ns:native/ios/CallKit").CXCallEndedReason.AnsweredElsewhere; type DeclinedElsewhere = import("ns:native/ios/CallKit").CXCallEndedReason.DeclinedElsewhere; }
declare var CXCallObserver: typeof import("ns:native/ios/CallKit").CXCallObserver;
type CXCallObserver = import("ns:native/ios/CallKit").CXCallObserver;
declare namespace CXCallObserver { type Initializers = import("ns:native/ios/CallKit").CXCallObserver.Initializers; }
declare var CXCallObserverDelegate: typeof import("ns:native/ios/CallKit").CXCallObserverDelegate;
type CXCallObserverDelegate = import("ns:native/ios/CallKit").CXCallObserverDelegate;
declare var CXCallUpdate: typeof import("ns:native/ios/CallKit").CXCallUpdate;
type CXCallUpdate = import("ns:native/ios/CallKit").CXCallUpdate;
declare namespace CXCallUpdate { type Initializers = import("ns:native/ios/CallKit").CXCallUpdate.Initializers; }
declare var CXEndCallAction: typeof import("ns:native/ios/CallKit").CXEndCallAction;
type CXEndCallAction = import("ns:native/ios/CallKit").CXEndCallAction;
declare namespace CXEndCallAction { type Initializers = import("ns:native/ios/CallKit").CXEndCallAction.Initializers; }
declare var CXErrorCode: typeof import("ns:native/ios/CallKit").CXErrorCode;
type CXErrorCode = import("ns:native/ios/CallKit").CXErrorCode;
declare namespace CXErrorCode { type UnknownError = import("ns:native/ios/CallKit").CXErrorCode.UnknownError; type Unentitled = import("ns:native/ios/CallKit").CXErrorCode.Unentitled; type InvalidArgument = import("ns:native/ios/CallKit").CXErrorCode.InvalidArgument; type MissingVoIPBackgroundMode = import("ns:native/ios/CallKit").CXErrorCode.MissingVoIPBackgroundMode; }
declare var CXErrorCodeCallDirectoryManagerError: typeof import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError;
type CXErrorCodeCallDirectoryManagerError = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError;
declare namespace CXErrorCodeCallDirectoryManagerError { type Unknown = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.Unknown; type NoExtensionFound = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.NoExtensionFound; type LoadingInterrupted = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.LoadingInterrupted; type EntriesOutOfOrder = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.EntriesOutOfOrder; type DuplicateEntries = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.DuplicateEntries; type MaximumEntriesExceeded = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.MaximumEntriesExceeded; type ExtensionDisabled = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.ExtensionDisabled; type CurrentlyLoading = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.CurrentlyLoading; type UnexpectedIncrementalRemoval = import("ns:native/ios/CallKit").CXErrorCodeCallDirectoryManagerError.UnexpectedIncrementalRemoval; }
declare var CXErrorCodeIncomingCallError: typeof import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError;
type CXErrorCodeIncomingCallError = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError;
declare namespace CXErrorCodeIncomingCallError { type Unknown = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.Unknown; type Unentitled = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.Unentitled; type CallUUIDAlreadyExists = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.CallUUIDAlreadyExists; type FilteredByDoNotDisturb = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.FilteredByDoNotDisturb; type FilteredByBlockList = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.FilteredByBlockList; type FilteredDuringRestrictedSharingMode = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.FilteredDuringRestrictedSharingMode; type CallIsProtected = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.CallIsProtected; type FilteredBySensitiveParticipants = import("ns:native/ios/CallKit").CXErrorCodeIncomingCallError.FilteredBySensitiveParticipants; }
declare var CXErrorCodeNotificationServiceExtensionError: typeof import("ns:native/ios/CallKit").CXErrorCodeNotificationServiceExtensionError;
type CXErrorCodeNotificationServiceExtensionError = import("ns:native/ios/CallKit").CXErrorCodeNotificationServiceExtensionError;
declare namespace CXErrorCodeNotificationServiceExtensionError { type Unknown = import("ns:native/ios/CallKit").CXErrorCodeNotificationServiceExtensionError.Unknown; type InvalidClientProcess = import("ns:native/ios/CallKit").CXErrorCodeNotificationServiceExtensionError.InvalidClientProcess; type MissingNotificationFilteringEntitlement = import("ns:native/ios/CallKit").CXErrorCodeNotificationServiceExtensionError.MissingNotificationFilteringEntitlement; }
declare var CXErrorCodeRequestTransactionError: typeof import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError;
type CXErrorCodeRequestTransactionError = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError;
declare namespace CXErrorCodeRequestTransactionError { type Unknown = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.Unknown; type Unentitled = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.Unentitled; type UnknownCallProvider = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.UnknownCallProvider; type EmptyTransaction = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.EmptyTransaction; type UnknownCallUUID = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.UnknownCallUUID; type CallUUIDAlreadyExists = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.CallUUIDAlreadyExists; type InvalidAction = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.InvalidAction; type MaximumCallGroupsReached = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.MaximumCallGroupsReached; type CallIsProtected = import("ns:native/ios/CallKit").CXErrorCodeRequestTransactionError.CallIsProtected; }
declare var CXErrorDomain: typeof import("ns:native/ios/CallKit").CXErrorDomain;
declare var CXErrorDomainCallDirectoryManager: typeof import("ns:native/ios/CallKit").CXErrorDomainCallDirectoryManager;
declare var CXErrorDomainIncomingCall: typeof import("ns:native/ios/CallKit").CXErrorDomainIncomingCall;
declare var CXErrorDomainNotificationServiceExtension: typeof import("ns:native/ios/CallKit").CXErrorDomainNotificationServiceExtension;
declare var CXErrorDomainRequestTransaction: typeof import("ns:native/ios/CallKit").CXErrorDomainRequestTransaction;
declare var CXHandle: typeof import("ns:native/ios/CallKit").CXHandle;
type CXHandle = import("ns:native/ios/CallKit").CXHandle;
declare namespace CXHandle { type Initializers = import("ns:native/ios/CallKit").CXHandle.Initializers; }
declare var CXHandleType: typeof import("ns:native/ios/CallKit").CXHandleType;
type CXHandleType = import("ns:native/ios/CallKit").CXHandleType;
declare namespace CXHandleType { type Generic = import("ns:native/ios/CallKit").CXHandleType.Generic; type PhoneNumber = import("ns:native/ios/CallKit").CXHandleType.PhoneNumber; type EmailAddress = import("ns:native/ios/CallKit").CXHandleType.EmailAddress; }
declare var CXPlayDTMFCallAction: typeof import("ns:native/ios/CallKit").CXPlayDTMFCallAction;
type CXPlayDTMFCallAction = import("ns:native/ios/CallKit").CXPlayDTMFCallAction;
declare namespace CXPlayDTMFCallAction { type Initializers = import("ns:native/ios/CallKit").CXPlayDTMFCallAction.Initializers; }
declare var CXPlayDTMFCallActionType: typeof import("ns:native/ios/CallKit").CXPlayDTMFCallActionType;
type CXPlayDTMFCallActionType = import("ns:native/ios/CallKit").CXPlayDTMFCallActionType;
declare namespace CXPlayDTMFCallActionType { type SingleTone = import("ns:native/ios/CallKit").CXPlayDTMFCallActionType.SingleTone; type SoftPause = import("ns:native/ios/CallKit").CXPlayDTMFCallActionType.SoftPause; type HardPause = import("ns:native/ios/CallKit").CXPlayDTMFCallActionType.HardPause; }
declare var CXProvider: typeof import("ns:native/ios/CallKit").CXProvider;
type CXProvider = import("ns:native/ios/CallKit").CXProvider;
declare namespace CXProvider { type Initializers = import("ns:native/ios/CallKit").CXProvider.Initializers; }
declare var CXProviderConfiguration: typeof import("ns:native/ios/CallKit").CXProviderConfiguration;
type CXProviderConfiguration = import("ns:native/ios/CallKit").CXProviderConfiguration;
declare namespace CXProviderConfiguration { type Initializers = import("ns:native/ios/CallKit").CXProviderConfiguration.Initializers; }
declare var CXProviderDelegate: typeof import("ns:native/ios/CallKit").CXProviderDelegate;
type CXProviderDelegate = import("ns:native/ios/CallKit").CXProviderDelegate;
declare var CXSetGroupCallAction: typeof import("ns:native/ios/CallKit").CXSetGroupCallAction;
type CXSetGroupCallAction = import("ns:native/ios/CallKit").CXSetGroupCallAction;
declare namespace CXSetGroupCallAction { type Initializers = import("ns:native/ios/CallKit").CXSetGroupCallAction.Initializers; }
declare var CXSetHeldCallAction: typeof import("ns:native/ios/CallKit").CXSetHeldCallAction;
type CXSetHeldCallAction = import("ns:native/ios/CallKit").CXSetHeldCallAction;
declare namespace CXSetHeldCallAction { type Initializers = import("ns:native/ios/CallKit").CXSetHeldCallAction.Initializers; }
declare var CXSetMutedCallAction: typeof import("ns:native/ios/CallKit").CXSetMutedCallAction;
type CXSetMutedCallAction = import("ns:native/ios/CallKit").CXSetMutedCallAction;
declare namespace CXSetMutedCallAction { type Initializers = import("ns:native/ios/CallKit").CXSetMutedCallAction.Initializers; }
declare var CXSetTranslatingCallAction: typeof import("ns:native/ios/CallKit").CXSetTranslatingCallAction;
type CXSetTranslatingCallAction = import("ns:native/ios/CallKit").CXSetTranslatingCallAction;
declare namespace CXSetTranslatingCallAction { type Initializers = import("ns:native/ios/CallKit").CXSetTranslatingCallAction.Initializers; }
declare var CXStartCallAction: typeof import("ns:native/ios/CallKit").CXStartCallAction;
type CXStartCallAction = import("ns:native/ios/CallKit").CXStartCallAction;
declare namespace CXStartCallAction { type Initializers = import("ns:native/ios/CallKit").CXStartCallAction.Initializers; }
declare var CXTransaction: typeof import("ns:native/ios/CallKit").CXTransaction;
type CXTransaction = import("ns:native/ios/CallKit").CXTransaction;
declare namespace CXTransaction { type Initializers = import("ns:native/ios/CallKit").CXTransaction.Initializers; }
declare var CXTranslationEngine: typeof import("ns:native/ios/CallKit").CXTranslationEngine;
type CXTranslationEngine = import("ns:native/ios/CallKit").CXTranslationEngine;
declare namespace CXTranslationEngine { type Default = import("ns:native/ios/CallKit").CXTranslationEngine.Default; type Custom = import("ns:native/ios/CallKit").CXTranslationEngine.Custom; }

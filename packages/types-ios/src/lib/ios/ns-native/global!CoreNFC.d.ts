/// <reference path="./ns!CoreNFC.d.ts" />
declare var NFCErrorDomain: typeof import("ns:native/ios/CoreNFC").NFCErrorDomain;
declare var NFCFeliCaEncryptionId: typeof import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId;
type NFCFeliCaEncryptionId = import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId;
declare namespace NFCFeliCaEncryptionId { type NFCFeliCaEncryptionIdAES = import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId.NFCFeliCaEncryptionIdAES; type NFCFeliCaEncryptionIdAES_DES = import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId.NFCFeliCaEncryptionIdAES_DES; type EncryptionIdAES = import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId.EncryptionIdAES; type EncryptionIdAES_DES = import("ns:native/ios/CoreNFC").NFCFeliCaEncryptionId.EncryptionIdAES_DES; }
declare var NFCFeliCaPollingRequestCode: typeof import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode;
type NFCFeliCaPollingRequestCode = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode;
declare namespace NFCFeliCaPollingRequestCode { type NFCFeliCaPollingRequestCodeNoRequest = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.NFCFeliCaPollingRequestCodeNoRequest; type NFCFeliCaPollingRequestCodeSystemCode = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.NFCFeliCaPollingRequestCodeSystemCode; type NFCFeliCaPollingRequestCodeCommunicationPerformance = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.NFCFeliCaPollingRequestCodeCommunicationPerformance; type PollingRequestCodeNoRequest = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.PollingRequestCodeNoRequest; type PollingRequestCodeSystemCode = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.PollingRequestCodeSystemCode; type PollingRequestCodeCommunicationPerformance = import("ns:native/ios/CoreNFC").NFCFeliCaPollingRequestCode.PollingRequestCodeCommunicationPerformance; }
declare var NFCFeliCaPollingTimeSlot: typeof import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot;
type NFCFeliCaPollingTimeSlot = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot;
declare namespace NFCFeliCaPollingTimeSlot { type NFCFeliCaPollingTimeSlotMax1 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.NFCFeliCaPollingTimeSlotMax1; type NFCFeliCaPollingTimeSlotMax2 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.NFCFeliCaPollingTimeSlotMax2; type NFCFeliCaPollingTimeSlotMax4 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.NFCFeliCaPollingTimeSlotMax4; type NFCFeliCaPollingTimeSlotMax8 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.NFCFeliCaPollingTimeSlotMax8; type NFCFeliCaPollingTimeSlotMax16 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.NFCFeliCaPollingTimeSlotMax16; type PollingTimeSlotMax1 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.PollingTimeSlotMax1; type PollingTimeSlotMax2 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.PollingTimeSlotMax2; type PollingTimeSlotMax4 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.PollingTimeSlotMax4; type PollingTimeSlotMax8 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.PollingTimeSlotMax8; type PollingTimeSlotMax16 = import("ns:native/ios/CoreNFC").NFCFeliCaPollingTimeSlot.PollingTimeSlotMax16; }
declare var NFCFeliCaTag: typeof import("ns:native/ios/CoreNFC").NFCFeliCaTag;
type NFCFeliCaTag = import("ns:native/ios/CoreNFC").NFCFeliCaTag;
declare var NFCISO15693CustomCommandConfiguration: typeof import("ns:native/ios/CoreNFC").NFCISO15693CustomCommandConfiguration;
type NFCISO15693CustomCommandConfiguration = import("ns:native/ios/CoreNFC").NFCISO15693CustomCommandConfiguration;
declare namespace NFCISO15693CustomCommandConfiguration { type Initializers = import("ns:native/ios/CoreNFC").NFCISO15693CustomCommandConfiguration.Initializers; }
declare var NFCISO15693ReadMultipleBlocksConfiguration: typeof import("ns:native/ios/CoreNFC").NFCISO15693ReadMultipleBlocksConfiguration;
type NFCISO15693ReadMultipleBlocksConfiguration = import("ns:native/ios/CoreNFC").NFCISO15693ReadMultipleBlocksConfiguration;
declare namespace NFCISO15693ReadMultipleBlocksConfiguration { type Initializers = import("ns:native/ios/CoreNFC").NFCISO15693ReadMultipleBlocksConfiguration.Initializers; }
declare var NFCISO15693ReaderSession: typeof import("ns:native/ios/CoreNFC").NFCISO15693ReaderSession;
type NFCISO15693ReaderSession = import("ns:native/ios/CoreNFC").NFCISO15693ReaderSession;
declare namespace NFCISO15693ReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCISO15693ReaderSession.Initializers; }
declare var NFCISO15693RequestFlag: typeof import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag;
type NFCISO15693RequestFlag = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag;
declare namespace NFCISO15693RequestFlag { type NFCISO15693RequestFlagDualSubCarriers = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagDualSubCarriers; type NFCISO15693RequestFlagHighDataRate = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagHighDataRate; type NFCISO15693RequestFlagProtocolExtension = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagProtocolExtension; type NFCISO15693RequestFlagSelect = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagSelect; type NFCISO15693RequestFlagAddress = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagAddress; type NFCISO15693RequestFlagOption = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagOption; type NFCISO15693RequestFlagCommandSpecificBit8 = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.NFCISO15693RequestFlagCommandSpecificBit8; type RequestFlagDualSubCarriers = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagDualSubCarriers; type RequestFlagHighDataRate = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagHighDataRate; type RequestFlagProtocolExtension = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagProtocolExtension; type RequestFlagSelect = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagSelect; type RequestFlagAddress = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagAddress; type RequestFlagOption = import("ns:native/ios/CoreNFC").NFCISO15693RequestFlag.RequestFlagOption; }
declare var NFCISO15693ResponseFlag: typeof import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag;
type NFCISO15693ResponseFlag = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag;
declare namespace NFCISO15693ResponseFlag { type Error = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.Error; type ResponseBufferValid = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.ResponseBufferValid; type FinalResponse = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.FinalResponse; type ProtocolExtension = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.ProtocolExtension; type BlockSecurityStatusBit5 = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.BlockSecurityStatusBit5; type BlockSecurityStatusBit6 = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.BlockSecurityStatusBit6; type WaitTimeExtension = import("ns:native/ios/CoreNFC").NFCISO15693ResponseFlag.WaitTimeExtension; }
declare var NFCISO15693Tag: typeof import("ns:native/ios/CoreNFC").NFCISO15693Tag;
type NFCISO15693Tag = import("ns:native/ios/CoreNFC").NFCISO15693Tag;
declare var NFCISO15693TagResponseErrorKey: typeof import("ns:native/ios/CoreNFC").NFCISO15693TagResponseErrorKey;
declare var NFCISO7816APDU: typeof import("ns:native/ios/CoreNFC").NFCISO7816APDU;
type NFCISO7816APDU = import("ns:native/ios/CoreNFC").NFCISO7816APDU;
declare namespace NFCISO7816APDU { type Initializers = import("ns:native/ios/CoreNFC").NFCISO7816APDU.Initializers; }
declare var NFCISO7816Tag: typeof import("ns:native/ios/CoreNFC").NFCISO7816Tag;
type NFCISO7816Tag = import("ns:native/ios/CoreNFC").NFCISO7816Tag;
declare var NFCMiFareFamily: typeof import("ns:native/ios/CoreNFC").NFCMiFareFamily;
type NFCMiFareFamily = import("ns:native/ios/CoreNFC").NFCMiFareFamily;
declare namespace NFCMiFareFamily { type Unknown = import("ns:native/ios/CoreNFC").NFCMiFareFamily.Unknown; type Ultralight = import("ns:native/ios/CoreNFC").NFCMiFareFamily.Ultralight; type Plus = import("ns:native/ios/CoreNFC").NFCMiFareFamily.Plus; type DESFire = import("ns:native/ios/CoreNFC").NFCMiFareFamily.DESFire; }
declare var NFCMiFareTag: typeof import("ns:native/ios/CoreNFC").NFCMiFareTag;
type NFCMiFareTag = import("ns:native/ios/CoreNFC").NFCMiFareTag;
declare var NFCNDEFMessage: typeof import("ns:native/ios/CoreNFC").NFCNDEFMessage;
type NFCNDEFMessage = import("ns:native/ios/CoreNFC").NFCNDEFMessage;
declare namespace NFCNDEFMessage { type Initializers = import("ns:native/ios/CoreNFC").NFCNDEFMessage.Initializers; }
declare var NFCNDEFPayload: typeof import("ns:native/ios/CoreNFC").NFCNDEFPayload;
type NFCNDEFPayload = import("ns:native/ios/CoreNFC").NFCNDEFPayload;
declare namespace NFCNDEFPayload { type Initializers = import("ns:native/ios/CoreNFC").NFCNDEFPayload.Initializers; }
declare var NFCNDEFReaderSession: typeof import("ns:native/ios/CoreNFC").NFCNDEFReaderSession;
type NFCNDEFReaderSession = import("ns:native/ios/CoreNFC").NFCNDEFReaderSession;
declare namespace NFCNDEFReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCNDEFReaderSession.Initializers; }
declare var NFCNDEFReaderSessionDelegate: typeof import("ns:native/ios/CoreNFC").NFCNDEFReaderSessionDelegate;
type NFCNDEFReaderSessionDelegate = import("ns:native/ios/CoreNFC").NFCNDEFReaderSessionDelegate;
declare var NFCNDEFStatus: typeof import("ns:native/ios/CoreNFC").NFCNDEFStatus;
type NFCNDEFStatus = import("ns:native/ios/CoreNFC").NFCNDEFStatus;
declare namespace NFCNDEFStatus { type NotSupported = import("ns:native/ios/CoreNFC").NFCNDEFStatus.NotSupported; type ReadWrite = import("ns:native/ios/CoreNFC").NFCNDEFStatus.ReadWrite; type ReadOnly = import("ns:native/ios/CoreNFC").NFCNDEFStatus.ReadOnly; }
declare var NFCNDEFTag: typeof import("ns:native/ios/CoreNFC").NFCNDEFTag;
type NFCNDEFTag = import("ns:native/ios/CoreNFC").NFCNDEFTag;
declare var NFCPaymentTagReaderSession: typeof import("ns:native/ios/CoreNFC").NFCPaymentTagReaderSession;
type NFCPaymentTagReaderSession = import("ns:native/ios/CoreNFC").NFCPaymentTagReaderSession;
declare namespace NFCPaymentTagReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCPaymentTagReaderSession.Initializers; }
declare var NFCPollingOption: typeof import("ns:native/ios/CoreNFC").NFCPollingOption;
type NFCPollingOption = import("ns:native/ios/CoreNFC").NFCPollingOption;
declare namespace NFCPollingOption { type ISO14443 = import("ns:native/ios/CoreNFC").NFCPollingOption.ISO14443; type ISO15693 = import("ns:native/ios/CoreNFC").NFCPollingOption.ISO15693; type ISO18092 = import("ns:native/ios/CoreNFC").NFCPollingOption.ISO18092; type PACE = import("ns:native/ios/CoreNFC").NFCPollingOption.PACE; }
declare var NFCReaderError: typeof import("ns:native/ios/CoreNFC").NFCReaderError;
type NFCReaderError = import("ns:native/ios/CoreNFC").NFCReaderError;
declare namespace NFCReaderError { type ReaderErrorUnsupportedFeature = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorUnsupportedFeature; type ReaderErrorSecurityViolation = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorSecurityViolation; type ReaderErrorInvalidParameter = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorInvalidParameter; type ReaderErrorInvalidParameterLength = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorInvalidParameterLength; type ReaderErrorParameterOutOfBound = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorParameterOutOfBound; type ReaderErrorRadioDisabled = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorRadioDisabled; type ReaderErrorIneligible = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorIneligible; type ReaderErrorAccessNotAccepted = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderErrorAccessNotAccepted; type ReaderTransceiveErrorTagConnectionLost = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorTagConnectionLost; type ReaderTransceiveErrorRetryExceeded = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorRetryExceeded; type ReaderTransceiveErrorTagResponseError = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorTagResponseError; type ReaderTransceiveErrorSessionInvalidated = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorSessionInvalidated; type ReaderTransceiveErrorTagNotConnected = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorTagNotConnected; type ReaderTransceiveErrorPacketTooLong = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderTransceiveErrorPacketTooLong; type ReaderSessionInvalidationErrorUserCanceled = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderSessionInvalidationErrorUserCanceled; type ReaderSessionInvalidationErrorSessionTimeout = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderSessionInvalidationErrorSessionTimeout; type ReaderSessionInvalidationErrorSessionTerminatedUnexpectedly = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderSessionInvalidationErrorSessionTerminatedUnexpectedly; type ReaderSessionInvalidationErrorSystemIsBusy = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderSessionInvalidationErrorSystemIsBusy; type ReaderSessionInvalidationErrorFirstNDEFTagRead = import("ns:native/ios/CoreNFC").NFCReaderError.ReaderSessionInvalidationErrorFirstNDEFTagRead; type TagCommandConfigurationErrorInvalidParameters = import("ns:native/ios/CoreNFC").NFCReaderError.TagCommandConfigurationErrorInvalidParameters; type NdefReaderSessionErrorTagNotWritable = import("ns:native/ios/CoreNFC").NFCReaderError.NdefReaderSessionErrorTagNotWritable; type NdefReaderSessionErrorTagUpdateFailure = import("ns:native/ios/CoreNFC").NFCReaderError.NdefReaderSessionErrorTagUpdateFailure; type NdefReaderSessionErrorTagSizeTooSmall = import("ns:native/ios/CoreNFC").NFCReaderError.NdefReaderSessionErrorTagSizeTooSmall; type NdefReaderSessionErrorZeroLengthMessage = import("ns:native/ios/CoreNFC").NFCReaderError.NdefReaderSessionErrorZeroLengthMessage; type PaymentTagReaderSessionErrorLocationAuthorizationDenied = import("ns:native/ios/CoreNFC").NFCReaderError.PaymentTagReaderSessionErrorLocationAuthorizationDenied; type PaymentTagReaderSessionErrorLocationServiceRestricted = import("ns:native/ios/CoreNFC").NFCReaderError.PaymentTagReaderSessionErrorLocationServiceRestricted; type PaymentTagReaderSessionErrorOnDeviceLocationUnavailable = import("ns:native/ios/CoreNFC").NFCReaderError.PaymentTagReaderSessionErrorOnDeviceLocationUnavailable; }
declare var NFCReaderSession: typeof import("ns:native/ios/CoreNFC").NFCReaderSession;
type NFCReaderSession = import("ns:native/ios/CoreNFC").NFCReaderSession;
declare namespace NFCReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCReaderSession.Initializers; }
declare var NFCReaderSessionDelegate: typeof import("ns:native/ios/CoreNFC").NFCReaderSessionDelegate;
type NFCReaderSessionDelegate = import("ns:native/ios/CoreNFC").NFCReaderSessionDelegate;
declare var NFCReaderSessionProtocol: typeof import("ns:native/ios/CoreNFC").NFCReaderSessionProtocol;
type NFCReaderSessionProtocol = import("ns:native/ios/CoreNFC").NFCReaderSessionProtocol;
declare var NFCTag: typeof import("ns:native/ios/CoreNFC").NFCTag;
type NFCTag = import("ns:native/ios/CoreNFC").NFCTag;
declare var NFCTagCommandConfiguration: typeof import("ns:native/ios/CoreNFC").NFCTagCommandConfiguration;
type NFCTagCommandConfiguration = import("ns:native/ios/CoreNFC").NFCTagCommandConfiguration;
declare namespace NFCTagCommandConfiguration { type Initializers = import("ns:native/ios/CoreNFC").NFCTagCommandConfiguration.Initializers; }
declare var NFCTagReaderSession: typeof import("ns:native/ios/CoreNFC").NFCTagReaderSession;
type NFCTagReaderSession = import("ns:native/ios/CoreNFC").NFCTagReaderSession;
declare namespace NFCTagReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCTagReaderSession.Initializers; }
declare var NFCTagReaderSessionConfiguration: typeof import("ns:native/ios/CoreNFC").NFCTagReaderSessionConfiguration;
type NFCTagReaderSessionConfiguration = import("ns:native/ios/CoreNFC").NFCTagReaderSessionConfiguration;
declare namespace NFCTagReaderSessionConfiguration { type Initializers = import("ns:native/ios/CoreNFC").NFCTagReaderSessionConfiguration.Initializers; }
declare var NFCTagReaderSessionDelegate: typeof import("ns:native/ios/CoreNFC").NFCTagReaderSessionDelegate;
type NFCTagReaderSessionDelegate = import("ns:native/ios/CoreNFC").NFCTagReaderSessionDelegate;
declare var NFCTagResponseUnexpectedLengthErrorKey: typeof import("ns:native/ios/CoreNFC").NFCTagResponseUnexpectedLengthErrorKey;
declare var NFCTagType: typeof import("ns:native/ios/CoreNFC").NFCTagType;
type NFCTagType = import("ns:native/ios/CoreNFC").NFCTagType;
declare namespace NFCTagType { type ISO15693 = import("ns:native/ios/CoreNFC").NFCTagType.ISO15693; type FeliCa = import("ns:native/ios/CoreNFC").NFCTagType.FeliCa; type ISO7816Compatible = import("ns:native/ios/CoreNFC").NFCTagType.ISO7816Compatible; type MiFare = import("ns:native/ios/CoreNFC").NFCTagType.MiFare; }
declare var NFCTypeNameFormat: typeof import("ns:native/ios/CoreNFC").NFCTypeNameFormat;
type NFCTypeNameFormat = import("ns:native/ios/CoreNFC").NFCTypeNameFormat;
declare namespace NFCTypeNameFormat { type Empty = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.Empty; type NFCWellKnown = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.NFCWellKnown; type Media = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.Media; type AbsoluteURI = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.AbsoluteURI; type NFCExternal = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.NFCExternal; type Unknown = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.Unknown; type Unchanged = import("ns:native/ios/CoreNFC").NFCTypeNameFormat.Unchanged; }
declare var NFCVASCommandConfiguration: typeof import("ns:native/ios/CoreNFC").NFCVASCommandConfiguration;
type NFCVASCommandConfiguration = import("ns:native/ios/CoreNFC").NFCVASCommandConfiguration;
declare namespace NFCVASCommandConfiguration { type Initializers = import("ns:native/ios/CoreNFC").NFCVASCommandConfiguration.Initializers; }
declare var NFCVASErrorCode: typeof import("ns:native/ios/CoreNFC").NFCVASErrorCode;
type NFCVASErrorCode = import("ns:native/ios/CoreNFC").NFCVASErrorCode;
declare namespace NFCVASErrorCode { type NFCVASErrorCodeSuccess = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeSuccess; type NFCVASErrorCodeDataNotFound = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeDataNotFound; type NFCVASErrorCodeDataNotActivated = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeDataNotActivated; type NFCVASErrorCodeWrongParameters = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeWrongParameters; type NFCVASErrorCodeWrongLCField = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeWrongLCField; type NFCVASErrorCodeUserIntervention = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeUserIntervention; type NFCVASErrorCodeIncorrectData = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeIncorrectData; type NFCVASErrorCodeUnsupportedApplicationVersion = import("ns:native/ios/CoreNFC").NFCVASErrorCode.NFCVASErrorCodeUnsupportedApplicationVersion; type VASErrorCodeSuccess = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeSuccess; type VASErrorCodeDataNotFound = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeDataNotFound; type VASErrorCodeDataNotActivated = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeDataNotActivated; type VASErrorCodeWrongParameters = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeWrongParameters; type VASErrorCodeWrongLCField = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeWrongLCField; type VASErrorCodeUserIntervention = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeUserIntervention; type VASErrorCodeIncorrectData = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeIncorrectData; type VASErrorCodeUnsupportedApplicationVersion = import("ns:native/ios/CoreNFC").NFCVASErrorCode.VASErrorCodeUnsupportedApplicationVersion; }
declare var NFCVASMode: typeof import("ns:native/ios/CoreNFC").NFCVASMode;
type NFCVASMode = import("ns:native/ios/CoreNFC").NFCVASMode;
declare namespace NFCVASMode { type NFCVASModeURLOnly = import("ns:native/ios/CoreNFC").NFCVASMode.NFCVASModeURLOnly; type NFCVASModeNormal = import("ns:native/ios/CoreNFC").NFCVASMode.NFCVASModeNormal; type VASModeURLOnly = import("ns:native/ios/CoreNFC").NFCVASMode.VASModeURLOnly; type VASModeNormal = import("ns:native/ios/CoreNFC").NFCVASMode.VASModeNormal; }
declare var NFCVASReaderSession: typeof import("ns:native/ios/CoreNFC").NFCVASReaderSession;
type NFCVASReaderSession = import("ns:native/ios/CoreNFC").NFCVASReaderSession;
declare namespace NFCVASReaderSession { type Initializers = import("ns:native/ios/CoreNFC").NFCVASReaderSession.Initializers; }
declare var NFCVASReaderSessionDelegate: typeof import("ns:native/ios/CoreNFC").NFCVASReaderSessionDelegate;
type NFCVASReaderSessionDelegate = import("ns:native/ios/CoreNFC").NFCVASReaderSessionDelegate;
declare var NFCVASResponse: typeof import("ns:native/ios/CoreNFC").NFCVASResponse;
type NFCVASResponse = import("ns:native/ios/CoreNFC").NFCVASResponse;
declare namespace NFCVASResponse { type Initializers = import("ns:native/ios/CoreNFC").NFCVASResponse.Initializers; }

/// <reference path="./ns!CryptoTokenKit.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var TKBERTLVRecord: typeof import("ns:native/ios/CryptoTokenKit").TKBERTLVRecord;
type TKBERTLVRecord = import("ns:native/ios/CryptoTokenKit").TKBERTLVRecord;
declare namespace TKBERTLVRecord { type Initializers = import("ns:native/ios/CryptoTokenKit").TKBERTLVRecord.Initializers; }
declare var TKCompactTLVRecord: typeof import("ns:native/ios/CryptoTokenKit").TKCompactTLVRecord;
type TKCompactTLVRecord = import("ns:native/ios/CryptoTokenKit").TKCompactTLVRecord;
declare namespace TKCompactTLVRecord { type Initializers = import("ns:native/ios/CryptoTokenKit").TKCompactTLVRecord.Initializers; }
declare var TKErrorCode: typeof import("ns:native/ios/CryptoTokenKit").TKErrorCode;
type TKErrorCode = import("ns:native/ios/CryptoTokenKit").TKErrorCode;
declare namespace TKErrorCode { type CodeNotImplemented = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeNotImplemented; type CodeCommunicationError = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeCommunicationError; type CodeCorruptedData = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeCorruptedData; type CodeCanceledByUser = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeCanceledByUser; type CodeAuthenticationFailed = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeAuthenticationFailed; type CodeObjectNotFound = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeObjectNotFound; type CodeTokenNotFound = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeTokenNotFound; type CodeBadParameter = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeBadParameter; type CodeAuthenticationNeeded = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeAuthenticationNeeded; type CodeInvalidatedDeviceKey = import("ns:native/ios/CryptoTokenKit").TKErrorCode.CodeInvalidatedDeviceKey; type AuthenticationFailed = import("ns:native/ios/CryptoTokenKit").TKErrorCode.AuthenticationFailed; type ObjectNotFound = import("ns:native/ios/CryptoTokenKit").TKErrorCode.ObjectNotFound; type TokenNotFound = import("ns:native/ios/CryptoTokenKit").TKErrorCode.TokenNotFound; }
declare var TKErrorDomain: typeof import("ns:native/ios/CryptoTokenKit").TKErrorDomain;
declare var TKSimpleTLVRecord: typeof import("ns:native/ios/CryptoTokenKit").TKSimpleTLVRecord;
type TKSimpleTLVRecord = import("ns:native/ios/CryptoTokenKit").TKSimpleTLVRecord;
declare namespace TKSimpleTLVRecord { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSimpleTLVRecord.Initializers; }
declare var TKSmartCard: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCard;
type TKSmartCard = import("ns:native/ios/CryptoTokenKit").TKSmartCard;
declare namespace TKSmartCard { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCard.Initializers; }
declare var TKSmartCardATR: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardATR;
type TKSmartCardATR = import("ns:native/ios/CryptoTokenKit").TKSmartCardATR;
declare namespace TKSmartCardATR { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardATR.Initializers; }
declare var TKSmartCardATRInterfaceGroup: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardATRInterfaceGroup;
type TKSmartCardATRInterfaceGroup = import("ns:native/ios/CryptoTokenKit").TKSmartCardATRInterfaceGroup;
declare namespace TKSmartCardATRInterfaceGroup { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardATRInterfaceGroup.Initializers; }
declare var TKSmartCardPINCharset: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCharset;
type TKSmartCardPINCharset = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCharset;
declare namespace TKSmartCardPINCharset { type Numeric = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCharset.Numeric; type Alphanumeric = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCharset.Alphanumeric; type UpperAlphanumeric = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCharset.UpperAlphanumeric; }
declare var TKSmartCardPINCompletion: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCompletion;
type TKSmartCardPINCompletion = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCompletion;
declare namespace TKSmartCardPINCompletion { type MaxLength = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCompletion.MaxLength; type Key = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCompletion.Key; type Timeout = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINCompletion.Timeout; }
declare var TKSmartCardPINConfirmation: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINConfirmation;
type TKSmartCardPINConfirmation = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINConfirmation;
declare namespace TKSmartCardPINConfirmation { type None = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINConfirmation.None; type New = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINConfirmation.New; type Current = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINConfirmation.Current; }
declare var TKSmartCardPINEncoding: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINEncoding;
type TKSmartCardPINEncoding = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINEncoding;
declare namespace TKSmartCardPINEncoding { type Binary = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINEncoding.Binary; type ASCII = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINEncoding.ASCII; type BCD = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINEncoding.BCD; }
declare var TKSmartCardPINFormat: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINFormat;
type TKSmartCardPINFormat = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINFormat;
declare namespace TKSmartCardPINFormat { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINFormat.Initializers; }
declare var TKSmartCardPINJustification: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardPINJustification;
type TKSmartCardPINJustification = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINJustification;
declare namespace TKSmartCardPINJustification { type Left = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINJustification.Left; type Right = import("ns:native/ios/CryptoTokenKit").TKSmartCardPINJustification.Right; }
declare var TKSmartCardProtocol: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol;
type TKSmartCardProtocol = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol;
declare namespace TKSmartCardProtocol { type None = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol.None; type T0 = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol.T0; type T1 = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol.T1; type T15 = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol.T15; type Any = import("ns:native/ios/CryptoTokenKit").TKSmartCardProtocol.Any; }
declare var TKSmartCardSlot: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardSlot;
type TKSmartCardSlot = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlot;
declare namespace TKSmartCardSlot { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlot.Initializers; }
declare var TKSmartCardSlotManager: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotManager;
type TKSmartCardSlotManager = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotManager;
declare namespace TKSmartCardSlotManager { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotManager.Initializers; }
declare var TKSmartCardSlotNFCSession: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotNFCSession;
type TKSmartCardSlotNFCSession = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotNFCSession;
declare namespace TKSmartCardSlotNFCSession { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotNFCSession.Initializers; }
declare var TKSmartCardSlotState: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState;
type TKSmartCardSlotState = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState;
declare namespace TKSmartCardSlotState { type Missing = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState.Missing; type Empty = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState.Empty; type Probing = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState.Probing; type MuteCard = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState.MuteCard; type ValidCard = import("ns:native/ios/CryptoTokenKit").TKSmartCardSlotState.ValidCard; }
declare var TKSmartCardToken: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardToken;
type TKSmartCardToken = import("ns:native/ios/CryptoTokenKit").TKSmartCardToken;
declare namespace TKSmartCardToken { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardToken.Initializers; }
declare var TKSmartCardTokenDriver: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenDriver;
type TKSmartCardTokenDriver = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenDriver;
declare namespace TKSmartCardTokenDriver { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenDriver.Initializers; }
declare var TKSmartCardTokenDriverDelegate: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenDriverDelegate;
type TKSmartCardTokenDriverDelegate = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenDriverDelegate;
declare var TKSmartCardTokenRegistrationManager: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenRegistrationManager;
type TKSmartCardTokenRegistrationManager = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenRegistrationManager;
declare namespace TKSmartCardTokenRegistrationManager { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenRegistrationManager.Initializers; }
declare var TKSmartCardTokenSession: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenSession;
type TKSmartCardTokenSession = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenSession;
declare namespace TKSmartCardTokenSession { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardTokenSession.Initializers; }
declare var TKSmartCardUserInteraction: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteraction;
type TKSmartCardUserInteraction = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteraction;
declare namespace TKSmartCardUserInteraction { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteraction.Initializers; }
declare var TKSmartCardUserInteractionDelegate: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionDelegate;
type TKSmartCardUserInteractionDelegate = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionDelegate;
declare var TKSmartCardUserInteractionForPINOperation: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForPINOperation;
type TKSmartCardUserInteractionForPINOperation = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForPINOperation;
declare namespace TKSmartCardUserInteractionForPINOperation { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForPINOperation.Initializers; }
declare var TKSmartCardUserInteractionForSecurePINChange: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINChange;
type TKSmartCardUserInteractionForSecurePINChange = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINChange;
declare namespace TKSmartCardUserInteractionForSecurePINChange { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINChange.Initializers; }
declare var TKSmartCardUserInteractionForSecurePINVerification: typeof import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINVerification;
type TKSmartCardUserInteractionForSecurePINVerification = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINVerification;
declare namespace TKSmartCardUserInteractionForSecurePINVerification { type Initializers = import("ns:native/ios/CryptoTokenKit").TKSmartCardUserInteractionForSecurePINVerification.Initializers; }
declare var TKTLVRecord: typeof import("ns:native/ios/CryptoTokenKit").TKTLVRecord;
type TKTLVRecord = import("ns:native/ios/CryptoTokenKit").TKTLVRecord;
declare namespace TKTLVRecord { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTLVRecord.Initializers; }
declare var TKToken: typeof import("ns:native/ios/CryptoTokenKit").TKToken;
type TKToken = import("ns:native/ios/CryptoTokenKit").TKToken;
declare namespace TKToken { type Initializers = import("ns:native/ios/CryptoTokenKit").TKToken.Initializers; }
declare var TKTokenAuthOperation: typeof import("ns:native/ios/CryptoTokenKit").TKTokenAuthOperation;
type TKTokenAuthOperation = import("ns:native/ios/CryptoTokenKit").TKTokenAuthOperation;
declare namespace TKTokenAuthOperation { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenAuthOperation.Initializers; }
declare var TKTokenConfiguration: typeof import("ns:native/ios/CryptoTokenKit").TKTokenConfiguration;
type TKTokenConfiguration = import("ns:native/ios/CryptoTokenKit").TKTokenConfiguration;
declare namespace TKTokenConfiguration { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenConfiguration.Initializers; }
declare var TKTokenDelegate: typeof import("ns:native/ios/CryptoTokenKit").TKTokenDelegate;
type TKTokenDelegate = import("ns:native/ios/CryptoTokenKit").TKTokenDelegate;
declare var TKTokenDriver: typeof import("ns:native/ios/CryptoTokenKit").TKTokenDriver;
type TKTokenDriver = import("ns:native/ios/CryptoTokenKit").TKTokenDriver;
declare namespace TKTokenDriver { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenDriver.Initializers; }
declare var TKTokenDriverConfiguration: typeof import("ns:native/ios/CryptoTokenKit").TKTokenDriverConfiguration;
type TKTokenDriverConfiguration = import("ns:native/ios/CryptoTokenKit").TKTokenDriverConfiguration;
declare namespace TKTokenDriverConfiguration { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenDriverConfiguration.Initializers; }
declare var TKTokenDriverDelegate: typeof import("ns:native/ios/CryptoTokenKit").TKTokenDriverDelegate;
type TKTokenDriverDelegate = import("ns:native/ios/CryptoTokenKit").TKTokenDriverDelegate;
declare var TKTokenKeyAlgorithm: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeyAlgorithm;
type TKTokenKeyAlgorithm = import("ns:native/ios/CryptoTokenKit").TKTokenKeyAlgorithm;
declare namespace TKTokenKeyAlgorithm { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeyAlgorithm.Initializers; }
declare var TKTokenKeyExchangeParameters: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeyExchangeParameters;
type TKTokenKeyExchangeParameters = import("ns:native/ios/CryptoTokenKit").TKTokenKeyExchangeParameters;
declare namespace TKTokenKeyExchangeParameters { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeyExchangeParameters.Initializers; }
declare var TKTokenKeychainCertificate: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeychainCertificate;
type TKTokenKeychainCertificate = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainCertificate;
declare namespace TKTokenKeychainCertificate { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainCertificate.Initializers; }
declare var TKTokenKeychainContents: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeychainContents;
type TKTokenKeychainContents = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainContents;
declare namespace TKTokenKeychainContents { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainContents.Initializers; }
declare var TKTokenKeychainItem: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeychainItem;
type TKTokenKeychainItem = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainItem;
declare namespace TKTokenKeychainItem { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainItem.Initializers; }
declare var TKTokenKeychainKey: typeof import("ns:native/ios/CryptoTokenKit").TKTokenKeychainKey;
type TKTokenKeychainKey = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainKey;
declare namespace TKTokenKeychainKey { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenKeychainKey.Initializers; }
declare var TKTokenOperation: typeof import("ns:native/ios/CryptoTokenKit").TKTokenOperation;
type TKTokenOperation = import("ns:native/ios/CryptoTokenKit").TKTokenOperation;
declare namespace TKTokenOperation { type None = import("ns:native/ios/CryptoTokenKit").TKTokenOperation.None; type ReadData = import("ns:native/ios/CryptoTokenKit").TKTokenOperation.ReadData; type SignData = import("ns:native/ios/CryptoTokenKit").TKTokenOperation.SignData; type DecryptData = import("ns:native/ios/CryptoTokenKit").TKTokenOperation.DecryptData; type PerformKeyExchange = import("ns:native/ios/CryptoTokenKit").TKTokenOperation.PerformKeyExchange; }
declare var TKTokenPasswordAuthOperation: typeof import("ns:native/ios/CryptoTokenKit").TKTokenPasswordAuthOperation;
type TKTokenPasswordAuthOperation = import("ns:native/ios/CryptoTokenKit").TKTokenPasswordAuthOperation;
declare namespace TKTokenPasswordAuthOperation { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenPasswordAuthOperation.Initializers; }
declare var TKTokenSession: typeof import("ns:native/ios/CryptoTokenKit").TKTokenSession;
type TKTokenSession = import("ns:native/ios/CryptoTokenKit").TKTokenSession;
declare namespace TKTokenSession { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenSession.Initializers; }
declare var TKTokenSessionDelegate: typeof import("ns:native/ios/CryptoTokenKit").TKTokenSessionDelegate;
type TKTokenSessionDelegate = import("ns:native/ios/CryptoTokenKit").TKTokenSessionDelegate;
declare var TKTokenSmartCardPINAuthOperation: typeof import("ns:native/ios/CryptoTokenKit").TKTokenSmartCardPINAuthOperation;
type TKTokenSmartCardPINAuthOperation = import("ns:native/ios/CryptoTokenKit").TKTokenSmartCardPINAuthOperation;
declare namespace TKTokenSmartCardPINAuthOperation { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenSmartCardPINAuthOperation.Initializers; }
declare var TKTokenWatcher: typeof import("ns:native/ios/CryptoTokenKit").TKTokenWatcher;
type TKTokenWatcher = import("ns:native/ios/CryptoTokenKit").TKTokenWatcher;
declare namespace TKTokenWatcher { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenWatcher.Initializers; }
declare var TKTokenWatcherTokenInfo: typeof import("ns:native/ios/CryptoTokenKit").TKTokenWatcherTokenInfo;
type TKTokenWatcherTokenInfo = import("ns:native/ios/CryptoTokenKit").TKTokenWatcherTokenInfo;
declare namespace TKTokenWatcherTokenInfo { type Initializers = import("ns:native/ios/CryptoTokenKit").TKTokenWatcherTokenInfo.Initializers; }

/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CryptoTokenKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSLocale, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 10.0
 */
export class TKBERTLVRecord extends TKTLVRecord {

	static dataForTag(tag: number): NSData;

	static recordFromData(data: NSData): TKBERTLVRecord; // inherited from TKTLVRecord

	constructor(o: { tag: number; records: NSArray<TKTLVRecord> | TKTLVRecord[]; });

	constructor(o: { tag: number; value: NSData; });

	constructor(args: interop.Args<{}, TKBERTLVRecord.Initializers>);

	initWithTagRecords(tag: number, records: NSArray<TKTLVRecord> | TKTLVRecord[]): this;

	initWithTagValue(tag: number, value: NSData): this;
}

export namespace TKBERTLVRecord {
	/** The initializer token objects TKBERTLVRecord answers to, for [interop.initializer.args]. */
	type Initializers = { tag: number; records: NSArray<TKTLVRecord> | TKTLVRecord[]; } | { tag: number; value: NSData; };
}

/**
 * @since 10.0
 */
export class TKCompactTLVRecord extends TKTLVRecord {

	static recordFromData(data: NSData): TKCompactTLVRecord; // inherited from TKTLVRecord

	constructor(o: { tag: number; value: NSData; });

	constructor(args: interop.Args<{}, TKCompactTLVRecord.Initializers>);

	initWithTagValue(tag: number, value: NSData): this;
}

export namespace TKCompactTLVRecord {
	/** The initializer token objects TKCompactTLVRecord answers to, for [interop.initializer.args]. */
	type Initializers = { tag: number; value: NSData; };
}

export const enum TKErrorCode {

	CodeNotImplemented = -1,

	CodeCommunicationError = -2,

	CodeCorruptedData = -3,

	CodeCanceledByUser = -4,

	CodeAuthenticationFailed = -5,

	CodeObjectNotFound = -6,

	CodeTokenNotFound = -7,

	CodeBadParameter = -8,

	CodeAuthenticationNeeded = -9,

	CodeInvalidatedDeviceKey = -10,

	AuthenticationFailed = -5,

	ObjectNotFound = -6,

	TokenNotFound = -7
}

/**
 * @since 9.0
 */
export var TKErrorDomain: string;

/**
 * @since 10.0
 */
export class TKSimpleTLVRecord extends TKTLVRecord {

	static recordFromData(data: NSData): TKSimpleTLVRecord; // inherited from TKTLVRecord

	constructor(o: { tag: number; value: NSData; });

	constructor(args: interop.Args<{}, TKSimpleTLVRecord.Initializers>);

	initWithTagValue(tag: number, value: NSData): this;
}

export namespace TKSimpleTLVRecord {
	/** The initializer token objects TKSimpleTLVRecord answers to, for [interop.initializer.args]. */
	type Initializers = { tag: number; value: NSData; };
}

/**
 * @since 9.0
 */
export class TKSmartCard extends NSObject {

	allowedProtocols: TKSmartCardProtocol;

	/**
	 * @since 9.0
	 */
	cla: number;

	context: any | null;

	readonly currentProtocol: TKSmartCardProtocol;

	sensitive: boolean;

	readonly slot: TKSmartCardSlot;

	/**
	 * @since 10.0
	 */
	useCommandChaining: boolean;

	/**
	 * @since 9.0
	 */
	useExtendedLength: boolean;

	readonly valid: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCard.Initializers>);

	beginSessionWithReply(reply: (p1: boolean, p2: NSError | null) => void): void;

	endSession(): void;

	/**
	 * @since 10.0
	 */
	inSessionWithErrorExecuteBlock(error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, block: (p1: interop.Pointer | interop.Reference<NSError | null> | null) => boolean): boolean;

	/**
	 * @since 9.0
	 */
	sendInsP1P2DataLeReply(ins: number, p1: number, p2: number, requestData: NSData | null, le: number | null, reply: (p1: NSData | null, p2: number, p3: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	sendInsP1P2DataLeSwError(ins: number, p1: number, p2: number, requestData: NSData | null, le: number | null, sw: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, error?: interop.Reference<NSError>): NSData | null;

	transmitRequestReply(request: NSData, reply: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	userInteractionForSecurePINChangeWithPINFormatAPDUCurrentPINByteOffsetNewPINByteOffset(PINFormat: TKSmartCardPINFormat, APDU: NSData, currentPINByteOffset: number, newPINByteOffset: number): TKSmartCardUserInteractionForSecurePINChange | null;

	/**
	 * @since 9.0
	 */
	userInteractionForSecurePINVerificationWithPINFormatAPDUPINByteOffset(PINFormat: TKSmartCardPINFormat, APDU: NSData, PINByteOffset: number): TKSmartCardUserInteractionForSecurePINVerification | null;
}

export namespace TKSmartCard {
	/** The initializer token objects TKSmartCard answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class TKSmartCardATR extends NSObject {

	readonly bytes: NSData;

	readonly historicalBytes: NSData;

	/**
	 * @since 10.0
	 */
	readonly historicalRecords: NSArray<TKCompactTLVRecord> | null;

	readonly protocols: NSArray<number>;

	constructor(); // inherited from NSObject

	constructor(o: { bytes: NSData; });

	constructor(o: { source: () => number; });

	constructor(args: interop.Args<{}, TKSmartCardATR.Initializers>);

	initWithBytes(bytes: NSData): this;

	initWithSource(source: () => number): this;

	interfaceGroupAtIndex(index: number): TKSmartCardATRInterfaceGroup | null;

	interfaceGroupForProtocol(protocol: TKSmartCardProtocol): TKSmartCardATRInterfaceGroup | null;
}

export namespace TKSmartCardATR {
	/** The initializer token objects TKSmartCardATR answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: NSData; } | { source: () => number; };
}

/**
 * @since 9.0
 */
export class TKSmartCardATRInterfaceGroup extends NSObject {

	readonly TA: number | null;

	readonly TB: number | null;

	readonly TC: number | null;

	readonly protocol: number | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardATRInterfaceGroup.Initializers>);
}

export namespace TKSmartCardATRInterfaceGroup {
	/** The initializer token objects TKSmartCardATRInterfaceGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum TKSmartCardPINCharset {

	Numeric = 0,

	Alphanumeric = 1,

	UpperAlphanumeric = 2
}

/**
 * @since 9.0
 */
export const enum TKSmartCardPINCompletion {

	MaxLength = 1,

	Key = 2,

	Timeout = 4
}

/**
 * @since 9.0
 */
export const enum TKSmartCardPINConfirmation {

	None = 0,

	New = 1,

	Current = 2
}

/**
 * @since 9.0
 */
export const enum TKSmartCardPINEncoding {

	Binary = 0,

	ASCII = 1,

	BCD = 2
}

/**
 * @since 9.0
 */
export class TKSmartCardPINFormat extends NSObject {

	PINBitOffset: number;

	PINBlockByteLength: number;

	PINJustification: TKSmartCardPINJustification;

	PINLengthBitOffset: number;

	PINLengthBitSize: number;

	charset: TKSmartCardPINCharset;

	encoding: TKSmartCardPINEncoding;

	maxPINLength: number;

	minPINLength: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardPINFormat.Initializers>);
}

export namespace TKSmartCardPINFormat {
	/** The initializer token objects TKSmartCardPINFormat answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum TKSmartCardPINJustification {

	Left = 0,

	Right = 1
}

/**
 * @since 9.0
 */
export const enum TKSmartCardProtocol {

	None = 0,

	T0 = 1,

	T1 = 2,

	T15 = 32768,

	Any = 65535
}

/**
 * @since 9.0
 */
export class TKSmartCardSlot extends NSObject {

	readonly ATR: TKSmartCardATR | null;

	readonly maxInputLength: number;

	readonly maxOutputLength: number;

	readonly name: string;

	readonly state: TKSmartCardSlotState;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardSlot.Initializers>);

	makeSmartCard(): TKSmartCard | null;
}

export namespace TKSmartCardSlot {
	/** The initializer token objects TKSmartCardSlot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class TKSmartCardSlotManager extends NSObject {

	readonly slotNames: NSArray<string>;

	static readonly defaultManager: TKSmartCardSlotManager | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardSlotManager.Initializers>);

	/**
	 * @since 26.0
	 */
	createNFCSlotWithMessageCompletion(message: string | null, completion: (p1: TKSmartCardSlotNFCSession | null, p2: NSError | null) => void): void;

	getSlotWithNameReply(name: string, reply: (p1: TKSmartCardSlot | null) => void): void;

	/**
	 * @since 26.0
	 */
	isNFCSupported(): boolean;

	/**
	 * @since 9.0
	 */
	slotNamed(name: string): TKSmartCardSlot | null;
}

export namespace TKSmartCardSlotManager {
	/** The initializer token objects TKSmartCardSlotManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class TKSmartCardSlotNFCSession extends NSObject {

	readonly slotName: string | null;

	endSession(): void;

	updateWithMessageError(message: string, error?: interop.Reference<NSError>): boolean;
}

export namespace TKSmartCardSlotNFCSession {
	/** The initializer token objects TKSmartCardSlotNFCSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export const enum TKSmartCardSlotState {

	Missing = 0,

	Empty = 1,

	Probing = 2,

	MuteCard = 3,

	ValidCard = 4
}

/**
 * @since 10.0
 */
export class TKSmartCardToken extends TKToken {

	readonly AID: NSData | null;

	constructor(o: { smartCard: TKSmartCard; AID: NSData | null; instanceID: string; tokenDriver: TKSmartCardTokenDriver; });

	constructor(args: interop.Args<{}, TKSmartCardToken.Initializers>);

	initWithSmartCardAIDInstanceIDTokenDriver(smartCard: TKSmartCard, AID: NSData | null, instanceID: string, tokenDriver: TKSmartCardTokenDriver): this;
}

export namespace TKSmartCardToken {
	/** The initializer token objects TKSmartCardToken answers to, for [interop.initializer.args]. */
	type Initializers = { smartCard: TKSmartCard; AID: NSData | null; instanceID: string; tokenDriver: TKSmartCardTokenDriver; };
}

/**
 * @since 10.0
 */
export class TKSmartCardTokenDriver extends TKTokenDriver {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardTokenDriver.Initializers>);
}

export namespace TKSmartCardTokenDriver {
	/** The initializer token objects TKSmartCardTokenDriver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface TKSmartCardTokenDriverDelegate extends TKTokenDriverDelegate {

	tokenDriverCreateTokenForSmartCardAIDError(driver: TKSmartCardTokenDriver, smartCard: TKSmartCard, AID: NSData | null, error?: interop.Reference<NSError>): TKSmartCardToken | null;
}
export var TKSmartCardTokenDriverDelegate: {

	prototype: TKSmartCardTokenDriverDelegate;
};

/**
 * @since 26.0
 */
export class TKSmartCardTokenRegistrationManager extends NSObject {

	readonly registeredSmartCardTokens: NSArray<string>;

	static readonly defaultManager: TKSmartCardTokenRegistrationManager;

	registerSmartCardWithTokenIDPromptMessageError(tokenID: string, promptMessage: string, error?: interop.Reference<NSError>): boolean;

	unregisterSmartCardWithTokenIDError(tokenID: string, error?: interop.Reference<NSError>): boolean;
}

export namespace TKSmartCardTokenRegistrationManager {
	/** The initializer token objects TKSmartCardTokenRegistrationManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class TKSmartCardTokenSession extends TKTokenSession {

	/**
	 * @since 10.0
	 * @deprecated 26.0
	 */
	readonly smartCard: TKSmartCard;

	constructor(o: { token: TKToken; }); // inherited from TKTokenSession

	constructor(args: interop.Args<{}, TKSmartCardTokenSession.Initializers>);

	/**
	 * @since 26.0
	 */
	getSmartCardWithError(error?: interop.Reference<NSError>): TKSmartCard | null;
}

export namespace TKSmartCardTokenSession {
	/** The initializer token objects TKSmartCardTokenSession answers to, for [interop.initializer.args]. */
	type Initializers = { token: TKToken; };
}

/**
 * @since 9.0
 */
export class TKSmartCardUserInteraction extends NSObject {

	delegate: TKSmartCardUserInteractionDelegate | null;

	initialTimeout: number;

	interactionTimeout: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardUserInteraction.Initializers>);

	cancel(): boolean;

	runWithReply(reply: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace TKSmartCardUserInteraction {
	/** The initializer token objects TKSmartCardUserInteraction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export interface TKSmartCardUserInteractionDelegate {

	characterEnteredInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	correctionKeyPressedInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	invalidCharacterEnteredInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	newPINConfirmationRequestedInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	newPINRequestedInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	oldPINRequestedInUserInteraction?(interaction: TKSmartCardUserInteraction): void;

	validationKeyPressedInUserInteraction?(interaction: TKSmartCardUserInteraction): void;
}
export var TKSmartCardUserInteractionDelegate: {

	prototype: TKSmartCardUserInteractionDelegate;
};

/**
 * @since 9.0
 */
export class TKSmartCardUserInteractionForPINOperation extends TKSmartCardUserInteraction {

	PINCompletion: TKSmartCardPINCompletion;

	PINMessageIndices: NSArray<number> | null;

	locale: NSLocale;

	resultData: NSData | null;

	resultSW: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardUserInteractionForPINOperation.Initializers>);
}

export namespace TKSmartCardUserInteractionForPINOperation {
	/** The initializer token objects TKSmartCardUserInteractionForPINOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class TKSmartCardUserInteractionForSecurePINChange extends TKSmartCardUserInteractionForPINOperation {

	PINConfirmation: TKSmartCardPINConfirmation;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardUserInteractionForSecurePINChange.Initializers>);
}

export namespace TKSmartCardUserInteractionForSecurePINChange {
	/** The initializer token objects TKSmartCardUserInteractionForSecurePINChange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class TKSmartCardUserInteractionForSecurePINVerification extends TKSmartCardUserInteractionForPINOperation {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKSmartCardUserInteractionForSecurePINVerification.Initializers>);
}

export namespace TKSmartCardUserInteractionForSecurePINVerification {
	/** The initializer token objects TKSmartCardUserInteractionForSecurePINVerification answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class TKTLVRecord extends NSObject {

	static recordFromData(data: NSData): TKTLVRecord;

	static sequenceOfRecordsFromData(data: NSData): NSArray<TKTLVRecord> | null;

	readonly data: NSData;

	readonly tag: number;

	readonly value: NSData;
}

export namespace TKTLVRecord {
	/** The initializer token objects TKTLVRecord answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class TKToken extends NSObject {

	/**
	 * @since 14.0
	 */
	readonly configuration: TKTokenConfiguration;

	delegate: TKTokenDelegate | null;

	readonly keychainContents: TKTokenKeychainContents | null;

	readonly tokenDriver: TKTokenDriver;

	constructor(o: { tokenDriver: TKTokenDriver; instanceID: string; });

	constructor(args: interop.Args<{}, TKToken.Initializers>);

	initWithTokenDriverInstanceID(tokenDriver: TKTokenDriver, instanceID: string): this;
}

export namespace TKToken {
	/** The initializer token objects TKToken answers to, for [interop.initializer.args]. */
	type Initializers = { tokenDriver: TKTokenDriver; instanceID: string; };
}

/**
 * @since 10.0
 */
export class TKTokenAuthOperation extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, TKTokenAuthOperation.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	finishWithError(error?: interop.Reference<NSError>): boolean;

	initWithCoder(coder: NSCoder): this;
}

export namespace TKTokenAuthOperation {
	/** The initializer token objects TKTokenAuthOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class TKTokenConfiguration extends NSObject {

	configurationData: NSData | null;

	readonly instanceID: string;

	keychainItems: NSArray<TKTokenKeychainItem>;

	certificateForObjectIDError(objectID: any, error?: interop.Reference<NSError>): TKTokenKeychainCertificate | null;

	keyForObjectIDError(objectID: any, error?: interop.Reference<NSError>): TKTokenKeychainKey | null;
}

export namespace TKTokenConfiguration {
	/** The initializer token objects TKTokenConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export interface TKTokenDelegate extends NSObjectProtocol {

	tokenCreateSessionWithError(token: TKToken, error?: interop.Reference<NSError>): TKTokenSession | null;

	tokenTerminateSession?(token: TKToken, session: TKTokenSession): void;
}
export var TKTokenDelegate: {

	prototype: TKTokenDelegate;
};

/**
 * @since 10.0
 */
export class TKTokenDriver extends NSObject {

	delegate: TKTokenDriverDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKTokenDriver.Initializers>);
}

export namespace TKTokenDriver {
	/** The initializer token objects TKTokenDriver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class TKTokenDriverConfiguration extends NSObject {

	readonly classID: string;

	readonly tokenConfigurations: NSDictionary<string, TKTokenConfiguration>;

	static readonly driverConfigurations: NSDictionary<string, TKTokenDriverConfiguration>;

	addTokenConfigurationForTokenInstanceID(instanceID: string): TKTokenConfiguration;

	removeTokenConfigurationForTokenInstanceID(instanceID: string): void;
}

export namespace TKTokenDriverConfiguration {
	/** The initializer token objects TKTokenDriverConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export interface TKTokenDriverDelegate extends NSObjectProtocol {

	tokenDriverTerminateToken?(driver: TKTokenDriver, token: TKToken): void;

	/**
	 * @since 14.0
	 */
	tokenDriverTokenForConfigurationError?(driver: TKTokenDriver, configuration: TKTokenConfiguration, error?: interop.Reference<NSError>): TKToken | null;
}
export var TKTokenDriverDelegate: {

	prototype: TKTokenDriverDelegate;
};

/**
 * @since 10.0
 */
export class TKTokenKeyAlgorithm extends NSObject {

	isAlgorithm(algorithm: string): boolean;

	supportsAlgorithm(algorithm: string): boolean;
}

export namespace TKTokenKeyAlgorithm {
	/** The initializer token objects TKTokenKeyAlgorithm answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class TKTokenKeyExchangeParameters extends NSObject {

	readonly requestedSize: number;

	readonly sharedInfo: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TKTokenKeyExchangeParameters.Initializers>);
}

export namespace TKTokenKeyExchangeParameters {
	/** The initializer token objects TKTokenKeyExchangeParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class TKTokenKeychainCertificate extends TKTokenKeychainItem {

	readonly data: NSData;

	constructor(o: { certificate: any; objectID: any; });

	constructor(args: interop.Args<{}, TKTokenKeychainCertificate.Initializers>);

	initWithCertificateObjectID(certificateRef: any, objectID: any): this;
}

export namespace TKTokenKeychainCertificate {
	/** The initializer token objects TKTokenKeychainCertificate answers to, for [interop.initializer.args]. */
	type Initializers = { certificate: any; objectID: any; };
}

/**
 * @since 10.0
 */
export class TKTokenKeychainContents extends NSObject {

	readonly items: NSArray<TKTokenKeychainItem>;

	certificateForObjectIDError(objectID: any, error?: interop.Reference<NSError>): TKTokenKeychainCertificate | null;

	fillWithItems(items: NSArray<TKTokenKeychainItem> | TKTokenKeychainItem[]): void;

	keyForObjectIDError(objectID: any, error?: interop.Reference<NSError>): TKTokenKeychainKey | null;
}

export namespace TKTokenKeychainContents {
	/** The initializer token objects TKTokenKeychainContents answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class TKTokenKeychainItem extends NSObject {

	constraints: NSDictionary<number, any> | null;

	label: string | null;

	readonly objectID: any;

	constructor(o: { objectID: any; });

	constructor(args: interop.Args<{}, TKTokenKeychainItem.Initializers>);

	initWithObjectID(objectID: any): this;
}

export namespace TKTokenKeychainItem {
	/** The initializer token objects TKTokenKeychainItem answers to, for [interop.initializer.args]. */
	type Initializers = { objectID: any; };
}

/**
 * @since 10.0
 */
export class TKTokenKeychainKey extends TKTokenKeychainItem {

	applicationTag: NSData | null;

	canDecrypt: boolean;

	canPerformKeyExchange: boolean;

	canSign: boolean;

	keySizeInBits: number;

	keyType: string;

	publicKeyData: NSData | null;

	publicKeyHash: NSData | null;

	suitableForLogin: boolean;

	constructor(o: { certificate: any | null; objectID: any; });

	constructor(args: interop.Args<{}, TKTokenKeychainKey.Initializers>);

	initWithCertificateObjectID(certificateRef: any | null, objectID: any): this;
}

export namespace TKTokenKeychainKey {
	/** The initializer token objects TKTokenKeychainKey answers to, for [interop.initializer.args]. */
	type Initializers = { certificate: any | null; objectID: any; };
}

/**
 * @since 10.0
 */
export const enum TKTokenOperation {

	None = 0,

	ReadData = 1,

	SignData = 2,

	DecryptData = 3,

	PerformKeyExchange = 4
}

/**
 * @since 10.0
 */
export class TKTokenPasswordAuthOperation extends TKTokenAuthOperation {

	password: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, TKTokenPasswordAuthOperation.Initializers>);
}

export namespace TKTokenPasswordAuthOperation {
	/** The initializer token objects TKTokenPasswordAuthOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class TKTokenSession extends NSObject {

	delegate: TKTokenSessionDelegate | null;

	readonly token: TKToken;

	constructor(o: { token: TKToken; });

	constructor(args: interop.Args<{}, TKTokenSession.Initializers>);

	initWithToken(token: TKToken): this;
}

export namespace TKTokenSession {
	/** The initializer token objects TKTokenSession answers to, for [interop.initializer.args]. */
	type Initializers = { token: TKToken; };
}

/**
 * @since 10.0
 */
export interface TKTokenSessionDelegate extends NSObjectProtocol {

	tokenSessionBeginAuthForOperationConstraintError?(session: TKTokenSession, operation: TKTokenOperation, constraint: any, error?: interop.Reference<NSError>): TKTokenAuthOperation | null;

	tokenSessionDecryptDataUsingKeyAlgorithmError?(session: TKTokenSession, ciphertext: NSData, keyObjectID: any, algorithm: TKTokenKeyAlgorithm, error?: interop.Reference<NSError>): NSData | null;

	tokenSessionPerformKeyExchangeWithPublicKeyUsingKeyAlgorithmParametersError?(session: TKTokenSession, otherPartyPublicKeyData: NSData, objectID: any, algorithm: TKTokenKeyAlgorithm, parameters: TKTokenKeyExchangeParameters, error?: interop.Reference<NSError>): NSData | null;

	tokenSessionSignDataUsingKeyAlgorithmError?(session: TKTokenSession, dataToSign: NSData, keyObjectID: any, algorithm: TKTokenKeyAlgorithm, error?: interop.Reference<NSError>): NSData | null;

	tokenSessionSupportsOperationUsingKeyAlgorithm?(session: TKTokenSession, operation: TKTokenOperation, keyObjectID: any, algorithm: TKTokenKeyAlgorithm): boolean;
}
export var TKTokenSessionDelegate: {

	prototype: TKTokenSessionDelegate;
};

/**
 * @since 10.0
 */
export class TKTokenSmartCardPINAuthOperation extends TKTokenAuthOperation {

	APDUTemplate: NSData | null;

	PIN: string | null;

	PINByteOffset: number;

	PINFormat: TKSmartCardPINFormat;

	smartCard: TKSmartCard | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, TKTokenSmartCardPINAuthOperation.Initializers>);
}

export namespace TKTokenSmartCardPINAuthOperation {
	/** The initializer token objects TKTokenSmartCardPINAuthOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class TKTokenWatcher extends NSObject {

	readonly tokenIDs: NSArray<string>;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { insertionHandler: (p1: string) => void; });

	constructor(args: interop.Args<{}, TKTokenWatcher.Initializers>);

	addRemovalHandlerForTokenID(removalHandler: (p1: string) => void, tokenID: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithInsertionHandler(insertionHandler: (p1: string) => void): this;

	/**
	 * @since 11.0
	 */
	setInsertionHandler(insertionHandler: (p1: string) => void): void;

	/**
	 * @since 15.0
	 */
	tokenInfoForTokenID(tokenID: string): TKTokenWatcherTokenInfo | null;
}

export namespace TKTokenWatcher {
	/** The initializer token objects TKTokenWatcher answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { insertionHandler: (p1: string) => void; };
}

/**
 * @since 15.0
 */
export class TKTokenWatcherTokenInfo extends NSObject {

	readonly driverName: string | null;

	readonly slotName: string | null;

	readonly tokenID: string;
}

export namespace TKTokenWatcherTokenInfo {
	/** The initializer token objects TKTokenWatcherTokenInfo answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CryptoTokenKit": typeof import("ns:native/ios/CryptoTokenKit");
	}
}

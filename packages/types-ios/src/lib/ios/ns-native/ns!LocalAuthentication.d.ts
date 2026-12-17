/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/LocalAuthentication" {
import type * as interop from "ns:interop";
import { NSArray, NSCopying, NSData, NSDictionary, NSError, NSSet } from "ns:native/ios/Foundation";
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
 * @since 9.0
 */
export const enum LAAccessControlOperation {

	CreateItem = 0,

	UseItem = 1,

	CreateKey = 2,

	UseKeySign = 3,

	UseKeyDecrypt = 4,

	UseKeyKeyExchange = 5
}

/**
 * @since 16.0
 */
export class LAAuthenticationRequirement extends NSObject {

	static biometryRequirementWithFallback(fallback: LABiometryFallbackRequirement): LAAuthenticationRequirement;

	static readonly biometryCurrentSetRequirement: LAAuthenticationRequirement;

	static readonly biometryRequirement: LAAuthenticationRequirement;

	static readonly defaultRequirement: LAAuthenticationRequirement;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, LAAuthenticationRequirement.Initializers>);
}

export namespace LAAuthenticationRequirement {
	/** The initializer token objects LAAuthenticationRequirement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class LABiometryFallbackRequirement extends NSObject {

	static readonly defaultRequirement: LABiometryFallbackRequirement;

	static readonly devicePasscodeRequirement: LABiometryFallbackRequirement;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, LABiometryFallbackRequirement.Initializers>);
}

export namespace LABiometryFallbackRequirement {
	/** The initializer token objects LABiometryFallbackRequirement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum LABiometryType {

	TypeNone = 0,

	None = 0,

	TypeTouchID = 1,

	TypeFaceID = 2,

	TypeOpticID = 4
}

/**
 * @since 18.0
 */
export const enum LACompanionType {

	Watch = 1,

	Mac = 2,

	Vision = 4
}

/**
 * @since 8.0
 */
export class LAContext extends NSObject {

	/**
	 * @since 11.0
	 */
	readonly biometryType: LABiometryType;

	/**
	 * @since 18.0
	 */
	readonly domainState: LADomainState;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly evaluatedPolicyDomainState: NSData | null;

	/**
	 * @since 11.0
	 */
	interactionNotAllowed: boolean;

	/**
	 * @since 10.0
	 */
	localizedCancelTitle: string | null;

	/**
	 * @since 8.0
	 */
	localizedFallbackTitle: string | null;

	/**
	 * @since 11.0
	 */
	localizedReason: string;

	/**
	 * @since 8.3
	 * @deprecated 9.0
	 */
	maxBiometryFailures: number | null;

	/**
	 * @since 9.0
	 */
	touchIDAuthenticationAllowableReuseDuration: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, LAContext.Initializers>);

	/**
	 * @since 8.0
	 */
	canEvaluatePolicyError(policy: LAPolicy, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	evaluateAccessControlOperationLocalizedReasonReply(accessControl: any, operation: LAAccessControlOperation, localizedReason: string, reply: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	evaluatePolicyLocalizedReasonReply(policy: LAPolicy, localizedReason: string, reply: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	invalidate(): void;

	/**
	 * @since 9.0
	 */
	isCredentialSet(type: LACredentialType): boolean;

	/**
	 * @since 9.0
	 */
	setCredentialType(credential: NSData | null, type: LACredentialType): boolean;
}

export namespace LAContext {
	/** The initializer token objects LAContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum LACredentialType {

	ApplicationPassword = 0,

	SmartCardPIN = -3
}

/**
 * @since 18.0
 */
export class LADomainState extends NSObject {

	readonly biometry: LADomainStateBiometry;

	/**
	 * @since 18.0
	 */
	readonly companion: LADomainStateCompanion;

	readonly stateHash: NSData | null;
}

export namespace LADomainState {
	/** The initializer token objects LADomainState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LADomainStateBiometry extends NSObject {

	readonly biometryType: LABiometryType;

	readonly stateHash: NSData | null;
}

export namespace LADomainStateBiometry {
	/** The initializer token objects LADomainStateBiometry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LADomainStateCompanion extends NSObject {

	readonly availableCompanionTypes: NSSet<number>;

	readonly stateHash: NSData | null;

	stateHashForCompanionType(companionType: LACompanionType): NSData | null;
}

export namespace LADomainStateCompanion {
	/** The initializer token objects LADomainStateCompanion answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LAEnvironment extends NSObject {

	readonly state: LAEnvironmentState;

	static readonly currentUser: LAEnvironment;

	addObserver(observer: LAEnvironmentObserver): void;

	removeObserver(observer: LAEnvironmentObserver): void;
}

export namespace LAEnvironment {
	/** The initializer token objects LAEnvironment answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LAEnvironmentMechanism extends NSObject {

	readonly iconSystemName: string;

	readonly isUsable: boolean;

	readonly localizedName: string;
}

export namespace LAEnvironmentMechanism {
	/** The initializer token objects LAEnvironmentMechanism answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LAEnvironmentMechanismBiometry extends LAEnvironmentMechanism {

	readonly biometryType: LABiometryType;

	readonly builtInSensorInaccessible: boolean;

	readonly isEnrolled: boolean;

	readonly isLockedOut: boolean;

	readonly stateHash: NSData;
}

export namespace LAEnvironmentMechanismBiometry {
	/** The initializer token objects LAEnvironmentMechanismBiometry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LAEnvironmentMechanismCompanion extends LAEnvironmentMechanism {

	readonly stateHash: NSData | null;

	readonly type: LACompanionType;
}

export namespace LAEnvironmentMechanismCompanion {
	/** The initializer token objects LAEnvironmentMechanismCompanion answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class LAEnvironmentMechanismUserPassword extends LAEnvironmentMechanism {

	readonly isSet: boolean;
}

export namespace LAEnvironmentMechanismUserPassword {
	/** The initializer token objects LAEnvironmentMechanismUserPassword answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export interface LAEnvironmentObserver extends NSObjectProtocol {

	environmentStateDidChangeFromOldState?(environment: LAEnvironment, oldState: LAEnvironmentState): void;
}
export var LAEnvironmentObserver: {

	prototype: LAEnvironmentObserver;
};

/**
 * @since 18.0
 */
export class LAEnvironmentState extends NSObject implements NSCopying {

	readonly allMechanisms: NSArray<LAEnvironmentMechanism>;

	readonly biometry: LAEnvironmentMechanismBiometry | null;

	/**
	 * @since 18.0
	 */
	readonly companions: NSArray<LAEnvironmentMechanismCompanion>;

	readonly userPassword: LAEnvironmentMechanismUserPassword | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace LAEnvironmentState {
	/** The initializer token objects LAEnvironmentState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export const enum LAError {

	AuthenticationFailed = -1,

	UserCancel = -2,

	UserFallback = -3,

	SystemCancel = -4,

	PasscodeNotSet = -5,

	TouchIDNotAvailable = -6,

	TouchIDNotEnrolled = -7,

	TouchIDLockout = -8,

	AppCancel = -9,

	InvalidContext = -10,

	BiometryNotAvailable = -6,

	BiometryNotEnrolled = -7,

	BiometryLockout = -8,

	NotInteractive = -1004,

	WatchNotAvailable = -11,

	CompanionNotAvailable = -11,

	BiometryNotPaired = -12,

	BiometryDisconnected = -13,

	InvalidDimensions = -14
}

/**
 * @since 8.3
 */
export var LAErrorDomain: string;

/**
 * @since 16.0
 */
export class LAPersistedRight extends LARight {

	readonly key: LAPrivateKey;

	readonly secret: LASecret;

	constructor(o: { requirement: LAAuthenticationRequirement; }); // inherited from LARight

	constructor(args: interop.Args<{}, LAPersistedRight.Initializers>);
}

export namespace LAPersistedRight {
	/** The initializer token objects LAPersistedRight answers to, for [interop.initializer.args]. */
	type Initializers = { requirement: LAAuthenticationRequirement; };
}

/**
 * @since 8.0
 */
export const enum LAPolicy {

	DeviceOwnerAuthenticationWithBiometrics = 1,

	DeviceOwnerAuthentication = 2,

	DeviceOwnerAuthenticationWithCompanion = 3,

	DeviceOwnerAuthenticationWithBiometricsOrCompanion = 4,

	DeviceOwnerAuthenticationWithWristDetection = 5,

	DeviceOwnerAuthenticationWithWatch = 3,

	DeviceOwnerAuthenticationWithBiometricsOrWatch = 4
}

/**
 * @since 16.0
 */
export class LAPrivateKey extends NSObject {

	readonly publicKey: LAPublicKey;

	canDecryptUsingSecKeyAlgorithm(algorithm: string): boolean;

	canExchangeKeysUsingSecKeyAlgorithm(algorithm: string): boolean;

	canSignUsingSecKeyAlgorithm(algorithm: string): boolean;

	decryptDataSecKeyAlgorithmCompletion(data: NSData, algorithm: string, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	exchangeKeysWithPublicKeySecKeyAlgorithmSecKeyParametersCompletion(publicKey: NSData, algorithm: string, parameters: NSDictionary<any, any>, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	signDataSecKeyAlgorithmCompletion(data: NSData, algorithm: string, handler: (p1: NSData | null, p2: NSError | null) => void): void;
}

export namespace LAPrivateKey {
	/** The initializer token objects LAPrivateKey answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class LAPublicKey extends NSObject {

	canEncryptUsingSecKeyAlgorithm(algorithm: string): boolean;

	canVerifyUsingSecKeyAlgorithm(algorithm: string): boolean;

	encryptDataSecKeyAlgorithmCompletion(data: NSData, algorithm: string, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	exportBytesWithCompletion(handler: (p1: NSData | null, p2: NSError | null) => void): void;

	verifyDataSignatureSecKeyAlgorithmCompletion(signedData: NSData, signature: NSData, algorithm: string, handler: (p1: NSError | null) => void): void;
}

export namespace LAPublicKey {
	/** The initializer token objects LAPublicKey answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class LARight extends NSObject {

	readonly state: LARightState;

	tag: number;

	constructor(); // inherited from NSObject

	constructor(o: { requirement: LAAuthenticationRequirement; });

	constructor(args: interop.Args<{}, LARight.Initializers>);

	authorizeWithLocalizedReasonCompletion(localizedReason: string, handler: (p1: NSError | null) => void): void;

	checkCanAuthorizeWithCompletion(handler: (p1: NSError | null) => void): void;

	deauthorizeWithCompletion(handler: () => void): void;

	initWithRequirement(requirement: LAAuthenticationRequirement): this;
}

export namespace LARight {
	/** The initializer token objects LARight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { requirement: LAAuthenticationRequirement; };
}

/**
 * @since 16.0
 */
export const enum LARightState {

	Unknown = 0,

	Authorizing = 1,

	Authorized = 2,

	NotAuthorized = 3
}

/**
 * @since 16.0
 */
export class LARightStore extends NSObject {

	static readonly sharedStore: LARightStore;

	removeAllRightsWithCompletion(handler: (p1: NSError | null) => void): void;

	removeRightCompletion(right: LAPersistedRight, handler: (p1: NSError | null) => void): void;

	removeRightForIdentifierCompletion(identifier: string, handler: (p1: NSError | null) => void): void;

	rightForIdentifierCompletion(identifier: string, handler: (p1: LAPersistedRight | null, p2: NSError | null) => void): void;

	saveRightIdentifierCompletion(right: LARight, identifier: string, handler: (p1: LAPersistedRight | null, p2: NSError | null) => void): void;

	saveRightIdentifierSecretCompletion(right: LARight, identifier: string, secret: NSData, handler: (p1: LAPersistedRight | null, p2: NSError | null) => void): void;
}

export namespace LARightStore {
	/** The initializer token objects LARightStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class LASecret extends NSObject {

	loadDataWithCompletion(handler: (p1: NSData | null, p2: NSError | null) => void): void;
}

export namespace LASecret {
	/** The initializer token objects LASecret answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export var LATouchIDAuthenticationMaximumAllowableReuseDuration: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/LocalAuthentication": typeof import("ns:native/ios/LocalAuthentication");
	}
}

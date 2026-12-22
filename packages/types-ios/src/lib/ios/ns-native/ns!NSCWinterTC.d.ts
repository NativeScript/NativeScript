/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/NSCWinterTC" {
import type * as interop from "ns:interop";
import { NSArray, NSData, NSError, NSMutableData } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";

export class NSCCrypto extends NSObject {

	static decryptRsaKeyHashData(isPrivate: boolean, key: NSCCryptoKeyPair, hash: NSCCryptoHash, data: NSData): NSData | null;

	static decryptRsaKeyHashDataCompletion(isPrivate: boolean, key: NSCCryptoKeyPair, hash: NSCCryptoHash, data: NSData, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	static digestMode(data: NSData, mode: number): NSData | null;

	static digestModeCompletion(data: NSData, mode: number, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	static encryptRsaKeyHashData(isPrivate: boolean, key: NSCCryptoKeyPair, hash: NSCCryptoHash, data: NSData): NSData | null;

	static encryptRsaKeyHashDataCompletion(isPrivate: boolean, key: NSCCryptoKeyPair, hash: NSCCryptoHash, data: NSData, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	static generateKeyHmacLength(hash: number, length: number): NSData | null;

	static generateKeyRsaModulusLengthPublicExponentSizeHashExtractableKeyUsages(name: NSCCryptoRsaHashedKeyGenParamsName, modulusLength: number, exponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, hash: NSCCryptoHash, extractable: boolean, usages: NSArray<any> | any[]): NSCCryptoKeyPair | null;

	static generateKeyRsaModulusLengthPublicExponentSizeHashExtractableKeyUsagesCompletion(name: NSCCryptoRsaHashedKeyGenParamsName, modulusLength: number, exponent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, hash: NSCCryptoHash, extractable: boolean, usages: NSArray<any> | any[], completion: (p1: NSCCryptoKeyPair | null, p2: NSError | null) => void): void;

	static getRandomValues(buffer: NSMutableData): string | null;

	static randomUUID(): string;

	static signHmacHashData(key: NSData, hash: NSCCryptoHash, data: NSData): NSData | null;

	static verifyHmacHashSignatureData(key: NSData, hash: NSCCryptoHash, signature: NSData, data: NSData): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSCCrypto.Initializers>);
}

export namespace NSCCrypto {
	/** The initializer token objects NSCCrypto answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum NSCCryptoHash {

	kNSCCryptoHashSHA1 = 0,

	kNSCCryptoHashSHA256 = 1,

	kNSCCryptoHashSHA384 = 2,

	kNSCCryptoHashSHA512 = 3
}

export class NSCCryptoKeyPair extends NSObject {

	readonly privateKey: any;

	readonly publicKey: any;

	constructor(); // inherited from NSObject

	constructor(o: { privateKey: any; andPublicKey: any; });

	constructor(args: interop.Args<{}, NSCCryptoKeyPair.Initializers>);

	initWithPrivateKeyAndPublicKey(privKey: any, pubKey: any): this;
}

export namespace NSCCryptoKeyPair {
	/** The initializer token objects NSCCryptoKeyPair answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { privateKey: any; andPublicKey: any; };
}

export const enum NSCCryptoKeyUsages {

	kNSCCryptoDecrypt = 0,

	kNSCCryptoEncrypt = 1,

	kNSCCryptoSign = 2,

	kNSCCryptoVerify = 3,

	kNSCCryptoDeriveKey = 4,

	kNSCCryptoDeriveBits = 5,

	kNSCCryptoWrapKey = 6,

	kNSCCryptoUnwrapKey = 7
}

export const enum NSCCryptoRsaHashedKeyGenParamsName {

	kNSCCryptoRSASSA_PKCS1_v1_5 = 0,

	kNSCCryptoRSA_PSS = 1,

	kNSCCryptoRSA_OAEP = 2
}

export var NSCWinterTCVersionNumber: number;

export var NSCWinterTCVersionString: interop.Reference<number>;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export namespace NSString {

	function atob(data: string): string;

	function btoa(stringToEncode: string): string;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NSCWinterTC": typeof import("ns:native/ios/NSCWinterTC");
	}
}

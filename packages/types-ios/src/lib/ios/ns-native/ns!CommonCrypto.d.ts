/// <reference path="./ns!_DarwinFoundation1.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_DarwinFoundation3.d.ts" />
declare module "ns:native/ios/CommonCrypto" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation1";
export * from "ns:native/ios/_DarwinFoundation2";
export * from "ns:native/ios/_DarwinFoundation3";
export { swab } from "ns:native/ios/_DarwinFoundation2";

/**
 * @since 5.0
 */
export function CCCalibratePBKDF(algorithm: number, passwordLen: number, saltLen: number, prf: number, derivedKeyLen: number, msec: number): number;

/**
 * @since 2.0
 */
export function CCCrypt(op: number, alg: number, options: number, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number, iv: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataIn: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataInLength: number, dataOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataOutAvailable: number, dataOutMoved: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorCreate(op: number, alg: number, options: number, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number, iv: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cryptorRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorCreateFromData(op: number, alg: number, options: number, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number, iv: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, cryptorRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, dataUsed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function CCCryptorCreateWithMode(op: number, mode: number, alg: number, padding: number, iv: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number, tweak: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tweakLength: number, numRounds: number, options: number, cryptorRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorFinal(cryptorRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataOutAvailable: number, dataOutMoved: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorGetOutputLength(cryptorRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inputLength: number, final: boolean): number;

/**
 * @since 2.0
 */
export function CCCryptorRelease(cryptorRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorReset(cryptorRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, iv: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCCryptorUpdate(cryptorRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataIn: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataInLength: number, dataOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataOutAvailable: number, dataOutMoved: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CCHmac(algorithm: number, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, macOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CCHmacContext {
	ctx: interop.Reference<number>;
}
export var CCHmacContext: interop.StructType<CCHmacContext>;

/**
 * @since 2.0
 */
export function CCHmacFinal(ctx: interop.Pointer | interop.Reference<CCHmacContext> | ArrayBufferLike | ArrayBufferView | null, macOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CCHmacInit(ctx: interop.Pointer | interop.Reference<CCHmacContext> | ArrayBufferLike | ArrayBufferView | null, algorithm: number, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLength: number): void;

/**
 * @since 2.0
 */
export function CCHmacUpdate(ctx: interop.Pointer | interop.Reference<CCHmacContext> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number): void;

/**
 * @since 5.0
 */
export function CCKeyDerivationPBKDF(algorithm: number, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, passwordLen: number, salt: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, saltLen: number, prf: number, rounds: number, derivedKey: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, derivedKeyLen: number): number;

/**
 * @since 8.0
 */
export function CCRandomGenerateBytes(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, count: number): number;

/**
 * @since 5.0
 */
export function CCSymmetricKeyUnwrap(algorithm: number, iv: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ivLen: number, kek: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, kekLen: number, wrappedKey: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, wrappedKeyLen: number, rawKey: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rawKeyLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function CCSymmetricKeyWrap(algorithm: number, iv: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ivLen: number, kek: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, kekLen: number, rawKey: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rawKeyLen: number, wrappedKey: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, wrappedKeyLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function CCSymmetricUnwrappedSize(algorithm: number, wrappedKeyLen: number): number;

/**
 * @since 5.0
 */
export function CCSymmetricWrappedSize(algorithm: number, rawKeyLen: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD2(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_MD2_CTX {
	num: number;
	data: interop.Reference<number>;
	cksm: interop.Reference<number>;
	state: interop.Reference<number>;
}
export var CC_MD2_CTX: interop.StructType<CC_MD2_CTX>;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD2_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_MD2_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD2_Init(c: interop.Pointer | interop.Reference<CC_MD2_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD2_Update(c: interop.Pointer | interop.Reference<CC_MD2_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD4(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_MD4_CTX {
	A: number;
	B: number;
	C: number;
	D: number;
	Nl: number;
	Nh: number;
	data: interop.Reference<number>;
	num: number;
}
export var CC_MD4_CTX: interop.StructType<CC_MD4_CTX>;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD4_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_MD4_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD4_Init(c: interop.Pointer | interop.Reference<CC_MD4_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD4_Update(c: interop.Pointer | interop.Reference<CC_MD4_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD5(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_MD5_CTX {
	A: number;
	B: number;
	C: number;
	D: number;
	Nl: number;
	Nh: number;
	data: interop.Reference<number>;
	num: number;
}
export var CC_MD5_CTX: interop.StructType<CC_MD5_CTX>;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD5_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_MD5_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD5_Init(c: interop.Pointer | interop.Reference<CC_MD5_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CC_MD5_Update(c: interop.Pointer | interop.Reference<CC_MD5_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function CC_SHA1(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_SHA1_CTX {
	h0: number;
	h1: number;
	h2: number;
	h3: number;
	h4: number;
	Nl: number;
	Nh: number;
	data: interop.Reference<number>;
	num: number;
}
export var CC_SHA1_CTX: interop.StructType<CC_SHA1_CTX>;

export function CC_SHA1_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_SHA1_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

export function CC_SHA1_Init(c: interop.Pointer | interop.Reference<CC_SHA1_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

export function CC_SHA1_Update(c: interop.Pointer | interop.Reference<CC_SHA1_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 */
export function CC_SHA224(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CC_SHA224_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA224_Init(c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA224_Update(c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 */
export function CC_SHA256(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_SHA256_CTX {
	count: interop.Reference<number>;
	hash: interop.Reference<number>;
	wbuf: interop.Reference<number>;
}
export var CC_SHA256_CTX: interop.StructType<CC_SHA256_CTX>;

/**
 * @since 2.0
 */
export function CC_SHA256_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA256_Init(c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA256_Update(c: interop.Pointer | interop.Reference<CC_SHA256_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 */
export function CC_SHA384(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CC_SHA384_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA384_Init(c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA384_Update(c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 2.0
 */
export function CC_SHA512(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface CC_SHA512_CTX {
	count: interop.Reference<number>;
	hash: interop.Reference<number>;
	wbuf: interop.Reference<number>;
}
export var CC_SHA512_CTX: interop.StructType<CC_SHA512_CTX>;

/**
 * @since 2.0
 */
export function CC_SHA512_Final(md: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA512_Init(c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CC_SHA512_Update(c: interop.Pointer | interop.Reference<CC_SHA512_CTX> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

/**
 * @since 5.0
 */
export var CCrfc3394_iv: interop.Pointer | interop.Reference<any> | null;

/**
 * @since 5.0
 */
export var CCrfc3394_ivLen: number;

export const ccNoPadding: number;

export const ccPKCS7Padding: number;

export const kCCAlgorithm3DES: number;

export const kCCAlgorithmAES: number;

export const kCCAlgorithmAES128: number;

export const kCCAlgorithmBlowfish: number;

export const kCCAlgorithmCAST: number;

export const kCCAlgorithmDES: number;

export const kCCAlgorithmRC2: number;

export const kCCAlgorithmRC4: number;

export const kCCAlignmentError: number;

export const kCCBlockSize3DES: number;

export const kCCBlockSizeAES128: number;

export const kCCBlockSizeBlowfish: number;

export const kCCBlockSizeCAST: number;

export const kCCBlockSizeDES: number;

export const kCCBlockSizeRC2: number;

export const kCCBufferTooSmall: number;

export const kCCCallSequenceError: number;

export const kCCContextSize3DES: number;

export const kCCContextSizeAES128: number;

export const kCCContextSizeCAST: number;

export const kCCContextSizeDES: number;

export const kCCContextSizeRC4: number;

export const kCCDecodeError: number;

export const kCCDecrypt: number;

export const kCCEncrypt: number;

export const kCCHmacAlgMD5: number;

export const kCCHmacAlgSHA1: number;

export const kCCHmacAlgSHA224: number;

export const kCCHmacAlgSHA256: number;

export const kCCHmacAlgSHA384: number;

export const kCCHmacAlgSHA512: number;

export const kCCInvalidKey: number;

export const kCCKeySize3DES: number;

export const kCCKeySizeAES128: number;

export const kCCKeySizeAES192: number;

export const kCCKeySizeAES256: number;

export const kCCKeySizeDES: number;

export const kCCKeySizeError: number;

export const kCCKeySizeMaxBlowfish: number;

export const kCCKeySizeMaxCAST: number;

export const kCCKeySizeMaxRC2: number;

export const kCCKeySizeMaxRC4: number;

export const kCCKeySizeMinBlowfish: number;

export const kCCKeySizeMinCAST: number;

export const kCCKeySizeMinRC2: number;

export const kCCKeySizeMinRC4: number;

export const kCCMemoryFailure: number;

export const kCCModeCBC: number;

export const kCCModeCFB: number;

export const kCCModeCFB8: number;

export const kCCModeCTR: number;

export const kCCModeECB: number;

export const kCCModeOFB: number;

export const kCCModeOptionCTR_BE: number;

export const kCCModeRC4: number;

export const kCCOptionECBMode: number;

export const kCCOptionPKCS7Padding: number;

export const kCCOverflow: number;

export const kCCPBKDF2: number;

export const kCCPRFHmacAlgSHA1: number;

export const kCCPRFHmacAlgSHA224: number;

export const kCCPRFHmacAlgSHA256: number;

export const kCCPRFHmacAlgSHA384: number;

export const kCCPRFHmacAlgSHA512: number;

export const kCCParamError: number;

export const kCCRNGFailure: number;

export const kCCSuccess: number;

export const kCCUnimplemented: number;

export const kCCUnspecifiedError: number;

export const kCCWRAPAES: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CommonCrypto": typeof import("ns:native/ios/CommonCrypto");
	}
}

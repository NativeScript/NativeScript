/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!os_object.d.ts" />
declare module "ns:native/ios/Security" {
import type * as interop from "ns:interop";
import { OS_dispatch_data, OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSData, NSDictionary, NSError } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreFoundation";
export * from "ns:native/ios/os_object";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export interface OS_sec_certificate extends NSObjectProtocol {
}
export var OS_sec_certificate: {

	prototype: OS_sec_certificate;
};

export interface OS_sec_identity extends NSObjectProtocol {
}
export var OS_sec_identity: {

	prototype: OS_sec_identity;
};

export interface OS_sec_object extends NSObjectProtocol {
}
export var OS_sec_object: {

	prototype: OS_sec_object;
};

export interface OS_sec_protocol_metadata extends NSObjectProtocol {
}
export var OS_sec_protocol_metadata: {

	prototype: OS_sec_protocol_metadata;
};

export interface OS_sec_protocol_options extends NSObjectProtocol {
}
export var OS_sec_protocol_options: {

	prototype: OS_sec_protocol_options;
};

export interface OS_sec_trust extends NSObjectProtocol {
}
export var OS_sec_trust: {

	prototype: OS_sec_trust;
};

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLAddDistinguishedName(context: any, derDN: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, derDNLen: number): number;

export const enum SSLAuthenticate {

	kNeverAuthenticate = 0,

	kAlwaysAuthenticate = 1,

	kTryAuthenticate = 2
}

export const enum SSLCiphersuiteGroup {

	kSSLCiphersuiteGroupDefault = 0,

	kSSLCiphersuiteGroupCompatibility = 1,

	kSSLCiphersuiteGroupLegacy = 2,

	kSSLCiphersuiteGroupATS = 3,

	kSSLCiphersuiteGroupATSCompatibility = 4,

	kSSLCiphersuiteGroupATSFCP_v2_1 = 5
}

export const enum SSLClientCertificateState {

	kSSLClientCertNone = 0,

	kSSLClientCertRequested = 1,

	kSSLClientCertSent = 2,

	kSSLClientCertRejected = 3
}

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLClose(context: any): number;

export const enum SSLConnectionType {

	kSSLStreamType = 0,

	kSSLDatagramType = 1
}

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLContextGetTypeID(): number;

/**
 * @since 11.0
 * @deprecated 13.0
 */
export function SSLCopyALPNProtocols(context: any, protocols: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLCopyDistinguishedNames(context: any, names: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLCopyPeerTrust(context: any, trust: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export function SSLCopyRequestedPeerName(context: any, peerName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, peerNameLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 * @deprecated 13.0
 */
export function SSLCopyRequestedPeerNameLength(ctx: any, peerNameLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLCreateContext(alloc: any | null, protocolSide: SSLProtocolSide, connectionType: SSLConnectionType): any | null;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetBufferedReadSize(context: any, bufferSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetClientCertificateState(context: any, clientState: interop.Pointer | interop.Reference<SSLClientCertificateState> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetConnection(context: any, connection: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetDatagramWriteSize(dtlsContext: any, bufSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetEnabledCiphers(context: any, ciphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, numCiphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetMaxDatagramRecordSize(dtlsContext: any, maxSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetNegotiatedCipher(context: any, cipherSuite: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetNegotiatedProtocolVersion(context: any, protocol: interop.Pointer | interop.Reference<SSLProtocol> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetNumberEnabledCiphers(context: any, numCiphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetNumberSupportedCiphers(context: any, numCiphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetPeerDomainName(context: any, peerName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, peerNameLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetPeerDomainNameLength(context: any, peerNameLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetPeerID(context: any, peerID: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, peerIDLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetProtocolVersionMax(context: any, maxVersion: interop.Pointer | interop.Reference<SSLProtocol> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetProtocolVersionMin(context: any, minVersion: interop.Pointer | interop.Reference<SSLProtocol> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetSessionOption(context: any, option: SSLSessionOption, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetSessionState(context: any, state: interop.Pointer | interop.Reference<SSLSessionState> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLGetSupportedCiphers(context: any, ciphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, numCiphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLHandshake(context: any): number;

export const enum SSLProtocol {

	kSSLProtocolUnknown = 0,

	kTLSProtocol1 = 4,

	kTLSProtocol11 = 7,

	kTLSProtocol12 = 8,

	kDTLSProtocol1 = 9,

	kTLSProtocol13 = 10,

	kDTLSProtocol12 = 11,

	kTLSProtocolMaxSupported = 999,

	kSSLProtocol2 = 1,

	kSSLProtocol3 = 2,

	kSSLProtocol3Only = 3,

	kTLSProtocol1Only = 5,

	kSSLProtocolAll = 6
}

export const enum SSLProtocolSide {

	kSSLServerSide = 0,

	kSSLClientSide = 1
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export function SSLReHandshake(context: any): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLRead(context: any, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dataLength: number, processed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export const enum SSLSessionOption {

	kSSLSessionOptionBreakOnServerAuth = 0,

	kSSLSessionOptionBreakOnCertRequested = 1,

	kSSLSessionOptionBreakOnClientAuth = 2,

	kSSLSessionOptionFalseStart = 3,

	kSSLSessionOptionSendOneByteRecord = 4,

	kSSLSessionOptionAllowServerIdentityChange = 5,

	kSSLSessionOptionFallback = 6,

	kSSLSessionOptionBreakOnClientHello = 7,

	kSSLSessionOptionAllowRenegotiation = 8,

	kSSLSessionOptionEnableSessionTickets = 9
}

export const enum SSLSessionState {

	kSSLIdle = 0,

	kSSLHandshake = 1,

	kSSLConnected = 2,

	kSSLClosed = 3,

	kSSLAborted = 4
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export function SSLSetALPNProtocols(context: any, protocols: NSArray<any> | any[]): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetCertificate(context: any, certRefs: NSArray<any> | any[] | null): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetClientSideAuthenticate(context: any, auth: SSLAuthenticate): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetConnection(context: any, connection: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetDatagramHelloCookie(dtlsContext: any, cookie: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cookieLen: number): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetEnabledCiphers(context: any, ciphers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, numCiphers: number): number;

/**
 * @since 5.0
 * @deprecated 9.0
 */
export function SSLSetEncryptionCertificate(context: any, certRefs: NSArray<any> | any[]): number;

/**
 * @since 11.0
 * @deprecated 13.0
 */
export function SSLSetError(context: any, status: number): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetIOFuncs(context: any, readFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<number> | null) => number>, writeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<number> | null) => number>): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetMaxDatagramRecordSize(dtlsContext: any, maxSize: number): number;

/**
 * @since 11.0
 * @deprecated 13.0
 */
export function SSLSetOCSPResponse(context: any, response: NSData): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetPeerDomainName(context: any, peerName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, peerNameLen: number): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetPeerID(context: any, peerID: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, peerIDLen: number): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetProtocolVersionMax(context: any, maxVersion: SSLProtocol): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetProtocolVersionMin(context: any, minVersion: SSLProtocol): number;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export function SSLSetSessionConfig(context: any, config: string): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLSetSessionOption(context: any, option: SSLSessionOption, value: boolean): number;

/**
 * @since 11.0
 * @deprecated 13.0
 */
export function SSLSetSessionTicketsEnabled(context: any, enabled: boolean): number;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export function SSLWrite(context: any, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, processed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

export const SSL_DHE_DSS_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_DHE_DSS_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_DHE_DSS_WITH_DES_CBC_SHA: number;

export const SSL_DHE_RSA_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_DHE_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_DHE_RSA_WITH_DES_CBC_SHA: number;

export const SSL_DH_DSS_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_DH_DSS_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_DH_DSS_WITH_DES_CBC_SHA: number;

export const SSL_DH_RSA_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_DH_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_DH_RSA_WITH_DES_CBC_SHA: number;

export const SSL_DH_anon_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_DH_anon_EXPORT_WITH_RC4_40_MD5: number;

export const SSL_DH_anon_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_DH_anon_WITH_DES_CBC_SHA: number;

export const SSL_DH_anon_WITH_RC4_128_MD5: number;

export const SSL_FORTEZZA_DMS_WITH_FORTEZZA_CBC_SHA: number;

export const SSL_FORTEZZA_DMS_WITH_NULL_SHA: number;

export const SSL_NO_SUCH_CIPHERSUITE: number;

export const SSL_NULL_WITH_NULL_NULL: number;

export const SSL_RSA_EXPORT_WITH_DES40_CBC_SHA: number;

export const SSL_RSA_EXPORT_WITH_RC2_CBC_40_MD5: number;

export const SSL_RSA_EXPORT_WITH_RC4_40_MD5: number;

export const SSL_RSA_WITH_3DES_EDE_CBC_MD5: number;

export const SSL_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const SSL_RSA_WITH_DES_CBC_MD5: number;

export const SSL_RSA_WITH_DES_CBC_SHA: number;

export const SSL_RSA_WITH_IDEA_CBC_MD5: number;

export const SSL_RSA_WITH_IDEA_CBC_SHA: number;

export const SSL_RSA_WITH_NULL_MD5: number;

export const SSL_RSA_WITH_NULL_SHA: number;

export const SSL_RSA_WITH_RC2_CBC_MD5: number;

export const SSL_RSA_WITH_RC4_128_MD5: number;

export const SSL_RSA_WITH_RC4_128_SHA: number;

/**
 * @since 8.0
 */
export const enum SecAccessControlCreateFlags {

	kSecAccessControlUserPresence = 1,

	kSecAccessControlBiometryAny = 2,

	kSecAccessControlTouchIDAny = 2,

	kSecAccessControlBiometryCurrentSet = 8,

	kSecAccessControlTouchIDCurrentSet = 8,

	kSecAccessControlDevicePasscode = 16,

	kSecAccessControlWatch = 32,

	kSecAccessControlCompanion = 32,

	kSecAccessControlOr = 16384,

	kSecAccessControlAnd = 32768,

	kSecAccessControlPrivateKeyUsage = 1073741824,

	kSecAccessControlApplicationPassword = 2147483648
}

/**
 * @since 8.0
 */
export function SecAccessControlCreateWithFlags(allocator: any | null, protection: any, flags: SecAccessControlCreateFlags, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 8.0
 */
export function SecAccessControlGetTypeID(): number;

/**
 * @since 8.0
 * @deprecated 26.2
 */
export function SecAddSharedWebCredential(fqdn: string, account: string, password: string | null, completionHandler: (p1: NSError | null) => void): void;

/**
 * @since 10.3
 */
export function SecCertificateCopyCommonName(certificate: any, commonName: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function SecCertificateCopyData(certificate: any): NSData;

/**
 * @since 10.3
 */
export function SecCertificateCopyEmailAddresses(certificate: any, emailAddresses: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 12.0
 */
export function SecCertificateCopyKey(certificate: any): any | null;

/**
 * @since 10.3
 */
export function SecCertificateCopyNormalizedIssuerSequence(certificate: any): NSData | null;

/**
 * @since 10.3
 */
export function SecCertificateCopyNormalizedSubjectSequence(certificate: any): NSData | null;

/**
 * @since 18.0
 */
export function SecCertificateCopyNotValidAfterDate(certificate: any): Date | null;

/**
 * @since 18.0
 */
export function SecCertificateCopyNotValidBeforeDate(certificate: any): Date | null;

/**
 * @since 10.3
 * @deprecated 12.0
 */
export function SecCertificateCopyPublicKey(certificate: any): any | null;

/**
 * @since 10.3
 * @deprecated 11.0
 */
export function SecCertificateCopySerialNumber(certificate: any): NSData | null;

/**
 * @since 11.0
 */
export function SecCertificateCopySerialNumberData(certificate: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 2.0
 */
export function SecCertificateCopySubjectSummary(certificate: any): string | null;

/**
 * @since 2.0
 */
export function SecCertificateCreateWithData(allocator: any | null, data: NSData): any | null;

/**
 * @since 2.0
 */
export function SecCertificateGetTypeID(): number;

/**
 * @since 11.3
 */
export function SecCopyErrorMessageString(status: number, reserved: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string | null;

/**
 * @since 8.0
 */
export function SecCreateSharedWebCredentialPassword(): string | null;

/**
 * @since 2.0
 */
export function SecIdentityCopyCertificate(identityRef: any, certificateRef: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function SecIdentityCopyPrivateKey(identityRef: any, privateKeyRef: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 11.2
 */
export function SecIdentityCreate(allocator: any | null, certificate: any, privateKey: any): any | null;

/**
 * @since 2.0
 */
export function SecIdentityGetTypeID(): number;

/**
 * @since 2.0
 */
export function SecItemAdd(attributes: NSDictionary<any, any>, result: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function SecItemCopyMatching(query: NSDictionary<any, any>, result: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function SecItemDelete(query: NSDictionary<any, any>): number;

/**
 * @since 2.0
 */
export function SecItemUpdate(query: NSDictionary<any, any>, attributesToUpdate: NSDictionary<any, any>): number;

/**
 * @since 10.0
 */
export function SecKeyCopyAttributes(key: any): NSDictionary<any, any> | null;

/**
 * @since 10.0
 */
export function SecKeyCopyExternalRepresentation(key: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 10.0
 */
export function SecKeyCopyKeyExchangeResult(privateKey: any, algorithm: string, publicKey: any, parameters: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 10.0
 */
export function SecKeyCopyPublicKey(key: any): any | null;

/**
 * @since 10.0
 */
export function SecKeyCreateDecryptedData(key: any, algorithm: string, ciphertext: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 10.0
 */
export function SecKeyCreateEncryptedData(key: any, algorithm: string, plaintext: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 10.0
 */
export function SecKeyCreateRandomKey(parameters: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 10.0
 */
export function SecKeyCreateSignature(key: any, algorithm: string, dataToSign: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 10.0
 */
export function SecKeyCreateWithData(keyData: NSData, attributes: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecKeyDecrypt(key: any, padding: SecPadding, cipherText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cipherTextLen: number, plainText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, plainTextLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecKeyEncrypt(key: any, padding: SecPadding, plainText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, plainTextLen: number, cipherText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cipherTextLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecKeyGeneratePair(parameters: NSDictionary<any, any>, publicKey: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null, privateKey: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function SecKeyGetBlockSize(key: any): number;

/**
 * @since 2.0
 */
export function SecKeyGetTypeID(): number;

/**
 * @since 10.0
 */
export function SecKeyIsAlgorithmSupported(key: any, operation: SecKeyOperationType, algorithm: string): boolean;

/**
 * @since 10.0
 */
export const enum SecKeyOperationType {

	kSecKeyOperationTypeSign = 0,

	kSecKeyOperationTypeVerify = 1,

	kSecKeyOperationTypeEncrypt = 2,

	kSecKeyOperationTypeDecrypt = 3,

	kSecKeyOperationTypeKeyExchange = 4
}

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecKeyRawSign(key: any, padding: SecPadding, dataToSign: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataToSignLen: number, sig: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sigLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecKeyRawVerify(key: any, padding: SecPadding, signedData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, signedDataLen: number, sig: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sigLen: number): number;

/**
 * @since 10.0
 */
export function SecKeyVerifySignature(key: any, algorithm: string, signedData: NSData, signature: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function SecPKCS12Import(pkcs12_data: NSData, options: NSDictionary<any, any>, items: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export const enum SecPadding {

	kSecPaddingNone = 0,

	kSecPaddingPKCS1 = 1,

	kSecPaddingOAEP = 2,

	kSecPaddingSigRaw = 16384,

	kSecPaddingPKCS1MD2 = 32768,

	kSecPaddingPKCS1MD5 = 32769,

	kSecPaddingPKCS1SHA1 = 32770,

	kSecPaddingPKCS1SHA224 = 32771,

	kSecPaddingPKCS1SHA256 = 32772,

	kSecPaddingPKCS1SHA384 = 32773,

	kSecPaddingPKCS1SHA512 = 32774
}

/**
 * @since 7.0
 */
export function SecPolicyCopyProperties(policyRef: any): NSDictionary<any, any> | null;

/**
 * @since 2.0
 */
export function SecPolicyCreateBasicX509(): any;

/**
 * @since 7.0
 */
export function SecPolicyCreateRevocation(revocationFlags: number): any | null;

/**
 * @since 2.0
 */
export function SecPolicyCreateSSL(server: boolean, hostname: string | null): any;

/**
 * @since 7.0
 */
export function SecPolicyCreateWithProperties(policyIdentifier: any, properties: NSDictionary<any, any> | null): any | null;

/**
 * @since 2.0
 */
export function SecPolicyGetTypeID(): number;

/**
 * @since 2.0
 */
export function SecRandomCopyBytes(rnd: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, count: number, bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 * @deprecated 14.0
 */
export function SecRequestSharedWebCredential(fqdn: string | null, account: string | null, completionHandler: (p1: NSArray<any> | null, p2: NSError | null) => void): void;

/**
 * @since 15.0
 */
export function SecTrustCopyCertificateChain(trust: any): NSArray<any> | null;

/**
 * @since 7.0
 */
export function SecTrustCopyCustomAnchorCertificates(trust: any, anchors: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function SecTrustCopyExceptions(trust: any): NSData | null;

/**
 * @since 14.0
 */
export function SecTrustCopyKey(trust: any): any | null;

/**
 * @since 7.0
 */
export function SecTrustCopyPolicies(trust: any, policies: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecTrustCopyProperties(trust: any): NSArray<any> | null;

/**
 * @since 2.0
 * @deprecated 14.0
 */
export function SecTrustCopyPublicKey(trust: any): any | null;

/**
 * @since 7.0
 */
export function SecTrustCopyResult(trust: any): NSDictionary<any, any> | null;

/**
 * @since 2.0
 */
export function SecTrustCreateWithCertificates(certificates: any, policies: any | null, trust: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function SecTrustEvaluate(trust: any, result: interop.Pointer | interop.Reference<SecTrustResultType> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export function SecTrustEvaluateAsync(trust: any, queue: NSObject & OS_dispatch_queue | null, result: (p1: any, p2: SecTrustResultType) => void): number;

/**
 * @since 13.0
 */
export function SecTrustEvaluateAsyncWithError(trust: any, queue: NSObject & OS_dispatch_queue, result: (p1: any, p2: boolean, p3: NSError | null) => void): number;

/**
 * @since 12.0
 */
export function SecTrustEvaluateWithError(trust: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function SecTrustGetCertificateAtIndex(trust: any, ix: number): any | null;

/**
 * @since 2.0
 */
export function SecTrustGetCertificateCount(trust: any): number;

/**
 * @since 7.0
 */
export function SecTrustGetNetworkFetchAllowed(trust: any, allowFetch: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function SecTrustGetTrustResult(trust: any, result: interop.Pointer | interop.Reference<SecTrustResultType> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function SecTrustGetTypeID(): number;

/**
 * @since 2.0
 */
export function SecTrustGetVerifyTime(trust: any): number;

export const enum SecTrustResultType {

	kSecTrustResultInvalid = 0,

	kSecTrustResultProceed = 1,

	kSecTrustResultConfirm = 2,

	kSecTrustResultDeny = 3,

	kSecTrustResultUnspecified = 4,

	kSecTrustResultRecoverableTrustFailure = 5,

	kSecTrustResultFatalTrustFailure = 6,

	kSecTrustResultOtherError = 7
}

/**
 * @since 2.0
 */
export function SecTrustSetAnchorCertificates(trust: any, anchorCertificates: NSArray<any> | any[] | null): number;

/**
 * @since 2.0
 */
export function SecTrustSetAnchorCertificatesOnly(trust: any, anchorCertificatesOnly: boolean): number;

/**
 * @since 4.0
 */
export function SecTrustSetExceptions(trust: any, exceptions: NSData | null): boolean;

/**
 * @since 7.0
 */
export function SecTrustSetNetworkFetchAllowed(trust: any, allowFetch: boolean): number;

/**
 * @since 7.0
 */
export function SecTrustSetOCSPResponse(trust: any, responseData: any | null): number;

/**
 * @since 6.0
 */
export function SecTrustSetPolicies(trust: any, policies: any): number;

/**
 * @since 12.1.1
 */
export function SecTrustSetSignedCertificateTimestamps(trust: any, sctArray: NSArray<any> | any[] | null): number;

/**
 * @since 2.0
 */
export function SecTrustSetVerifyDate(trust: any, verifyDate: Date): number;

export const TLS_AES_128_CCM_8_SHA256: number;

export const TLS_AES_128_CCM_SHA256: number;

export const TLS_AES_128_GCM_SHA256: number;

export const TLS_AES_256_GCM_SHA384: number;

export const TLS_CHACHA20_POLY1305_SHA256: number;

export const TLS_DHE_DSS_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DHE_DSS_WITH_AES_128_CBC_SHA: number;

export const TLS_DHE_DSS_WITH_AES_128_CBC_SHA256: number;

export const TLS_DHE_DSS_WITH_AES_128_GCM_SHA256: number;

export const TLS_DHE_DSS_WITH_AES_256_CBC_SHA: number;

export const TLS_DHE_DSS_WITH_AES_256_CBC_SHA256: number;

export const TLS_DHE_DSS_WITH_AES_256_GCM_SHA384: number;

export const TLS_DHE_PSK_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DHE_PSK_WITH_AES_128_CBC_SHA: number;

export const TLS_DHE_PSK_WITH_AES_128_CBC_SHA256: number;

export const TLS_DHE_PSK_WITH_AES_128_GCM_SHA256: number;

export const TLS_DHE_PSK_WITH_AES_256_CBC_SHA: number;

export const TLS_DHE_PSK_WITH_AES_256_CBC_SHA384: number;

export const TLS_DHE_PSK_WITH_AES_256_GCM_SHA384: number;

export const TLS_DHE_PSK_WITH_NULL_SHA: number;

export const TLS_DHE_PSK_WITH_NULL_SHA256: number;

export const TLS_DHE_PSK_WITH_NULL_SHA384: number;

export const TLS_DHE_PSK_WITH_RC4_128_SHA: number;

export const TLS_DHE_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DHE_RSA_WITH_AES_128_CBC_SHA: number;

export const TLS_DHE_RSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_DHE_RSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_DHE_RSA_WITH_AES_256_CBC_SHA: number;

export const TLS_DHE_RSA_WITH_AES_256_CBC_SHA256: number;

export const TLS_DHE_RSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_DH_DSS_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DH_DSS_WITH_AES_128_CBC_SHA: number;

export const TLS_DH_DSS_WITH_AES_128_CBC_SHA256: number;

export const TLS_DH_DSS_WITH_AES_128_GCM_SHA256: number;

export const TLS_DH_DSS_WITH_AES_256_CBC_SHA: number;

export const TLS_DH_DSS_WITH_AES_256_CBC_SHA256: number;

export const TLS_DH_DSS_WITH_AES_256_GCM_SHA384: number;

export const TLS_DH_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DH_RSA_WITH_AES_128_CBC_SHA: number;

export const TLS_DH_RSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_DH_RSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_DH_RSA_WITH_AES_256_CBC_SHA: number;

export const TLS_DH_RSA_WITH_AES_256_CBC_SHA256: number;

export const TLS_DH_RSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_DH_anon_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_DH_anon_WITH_AES_128_CBC_SHA: number;

export const TLS_DH_anon_WITH_AES_128_CBC_SHA256: number;

export const TLS_DH_anon_WITH_AES_128_GCM_SHA256: number;

export const TLS_DH_anon_WITH_AES_256_CBC_SHA: number;

export const TLS_DH_anon_WITH_AES_256_CBC_SHA256: number;

export const TLS_DH_anon_WITH_AES_256_GCM_SHA384: number;

export const TLS_DH_anon_WITH_RC4_128_MD5: number;

export const TLS_ECDHE_ECDSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384: number;

export const TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256: number;

export const TLS_ECDHE_ECDSA_WITH_NULL_SHA: number;

export const TLS_ECDHE_ECDSA_WITH_RC4_128_SHA: number;

export const TLS_ECDHE_PSK_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDHE_PSK_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDHE_PSK_WITH_CHACHA20_POLY1305_SHA256: number;

export const TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384: number;

export const TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256: number;

export const TLS_ECDHE_RSA_WITH_NULL_SHA: number;

export const TLS_ECDHE_RSA_WITH_RC4_128_SHA: number;

export const TLS_ECDH_ECDSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384: number;

export const TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_ECDH_ECDSA_WITH_NULL_SHA: number;

export const TLS_ECDH_ECDSA_WITH_RC4_128_SHA: number;

export const TLS_ECDH_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_ECDH_RSA_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_ECDH_RSA_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384: number;

export const TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_ECDH_RSA_WITH_NULL_SHA: number;

export const TLS_ECDH_RSA_WITH_RC4_128_SHA: number;

export const TLS_ECDH_anon_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_ECDH_anon_WITH_AES_128_CBC_SHA: number;

export const TLS_ECDH_anon_WITH_AES_256_CBC_SHA: number;

export const TLS_ECDH_anon_WITH_NULL_SHA: number;

export const TLS_ECDH_anon_WITH_RC4_128_SHA: number;

export const TLS_EMPTY_RENEGOTIATION_INFO_SCSV: number;

export const TLS_NULL_WITH_NULL_NULL: number;

export const TLS_PSK_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_PSK_WITH_AES_128_CBC_SHA: number;

export const TLS_PSK_WITH_AES_128_CBC_SHA256: number;

export const TLS_PSK_WITH_AES_128_GCM_SHA256: number;

export const TLS_PSK_WITH_AES_256_CBC_SHA: number;

export const TLS_PSK_WITH_AES_256_CBC_SHA384: number;

export const TLS_PSK_WITH_AES_256_GCM_SHA384: number;

export const TLS_PSK_WITH_CHACHA20_POLY1305_SHA256: number;

export const TLS_PSK_WITH_NULL_SHA: number;

export const TLS_PSK_WITH_NULL_SHA256: number;

export const TLS_PSK_WITH_NULL_SHA384: number;

export const TLS_PSK_WITH_RC4_128_SHA: number;

export const TLS_RSA_PSK_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_RSA_PSK_WITH_AES_128_CBC_SHA: number;

export const TLS_RSA_PSK_WITH_AES_128_CBC_SHA256: number;

export const TLS_RSA_PSK_WITH_AES_128_GCM_SHA256: number;

export const TLS_RSA_PSK_WITH_AES_256_CBC_SHA: number;

export const TLS_RSA_PSK_WITH_AES_256_CBC_SHA384: number;

export const TLS_RSA_PSK_WITH_AES_256_GCM_SHA384: number;

export const TLS_RSA_PSK_WITH_NULL_SHA: number;

export const TLS_RSA_PSK_WITH_NULL_SHA256: number;

export const TLS_RSA_PSK_WITH_NULL_SHA384: number;

export const TLS_RSA_PSK_WITH_RC4_128_SHA: number;

export const TLS_RSA_WITH_3DES_EDE_CBC_SHA: number;

export const TLS_RSA_WITH_AES_128_CBC_SHA: number;

export const TLS_RSA_WITH_AES_128_CBC_SHA256: number;

export const TLS_RSA_WITH_AES_128_GCM_SHA256: number;

export const TLS_RSA_WITH_AES_256_CBC_SHA: number;

export const TLS_RSA_WITH_AES_256_CBC_SHA256: number;

export const TLS_RSA_WITH_AES_256_GCM_SHA384: number;

export const TLS_RSA_WITH_NULL_MD5: number;

export const TLS_RSA_WITH_NULL_SHA: number;

export const TLS_RSA_WITH_NULL_SHA256: number;

export const TLS_RSA_WITH_RC4_128_MD5: number;

export const TLS_RSA_WITH_RC4_128_SHA: number;

export const errSSLATSCertificateHashAlgorithmViolation: number;

export const errSSLATSCertificateTrustViolation: number;

export const errSSLATSCiphersuiteViolation: number;

export const errSSLATSLeafCertificateHashAlgorithmViolation: number;

export const errSSLATSMinimumKeySizeViolation: number;

export const errSSLATSMinimumVersionViolation: number;

export const errSSLATSViolation: number;

export const errSSLBadCert: number;

export const errSSLBadCertificateStatusResponse: number;

export const errSSLBadCipherSuite: number;

export const errSSLBadConfiguration: number;

export const errSSLBadRecordMac: number;

export const errSSLBufferOverflow: number;

export const errSSLCertExpired: number;

export const errSSLCertNotYetValid: number;

export const errSSLCertificateRequired: number;

export const errSSLClientCertRequested: number;

export const errSSLClientHelloReceived: number;

export const errSSLClosedAbort: number;

export const errSSLClosedGraceful: number;

export const errSSLClosedNoNotify: number;

export const errSSLConfigurationFailed: number;

export const errSSLConnectionRefused: number;

export const errSSLCrypto: number;

export const errSSLDecodeError: number;

export const errSSLDecompressFail: number;

export const errSSLDecryptionFail: number;

export const errSSLEarlyDataRejected: number;

export const errSSLFatalAlert: number;

export const errSSLHandshakeFail: number;

export const errSSLHostNameMismatch: number;

export const errSSLIllegalParam: number;

export const errSSLInappropriateFallback: number;

export const errSSLInternal: number;

export const errSSLMissingExtension: number;

export const errSSLModuleAttach: number;

export const errSSLNegotiation: number;

export const errSSLNetworkTimeout: number;

export const errSSLNoRootCert: number;

export const errSSLPeerAccessDenied: number;

export const errSSLPeerAuthCompleted: number;

export const errSSLPeerBadCert: number;

export const errSSLPeerBadRecordMac: number;

export const errSSLPeerCertExpired: number;

export const errSSLPeerCertRevoked: number;

export const errSSLPeerCertUnknown: number;

export const errSSLPeerDecodeError: number;

export const errSSLPeerDecompressFail: number;

export const errSSLPeerDecryptError: number;

export const errSSLPeerDecryptionFail: number;

export const errSSLPeerExportRestriction: number;

export const errSSLPeerHandshakeFail: number;

export const errSSLPeerInsufficientSecurity: number;

export const errSSLPeerInternalError: number;

export const errSSLPeerNoRenegotiation: number;

export const errSSLPeerProtocolVersion: number;

export const errSSLPeerRecordOverflow: number;

export const errSSLPeerUnexpectedMsg: number;

export const errSSLPeerUnknownCA: number;

export const errSSLPeerUnsupportedCert: number;

export const errSSLPeerUserCancelled: number;

export const errSSLProtocol: number;

export const errSSLRecordOverflow: number;

export const errSSLSessionNotFound: number;

export const errSSLTransportReset: number;

export const errSSLUnexpectedMessage: number;

export const errSSLUnexpectedRecord: number;

export const errSSLUnknownPSKIdentity: number;

export const errSSLUnknownRootCert: number;

export const errSSLUnrecognizedName: number;

export const errSSLUnsupportedExtension: number;

export const errSSLWeakPeerEphemeralDHKey: number;

export const errSSLWouldBlock: number;

export const errSSLXCertChainInvalid: number;

export const errSecACLAddFailed: number;

export const errSecACLChangeFailed: number;

export const errSecACLDeleteFailed: number;

export const errSecACLNotSimple: number;

export const errSecACLReplaceFailed: number;

export const errSecAddinLoadFailed: number;

export const errSecAddinUnloadFailed: number;

export const errSecAlgorithmMismatch: number;

export const errSecAllocate: number;

export const errSecAlreadyLoggedIn: number;

export const errSecAppleAddAppACLSubject: number;

export const errSecAppleInvalidKeyEndDate: number;

export const errSecAppleInvalidKeyStartDate: number;

export const errSecApplePublicKeyIncomplete: number;

export const errSecAppleSSLv2Rollback: number;

export const errSecAppleSignatureMismatch: number;

export const errSecAttachHandleBusy: number;

export const errSecAttributeNotInContext: number;

export const errSecAuthFailed: number;

export const errSecBadReq: number;

export const errSecBlockSizeMismatch: number;

export const errSecBufferTooSmall: number;

export const errSecCRLAlreadySigned: number;

export const errSecCRLBadURI: number;

export const errSecCRLExpired: number;

export const errSecCRLNotFound: number;

export const errSecCRLNotTrusted: number;

export const errSecCRLNotValidYet: number;

export const errSecCRLPolicyFailed: number;

export const errSecCRLServerDown: number;

export const errSecCallbackFailed: number;

export const errSecCertificateCannotOperate: number;

export const errSecCertificateDuplicateExtension: number;

export const errSecCertificateExpired: number;

export const errSecCertificateIsCA: number;

export const errSecCertificateNameNotAllowed: number;

export const errSecCertificateNotValidYet: number;

export const errSecCertificatePolicyNotAllowed: number;

export const errSecCertificateRevoked: number;

export const errSecCertificateSuspended: number;

export const errSecCertificateValidityPeriodTooLong: number;

export const errSecCodeSigningBadCertChainLength: number;

export const errSecCodeSigningBadPathLengthConstraint: number;

export const errSecCodeSigningDevelopment: number;

export const errSecCodeSigningNoBasicConstraints: number;

export const errSecCodeSigningNoExtendedKeyUsage: number;

export const errSecConversionError: number;

export const errSecCoreFoundationUnknown: number;

export const errSecCreateChainFailed: number;

export const errSecDataNotAvailable: number;

export const errSecDataNotModifiable: number;

export const errSecDataTooLarge: number;

export const errSecDatabaseLocked: number;

export const errSecDatastoreIsOpen: number;

export const errSecDecode: number;

export const errSecDeviceError: number;

export const errSecDeviceFailed: number;

export const errSecDeviceReset: number;

export const errSecDeviceVerifyFailed: number;

export const errSecDiskFull: number;

export const errSecDskFull: number;

export const errSecDuplicateCallback: number;

export const errSecDuplicateItem: number;

export const errSecDuplicateKeychain: number;

export const errSecEMMLoadFailed: number;

export const errSecEMMUnloadFailed: number;

export const errSecEndOfData: number;

export const errSecEventNotificationCallbackNotFound: number;

export const errSecExtendedKeyUsageNotCritical: number;

export const errSecFieldSpecifiedMultiple: number;

export const errSecFileTooBig: number;

export const errSecFunctionFailed: number;

export const errSecFunctionIntegrityFail: number;

export const errSecHostNameMismatch: number;

export const errSecIDPFailure: number;

export const errSecIO: number;

export const errSecInDarkWake: number;

export const errSecIncompatibleDatabaseBlob: number;

export const errSecIncompatibleFieldFormat: number;

export const errSecIncompatibleKeyBlob: number;

export const errSecIncompatibleVersion: number;

export const errSecIncompleteCertRevocationCheck: number;

export const errSecInputLengthError: number;

export const errSecInsufficientClientID: number;

export const errSecInsufficientCredentials: number;

export const errSecInteractionNotAllowed: number;

export const errSecInteractionRequired: number;

export const errSecInternalComponent: number;

export const errSecInternalError: number;

export const errSecInvaldCRLAuthority: number;

export const errSecInvalidACL: number;

export const errSecInvalidAccessCredentials: number;

export const errSecInvalidAccessRequest: number;

export const errSecInvalidAction: number;

export const errSecInvalidAddinFunctionTable: number;

export const errSecInvalidAlgorithm: number;

export const errSecInvalidAlgorithmParms: number;

export const errSecInvalidAttributeAccessCredentials: number;

export const errSecInvalidAttributeBase: number;

export const errSecInvalidAttributeBlockSize: number;

export const errSecInvalidAttributeDLDBHandle: number;

export const errSecInvalidAttributeEffectiveBits: number;

export const errSecInvalidAttributeEndDate: number;

export const errSecInvalidAttributeInitVector: number;

export const errSecInvalidAttributeIterationCount: number;

export const errSecInvalidAttributeKey: number;

export const errSecInvalidAttributeKeyLength: number;

export const errSecInvalidAttributeKeyType: number;

export const errSecInvalidAttributeLabel: number;

export const errSecInvalidAttributeMode: number;

export const errSecInvalidAttributeOutputSize: number;

export const errSecInvalidAttributePadding: number;

export const errSecInvalidAttributePassphrase: number;

export const errSecInvalidAttributePrime: number;

export const errSecInvalidAttributePrivateKeyFormat: number;

export const errSecInvalidAttributePublicKeyFormat: number;

export const errSecInvalidAttributeRandom: number;

export const errSecInvalidAttributeRounds: number;

export const errSecInvalidAttributeSalt: number;

export const errSecInvalidAttributeSeed: number;

export const errSecInvalidAttributeStartDate: number;

export const errSecInvalidAttributeSubprime: number;

export const errSecInvalidAttributeSymmetricKeyFormat: number;

export const errSecInvalidAttributeVersion: number;

export const errSecInvalidAttributeWrappedKeyFormat: number;

export const errSecInvalidAuthority: number;

export const errSecInvalidAuthorityKeyID: number;

export const errSecInvalidBaseACLs: number;

export const errSecInvalidBundleInfo: number;

export const errSecInvalidCRL: number;

export const errSecInvalidCRLAuthority: number;

export const errSecInvalidCRLEncoding: number;

export const errSecInvalidCRLGroup: number;

export const errSecInvalidCRLIndex: number;

export const errSecInvalidCRLType: number;

export const errSecInvalidCallback: number;

export const errSecInvalidCertAuthority: number;

export const errSecInvalidCertificateGroup: number;

export const errSecInvalidCertificateRef: number;

export const errSecInvalidContext: number;

export const errSecInvalidDBList: number;

export const errSecInvalidDBLocation: number;

export const errSecInvalidData: number;

export const errSecInvalidDatabaseBlob: number;

export const errSecInvalidDigestAlgorithm: number;

export const errSecInvalidEncoding: number;

export const errSecInvalidExtendedKeyUsage: number;

export const errSecInvalidFormType: number;

export const errSecInvalidGUID: number;

export const errSecInvalidHandle: number;

export const errSecInvalidHandleUsage: number;

export const errSecInvalidID: number;

export const errSecInvalidIDLinkage: number;

export const errSecInvalidIdentifier: number;

export const errSecInvalidIndex: number;

export const errSecInvalidIndexInfo: number;

export const errSecInvalidInputVector: number;

export const errSecInvalidItemRef: number;

export const errSecInvalidKeyAttributeMask: number;

export const errSecInvalidKeyBlob: number;

export const errSecInvalidKeyFormat: number;

export const errSecInvalidKeyHierarchy: number;

export const errSecInvalidKeyLabel: number;

export const errSecInvalidKeyRef: number;

export const errSecInvalidKeyUsageForPolicy: number;

export const errSecInvalidKeyUsageMask: number;

export const errSecInvalidKeychain: number;

export const errSecInvalidLoginName: number;

export const errSecInvalidModifyMode: number;

export const errSecInvalidName: number;

export const errSecInvalidNetworkAddress: number;

export const errSecInvalidNewOwner: number;

export const errSecInvalidNumberOfFields: number;

export const errSecInvalidOutputVector: number;

export const errSecInvalidOwnerEdit: number;

export const errSecInvalidPVC: number;

export const errSecInvalidParsingModule: number;

export const errSecInvalidPassthroughID: number;

export const errSecInvalidPasswordRef: number;

export const errSecInvalidPointer: number;

export const errSecInvalidPolicyIdentifiers: number;

export const errSecInvalidPrefsDomain: number;

export const errSecInvalidQuery: number;

export const errSecInvalidReason: number;

export const errSecInvalidRecord: number;

export const errSecInvalidRequestInputs: number;

export const errSecInvalidRequestor: number;

export const errSecInvalidResponseVector: number;

export const errSecInvalidRoot: number;

export const errSecInvalidSampleValue: number;

export const errSecInvalidScope: number;

export const errSecInvalidSearchRef: number;

export const errSecInvalidServiceMask: number;

export const errSecInvalidSignature: number;

export const errSecInvalidStopOnPolicy: number;

export const errSecInvalidSubServiceID: number;

export const errSecInvalidSubjectKeyID: number;

export const errSecInvalidSubjectName: number;

export const errSecInvalidTimeString: number;

export const errSecInvalidTrustSetting: number;

export const errSecInvalidTrustSettings: number;

export const errSecInvalidTuple: number;

export const errSecInvalidTupleCredendtials: number;

export const errSecInvalidTupleCredentials: number;

export const errSecInvalidTupleGroup: number;

export const errSecInvalidValidityPeriod: number;

export const errSecInvalidValue: number;

export const errSecItemNotFound: number;

export const errSecKeyBlobTypeIncorrect: number;

export const errSecKeyHeaderInconsistent: number;

export const errSecKeyIsSensitive: number;

export const errSecKeySizeNotAllowed: number;

export const errSecKeyUsageIncorrect: number;

export const errSecLibraryReferenceNotFound: number;

export const errSecMDSError: number;

export const errSecMemoryError: number;

export const errSecMissingAlgorithmParms: number;

export const errSecMissingAttributeAccessCredentials: number;

export const errSecMissingAttributeBase: number;

export const errSecMissingAttributeBlockSize: number;

export const errSecMissingAttributeDLDBHandle: number;

export const errSecMissingAttributeEffectiveBits: number;

export const errSecMissingAttributeEndDate: number;

export const errSecMissingAttributeInitVector: number;

export const errSecMissingAttributeIterationCount: number;

export const errSecMissingAttributeKey: number;

export const errSecMissingAttributeKeyLength: number;

export const errSecMissingAttributeKeyType: number;

export const errSecMissingAttributeLabel: number;

export const errSecMissingAttributeMode: number;

export const errSecMissingAttributeOutputSize: number;

export const errSecMissingAttributePadding: number;

export const errSecMissingAttributePassphrase: number;

export const errSecMissingAttributePrime: number;

export const errSecMissingAttributePrivateKeyFormat: number;

export const errSecMissingAttributePublicKeyFormat: number;

export const errSecMissingAttributeRandom: number;

export const errSecMissingAttributeRounds: number;

export const errSecMissingAttributeSalt: number;

export const errSecMissingAttributeSeed: number;

export const errSecMissingAttributeStartDate: number;

export const errSecMissingAttributeSubprime: number;

export const errSecMissingAttributeSymmetricKeyFormat: number;

export const errSecMissingAttributeVersion: number;

export const errSecMissingAttributeWrappedKeyFormat: number;

export const errSecMissingEntitlement: number;

export const errSecMissingQualifiedCertStatement: number;

export const errSecMissingRequiredExtension: number;

export const errSecMissingValue: number;

export const errSecMobileMeCSRVerifyFailure: number;

export const errSecMobileMeFailedConsistencyCheck: number;

export const errSecMobileMeNoRequestPending: number;

export const errSecMobileMeRequestAlreadyPending: number;

export const errSecMobileMeRequestQueued: number;

export const errSecMobileMeRequestRedirected: number;

export const errSecMobileMeServerAlreadyExists: number;

export const errSecMobileMeServerError: number;

export const errSecMobileMeServerNotAvailable: number;

export const errSecMobileMeServerServiceErr: number;

export const errSecModuleManagerInitializeFailed: number;

export const errSecModuleManagerNotFound: number;

export const errSecModuleManifestVerifyFailed: number;

export const errSecModuleNotLoaded: number;

export const errSecMultiplePrivKeys: number;

export const errSecMultipleValuesUnsupported: number;

export const errSecNetworkFailure: number;

export const errSecNoAccessForItem: number;

export const errSecNoBasicConstraints: number;

export const errSecNoBasicConstraintsCA: number;

export const errSecNoCertificateModule: number;

export const errSecNoDefaultAuthority: number;

export const errSecNoDefaultKeychain: number;

export const errSecNoFieldValues: number;

export const errSecNoPolicyModule: number;

export const errSecNoStorageModule: number;

export const errSecNoSuchAttr: number;

export const errSecNoSuchClass: number;

export const errSecNoSuchKeychain: number;

export const errSecNoTrustSettings: number;

export const errSecNotAvailable: number;

export const errSecNotInitialized: number;

export const errSecNotLoggedIn: number;

export const errSecNotSigner: number;

export const errSecNotTrusted: number;

export const errSecOCSPBadRequest: number;

export const errSecOCSPBadResponse: number;

export const errSecOCSPNoSigner: number;

export const errSecOCSPNotTrustedToAnchor: number;

export const errSecOCSPResponderInternalError: number;

export const errSecOCSPResponderMalformedReq: number;

export const errSecOCSPResponderSignatureRequired: number;

export const errSecOCSPResponderTryLater: number;

export const errSecOCSPResponderUnauthorized: number;

export const errSecOCSPResponseNonceMismatch: number;

export const errSecOCSPSignatureError: number;

export const errSecOCSPStatusUnrecognized: number;

export const errSecOCSPUnavailable: number;

export const errSecOpWr: number;

export const errSecOutputLengthError: number;

export const errSecPVCAlreadyConfigured: number;

export const errSecPVCReferentNotFound: number;

export const errSecParam: number;

export const errSecPassphraseRequired: number;

export const errSecPathLengthConstraintExceeded: number;

export const errSecPkcs12VerifyFailure: number;

export const errSecPolicyNotFound: number;

export const errSecPrivilegeNotGranted: number;

export const errSecPrivilegeNotSupported: number;

export const errSecPublicKeyInconsistent: number;

export const errSecQuerySizeUnknown: number;

export const errSecQuotaExceeded: number;

export const errSecReadOnly: number;

export const errSecReadOnlyAttr: number;

export const errSecRecordModified: number;

export const errSecRejectedForm: number;

export const errSecRequestDescriptor: number;

export const errSecRequestLost: number;

export const errSecRequestRejected: number;

export const errSecResourceSignBadCertChainLength: number;

export const errSecResourceSignBadExtKeyUsage: number;

export const errSecRestrictedAPI: number;

export const errSecSMIMEBadExtendedKeyUsage: number;

export const errSecSMIMEBadKeyUsage: number;

export const errSecSMIMEEmailAddressesNotFound: number;

export const errSecSMIMEKeyUsageNotCritical: number;

export const errSecSMIMENoEmailAddress: number;

export const errSecSMIMESubjAltNameNotCritical: number;

export const errSecSSLBadExtendedKeyUsage: number;

export const errSecSelfCheckFailed: number;

export const errSecServiceNotAvailable: number;

export const errSecSigningTimeMissing: number;

export const errSecStagedOperationInProgress: number;

export const errSecStagedOperationNotStarted: number;

export const errSecSuccess: number;

export const errSecTagNotFound: number;

export const errSecTimestampAddInfoNotAvailable: number;

export const errSecTimestampBadAlg: number;

export const errSecTimestampBadDataFormat: number;

export const errSecTimestampBadRequest: number;

export const errSecTimestampInvalid: number;

export const errSecTimestampMissing: number;

export const errSecTimestampNotTrusted: number;

export const errSecTimestampRejection: number;

export const errSecTimestampRevocationNotification: number;

export const errSecTimestampRevocationWarning: number;

export const errSecTimestampServiceNotAvailable: number;

export const errSecTimestampSystemFailure: number;

export const errSecTimestampTimeNotAvailable: number;

export const errSecTimestampUnacceptedExtension: number;

export const errSecTimestampUnacceptedPolicy: number;

export const errSecTimestampWaiting: number;

export const errSecTrustNotAvailable: number;

export const errSecTrustSettingDeny: number;

export const errSecUnimplemented: number;

export const errSecUnknownCRLExtension: number;

export const errSecUnknownCertExtension: number;

export const errSecUnknownCriticalExtensionFlag: number;

export const errSecUnknownFormat: number;

export const errSecUnknownQualifiedCertStatement: number;

export const errSecUnknownTag: number;

export const errSecUnsupportedAddressType: number;

export const errSecUnsupportedFieldFormat: number;

export const errSecUnsupportedFormat: number;

export const errSecUnsupportedIndexInfo: number;

export const errSecUnsupportedKeyAttributeMask: number;

export const errSecUnsupportedKeyFormat: number;

export const errSecUnsupportedKeyLabel: number;

export const errSecUnsupportedKeySize: number;

export const errSecUnsupportedKeyUsageMask: number;

export const errSecUnsupportedLocality: number;

export const errSecUnsupportedNumAttributes: number;

export const errSecUnsupportedNumIndexes: number;

export const errSecUnsupportedNumRecordTypes: number;

export const errSecUnsupportedNumSelectionPreds: number;

export const errSecUnsupportedOperator: number;

export const errSecUnsupportedQueryLimits: number;

export const errSecUnsupportedService: number;

export const errSecUnsupportedVectorOfBuffers: number;

export const errSecUserCanceled: number;

export const errSecVerificationFailure: number;

export const errSecVerifyActionFailed: number;

export const errSecVerifyFailed: number;

export const errSecWrPerm: number;

export const errSecWrongSecVersion: number;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var kSSLSessionConfig_3DES_fallback: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_ATSv1: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_ATSv1_noPFS: string;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var kSSLSessionConfig_RC4_fallback: string;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var kSSLSessionConfig_TLSv1_3DES_fallback: string;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var kSSLSessionConfig_TLSv1_RC4_fallback: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_TLSv1_fallback: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_anonymous: string;

/**
 * @since 5.0
 * @deprecated 11.0
 */
export var kSSLSessionConfig_default: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_legacy: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_legacy_DHE: string;

/**
 * @since 5.0
 * @deprecated 13.0
 */
export var kSSLSessionConfig_standard: string;

/**
 * @since 8.0
 */
export var kSecAttrAccessControl: string;

/**
 * @since 3.0
 */
export var kSecAttrAccessGroup: string;

/**
 * @since 10.0
 */
export var kSecAttrAccessGroupToken: string;

/**
 * @since 4.0
 */
export var kSecAttrAccessible: string;

/**
 * @since 4.0
 */
export var kSecAttrAccessibleAfterFirstUnlock: string;

/**
 * @since 4.0
 */
export var kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly: string;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export var kSecAttrAccessibleAlways: string;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export var kSecAttrAccessibleAlwaysThisDeviceOnly: string;

/**
 * @since 8.0
 */
export var kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly: string;

/**
 * @since 4.0
 */
export var kSecAttrAccessibleWhenUnlocked: string;

/**
 * @since 4.0
 */
export var kSecAttrAccessibleWhenUnlockedThisDeviceOnly: string;

/**
 * @since 2.0
 */
export var kSecAttrAccount: string;

/**
 * @since 2.0
 */
export var kSecAttrApplicationLabel: string;

/**
 * @since 2.0
 */
export var kSecAttrApplicationTag: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationType: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeDPA: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeDefault: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeHTMLForm: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeHTTPBasic: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeHTTPDigest: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeMSN: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeNTLM: string;

/**
 * @since 2.0
 */
export var kSecAttrAuthenticationTypeRPA: string;

/**
 * @since 2.0
 */
export var kSecAttrCanDecrypt: string;

/**
 * @since 2.0
 */
export var kSecAttrCanDerive: string;

/**
 * @since 2.0
 */
export var kSecAttrCanEncrypt: string;

/**
 * @since 2.0
 */
export var kSecAttrCanSign: string;

/**
 * @since 2.0
 */
export var kSecAttrCanUnwrap: string;

/**
 * @since 2.0
 */
export var kSecAttrCanVerify: string;

/**
 * @since 2.0
 */
export var kSecAttrCanWrap: string;

/**
 * @since 2.0
 */
export var kSecAttrCertificateEncoding: string;

/**
 * @since 2.0
 */
export var kSecAttrCertificateType: string;

/**
 * @since 2.0
 */
export var kSecAttrComment: string;

/**
 * @since 2.0
 */
export var kSecAttrCreationDate: string;

/**
 * @since 2.0
 */
export var kSecAttrCreator: string;

/**
 * @since 2.0
 */
export var kSecAttrDescription: string;

/**
 * @since 2.0
 */
export var kSecAttrEffectiveKeySize: string;

/**
 * @since 2.0
 */
export var kSecAttrGeneric: string;

/**
 * @since 2.0
 */
export var kSecAttrIsExtractable: string;

/**
 * @since 2.0
 */
export var kSecAttrIsInvisible: string;

/**
 * @since 2.0
 */
export var kSecAttrIsNegative: string;

/**
 * @since 2.0
 */
export var kSecAttrIsPermanent: string;

/**
 * @since 2.0
 */
export var kSecAttrIsSensitive: string;

/**
 * @since 2.0
 */
export var kSecAttrIssuer: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyClass: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyClassPrivate: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyClassPublic: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyClassSymmetric: string;

/**
 * @since 2.0
 */
export var kSecAttrKeySizeInBits: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyType: string;

/**
 * @since 4.0
 */
export var kSecAttrKeyTypeEC: string;

/**
 * @since 10.0
 */
export var kSecAttrKeyTypeECSECPrimeRandom: string;

/**
 * @since 2.0
 */
export var kSecAttrKeyTypeRSA: string;

/**
 * @since 2.0
 */
export var kSecAttrLabel: string;

/**
 * @since 2.0
 */
export var kSecAttrModificationDate: string;

/**
 * @since 2.0
 */
export var kSecAttrPath: string;

/**
 * @since 11.0
 */
export var kSecAttrPersistantReference: string;

/**
 * @since 11.0
 */
export var kSecAttrPersistentReference: string;

/**
 * @since 2.0
 */
export var kSecAttrPort: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocol: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolAFP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolAppleTalk: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolDAAP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolEPPC: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolFTP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolFTPAccount: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolFTPProxy: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolFTPS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolHTTP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolHTTPProxy: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolHTTPS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolHTTPSProxy: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolIMAP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolIMAPS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolIPP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolIRC: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolIRCS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolLDAP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolLDAPS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolNNTP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolNNTPS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolPOP3: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolPOP3S: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolRTSP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolRTSPProxy: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolSMB: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolSMTP: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolSOCKS: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolSSH: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolTelnet: string;

/**
 * @since 2.0
 */
export var kSecAttrProtocolTelnetS: string;

/**
 * @since 2.0
 */
export var kSecAttrPublicKeyHash: string;

/**
 * @since 2.0
 */
export var kSecAttrSecurityDomain: string;

/**
 * @since 2.0
 */
export var kSecAttrSerialNumber: string;

/**
 * @since 2.0
 */
export var kSecAttrServer: string;

/**
 * @since 2.0
 */
export var kSecAttrService: string;

/**
 * @since 2.0
 */
export var kSecAttrSubject: string;

/**
 * @since 2.0
 */
export var kSecAttrSubjectKeyID: string;

/**
 * @since 9.0
 */
export var kSecAttrSyncViewHint: string;

/**
 * @since 7.0
 */
export var kSecAttrSynchronizable: string;

/**
 * @since 7.0
 */
export var kSecAttrSynchronizableAny: string;

/**
 * @since 9.0
 */
export var kSecAttrTokenID: string;

/**
 * @since 9.0
 */
export var kSecAttrTokenIDSecureEnclave: string;

/**
 * @since 2.0
 */
export var kSecAttrType: string;

/**
 * @since 2.0
 */
export var kSecClass: string;

/**
 * @since 2.0
 */
export var kSecClassCertificate: string;

/**
 * @since 2.0
 */
export var kSecClassGenericPassword: string;

/**
 * @since 2.0
 */
export var kSecClassIdentity: string;

/**
 * @since 2.0
 */
export var kSecClassInternetPassword: string;

/**
 * @since 2.0
 */
export var kSecClassKey: string;

/**
 * @since 2.0
 */
export var kSecImportExportPassphrase: string;

/**
 * @since 2.0
 */
export var kSecImportItemCertChain: string;

/**
 * @since 2.0
 */
export var kSecImportItemIdentity: string;

/**
 * @since 2.0
 */
export var kSecImportItemKeyID: string;

/**
 * @since 2.0
 */
export var kSecImportItemLabel: string;

/**
 * @since 2.0
 */
export var kSecImportItemTrust: string;

/**
 * @since 18.0
 */
export var kSecImportToMemoryOnly: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactor: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactorX963SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactorX963SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactorX963SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactorX963SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeCofactorX963SHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandard: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandardX963SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandardX963SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandardX963SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandardX963SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDHKeyExchangeStandardX963SHA512: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754SHA1: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754SHA224: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754SHA256: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754SHA384: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestRFC4754SHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureDigestX962SHA512: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageRFC4754SHA1: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageRFC4754SHA224: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageRFC4754SHA256: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageRFC4754SHA384: string;

/**
 * @since 17.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageRFC4754SHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageX962SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageX962SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageX962SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageX962SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECDSASignatureMessageX962SHA512: string;

/**
 * @since 10.0
 * @deprecated 17.0
 */
export var kSecKeyAlgorithmECDSASignatureRFC4754: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorVariableIVX963SHA224AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorVariableIVX963SHA256AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorVariableIVX963SHA384AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorVariableIVX963SHA512AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorX963SHA1AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorX963SHA224AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorX963SHA256AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorX963SHA384AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionCofactorX963SHA512AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardVariableIVX963SHA224AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardVariableIVX963SHA256AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardVariableIVX963SHA384AESGCM: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardVariableIVX963SHA512AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardX963SHA1AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardX963SHA224AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardX963SHA256AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardX963SHA384AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmECIESEncryptionStandardX963SHA512AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA1AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA224AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA256AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA384AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionOAEPSHA512AESGCM: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionPKCS1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSAEncryptionRaw: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15Raw: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPKCS1v15SHA512: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPSSSHA1: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPSSSHA224: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPSSSHA256: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPSSSHA384: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureDigestPSSSHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePKCS1v15SHA1: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePKCS1v15SHA224: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePKCS1v15SHA256: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePKCS1v15SHA384: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePKCS1v15SHA512: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePSSSHA1: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePSSSHA224: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePSSSHA256: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePSSSHA384: string;

/**
 * @since 11.0
 */
export var kSecKeyAlgorithmRSASignatureMessagePSSSHA512: string;

/**
 * @since 10.0
 */
export var kSecKeyAlgorithmRSASignatureRaw: string;

/**
 * @since 10.0
 */
export var kSecKeyKeyExchangeParameterRequestedSize: string;

/**
 * @since 10.0
 */
export var kSecKeyKeyExchangeParameterSharedInfo: string;

/**
 * @since 2.0
 */
export var kSecMatchCaseInsensitive: string;

/**
 * @since 2.0
 */
export var kSecMatchEmailAddressIfPresent: string;

/**
 * @since 18.0
 */
export var kSecMatchHostOrSubdomainOfHost: string;

/**
 * @since 2.0
 */
export var kSecMatchIssuers: string;

/**
 * @since 2.0
 */
export var kSecMatchItemList: string;

/**
 * @since 2.0
 */
export var kSecMatchLimit: string;

/**
 * @since 2.0
 */
export var kSecMatchLimitAll: string;

/**
 * @since 2.0
 */
export var kSecMatchLimitOne: string;

/**
 * @since 2.0
 */
export var kSecMatchPolicy: string;

/**
 * @since 2.0
 */
export var kSecMatchSearchList: string;

/**
 * @since 2.0
 */
export var kSecMatchSubjectContains: string;

/**
 * @since 2.0
 */
export var kSecMatchTrustedOnly: string;

/**
 * @since 2.0
 */
export var kSecMatchValidOnDate: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleCodeSigning: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleEAP: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleEAPClient: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleEAPServer: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleIDValidation: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleIPSecClient: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleIPSecServer: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleIPsec: string;

/**
 * @since 7.0
 */
export var kSecPolicyApplePassbookSigning: string;

/**
 * @since 9.0
 */
export var kSecPolicyApplePayIssuerEncryption: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleRevocation: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleSMIME: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleSSL: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleSSLClient: string;

/**
 * @since 18.4
 */
export var kSecPolicyAppleSSLServer: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleTimeStamping: string;

/**
 * @since 7.0
 */
export var kSecPolicyAppleX509Basic: string;

/**
 * @since 7.0
 */
export var kSecPolicyClient: string;

/**
 * @since 9.0
 */
export var kSecPolicyMacAppStoreReceipt: string;

/**
 * @since 7.0
 */
export var kSecPolicyName: string;

/**
 * @since 7.0
 */
export var kSecPolicyOid: string;

/**
 * @since 7.0
 */
export var kSecPolicyRevocationFlags: string;

/**
 * @since 7.0
 */
export var kSecPolicyTeamIdentifier: string;

/**
 * @since 2.0
 */
export var kSecPrivateKeyAttrs: string;

/**
 * @since 7.0
 */
export var kSecPropertyTypeError: string;

/**
 * @since 7.0
 */
export var kSecPropertyTypeTitle: string;

/**
 * @since 2.0
 */
export var kSecPublicKeyAttrs: string;

/**
 * @since 2.0
 */
export var kSecRandomDefault: interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export var kSecReturnAttributes: string;

/**
 * @since 2.0
 */
export var kSecReturnData: string;

/**
 * @since 2.0
 */
export var kSecReturnPersistentRef: string;

/**
 * @since 2.0
 */
export var kSecReturnRef: string;

export const kSecRevocationCRLMethod: number;

export const kSecRevocationNetworkAccessDisabled: number;

export const kSecRevocationOCSPMethod: number;

export const kSecRevocationPreferCRL: number;

export const kSecRevocationRequirePositiveResponse: number;

export const kSecRevocationUseAnyAvailableMethod: number;

/**
 * @since 8.0
 */
export var kSecSharedPassword: string;

/**
 * @since 9.0
 */
export var kSecTrustCertificateTransparency: string;

/**
 * @since 10.0
 * @deprecated 11.0
 */
export var kSecTrustCertificateTransparencyWhiteList: string;

/**
 * @since 7.0
 */
export var kSecTrustEvaluationDate: string;

/**
 * @since 7.0
 */
export var kSecTrustExtendedValidation: string;

/**
 * @since 7.0
 */
export var kSecTrustOrganizationName: string;

/**
 * @since 18.4
 */
export var kSecTrustQCStatements: string;

/**
 * @since 18.4
 */
export var kSecTrustQWACValidation: string;

/**
 * @since 7.0
 */
export var kSecTrustResultValue: string;

/**
 * @since 7.0
 */
export var kSecTrustRevocationChecked: string;

/**
 * @since 7.0
 */
export var kSecTrustRevocationValidUntilDate: string;

/**
 * @since 9.0
 */
export var kSecUseAuthenticationContext: string;

/**
 * @since 9.0
 */
export var kSecUseAuthenticationUI: string;

/**
 * @since 9.0
 * @deprecated 14.0
 */
export var kSecUseAuthenticationUIAllow: string;

/**
 * @since 9.0
 * @deprecated 14.0
 */
export var kSecUseAuthenticationUIFail: string;

/**
 * @since 9.0
 */
export var kSecUseAuthenticationUISkip: string;

/**
 * @since 13.0
 */
export var kSecUseDataProtectionKeychain: string;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var kSecUseItemList: string;

/**
 * @since 8.0
 * @deprecated 9.0
 */
export var kSecUseNoAuthenticationUI: string;

/**
 * @since 8.0
 * @deprecated 14.0
 */
export var kSecUseOperationPrompt: string;

/**
 * @since 2.0
 */
export var kSecValueData: string;

/**
 * @since 2.0
 */
export var kSecValuePersistentRef: string;

/**
 * @since 2.0
 */
export var kSecValueRef: string;

/**
 * @since 12.0
 */
export function sec_certificate_copy_ref(certificate: NSObject & OS_sec_certificate): interop.Unmanaged<any>;

/**
 * @since 12.0
 */
export function sec_certificate_create(certificate: any): NSObject & OS_sec_certificate | null;

/**
 * @since 13.0
 */
export function sec_identity_access_certificates(identity: NSObject & OS_sec_identity, handler: (p1: NSObject & OS_sec_certificate) => void): boolean;

/**
 * @since 12.0
 */
export function sec_identity_copy_certificates_ref(identity: NSObject & OS_sec_identity): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 12.0
 */
export function sec_identity_copy_ref(identity: NSObject & OS_sec_identity): interop.Unmanaged<any | null>;

/**
 * @since 12.0
 */
export function sec_identity_create(identity: any): NSObject & OS_sec_identity | null;

/**
 * @since 12.0
 */
export function sec_identity_create_with_certificates(identity: any, certificates: NSArray<any> | any[]): NSObject & OS_sec_identity | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_access_distinguished_names(metadata: NSObject & OS_sec_protocol_metadata, handler: (p1: NSObject & OS_dispatch_data) => void): boolean;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_access_ocsp_response(metadata: NSObject & OS_sec_protocol_metadata, handler: (p1: NSObject & OS_dispatch_data) => void): boolean;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_access_peer_certificate_chain(metadata: NSObject & OS_sec_protocol_metadata, handler: (p1: NSObject & OS_sec_certificate) => void): boolean;

/**
 * @since 13.0
 */
export function sec_protocol_metadata_access_pre_shared_keys(metadata: NSObject & OS_sec_protocol_metadata, handler: (p1: NSObject & OS_dispatch_data, p2: NSObject & OS_dispatch_data) => void): boolean;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_access_supported_signature_algorithms(metadata: NSObject & OS_sec_protocol_metadata, handler: (p1: number) => void): boolean;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_challenge_parameters_are_equal(metadataA: NSObject & OS_sec_protocol_metadata, metadataB: NSObject & OS_sec_protocol_metadata): boolean;

/**
 * @since 18.5
 */
export function sec_protocol_metadata_copy_negotiated_protocol(metadata: NSObject & OS_sec_protocol_metadata): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_copy_peer_public_key(metadata: NSObject & OS_sec_protocol_metadata): NSObject & OS_dispatch_data | null;

/**
 * @since 18.5
 */
export function sec_protocol_metadata_copy_server_name(metadata: NSObject & OS_sec_protocol_metadata): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_create_secret(metadata: NSObject & OS_sec_protocol_metadata, label_len: number, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exporter_length: number): NSObject & OS_dispatch_data | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_create_secret_with_context(metadata: NSObject & OS_sec_protocol_metadata, label_len: number, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, context_len: number, context: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exporter_length: number): NSObject & OS_dispatch_data | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_get_early_data_accepted(metadata: NSObject & OS_sec_protocol_metadata): boolean;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_metadata_get_negotiated_ciphersuite(metadata: NSObject & OS_sec_protocol_metadata): number;

/**
 * @since 12.0
 * @deprecated 18.5
 */
export function sec_protocol_metadata_get_negotiated_protocol(metadata: NSObject & OS_sec_protocol_metadata): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_metadata_get_negotiated_protocol_version(metadata: NSObject & OS_sec_protocol_metadata): SSLProtocol;

/**
 * @since 13.0
 */
export function sec_protocol_metadata_get_negotiated_tls_ciphersuite(metadata: NSObject & OS_sec_protocol_metadata): tls_ciphersuite_t;

/**
 * @since 13.0
 */
export function sec_protocol_metadata_get_negotiated_tls_protocol_version(metadata: NSObject & OS_sec_protocol_metadata): tls_protocol_version_t;

/**
 * @since 12.0
 * @deprecated 18.5
 */
export function sec_protocol_metadata_get_server_name(metadata: NSObject & OS_sec_protocol_metadata): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 12.0
 */
export function sec_protocol_metadata_peers_are_equal(metadataA: NSObject & OS_sec_protocol_metadata, metadataB: NSObject & OS_sec_protocol_metadata): boolean;

/**
 * @since 12.0
 */
export function sec_protocol_options_add_pre_shared_key(options: NSObject & OS_sec_protocol_options, psk: NSObject & OS_dispatch_data, psk_identity: NSObject & OS_dispatch_data): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_add_tls_application_protocol(options: NSObject & OS_sec_protocol_options, application_protocol: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_options_add_tls_ciphersuite(options: NSObject & OS_sec_protocol_options, ciphersuite: number): void;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_options_add_tls_ciphersuite_group(options: NSObject & OS_sec_protocol_options, group: SSLCiphersuiteGroup): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_append_tls_ciphersuite(options: NSObject & OS_sec_protocol_options, ciphersuite: tls_ciphersuite_t): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_append_tls_ciphersuite_group(options: NSObject & OS_sec_protocol_options, group: tls_ciphersuite_group_t): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_are_equal(optionsA: NSObject & OS_sec_protocol_options, optionsB: NSObject & OS_sec_protocol_options): boolean;

/**
 * @since 13.0
 */
export function sec_protocol_options_get_default_max_dtls_protocol_version(): tls_protocol_version_t;

/**
 * @since 13.0
 */
export function sec_protocol_options_get_default_max_tls_protocol_version(): tls_protocol_version_t;

/**
 * @since 13.0
 */
export function sec_protocol_options_get_default_min_dtls_protocol_version(): tls_protocol_version_t;

/**
 * @since 13.0
 */
export function sec_protocol_options_get_default_min_tls_protocol_version(): tls_protocol_version_t;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_challenge_block(options: NSObject & OS_sec_protocol_options, challenge_block: (p1: NSObject & OS_sec_protocol_metadata, p2: (p1: NSObject & OS_sec_identity | null) => void) => void, challenge_queue: NSObject & OS_dispatch_queue): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_key_update_block(options: NSObject & OS_sec_protocol_options, key_update_block: (p1: NSObject & OS_sec_protocol_metadata, p2: () => void) => void, key_update_queue: NSObject & OS_dispatch_queue): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_local_identity(options: NSObject & OS_sec_protocol_options, identity: NSObject & OS_sec_identity): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_set_max_tls_protocol_version(options: NSObject & OS_sec_protocol_options, version: tls_protocol_version_t): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_set_min_tls_protocol_version(options: NSObject & OS_sec_protocol_options, version: tls_protocol_version_t): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_peer_authentication_required(options: NSObject & OS_sec_protocol_options, peer_authentication_required: boolean): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_set_pre_shared_key_selection_block(options: NSObject & OS_sec_protocol_options, psk_selection_block: (p1: NSObject & OS_sec_protocol_metadata, p2: NSObject & OS_dispatch_data | null, p3: (p1: NSObject & OS_dispatch_data | null) => void) => void, psk_selection_queue: NSObject & OS_dispatch_queue): void;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_options_set_tls_diffie_hellman_parameters(options: NSObject & OS_sec_protocol_options, params: NSObject & OS_dispatch_data): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_false_start_enabled(options: NSObject & OS_sec_protocol_options, false_start_enabled: boolean): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_is_fallback_attempt(options: NSObject & OS_sec_protocol_options, is_fallback_attempt: boolean): void;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_options_set_tls_max_version(options: NSObject & OS_sec_protocol_options, version: SSLProtocol): void;

/**
 * @since 12.0
 * @deprecated 13.0
 */
export function sec_protocol_options_set_tls_min_version(options: NSObject & OS_sec_protocol_options, version: SSLProtocol): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_ocsp_enabled(options: NSObject & OS_sec_protocol_options, ocsp_enabled: boolean): void;

/**
 * @since 13.0
 */
export function sec_protocol_options_set_tls_pre_shared_key_identity_hint(options: NSObject & OS_sec_protocol_options, psk_identity_hint: NSObject & OS_dispatch_data): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_renegotiation_enabled(options: NSObject & OS_sec_protocol_options, renegotiation_enabled: boolean): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_resumption_enabled(options: NSObject & OS_sec_protocol_options, resumption_enabled: boolean): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_sct_enabled(options: NSObject & OS_sec_protocol_options, sct_enabled: boolean): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_server_name(options: NSObject & OS_sec_protocol_options, server_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_tls_tickets_enabled(options: NSObject & OS_sec_protocol_options, tickets_enabled: boolean): void;

/**
 * @since 12.0
 */
export function sec_protocol_options_set_verify_block(options: NSObject & OS_sec_protocol_options, verify_block: (p1: NSObject & OS_sec_protocol_metadata, p2: NSObject & OS_sec_trust, p3: (p1: boolean) => void) => void, verify_block_queue: NSObject & OS_dispatch_queue): void;

export function sec_release(obj: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function sec_retain(obj: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 12.0
 */
export function sec_trust_copy_ref(trust: NSObject & OS_sec_trust): interop.Unmanaged<any>;

/**
 * @since 12.0
 */
export function sec_trust_create(trust: any): NSObject & OS_sec_trust | null;

export const enum tls_ciphersuite_group_t {

	tls_ciphersuite_group_default = 0,

	tls_ciphersuite_group_compatibility = 1,

	tls_ciphersuite_group_legacy = 2,

	tls_ciphersuite_group_ats = 3,

	tls_ciphersuite_group_ats_compatibility = 4,

	tls_ciphersuite_group_ats_fcp_v2_1 = 5
}

export const enum tls_ciphersuite_t {

	RSA_WITH_3DES_EDE_CBC_SHA = 10,

	RSA_WITH_AES_128_CBC_SHA = 47,

	RSA_WITH_AES_256_CBC_SHA = 53,

	RSA_WITH_AES_128_GCM_SHA256 = 156,

	RSA_WITH_AES_256_GCM_SHA384 = 157,

	RSA_WITH_AES_128_CBC_SHA256 = 60,

	RSA_WITH_AES_256_CBC_SHA256 = 61,

	ECDHE_ECDSA_WITH_3DES_EDE_CBC_SHA = 49160,

	ECDHE_ECDSA_WITH_AES_128_CBC_SHA = 49161,

	ECDHE_ECDSA_WITH_AES_256_CBC_SHA = 49162,

	ECDHE_RSA_WITH_3DES_EDE_CBC_SHA = 49170,

	ECDHE_RSA_WITH_AES_128_CBC_SHA = 49171,

	ECDHE_RSA_WITH_AES_256_CBC_SHA = 49172,

	ECDHE_ECDSA_WITH_AES_128_CBC_SHA256 = 49187,

	ECDHE_ECDSA_WITH_AES_256_CBC_SHA384 = 49188,

	ECDHE_RSA_WITH_AES_128_CBC_SHA256 = 49191,

	ECDHE_RSA_WITH_AES_256_CBC_SHA384 = 49192,

	ECDHE_ECDSA_WITH_AES_128_GCM_SHA256 = 49195,

	ECDHE_ECDSA_WITH_AES_256_GCM_SHA384 = 49196,

	ECDHE_RSA_WITH_AES_128_GCM_SHA256 = 49199,

	ECDHE_RSA_WITH_AES_256_GCM_SHA384 = 49200,

	ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256 = 52392,

	ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256 = 52393,

	AES_128_GCM_SHA256 = 4865,

	AES_256_GCM_SHA384 = 4866,

	CHACHA20_POLY1305_SHA256 = 4867
}

export const enum tls_protocol_version_t {

	TLSv10 = 769,

	TLSv11 = 770,

	TLSv12 = 771,

	TLSv13 = 772,

	DTLSv10 = 65279,

	DTLSv12 = 65277
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Security": typeof import("ns:native/ios/Security");
	}
}

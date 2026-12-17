/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/dnssd" {
import type * as interop from "ns:interop";
import { sockaddr } from "ns:native/ios/Darwin";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSObject } from "ns:native/ios/ObjectiveC";

export interface CompileTimeAssertionChecks_DNS_SD {
	assert0: interop.Reference<number>;
}
export var CompileTimeAssertionChecks_DNS_SD: interop.StructType<CompileTimeAssertionChecks_DNS_SD>;

/**
 * @since 15.0
 */
export const enum DNSServiceAAAAPolicy {

	kDNSServiceAAAAPolicyNone = 0,

	kDNSServiceAAAAPolicyFallback = 1
}

export function DNSServiceAddRecord(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, RecordRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, rrtype: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ttl: number): number;

/**
 * @since 16.0
 */
export function DNSServiceAttributeCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.0
 */
export function DNSServiceAttributeDeallocate(attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 16.0
 */
export function DNSServiceAttributeSetAAAAPolicy(attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, policy: DNSServiceAAAAPolicy): number;

/**
 * @since 18.0
 */
export function DNSServiceAttributeSetHostKeyHash(attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, hostkeyhash: number): number;

/**
 * @since 16.0
 */
export function DNSServiceAttributeSetTimestamp(attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, timestamp: number): number;

export function DNSServiceBrowse(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null, p7: interop.Pointer | interop.Reference<any> | null, p8: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceConstructFullName(fullName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, service: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceCreateConnection(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceEnumerateDomains(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceGetAddrInfo(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, protocol: number, hostname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<sockaddr> | null, p7: number, p8: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceGetProperty(property: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, result: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceNATPortMappingCreate(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, protocol: number, internalPort: number, externalPort: number, ttl: number, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceProcessResult(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceQueryRecord(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rrtype: number, rrclass: number, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: number, p7: number, p8: number, p9: interop.Pointer | interop.Reference<any> | null, p10: number, p11: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function DNSServiceQueryRecordWithAttribute(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, ifindex: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, rrtype: number, rrclass: number, attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: number, p7: number, p8: number, p9: interop.Pointer | interop.Reference<any> | null, p10: number, p11: interop.Pointer | interop.Reference<any> | null) => void> | null, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceReconfirmRecord(flags: number, interfaceIndex: number, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rrtype: number, rrclass: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceRefDeallocate(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function DNSServiceRefSockFD(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceRegister(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, port: number, txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null, p7: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceRegisterRecord(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, RecordRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rrtype: number, rrclass: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ttl: number, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function DNSServiceRegisterRecordWithAttribute(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recordRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, rrtype: number, rrclass: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ttl: number, attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null) => void> | null, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function DNSServiceRegisterWithAttribute(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, portInNetworkByteOrder: number, txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null, p7: interop.Pointer | interop.Reference<any> | null) => void> | null, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceRemoveRecord(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, RecordRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function DNSServiceResolve(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, interfaceIndex: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: number, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null, p7: number, p8: number, p9: interop.Pointer | interop.Reference<any> | null, p10: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function DNSServiceSendQueuedRequests(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceSetDispatchQueue(service: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, queue: NSObject & OS_dispatch_queue): number;

export function DNSServiceSleepKeepalive(sdRef: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number, fd: number, timeout: number, callBack: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function DNSServiceUpdateRecord(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recordRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ttl: number): number;

/**
 * @since 16.0
 */
export function DNSServiceUpdateRecordWithAttribute(sdRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recordRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, rdlen: number, rdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ttl: number, attr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function PeerConnectionRelease(flags: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, regtype: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function TXTRecordContainsKey(txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function TXTRecordGetCount(txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function TXTRecordGetItemAtIndex(txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, itemIndex: number, keyBufLen: number, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, valueLen: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function TXTRecordGetValuePtr(txtLen: number, txtRecord: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, valueLen: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.0
 */
export var kDNSServiceAttributeAAAAFallback: void;

export const kDNSServiceClass_IN: number;

export const kDNSServiceErr_AWDLTimeout: number;

export const kDNSServiceErr_AlreadyRegistered: number;

export const kDNSServiceErr_BadFlags: number;

export const kDNSServiceErr_BadInterfaceIndex: number;

export const kDNSServiceErr_BadKey: number;

export const kDNSServiceErr_BadParam: number;

export const kDNSServiceErr_BadReference: number;

export const kDNSServiceErr_BadSig: number;

export const kDNSServiceErr_BadState: number;

export const kDNSServiceErr_BadTime: number;

export const kDNSServiceErr_DefunctConnection: number;

export const kDNSServiceErr_DoubleNAT: number;

export const kDNSServiceErr_Firewall: number;

export const kDNSServiceErr_Incompatible: number;

export const kDNSServiceErr_Invalid: number;

export const kDNSServiceErr_NATPortMappingDisabled: number;

export const kDNSServiceErr_NATPortMappingUnsupported: number;

export const kDNSServiceErr_NATTraversal: number;

export const kDNSServiceErr_NameConflict: number;

export const kDNSServiceErr_NoAuth: number;

export const kDNSServiceErr_NoError: number;

export const kDNSServiceErr_NoMemory: number;

export const kDNSServiceErr_NoRouter: number;

export const kDNSServiceErr_NoSuchKey: number;

export const kDNSServiceErr_NoSuchName: number;

export const kDNSServiceErr_NoSuchRecord: number;

export const kDNSServiceErr_NotInitialized: number;

export const kDNSServiceErr_NotPermitted: number;

export const kDNSServiceErr_PolicyDenied: number;

export const kDNSServiceErr_PollingMode: number;

export const kDNSServiceErr_Refused: number;

export const kDNSServiceErr_ServiceNotRunning: number;

export const kDNSServiceErr_StaleData: number;

export const kDNSServiceErr_Timeout: number;

export const kDNSServiceErr_Transient: number;

export const kDNSServiceErr_Unknown: number;

export const kDNSServiceErr_Unsupported: number;

export const kDNSServiceFlagAnsweredFromCache: number;

export const kDNSServiceFlagsAdd: number;

export const kDNSServiceFlagsAllowExpiredAnswers: number;

export const kDNSServiceFlagsAllowRemoteQuery: number;

export const kDNSServiceFlagsAutoTrigger: number;

export const kDNSServiceFlagsBackgroundTrafficClass: number;

export const kDNSServiceFlagsBogus: number;

export const kDNSServiceFlagsBrowseDomains: number;

export const kDNSServiceFlagsDefault: number;

export const kDNSServiceFlagsEnableDNSSEC: number;

export const kDNSServiceFlagsExpiredAnswer: number;

export const kDNSServiceFlagsForce: number;

export const kDNSServiceFlagsForceMulticast: number;

export const kDNSServiceFlagsIncludeAWDL: number;

export const kDNSServiceFlagsIncludeP2P: number;

export const kDNSServiceFlagsIndeterminate: number;

export const kDNSServiceFlagsInsecure: number;

export const kDNSServiceFlagsKnownUnique: number;

export const kDNSServiceFlagsLongLivedQuery: number;

export const kDNSServiceFlagsMoreComing: number;

export const kDNSServiceFlagsNoAutoRename: number;

export const kDNSServiceFlagsPrivateFive: number;

export const kDNSServiceFlagsPrivateFour: number;

export const kDNSServiceFlagsPrivateOne: number;

export const kDNSServiceFlagsPrivateThree: number;

export const kDNSServiceFlagsPrivateTwo: number;

export const kDNSServiceFlagsQueueRequest: number;

export const kDNSServiceFlagsRegistrationDomains: number;

export const kDNSServiceFlagsReturnIntermediates: number;

export const kDNSServiceFlagsSecure: number;

export const kDNSServiceFlagsShareConnection: number;

export const kDNSServiceFlagsShared: number;

export const kDNSServiceFlagsSuppressUnusable: number;

export const kDNSServiceFlagsThresholdFinder: number;

export const kDNSServiceFlagsThresholdOne: number;

export const kDNSServiceFlagsThresholdReached: number;

export const kDNSServiceFlagsTimeout: number;

export const kDNSServiceFlagsUnicastResponse: number;

export const kDNSServiceFlagsUnique: number;

export const kDNSServiceFlagsValidate: number;

export const kDNSServiceFlagsValidateOptional: number;

export const kDNSServiceFlagsWakeOnResolve: number;

export const kDNSServiceFlagsWakeOnlyService: number;

export const kDNSServiceProtocol_IPv4: number;

export const kDNSServiceProtocol_IPv6: number;

export const kDNSServiceProtocol_TCP: number;

export const kDNSServiceProtocol_UDP: number;

export const kDNSServiceType_A: number;

export const kDNSServiceType_A6: number;

export const kDNSServiceType_AAAA: number;

export const kDNSServiceType_AFSDB: number;

export const kDNSServiceType_ANY: number;

export const kDNSServiceType_APL: number;

export const kDNSServiceType_ATMA: number;

export const kDNSServiceType_AXFR: number;

export const kDNSServiceType_CERT: number;

export const kDNSServiceType_CNAME: number;

export const kDNSServiceType_DHCID: number;

export const kDNSServiceType_DNAME: number;

export const kDNSServiceType_DNSKEY: number;

export const kDNSServiceType_DS: number;

export const kDNSServiceType_EID: number;

export const kDNSServiceType_GID: number;

export const kDNSServiceType_GPOS: number;

export const kDNSServiceType_HINFO: number;

export const kDNSServiceType_HIP: number;

export const kDNSServiceType_HTTPS: number;

export const kDNSServiceType_IPSECKEY: number;

export const kDNSServiceType_ISDN: number;

export const kDNSServiceType_IXFR: number;

export const kDNSServiceType_KEY: number;

export const kDNSServiceType_KX: number;

export const kDNSServiceType_LOC: number;

export const kDNSServiceType_MAILA: number;

export const kDNSServiceType_MAILB: number;

export const kDNSServiceType_MB: number;

export const kDNSServiceType_MD: number;

export const kDNSServiceType_MF: number;

export const kDNSServiceType_MG: number;

export const kDNSServiceType_MINFO: number;

export const kDNSServiceType_MR: number;

export const kDNSServiceType_MX: number;

export const kDNSServiceType_NAPTR: number;

export const kDNSServiceType_NIMLOC: number;

export const kDNSServiceType_NS: number;

export const kDNSServiceType_NSAP: number;

export const kDNSServiceType_NSAP_PTR: number;

export const kDNSServiceType_NSEC: number;

export const kDNSServiceType_NSEC3: number;

export const kDNSServiceType_NSEC3PARAM: number;

export const kDNSServiceType_NULL: number;

export const kDNSServiceType_NXT: number;

export const kDNSServiceType_OPT: number;

export const kDNSServiceType_PTR: number;

export const kDNSServiceType_PX: number;

export const kDNSServiceType_RP: number;

export const kDNSServiceType_RRSIG: number;

export const kDNSServiceType_RT: number;

export const kDNSServiceType_SIG: number;

export const kDNSServiceType_SINK: number;

export const kDNSServiceType_SOA: number;

export const kDNSServiceType_SPF: number;

export const kDNSServiceType_SRV: number;

export const kDNSServiceType_SSHFP: number;

export const kDNSServiceType_SVCB: number;

export const kDNSServiceType_TKEY: number;

export const kDNSServiceType_TSIG: number;

export const kDNSServiceType_TXT: number;

export const kDNSServiceType_UID: number;

export const kDNSServiceType_UINFO: number;

export const kDNSServiceType_UNSPEC: number;

export const kDNSServiceType_WKS: number;

export const kDNSServiceType_X25: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/dnssd": typeof import("ns:native/ios/dnssd");
	}
}

/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SystemConfiguration" {
import type * as interop from "ns:interop";
import { sockaddr } from "ns:native/ios/Darwin";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSDictionary, NSError } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreFoundation";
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
 * @since 4.1
 * @deprecated 100000
 */
export function CNCopyCurrentNetworkInfo(interfaceName: string): NSDictionary<any, any> | null;

/**
 * @since 4.1
 */
export function CNCopySupportedInterfaces(): NSArray<any> | null;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export function CNMarkPortalOffline(interfaceName: string): boolean;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export function CNMarkPortalOnline(interfaceName: string): boolean;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export function CNSetSupportedSSIDs(ssidArray: NSArray<any> | any[]): boolean;

/**
 * @since 2.0
 */
export function SCCopyLastError(): NSError;

export interface SCDynamicStoreContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var SCDynamicStoreContext: interop.StructType<SCDynamicStoreContext>;

/**
 * @since 2.0
 */
export function SCError(): number;

/**
 * @since 2.0
 */
export function SCErrorString(status: number): interop.Pointer | interop.Reference<any> | null;

export interface SCNetworkConnectionContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var SCNetworkConnectionContext: interop.StructType<SCNetworkConnectionContext>;

export const enum SCNetworkConnectionPPPStatus {

	kSCNetworkConnectionPPPDisconnected = 0,

	kSCNetworkConnectionPPPInitializing = 1,

	kSCNetworkConnectionPPPConnectingLink = 2,

	kSCNetworkConnectionPPPDialOnTraffic = 3,

	kSCNetworkConnectionPPPNegotiatingLink = 4,

	kSCNetworkConnectionPPPAuthenticating = 5,

	kSCNetworkConnectionPPPWaitingForCallBack = 6,

	kSCNetworkConnectionPPPNegotiatingNetwork = 7,

	kSCNetworkConnectionPPPConnected = 8,

	kSCNetworkConnectionPPPTerminating = 9,

	kSCNetworkConnectionPPPDisconnectingLink = 10,

	kSCNetworkConnectionPPPHoldingLinkOff = 11,

	kSCNetworkConnectionPPPSuspended = 12,

	kSCNetworkConnectionPPPWaitingForRedial = 13
}

export const enum SCNetworkConnectionStatus {

	kSCNetworkConnectionInvalid = -1,

	kSCNetworkConnectionDisconnected = 0,

	kSCNetworkConnectionConnecting = 1,

	kSCNetworkConnectionConnected = 2,

	kSCNetworkConnectionDisconnecting = 3
}

export interface SCNetworkReachabilityContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var SCNetworkReachabilityContext: interop.StructType<SCNetworkReachabilityContext>;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityCreateWithAddress(allocator: any | null, address: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView): any | null;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityCreateWithAddressPair(allocator: any | null, localAddress: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, remoteAddress: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityCreateWithName(allocator: any | null, nodename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

export const enum SCNetworkReachabilityFlags {

	kSCNetworkReachabilityFlagsTransientConnection = 1,

	kSCNetworkReachabilityFlagsReachable = 2,

	kSCNetworkReachabilityFlagsConnectionRequired = 4,

	kSCNetworkReachabilityFlagsConnectionOnTraffic = 8,

	kSCNetworkReachabilityFlagsInterventionRequired = 16,

	kSCNetworkReachabilityFlagsConnectionOnDemand = 32,

	kSCNetworkReachabilityFlagsIsLocalAddress = 65536,

	kSCNetworkReachabilityFlagsIsDirect = 131072,

	kSCNetworkReachabilityFlagsIsWWAN = 262144,

	kSCNetworkReachabilityFlagsConnectionAutomatic = 8
}

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityGetFlags(target: any, flags: interop.Pointer | interop.Reference<SCNetworkReachabilityFlags> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityGetTypeID(): number;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityScheduleWithRunLoop(target: any, runLoop: any, runLoopMode: string): boolean;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilitySetCallback(target: any, callout: interop.FunctionReference<(p1: any, p2: SCNetworkReachabilityFlags, p3: interop.Pointer | interop.Reference<any> | null) => void> | null, context: interop.Pointer | interop.Reference<SCNetworkReachabilityContext> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilitySetDispatchQueue(target: any, queue: NSObject & OS_dispatch_queue | null): boolean;

/**
 * @since 2.0
 * @deprecated 17.4
 */
export function SCNetworkReachabilityUnscheduleFromRunLoop(target: any, runLoop: any, runLoopMode: string): boolean;

export interface SCPreferencesContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var SCPreferencesContext: interop.StructType<SCPreferencesContext>;

export const enum SCPreferencesNotification {

	kSCPreferencesNotificationCommit = 1,

	kSCPreferencesNotificationApply = 2
}

/**
 * @since 2.0
 */
export var kCFErrorDomainSystemConfiguration: string;

/**
 * @since 4.1
 */
export var kCNNetworkInfoKeyBSSID: string;

/**
 * @since 4.1
 */
export var kCNNetworkInfoKeySSID: string;

/**
 * @since 4.1
 */
export var kCNNetworkInfoKeySSIDData: string;

export const kSCBondStatusLinkInvalid: number;

export const kSCBondStatusNoPartner: number;

export const kSCBondStatusNotInActiveGroup: number;

export const kSCBondStatusOK: number;

export const kSCBondStatusUnknown: number;

export const kSCNetworkFlagsConnectionAutomatic: number;

export const kSCNetworkFlagsConnectionRequired: number;

export const kSCNetworkFlagsInterventionRequired: number;

export const kSCNetworkFlagsIsDirect: number;

export const kSCNetworkFlagsIsLocalAddress: number;

export const kSCNetworkFlagsReachable: number;

export const kSCNetworkFlagsTransientConnection: number;

export const kSCStatusAccessError: number;

export const kSCStatusFailed: number;

export const kSCStatusInvalidArgument: number;

export const kSCStatusKeyExists: number;

export const kSCStatusLocked: number;

export const kSCStatusMaxLink: number;

export const kSCStatusNeedLock: number;

export const kSCStatusNoConfigFile: number;

export const kSCStatusNoKey: number;

export const kSCStatusNoLink: number;

export const kSCStatusNoPrefsSession: number;

export const kSCStatusNoStoreServer: number;

export const kSCStatusNoStoreSession: number;

export const kSCStatusNotifierActive: number;

export const kSCStatusOK: number;

export const kSCStatusPrefsBusy: number;

export const kSCStatusReachabilityUnknown: number;

export const kSCStatusStale: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SystemConfiguration": typeof import("ns:native/ios/SystemConfiguration");
	}
}

/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CFNetwork" {
import type * as interop from "ns:interop";
import { CFStreamClientContext, CFStreamError } from "ns:native/ios/CoreFoundation";
import { NSArray, NSData, NSDictionary, NSError, NSInputStream, NSOutputStream, NSURL } from "ns:native/ios/Foundation";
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
 * @since 2.0
 * @deprecated 9.0
 */
export function CFFTPCreateParsedResourceListing(alloc: any | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferLength: number, parsed: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationAppliesToRequest(auth: any, request: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationCopyDomains(auth: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationCopyMethod(auth: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationCopyRealm(auth: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationCreateFromResponse(alloc: any | null, response: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationGetTypeID(): number;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationIsValid(auth: any, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationRequiresAccountDomain(auth: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationRequiresOrderedRequests(auth: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPAuthenticationRequiresUserNameAndPassword(auth: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageAddAuthentication(request: any, authenticationFailureResponse: any | null, username: string, password: string, authenticationScheme: string | null, forProxy: boolean): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageAppendBytes(message: any, newBytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, numBytes: number): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageApplyCredentialDictionary(request: any, auth: any, dict: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageApplyCredentials(request: any, auth: any, username: string | null, password: string | null, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyAllHeaderFields(message: any): interop.Unmanaged<NSDictionary<any, any> | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyBody(message: any): interop.Unmanaged<NSData | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyHeaderFieldValue(message: any, headerField: string): interop.Unmanaged<string | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyRequestMethod(request: any): interop.Unmanaged<string | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyRequestURL(request: any): interop.Unmanaged<NSURL | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyResponseStatusLine(response: any): interop.Unmanaged<string | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopySerializedMessage(message: any): interop.Unmanaged<NSData | null>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCopyVersion(message: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCreateCopy(alloc: any | null, message: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCreateEmpty(alloc: any | null, isRequest: boolean): interop.Unmanaged<any>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCreateRequest(alloc: any | null, requestMethod: string, url: NSURL, httpVersion: string): interop.Unmanaged<any>;

/**
 * @since 2.0
 */
export function CFHTTPMessageCreateResponse(alloc: any | null, statusCode: number, statusDescription: string | null, httpVersion: string): interop.Unmanaged<any>;

/**
 * @since 2.0
 */
export function CFHTTPMessageGetResponseStatusCode(response: any): number;

/**
 * @since 2.0
 */
export function CFHTTPMessageGetTypeID(): number;

/**
 * @since 2.0
 */
export function CFHTTPMessageIsHeaderComplete(message: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageIsRequest(message: any): boolean;

/**
 * @since 2.0
 */
export function CFHTTPMessageSetBody(message: any, bodyData: NSData): void;

/**
 * @since 2.0
 */
export function CFHTTPMessageSetHeaderFieldValue(message: any, headerField: string, value: string | null): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostCancelInfoResolution(theHost: any, info: CFHostInfoType): void;

export interface CFHostClientContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var CFHostClientContext: interop.StructType<CFHostClientContext>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostCreateCopy(alloc: any | null, host: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostCreateWithAddress(allocator: any | null, addr: NSData): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostCreateWithName(allocator: any | null, hostname: string): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostGetAddressing(theHost: any, hasBeenResolved: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostGetNames(theHost: any, hasBeenResolved: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostGetReachability(theHost: any, hasBeenResolved: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): interop.Unmanaged<NSData | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostGetTypeID(): number;

export const enum CFHostInfoType {

	kCFHostAddresses = 0,

	kCFHostNames = 1,

	kCFHostReachability = 2
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostScheduleWithRunLoop(theHost: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostSetClient(theHost: any, clientCB: interop.FunctionReference<(p1: any, p2: CFHostInfoType, p3: interop.Pointer | interop.Reference<CFStreamError> | null, p4: interop.Pointer | interop.Reference<any> | null) => void> | null, clientContext: interop.Pointer | interop.Reference<CFHostClientContext> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostStartInfoResolution(theHost: any, info: CFHostInfoType, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFHostUnscheduleFromRunLoop(theHost: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CFNetDiagnosticCopyNetworkStatusPassively(details: any, description: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CFNetDiagnosticCreateWithStreams(alloc: any | null, readStream: NSInputStream | null, writeStream: NSOutputStream | null): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CFNetDiagnosticCreateWithURL(alloc: any, url: NSURL): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CFNetDiagnosticDiagnoseProblemInteractively(details: any): number;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CFNetDiagnosticSetName(details: any, name: string): void;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export const enum CFNetDiagnosticStatusValues {

	kCFNetDiagnosticNoErr = 0,

	kCFNetDiagnosticErr = -66560,

	kCFNetDiagnosticConnectionUp = -66559,

	kCFNetDiagnosticConnectionIndeterminate = -66558,

	kCFNetDiagnosticConnectionDown = -66557
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserCreate(alloc: any | null, clientCB: interop.FunctionReference<(p1: any, p2: number, p3: any | null, p4: interop.Pointer | interop.Reference<CFStreamError> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, clientContext: interop.Pointer | interop.Reference<CFNetServiceClientContext> | ArrayBufferLike | ArrayBufferView): interop.Unmanaged<any>;

export const enum CFNetServiceBrowserFlags {

	kCFNetServiceFlagMoreComing = 1,

	kCFNetServiceFlagIsDomain = 2,

	kCFNetServiceFlagIsDefault = 4,

	kCFNetServiceFlagIsRegistrationDomain = 4,

	kCFNetServiceFlagRemove = 8
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserGetTypeID(): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserInvalidate(browser: any): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserScheduleWithRunLoop(browser: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserSearchForDomains(browser: any, registrationDomains: boolean, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserSearchForServices(browser: any, domain: string, serviceType: string, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserStopSearch(browser: any, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceBrowserUnscheduleFromRunLoop(browser: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceCancel(theService: any): void;

export interface CFNetServiceClientContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string> | null;
}
export var CFNetServiceClientContext: interop.StructType<CFNetServiceClientContext>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceCreate(alloc: any | null, domain: string, serviceType: string, name: string, port: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceCreateCopy(alloc: any | null, service: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceCreateDictionaryWithTXTData(alloc: any | null, txtRecord: NSData): interop.Unmanaged<NSDictionary<any, any> | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceCreateTXTDataWithDictionary(alloc: any | null, keyValuePairs: NSDictionary<any, any>): interop.Unmanaged<NSData | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetAddressing(theService: any): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetDomain(theService: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetName(theService: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetPortNumber(theService: any): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetTXTData(theService: any): interop.Unmanaged<NSData | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetTargetHost(theService: any): interop.Unmanaged<string | null>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetType(theService: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceGetTypeID(): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorCreate(alloc: any | null, theService: any, clientCB: interop.FunctionReference<(p1: any, p2: any | null, p3: CFNetServiceMonitorType, p4: NSData | null, p5: interop.Pointer | interop.Reference<CFStreamError> | null, p6: interop.Pointer | interop.Reference<any> | null) => void>, clientContext: interop.Pointer | interop.Reference<CFNetServiceClientContext> | ArrayBufferLike | ArrayBufferView): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorGetTypeID(): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorInvalidate(monitor: any): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorScheduleWithRunLoop(monitor: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorStart(monitor: any, recordType: CFNetServiceMonitorType, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorStop(monitor: any, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum CFNetServiceMonitorType {

	kCFNetServiceMonitorTXT = 1
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceMonitorUnscheduleFromRunLoop(monitor: any, runLoop: any, runLoopMode: string): void;

export const enum CFNetServiceRegisterFlags {

	kCFNetServiceFlagNoAutoRename = 1
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceRegisterWithOptions(theService: any, options: number, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceResolveWithTimeout(theService: any, timeout: number, error: interop.Pointer | interop.Reference<CFStreamError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceScheduleWithRunLoop(theService: any, runLoop: any, runLoopMode: string): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceSetClient(theService: any, clientCB: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<CFStreamError> | null, p3: interop.Pointer | interop.Reference<any> | null) => void> | null, clientContext: interop.Pointer | interop.Reference<CFNetServiceClientContext> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceSetTXTData(theService: any, txtRecord: NSData): boolean;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFNetServiceUnscheduleFromRunLoop(theService: any, runLoop: any, runLoopMode: string): void;

export const enum CFNetServicesError {

	kCFNetServicesErrorUnknown = -72000,

	kCFNetServicesErrorCollision = -72001,

	kCFNetServicesErrorNotFound = -72002,

	kCFNetServicesErrorInProgress = -72003,

	kCFNetServicesErrorBadArgument = -72004,

	kCFNetServicesErrorCancel = -72005,

	kCFNetServicesErrorInvalid = -72006,

	kCFNetServicesErrorTimeout = -72007,

	kCFNetServicesErrorMissingRequiredConfiguration = -72008
}

/**
 * @since 2.0
 */
export function CFNetworkCopyProxiesForAutoConfigurationScript(proxyAutoConfigurationScript: string, targetURL: NSURL, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 2.0
 */
export function CFNetworkCopyProxiesForURL(url: NSURL, proxySettings: NSDictionary<any, any>): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 */
export function CFNetworkCopySystemProxySettings(): interop.Unmanaged<NSDictionary<any, any> | null>;

export const enum CFNetworkErrors {

	kCFHostErrorHostNotFound = 1,

	kCFHostErrorUnknown = 2,

	kCFSOCKSErrorUnknownClientVersion = 100,

	kCFSOCKSErrorUnsupportedServerVersion = 101,

	kCFSOCKS4ErrorRequestFailed = 110,

	kCFSOCKS4ErrorIdentdFailed = 111,

	kCFSOCKS4ErrorIdConflict = 112,

	kCFSOCKS4ErrorUnknownStatusCode = 113,

	kCFSOCKS5ErrorBadState = 120,

	kCFSOCKS5ErrorBadResponseAddr = 121,

	kCFSOCKS5ErrorBadCredentials = 122,

	kCFSOCKS5ErrorUnsupportedNegotiationMethod = 123,

	kCFSOCKS5ErrorNoAcceptableMethod = 124,

	kCFFTPErrorUnexpectedStatusCode = 200,

	kCFErrorHTTPAuthenticationTypeUnsupported = 300,

	kCFErrorHTTPBadCredentials = 301,

	kCFErrorHTTPConnectionLost = 302,

	kCFErrorHTTPParseFailure = 303,

	kCFErrorHTTPRedirectionLoopDetected = 304,

	kCFErrorHTTPBadURL = 305,

	kCFErrorHTTPProxyConnectionFailure = 306,

	kCFErrorHTTPBadProxyCredentials = 307,

	kCFErrorPACFileError = 308,

	kCFErrorPACFileAuth = 309,

	kCFErrorHTTPSProxyConnectionFailure = 310,

	kCFStreamErrorHTTPSProxyFailureUnexpectedResponseToCONNECTMethod = 311,

	kCFURLErrorBackgroundSessionInUseByAnotherProcess = -996,

	kCFURLErrorBackgroundSessionWasDisconnected = -997,

	kCFURLErrorUnknown = -998,

	kCFURLErrorCancelled = -999,

	kCFURLErrorBadURL = -1000,

	kCFURLErrorTimedOut = -1001,

	kCFURLErrorUnsupportedURL = -1002,

	kCFURLErrorCannotFindHost = -1003,

	kCFURLErrorCannotConnectToHost = -1004,

	kCFURLErrorNetworkConnectionLost = -1005,

	kCFURLErrorDNSLookupFailed = -1006,

	kCFURLErrorHTTPTooManyRedirects = -1007,

	kCFURLErrorResourceUnavailable = -1008,

	kCFURLErrorNotConnectedToInternet = -1009,

	kCFURLErrorRedirectToNonExistentLocation = -1010,

	kCFURLErrorBadServerResponse = -1011,

	kCFURLErrorUserCancelledAuthentication = -1012,

	kCFURLErrorUserAuthenticationRequired = -1013,

	kCFURLErrorZeroByteResource = -1014,

	kCFURLErrorCannotDecodeRawData = -1015,

	kCFURLErrorCannotDecodeContentData = -1016,

	kCFURLErrorCannotParseResponse = -1017,

	kCFURLErrorInternationalRoamingOff = -1018,

	kCFURLErrorCallIsActive = -1019,

	kCFURLErrorDataNotAllowed = -1020,

	kCFURLErrorRequestBodyStreamExhausted = -1021,

	kCFURLErrorAppTransportSecurityRequiresSecureConnection = -1022,

	kCFURLErrorFileDoesNotExist = -1100,

	kCFURLErrorFileIsDirectory = -1101,

	kCFURLErrorNoPermissionsToReadFile = -1102,

	kCFURLErrorDataLengthExceedsMaximum = -1103,

	kCFURLErrorFileOutsideSafeArea = -1104,

	kCFURLErrorSecureConnectionFailed = -1200,

	kCFURLErrorServerCertificateHasBadDate = -1201,

	kCFURLErrorServerCertificateUntrusted = -1202,

	kCFURLErrorServerCertificateHasUnknownRoot = -1203,

	kCFURLErrorServerCertificateNotYetValid = -1204,

	kCFURLErrorClientCertificateRejected = -1205,

	kCFURLErrorClientCertificateRequired = -1206,

	kCFURLErrorCannotLoadFromNetwork = -2000,

	kCFURLErrorCannotCreateFile = -3000,

	kCFURLErrorCannotOpenFile = -3001,

	kCFURLErrorCannotCloseFile = -3002,

	kCFURLErrorCannotWriteToFile = -3003,

	kCFURLErrorCannotRemoveFile = -3004,

	kCFURLErrorCannotMoveFile = -3005,

	kCFURLErrorDownloadDecodingFailedMidStream = -3006,

	kCFURLErrorDownloadDecodingFailedToComplete = -3007,

	kCFHTTPCookieCannotParseCookieFile = -4000,

	kCFNetServiceErrorUnknown = -72000,

	kCFNetServiceErrorCollision = -72001,

	kCFNetServiceErrorNotFound = -72002,

	kCFNetServiceErrorInProgress = -72003,

	kCFNetServiceErrorBadArgument = -72004,

	kCFNetServiceErrorCancel = -72005,

	kCFNetServiceErrorInvalid = -72006,

	kCFNetServiceErrorTimeout = -72007,

	kCFNetServiceErrorDNSServiceFailure = -73000
}

/**
 * @since 2.0
 */
export function CFNetworkExecuteProxyAutoConfigurationScript(proxyAutoConfigurationScript: string, targetURL: NSURL, cb: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: NSArray<any>, p3: NSError | null) => void>, clientContext: interop.Pointer | interop.Reference<CFStreamClientContext> | ArrayBufferLike | ArrayBufferView): any;

/**
 * @since 2.0
 */
export function CFNetworkExecuteProxyAutoConfigurationURL(proxyAutoConfigURL: NSURL, targetURL: NSURL, cb: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: NSArray<any>, p3: NSError | null) => void>, clientContext: interop.Pointer | interop.Reference<CFStreamClientContext> | ArrayBufferLike | ArrayBufferView): any;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFReadStreamCreateForHTTPRequest(alloc: any | null, request: any): interop.Unmanaged<NSInputStream>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFReadStreamCreateForStreamedHTTPRequest(alloc: any | null, requestHeaders: any, requestBody: NSInputStream): interop.Unmanaged<NSInputStream>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFReadStreamCreateWithFTPURL(alloc: any | null, ftpURL: NSURL): interop.Unmanaged<NSInputStream>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFStreamCreatePairWithSocketToCFHost(alloc: any | null, host: any, port: number, readStream: interop.Pointer | interop.Reference<NSInputStream | null> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFStreamCreatePairWithSocketToNetService(alloc: any | null, service: any, readStream: interop.Pointer | interop.Reference<NSInputStream | null> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream | null> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum CFStreamErrorHTTP {

	kCFStreamErrorHTTPParseFailure = -1,

	kCFStreamErrorHTTPRedirectionLoop = -2,

	kCFStreamErrorHTTPBadURL = -3
}

export const enum CFStreamErrorHTTPAuthentication {

	kCFStreamErrorHTTPAuthenticationTypeUnsupported = -1000,

	kCFStreamErrorHTTPAuthenticationBadUserName = -1001,

	kCFStreamErrorHTTPAuthenticationBadPassword = -1002
}

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFWriteStreamCreateWithFTPURL(alloc: any | null, ftpURL: NSURL): interop.Unmanaged<NSOutputStream>;

/**
 * @since 2.0
 */
export var kCFDNSServiceFailureKey: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainCFNetwork: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainWinSock: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceGroup: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceLink: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceModDate: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceMode: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceName: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceOwner: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceSize: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFFTPResourceType: string;

/**
 * @since 2.0
 */
export var kCFFTPStatusCodeKey: string;

/**
 * @since 2.0
 */
export var kCFGetAddrInfoFailureKey: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationAccountDomain: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationPassword: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationSchemeBasic: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationSchemeDigest: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationSchemeKerberos: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationSchemeNTLM: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationSchemeNegotiate: string;

/**
 * @since 3.0
 */
export var kCFHTTPAuthenticationSchemeNegotiate2: string;

/**
 * @since 4.3
 */
export var kCFHTTPAuthenticationSchemeXMobileMeAuthToken: string;

/**
 * @since 2.0
 */
export var kCFHTTPAuthenticationUsername: string;

/**
 * @since 2.0
 */
export var kCFHTTPVersion1_0: string;

/**
 * @since 2.0
 */
export var kCFHTTPVersion1_1: string;

/**
 * @since 8.0
 */
export var kCFHTTPVersion2_0: string;

/**
 * @since 13.0
 */
export var kCFHTTPVersion3_0: string;

/**
 * @since 2.0
 */
export var kCFNetworkProxiesHTTPEnable: string;

/**
 * @since 2.0
 */
export var kCFNetworkProxiesHTTPPort: string;

/**
 * @since 2.0
 */
export var kCFNetworkProxiesHTTPProxy: string;

/**
 * @since 2.0
 */
export var kCFNetworkProxiesProxyAutoConfigEnable: string;

/**
 * @since 3.0
 */
export var kCFNetworkProxiesProxyAutoConfigJavaScript: string;

/**
 * @since 2.0
 */
export var kCFNetworkProxiesProxyAutoConfigURLString: string;

/**
 * @since 2.0
 */
export var kCFProxyAutoConfigurationHTTPResponseKey: string;

/**
 * @since 3.0
 */
export var kCFProxyAutoConfigurationJavaScriptKey: string;

/**
 * @since 2.0
 */
export var kCFProxyAutoConfigurationURLKey: string;

/**
 * @since 2.0
 */
export var kCFProxyHostNameKey: string;

/**
 * @since 2.0
 */
export var kCFProxyPasswordKey: string;

/**
 * @since 2.0
 */
export var kCFProxyPortNumberKey: string;

/**
 * @since 3.0
 */
export var kCFProxyTypeAutoConfigurationJavaScript: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeAutoConfigurationURL: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeFTP: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeHTTP: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeHTTPS: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeKey: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeNone: string;

/**
 * @since 2.0
 */
export var kCFProxyTypeSOCKS: string;

/**
 * @since 2.0
 */
export var kCFProxyUsernameKey: string;

/**
 * @since 2.0
 */
export var kCFSOCKSNegotiationMethodKey: string;

/**
 * @since 2.0
 */
export var kCFSOCKSStatusCodeKey: string;

/**
 * @since 2.0
 */
export var kCFSOCKSVersionKey: string;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainFTP: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainHTTP: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainMach: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainNetDB: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainNetServices: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainSystemConfiguration: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainWinSock: number;

export const kCFStreamErrorSOCKS4IdConflict: number;

export const kCFStreamErrorSOCKS4IdentdFailed: number;

export const kCFStreamErrorSOCKS4RequestFailed: number;

export const kCFStreamErrorSOCKS4SubDomainResponse: number;

export const kCFStreamErrorSOCKS5BadResponseAddr: number;

export const kCFStreamErrorSOCKS5BadState: number;

export const kCFStreamErrorSOCKS5SubDomainMethod: number;

export const kCFStreamErrorSOCKS5SubDomainResponse: number;

export const kCFStreamErrorSOCKS5SubDomainUserPass: number;

export const kCFStreamErrorSOCKSSubDomainNone: number;

export const kCFStreamErrorSOCKSSubDomainVersionCode: number;

export const kCFStreamErrorSOCKSUnknownClientVersion: number;

/**
 * @since 4.0
 */
export var kCFStreamNetworkServiceType: string;

/**
 * @since 6.0
 */
export var kCFStreamNetworkServiceTypeAVStreaming: string;

/**
 * @since 5.0
 */
export var kCFStreamNetworkServiceTypeBackground: string;

/**
 * @since 10.0
 */
export var kCFStreamNetworkServiceTypeCallSignaling: string;

/**
 * @since 6.0
 */
export var kCFStreamNetworkServiceTypeResponsiveAV: string;

/**
 * @since 6.0
 */
export var kCFStreamNetworkServiceTypeResponsiveData: string;

/**
 * @since 5.0
 */
export var kCFStreamNetworkServiceTypeVideo: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var kCFStreamNetworkServiceTypeVoIP: string;

/**
 * @since 5.0
 */
export var kCFStreamNetworkServiceTypeVoice: string;

/**
 * @since 13.0
 */
export var kCFStreamPropertyAllowConstrainedNetworkAccess: string;

/**
 * @since 13.0
 */
export var kCFStreamPropertyAllowExpensiveNetworkAccess: string;

/**
 * @since 6.0
 */
export var kCFStreamPropertyConnectionIsCellular: string;

/**
 * @since 13.0
 */
export var kCFStreamPropertyConnectionIsExpensive: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPAttemptPersistentConnection: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPFetchResourceInfo: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPFileTransferOffset: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPPassword: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPProxy: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPProxyHost: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPProxyPassword: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPProxyPort: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPProxyUser: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPResourceSize: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPUsePassiveMode: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyFTPUserName: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPAttemptPersistentConnection: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPFinalRequest: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPFinalURL: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPProxy: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPProxyHost: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPProxyPort: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPRequestBytesWrittenCount: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPResponseHeader: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPSProxyHost: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPSProxyPort: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kCFStreamPropertyHTTPShouldAutoredirect: string;

/**
 * @since 5.0
 */
export var kCFStreamPropertyNoCellular: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertyProxyLocalBypass: string;

/**
 * @since 5.0
 */
export var kCFStreamPropertySSLContext: string;

/**
 * @since 2.0
 * @deprecated 4.0
 */
export var kCFStreamPropertySSLPeerCertificates: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySSLPeerTrust: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySSLSettings: string;

/**
 * @since 9.0
 */
export var kCFStreamPropertySocketExtendedBackgroundIdleMode: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySocketRemoteHost: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySocketRemoteNetService: string;

/**
 * @since 2.0
 * @deprecated 4.0
 */
export var kCFStreamSSLAllowsAnyRoot: string;

/**
 * @since 2.0
 * @deprecated 4.0
 */
export var kCFStreamSSLAllowsExpiredCertificates: string;

/**
 * @since 2.0
 * @deprecated 4.0
 */
export var kCFStreamSSLAllowsExpiredRoots: string;

/**
 * @since 2.0
 */
export var kCFStreamSSLCertificates: string;

/**
 * @since 2.0
 */
export var kCFStreamSSLIsServer: string;

/**
 * @since 2.0
 */
export var kCFStreamSSLLevel: string;

/**
 * @since 2.0
 */
export var kCFStreamSSLPeerName: string;

/**
 * @since 2.0
 */
export var kCFStreamSSLValidatesCertificateChain: string;

/**
 * @since 2.2
 */
export var kCFURLErrorFailingURLErrorKey: string;

/**
 * @since 2.2
 */
export var kCFURLErrorFailingURLStringErrorKey: string;

export const kSOCKS5NoAcceptableMethod: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CFNetwork": typeof import("ns:native/ios/CFNetwork");
	}
}

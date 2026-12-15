/// <reference path="./ns!AccessorySetupKit.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Network.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/NetworkExtension" {
import type * as interop from "ns:interop";
import { ASAccessory } from "ns:native/ios/AccessorySetupKit";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSSecureCoding, NSSet, NSURL, NSURLRequest, NSURLResponse, NSUUID } from "ns:native/ios/Foundation";
import { OS_nw_endpoint, OS_nw_interface } from "ns:native/ios/Network";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";

/**
 * @since 9.0
 */
export var NEAppProxyErrorDomain: string;

/**
 * @since 9.0
 */
export class NEAppProxyFlow extends NSObject {

	/**
	 * @since 14.3
	 */
	readonly isBound: boolean;

	/**
	 * @since 9.0
	 */
	readonly metaData: NEFlowMetaData;

	/**
	 * @since 13.4
	 */
	networkInterface: NSObject & OS_nw_interface | null;

	/**
	 * @since 14.2
	 */
	readonly remoteHostname: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppProxyFlow.Initializers>);

	/**
	 * @since 9.0
	 */
	closeReadWithError(error: NSError | null): void;

	/**
	 * @since 9.0
	 */
	closeWriteWithError(error: NSError | null): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	openWithLocalEndpointCompletionHandler(localEndpoint: NWHostEndpoint | null, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	openWithLocalFlowEndpointCompletionHandler(localEndpoint: NSObject & OS_nw_endpoint | null, completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEAppProxyFlow {
	/** The initializer token objects NEAppProxyFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum NEAppProxyFlowError {

	NotConnected = 1,

	PeerReset = 2,

	HostUnreachable = 3,

	InvalidArgument = 4,

	Aborted = 5,

	Refused = 6,

	TimedOut = 7,

	Internal = 8,

	DatagramTooLarge = 9,

	ReadAlreadyPending = 10
}

/**
 * @since 9.0
 */
export class NEAppProxyProvider extends NETunnelProvider {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppProxyProvider.Initializers>);

	/**
	 * @since 9.0
	 */
	cancelProxyWithError(error: NSError | null): void;

	/**
	 * @since 9.0
	 */
	handleNewFlow(flow: NEAppProxyFlow): boolean;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	handleNewUDPFlowInitialRemoteEndpoint(flow: NEAppProxyUDPFlow, remoteEndpoint: NWEndpoint): boolean;

	/**
	 * @since 18.0
	 */
	handleNewUDPFlowInitialRemoteFlowEndpoint(flow: NEAppProxyUDPFlow, remoteEndpoint: NSObject & OS_nw_endpoint): boolean;

	/**
	 * @since 9.0
	 */
	startProxyWithOptionsCompletionHandler(options: NSDictionary<string, any> | null, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	stopProxyWithReasonCompletionHandler(reason: NEProviderStopReason, completionHandler: () => void): void;
}

export namespace NEAppProxyProvider {
	/** The initializer token objects NEAppProxyProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEAppProxyProviderManager extends NETunnelProviderManager {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppProxyProviderManager.Initializers>);
}

export namespace NEAppProxyProviderManager {
	/** The initializer token objects NEAppProxyProviderManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEAppProxyTCPFlow extends NEAppProxyFlow {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly remoteEndpoint: NWEndpoint;

	/**
	 * @since 18.0
	 */
	readonly remoteFlowEndpoint: NSObject & OS_nw_endpoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppProxyTCPFlow.Initializers>);

	/**
	 * @since 9.0
	 */
	readDataWithCompletionHandler(completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	writeDataWithCompletionHandler(data: NSData, completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEAppProxyTCPFlow {
	/** The initializer token objects NEAppProxyTCPFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEAppProxyUDPFlow extends NEAppProxyFlow {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly localEndpoint: NWEndpoint | null;

	/**
	 * @since 18.0
	 */
	readonly localFlowEndpoint: NSObject & OS_nw_endpoint | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppProxyUDPFlow.Initializers>);

	/**
	 * @since 18.0
	 */
	readDatagramsAndFlowEndpointsWithCompletionHandler(completionHandler: (p1: NSArray<NSData> | null, p2: NSArray<NSObject & OS_nw_endpoint> | null, p3: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readDatagramsWithCompletionHandler(completionHandler: (p1: NSArray<NSData> | null, p2: NSArray<NWEndpoint> | null, p3: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	writeDatagramsSentByEndpointsCompletionHandler(datagrams: NSArray<NSData> | NSData[], remoteEndpoints: NSArray<NWEndpoint> | NWEndpoint[], completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	writeDatagramsSentByFlowEndpointsCompletionHandler(datagrams: NSArray<NSData> | NSData[], remoteEndpoints: NSArray<NSObject & OS_nw_endpoint> | NSObject & OS_nw_endpoint[], completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEAppProxyUDPFlow {
	/** The initializer token objects NEAppProxyUDPFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface NEAppPushDelegate extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	appPushManagerDidReceiveIncomingCallWithUserInfo(manager: NEAppPushManager, userInfo: NSDictionary<any, any>): void;
}
export var NEAppPushDelegate: {

	prototype: NEAppPushDelegate;
};

/**
 * @since 14.0
 */
export var NEAppPushErrorDomain: string;

/**
 * @since 14.0
 */
export class NEAppPushManager extends NSObject {

	/**
	 * @since 14.0
	 */
	static loadAllFromPreferencesWithCompletionHandler(completionHandler: (p1: NSArray<NEAppPushManager> | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	readonly active: boolean;

	delegate: NEAppPushDelegate | null;

	/**
	 * @since 14.0
	 */
	enabled: boolean;

	/**
	 * @since 14.0
	 */
	localizedDescription: string | null;

	/**
	 * @since 26.0
	 */
	matchEthernet: boolean;

	/**
	 * @since 27.0
	 */
	matchMissionCriticalService: boolean;

	/**
	 * @since 15.0
	 */
	matchPrivateLTENetworks: NSArray<NEPrivateLTENetwork>;

	/**
	 * @since 14.0
	 */
	matchSSIDs: NSArray<string>;

	/**
	 * @since 14.0
	 */
	providerBundleIdentifier: string | null;

	/**
	 * @since 14.0
	 */
	providerConfiguration: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppPushManager.Initializers>);

	/**
	 * @since 14.0
	 */
	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEAppPushManager {
	/** The initializer token objects NEAppPushManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum NEAppPushManagerError {

	ConfigurationInvalid = 1,

	ConfigurationNotLoaded = 2,

	InternalError = 3,

	InactiveSession = 4
}

/**
 * @since 14.0
 */
export class NEAppPushProvider extends NEProvider {

	/**
	 * @since 14.0
	 */
	readonly providerConfiguration: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEAppPushProvider.Initializers>);

	/**
	 * @since 14.0
	 */
	handleTimerEvent(): void;

	/**
	 * @since 14.0
	 */
	reportIncomingCallWithUserInfo(userInfo: NSDictionary<any, any>): void;

	/**
	 * @since 16.4
	 */
	reportPushToTalkMessageWithUserInfo(userInfo: NSDictionary<any, any>): void;

	/**
	 * @since 15.0
	 */
	start(): void;

	/**
	 * @since 14.0
	 * @deprecated 100000
	 */
	startWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	stopWithReasonCompletionHandler(reason: NEProviderStopReason, completionHandler: () => void): void;

	/**
	 * @since 26.0
	 */
	unmatchEthernet(): void;
}

export namespace NEAppPushProvider {
	/** The initializer token objects NEAppPushProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEAppRule extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	matchDomains: NSArray<any> | null;

	/**
	 * @since 9.3
	 */
	matchPath: string | null;

	/**
	 * @since 9.0
	 */
	readonly matchSigningIdentifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { signingIdentifier: string; });

	constructor(args: interop.Args<{}, NEAppRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithSigningIdentifier(signingIdentifier: string): this;
}

export namespace NEAppRule {
	/** The initializer token objects NEAppRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { signingIdentifier: string; };
}

/**
 * @since 14.0
 */
export class NEDNSOverHTTPSSettings extends NEDNSSettings {

	/**
	 * @since 16.0
	 */
	identityReference: NSData | null;

	/**
	 * @since 14.0
	 */
	serverURL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { servers: NSArray<string> | string[]; }); // inherited from NEDNSSettings

	constructor(args: interop.Args<{}, NEDNSOverHTTPSSettings.Initializers>);
}

export namespace NEDNSOverHTTPSSettings {
	/** The initializer token objects NEDNSOverHTTPSSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { servers: NSArray<string> | string[]; };
}

/**
 * @since 14.0
 */
export class NEDNSOverTLSSettings extends NEDNSSettings {

	/**
	 * @since 16.0
	 */
	identityReference: NSData | null;

	/**
	 * @since 14.0
	 */
	serverName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { servers: NSArray<string> | string[]; }); // inherited from NEDNSSettings

	constructor(args: interop.Args<{}, NEDNSOverTLSSettings.Initializers>);
}

export namespace NEDNSOverTLSSettings {
	/** The initializer token objects NEDNSOverTLSSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { servers: NSArray<string> | string[]; };
}

/**
 * @since 14.0
 */
export const enum NEDNSProtocol {

	Cleartext = 1,

	TLS = 2,

	HTTPS = 3
}

/**
 * @since 11.0
 */
export var NEDNSProxyConfigurationDidChangeNotification: string;

/**
 * @since 11.0
 */
export var NEDNSProxyErrorDomain: string;

/**
 * @since 11.0
 */
export class NEDNSProxyManager extends NSObject {

	/**
	 * @since 11.0
	 */
	static sharedManager(): NEDNSProxyManager;

	/**
	 * @since 11.0
	 */
	enabled: boolean;

	/**
	 * @since 11.0
	 */
	localizedDescription: string | null;

	/**
	 * @since 11.0
	 */
	providerProtocol: NEDNSProxyProviderProtocol | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEDNSProxyManager.Initializers>);

	/**
	 * @since 11.0
	 */
	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEDNSProxyManager {
	/** The initializer token objects NEDNSProxyManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum NEDNSProxyManagerError {

	ConfigurationInvalid = 1,

	ConfigurationDisabled = 2,

	ConfigurationStale = 3,

	ConfigurationCannotBeRemoved = 4
}

/**
 * @since 11.0
 */
export class NEDNSProxyProvider extends NEProvider {

	/**
	 * @since 11.0
	 */
	readonly systemDNSSettings: NSArray<NEDNSSettings> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEDNSProxyProvider.Initializers>);

	/**
	 * @since 11.0
	 */
	cancelProxyWithError(error: NSError | null): void;

	/**
	 * @since 11.0
	 */
	handleNewFlow(flow: NEAppProxyFlow): boolean;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	handleNewUDPFlowInitialRemoteEndpoint(flow: NEAppProxyUDPFlow, remoteEndpoint: NWEndpoint): boolean;

	/**
	 * @since 18.0
	 */
	handleNewUDPFlowInitialRemoteFlowEndpoint(flow: NEAppProxyUDPFlow, remoteEndpoint: NSObject & OS_nw_endpoint): boolean;

	/**
	 * @since 11.0
	 */
	startProxyWithOptionsCompletionHandler(options: NSDictionary<string, any> | null, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	stopProxyWithReasonCompletionHandler(reason: NEProviderStopReason, completionHandler: () => void): void;
}

export namespace NEDNSProxyProvider {
	/** The initializer token objects NEDNSProxyProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class NEDNSProxyProviderProtocol extends NEVPNProtocol {

	/**
	 * @since 11.0
	 */
	providerBundleIdentifier: string | null;

	/**
	 * @since 11.0
	 */
	providerConfiguration: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEDNSProxyProviderProtocol.Initializers>);
}

export namespace NEDNSProxyProviderProtocol {
	/** The initializer token objects NEDNSProxyProviderProtocol answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEDNSSettings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 26.0
	 */
	allowFailover: boolean;

	/**
	 * @since 14.0
	 */
	readonly dnsProtocol: NEDNSProtocol;

	/**
	 * @since 9.0
	 */
	domainName: string | null;

	/**
	 * @since 9.0
	 */
	matchDomains: NSArray<string> | null;

	/**
	 * @since 9.0
	 */
	matchDomainsNoSearch: boolean;

	/**
	 * @since 9.0
	 */
	searchDomains: NSArray<string> | null;

	/**
	 * @since 9.0
	 */
	readonly servers: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { servers: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, NEDNSSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithServers(servers: NSArray<string> | string[]): this;
}

export namespace NEDNSSettings {
	/** The initializer token objects NEDNSSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { servers: NSArray<string> | string[]; };
}

/**
 * @since 14.0
 */
export var NEDNSSettingsConfigurationDidChangeNotification: string;

/**
 * @since 14.0
 */
export var NEDNSSettingsErrorDomain: string;

/**
 * @since 14.0
 */
export class NEDNSSettingsManager extends NSObject {

	/**
	 * @since 14.0
	 */
	static sharedManager(): NEDNSSettingsManager;

	/**
	 * @since 14.0
	 */
	dnsSettings: NEDNSSettings | null;

	/**
	 * @since 14.0
	 */
	readonly enabled: boolean;

	/**
	 * @since 14.0
	 */
	localizedDescription: string | null;

	/**
	 * @since 14.0
	 */
	onDemandRules: NSArray<NEOnDemandRule> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEDNSSettingsManager.Initializers>);

	/**
	 * @since 14.0
	 */
	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEDNSSettingsManager {
	/** The initializer token objects NEDNSSettingsManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum NEDNSSettingsManagerError {

	ConfigurationInvalid = 1,

	ConfigurationDisabled = 2,

	ConfigurationStale = 3,

	ConfigurationCannotBeRemoved = 4
}

/**
 * @since 8.0
 */
export class NEEvaluateConnectionRule extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	readonly action: NEEvaluateConnectionRuleAction;

	/**
	 * @since 8.0
	 */
	readonly matchDomains: NSArray<string>;

	/**
	 * @since 8.0
	 */
	probeURL: NSURL | null;

	/**
	 * @since 8.0
	 */
	useDNSServers: NSArray<string> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 8.0
	 */
	constructor(o: { matchDomains: NSArray<string> | string[]; andAction: NEEvaluateConnectionRuleAction; });

	constructor(args: interop.Args<{}, NEEvaluateConnectionRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 */
	initWithMatchDomainsAndAction(domains: NSArray<string> | string[], action: NEEvaluateConnectionRuleAction): this;
}

export namespace NEEvaluateConnectionRule {
	/** The initializer token objects NEEvaluateConnectionRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { matchDomains: NSArray<string> | string[]; andAction: NEEvaluateConnectionRuleAction; };
}

/**
 * @since 8.0
 */
export const enum NEEvaluateConnectionRuleAction {

	ConnectIfNeeded = 1,

	NeverConnect = 2
}

/**
 * @since 11.0
 */
export const enum NEFilterAction {

	Invalid = 0,

	Allow = 1,

	Drop = 2,

	Remediate = 3,

	FilterData = 4
}

/**
 * @since 9.0
 */
export class NEFilterBrowserFlow extends NEFilterFlow implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly parentURL: NSURL | null;

	/**
	 * @since 9.0
	 */
	readonly request: NSURLRequest | null;

	/**
	 * @since 9.0
	 */
	readonly response: NSURLResponse | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterBrowserFlow.Initializers>);
}

export namespace NEFilterBrowserFlow {
	/** The initializer token objects NEFilterBrowserFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var NEFilterConfigurationDidChangeNotification: string;

/**
 * @since 9.0
 */
export class NEFilterControlProvider extends NEFilterProvider {

	/**
	 * @since 9.0
	 */
	URLAppendStringMap: NSDictionary<string, string> | null;

	/**
	 * @since 9.0
	 */
	remediationMap: NSDictionary<string, NSDictionary<string, NSObject>> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEFilterControlProvider.Initializers>);

	/**
	 * @since 9.0
	 */
	handleNewFlowCompletionHandler(flow: NEFilterFlow, completionHandler: (p1: NEFilterControlVerdict) => void): void;

	/**
	 * @since 9.0
	 */
	handleRemediationForFlowCompletionHandler(flow: NEFilterFlow, completionHandler: (p1: NEFilterControlVerdict) => void): void;

	/**
	 * @since 9.0
	 */
	notifyRulesChanged(): void;
}

export namespace NEFilterControlProvider {
	/** The initializer token objects NEFilterControlProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEFilterControlVerdict extends NEFilterNewFlowVerdict implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static allowVerdictWithUpdateRules(updateRules: boolean): NEFilterControlVerdict;

	/**
	 * @since 9.0
	 */
	static dropVerdictWithUpdateRules(updateRules: boolean): NEFilterControlVerdict;

	/**
	 * @since 9.0
	 */
	static updateRules(): NEFilterControlVerdict;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterControlVerdict.Initializers>);
}

export namespace NEFilterControlVerdict {
	/** The initializer token objects NEFilterControlVerdict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEFilterDataProvider extends NEFilterProvider {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEFilterDataProvider.Initializers>);

	/**
	 * @since 9.0
	 */
	handleInboundDataCompleteForFlow(flow: NEFilterFlow): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	handleInboundDataFromFlowReadBytesStartOffsetReadBytes(flow: NEFilterFlow, offset: number, readBytes: NSData): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	handleNewFlow(flow: NEFilterFlow): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	handleOutboundDataCompleteForFlow(flow: NEFilterFlow): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	handleOutboundDataFromFlowReadBytesStartOffsetReadBytes(flow: NEFilterFlow, offset: number, readBytes: NSData): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	handleRemediationForFlow(flow: NEFilterFlow): NEFilterRemediationVerdict;

	/**
	 * @since 9.0
	 */
	handleRulesChanged(): void;
}

export namespace NEFilterDataProvider {
	/** The initializer token objects NEFilterDataProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEFilterDataVerdict extends NEFilterVerdict implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static allowVerdict(): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	static dataVerdictWithPassBytesPeekBytes(passBytes: number, peekBytes: number): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	static dropVerdict(): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	static needRulesVerdict(): NEFilterDataVerdict;

	/**
	 * @since 9.0
	 */
	static remediateVerdictWithRemediationURLMapKeyRemediationButtonTextMapKey(remediationURLMapKey: string | null, remediationButtonTextMapKey: string | null): NEFilterDataVerdict;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterDataVerdict.Initializers>);
}

export namespace NEFilterDataVerdict {
	/** The initializer token objects NEFilterDataVerdict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var NEFilterErrorDomain: string;

/**
 * @since 9.0
 */
export class NEFilterFlow extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly URL: NSURL | null;

	/**
	 * @since 13.0
	 */
	readonly direction: NETrafficDirection;

	/**
	 * @since 13.1
	 */
	readonly identifier: NSUUID;

	/**
	 * @since 11.0
	 */
	readonly sourceAppIdentifier: string | null;

	/**
	 * @since 11.0
	 */
	readonly sourceAppUniqueIdentifier: NSData | null;

	/**
	 * @since 11.0
	 */
	readonly sourceAppVersion: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterFlow.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEFilterFlow {
	/** The initializer token objects NEFilterFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEFilterManager extends NSObject {

	/**
	 * @since 8.0
	 */
	static sharedManager(): NEFilterManager;

	/**
	 * @since 8.0
	 */
	enabled: boolean;

	/**
	 * @since 8.0
	 */
	localizedDescription: string | null;

	/**
	 * @since 9.0
	 */
	providerConfiguration: NEFilterProviderConfiguration | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEFilterManager.Initializers>);

	/**
	 * @since 8.0
	 */
	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NEFilterManager {
	/** The initializer token objects NEFilterManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum NEFilterManagerError {

	ConfigurationInvalid = 1,

	ConfigurationDisabled = 2,

	ConfigurationStale = 3,

	ConfigurationCannotBeRemoved = 4,

	ConfigurationPermissionDenied = 5,

	ConfigurationInternalError = 6
}

/**
 * @since 9.0
 */
export class NEFilterNewFlowVerdict extends NEFilterVerdict implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static URLAppendStringVerdictWithMapKey(urlAppendMapKey: string): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	static allowVerdict(): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	static dropVerdict(): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	static filterDataVerdictWithFilterInboundPeekInboundBytesFilterOutboundPeekOutboundBytes(filterInbound: boolean, peekInboundBytes: number, filterOutbound: boolean, peekOutboundBytes: number): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	static needRulesVerdict(): NEFilterNewFlowVerdict;

	/**
	 * @since 9.0
	 */
	static remediateVerdictWithRemediationURLMapKeyRemediationButtonTextMapKey(remediationURLMapKey: string, remediationButtonTextMapKey: string): NEFilterNewFlowVerdict;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterNewFlowVerdict.Initializers>);
}

export namespace NEFilterNewFlowVerdict {
	/** The initializer token objects NEFilterNewFlowVerdict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEFilterProvider extends NEProvider {

	/**
	 * @since 9.0
	 */
	readonly filterConfiguration: NEFilterProviderConfiguration;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEFilterProvider.Initializers>);

	/**
	 * @since 11.0
	 */
	handleReport(report: NEFilterReport): void;

	/**
	 * @since 9.0
	 */
	startFilterWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	stopFilterWithReasonCompletionHandler(reason: NEProviderStopReason, completionHandler: () => void): void;
}

export namespace NEFilterProvider {
	/** The initializer token objects NEFilterProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEFilterProviderConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	filterBrowsers: boolean;

	/**
	 * @since 9.0
	 */
	filterSockets: boolean;

	/**
	 * @since 9.0
	 */
	identityReference: NSData | null;

	/**
	 * @since 9.0
	 */
	organization: string | null;

	/**
	 * @since 9.0
	 */
	passwordReference: NSData | null;

	/**
	 * @since 9.0
	 */
	serverAddress: string | null;

	/**
	 * @since 9.0
	 */
	username: string | null;

	/**
	 * @since 9.0
	 */
	vendorConfiguration: NSDictionary<string, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterProviderConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEFilterProviderConfiguration {
	/** The initializer token objects NEFilterProviderConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var NEFilterProviderRemediationMapRemediationButtonTexts: string;

/**
 * @since 9.0
 */
export var NEFilterProviderRemediationMapRemediationURLs: string;

/**
 * @since 9.0
 */
export class NEFilterRemediationVerdict extends NEFilterVerdict implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static allowVerdict(): NEFilterRemediationVerdict;

	/**
	 * @since 9.0
	 */
	static dropVerdict(): NEFilterRemediationVerdict;

	/**
	 * @since 9.0
	 */
	static needRulesVerdict(): NEFilterRemediationVerdict;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterRemediationVerdict.Initializers>);
}

export namespace NEFilterRemediationVerdict {
	/** The initializer token objects NEFilterRemediationVerdict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class NEFilterReport extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	readonly action: NEFilterAction;

	/**
	 * @since 13.0
	 */
	readonly bytesInboundCount: number;

	/**
	 * @since 13.0
	 */
	readonly bytesOutboundCount: number;

	/**
	 * @since 13.0
	 */
	readonly event: NEFilterReportEvent;

	/**
	 * @since 11.0
	 */
	readonly flow: NEFilterFlow | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterReport.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEFilterReport {
	/** The initializer token objects NEFilterReport answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum NEFilterReportEvent {

	NewFlow = 1,

	DataDecision = 2,

	FlowClosed = 3,

	Statistics = 4
}

/**
 * @since 9.0
 */
export class NEFilterSocketFlow extends NEFilterFlow implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly localEndpoint: NWEndpoint | null;

	/**
	 * @since 18.0
	 */
	readonly localFlowEndpoint: NSObject & OS_nw_endpoint | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly remoteEndpoint: NWEndpoint | null;

	/**
	 * @since 18.0
	 */
	readonly remoteFlowEndpoint: NSObject & OS_nw_endpoint | null;

	/**
	 * @since 14.0
	 */
	readonly remoteHostname: string | null;

	/**
	 * @since 9.0
	 */
	readonly socketFamily: number;

	/**
	 * @since 9.0
	 */
	readonly socketProtocol: number;

	/**
	 * @since 9.0
	 */
	readonly socketType: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterSocketFlow.Initializers>);
}

export namespace NEFilterSocketFlow {
	/** The initializer token objects NEFilterSocketFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEFilterVerdict extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	shouldReport: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFilterVerdict.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEFilterVerdict {
	/** The initializer token objects NEFilterVerdict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEFlowMetaData extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly sourceAppSigningIdentifier: string;

	/**
	 * @since 9.0
	 */
	readonly sourceAppUniqueIdentifier: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEFlowMetaData.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEFlowMetaData {
	/** The initializer token objects NEFlowMetaData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class NEHotspotConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	readonly SSID: string;

	/**
	 * @since 13.0
	 */
	readonly SSIDPrefix: string;

	/**
	 * @since 13.0
	 */
	hidden: boolean;

	/**
	 * @since 11.0
	 */
	joinOnce: boolean;

	/**
	 * @since 11.0
	 */
	lifeTimeInDays: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { HS20Settings: NEHotspotHS20Settings; eapSettings: NEHotspotEAPSettings; });

	/**
	 * @since 11.0
	 */
	constructor(o: { SSID: string; });

	/**
	 * @since 11.0
	 */
	constructor(o: { SSID: string; eapSettings: NEHotspotEAPSettings; });

	/**
	 * @since 11.0
	 */
	constructor(o: { SSID: string; passphrase: string; isWEP: boolean; });

	/**
	 * @since 13.0
	 */
	constructor(o: { SSIDPrefix: string; });

	/**
	 * @since 13.0
	 */
	constructor(o: { SSIDPrefix: string; passphrase: string; isWEP: boolean; });

	constructor(args: interop.Args<{}, NEHotspotConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	initWithHS20SettingsEapSettings(hs20Settings: NEHotspotHS20Settings, eapSettings: NEHotspotEAPSettings): this;

	/**
	 * @since 11.0
	 */
	initWithSSID(SSID: string): this;

	/**
	 * @since 11.0
	 */
	initWithSSIDEapSettings(SSID: string, eapSettings: NEHotspotEAPSettings): this;

	/**
	 * @since 11.0
	 */
	initWithSSIDPassphraseIsWEP(SSID: string, passphrase: string, isWEP: boolean): this;

	/**
	 * @since 13.0
	 */
	initWithSSIDPrefix(SSIDPrefix: string): this;

	/**
	 * @since 13.0
	 */
	initWithSSIDPrefixPassphraseIsWEP(SSIDPrefix: string, passphrase: string, isWEP: boolean): this;
}

export namespace NEHotspotConfiguration {
	/** The initializer token objects NEHotspotConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { HS20Settings: NEHotspotHS20Settings; eapSettings: NEHotspotEAPSettings; } | { SSID: string; } | { SSID: string; eapSettings: NEHotspotEAPSettings; } | { SSID: string; passphrase: string; isWEP: boolean; } | { SSIDPrefix: string; } | { SSIDPrefix: string; passphrase: string; isWEP: boolean; };
}

/**
 * @since 11.0
 */
export const enum NEHotspotConfigurationEAPTLSVersion {

	Version_1_0 = 0,

	Version_1_1 = 1,

	Version_1_2 = 2
}

/**
 * @since 11.0
 */
export const enum NEHotspotConfigurationEAPType {

	EAPTLS = 13,

	EAPTTLS = 21,

	EAPPEAP = 25,

	EAPFAST = 43
}

/**
 * @since 11.0
 */
export const enum NEHotspotConfigurationError {

	Invalid = 0,

	InvalidSSID = 1,

	InvalidWPAPassphrase = 2,

	InvalidWEPPassphrase = 3,

	InvalidEAPSettings = 4,

	InvalidHS20Settings = 5,

	InvalidHS20DomainName = 6,

	UserDenied = 7,

	Internal = 8,

	Pending = 9,

	SystemConfiguration = 10,

	Unknown = 11,

	JoinOnceNotSupported = 12,

	AlreadyAssociated = 13,

	ApplicationIsNotInForeground = 14,

	InvalidSSIDPrefix = 15,

	UserUnauthorized = 16,

	SystemDenied = 17
}

/**
 * @since 11.0
 */
export var NEHotspotConfigurationErrorDomain: string;

/**
 * @since 11.0
 */
export class NEHotspotConfigurationManager extends NSObject {

	static readonly sharedManager: NEHotspotConfigurationManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEHotspotConfigurationManager.Initializers>);

	/**
	 * @since 11.0
	 */
	applyConfigurationCompletionHandler(configuration: NEHotspotConfiguration, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	getConfiguredSSIDsWithCompletionHandler(completionHandler: (p1: NSArray<string>) => void): void;

	/**
	 * @since 18.0
	 */
	joinAccessoryHotspotPassphraseCompletionHandler(accessory: ASAccessory, passphrase: string, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 18.0
	 */
	joinAccessoryHotspotWithoutSecurityCompletionHandler(accessory: ASAccessory, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	removeConfigurationForHS20DomainName(domainName: string): void;

	/**
	 * @since 11.0
	 */
	removeConfigurationForSSID(SSID: string): void;
}

export namespace NEHotspotConfigurationManager {
	/** The initializer token objects NEHotspotConfigurationManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum NEHotspotConfigurationTTLSInnerAuthenticationType {

	EAPTTLSInnerAuthenticationPAP = 0,

	EAPTTLSInnerAuthenticationCHAP = 1,

	EAPTTLSInnerAuthenticationMSCHAP = 2,

	EAPTTLSInnerAuthenticationMSCHAPv2 = 3,

	EAPTTLSInnerAuthenticationEAP = 4
}

/**
 * @since 11.0
 */
export class NEHotspotEAPSettings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	outerIdentity: string;

	/**
	 * @since 11.0
	 */
	password: string;

	/**
	 * @since 11.0
	 */
	preferredTLSVersion: NEHotspotConfigurationEAPTLSVersion;

	/**
	 * @since 11.0
	 */
	supportedEAPTypes: NSArray<number>;

	/**
	 * @since 11.0
	 */
	tlsClientCertificateRequired: boolean;

	/**
	 * @since 11.0
	 */
	trustedServerNames: NSArray<string>;

	/**
	 * @since 11.0
	 */
	ttlsInnerAuthenticationType: NEHotspotConfigurationTTLSInnerAuthenticationType;

	/**
	 * @since 11.0
	 */
	username: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEHotspotEAPSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	setIdentity(identity: any): boolean;

	/**
	 * @since 11.0
	 */
	setTrustedServerCertificates(certificates: NSArray<any> | any[]): boolean;
}

export namespace NEHotspotEAPSettings {
	/** The initializer token objects NEHotspotEAPSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class NEHotspotHS20Settings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	MCCAndMNCs: NSArray<string>;

	/**
	 * @since 11.0
	 */
	readonly domainName: string;

	/**
	 * @since 11.0
	 */
	naiRealmNames: NSArray<string>;

	/**
	 * @since 11.0
	 */
	roamingConsortiumOIs: NSArray<string>;

	/**
	 * @since 11.0
	 */
	roamingEnabled: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { domainName: string; roamingEnabled: boolean; });

	constructor(args: interop.Args<{}, NEHotspotHS20Settings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	initWithDomainNameRoamingEnabled(domainName: string, roamingEnabled: boolean): this;
}

export namespace NEHotspotHS20Settings {
	/** The initializer token objects NEHotspotHS20Settings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { domainName: string; roamingEnabled: boolean; };
}

/**
 * @since 9.0
 * @deprecated 26.0
 */
export class NEHotspotHelper extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 26.0
	 */
	static logoff(network: NEHotspotNetwork): boolean;

	/**
	 * @since 9.0
	 * @deprecated 26.0
	 */
	static registerWithOptionsQueueHandler(options: NSDictionary<string, NSObject> | null, queue: NSObject & OS_dispatch_queue, handler: (p1: NEHotspotHelperCommand) => void): boolean;

	/**
	 * @since 9.0
	 * @deprecated 26.0
	 */
	static supportedNetworkInterfaces(): NSArray<any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEHotspotHelper.Initializers>);
}

export namespace NEHotspotHelper {
	/** The initializer token objects NEHotspotHelper answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEHotspotHelperCommand extends NSObject {

	/**
	 * @since 9.0
	 */
	readonly commandType: NEHotspotHelperCommandType;

	/**
	 * @since 18.0
	 */
	readonly interface: NSObject & OS_nw_interface;

	/**
	 * @since 9.0
	 */
	readonly network: NEHotspotNetwork | null;

	/**
	 * @since 9.0
	 */
	readonly networkList: NSArray<NEHotspotNetwork> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEHotspotHelperCommand.Initializers>);

	/**
	 * @since 9.0
	 */
	createResponse(result: NEHotspotHelperResult): NEHotspotHelperResponse;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createTCPConnection(endpoint: NWEndpoint): NWTCPConnection;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createUDPSession(endpoint: NWEndpoint): NWUDPSession;
}

export namespace NEHotspotHelperCommand {
	/** The initializer token objects NEHotspotHelperCommand answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum NEHotspotHelperCommandType {

	kNEHotspotHelperCommandTypeNone = 0,

	kNEHotspotHelperCommandTypeFilterScanList = 1,

	kNEHotspotHelperCommandTypeEvaluate = 2,

	kNEHotspotHelperCommandTypeAuthenticate = 3,

	kNEHotspotHelperCommandTypePresentUI = 4,

	kNEHotspotHelperCommandTypeMaintain = 5,

	kNEHotspotHelperCommandTypeLogoff = 6
}

/**
 * @since 9.0
 */
export const enum NEHotspotHelperConfidence {

	kNEHotspotHelperConfidenceNone = 0,

	kNEHotspotHelperConfidenceLow = 1,

	kNEHotspotHelperConfidenceHigh = 2
}

/**
 * @since 9.0
 */
export class NEHotspotHelperResponse extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEHotspotHelperResponse.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 26.0
	 */
	deliver(): void;

	/**
	 * @since 9.0
	 */
	setNetwork(network: NEHotspotNetwork): void;

	/**
	 * @since 9.0
	 */
	setNetworkList(networkList: NSArray<NEHotspotNetwork> | NEHotspotNetwork[]): void;
}

export namespace NEHotspotHelperResponse {
	/** The initializer token objects NEHotspotHelperResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum NEHotspotHelperResult {

	kNEHotspotHelperResultSuccess = 0,

	kNEHotspotHelperResultFailure = 1,

	kNEHotspotHelperResultUIRequired = 2,

	kNEHotspotHelperResultCommandNotRecognized = 3,

	kNEHotspotHelperResultAuthenticationRequired = 4,

	kNEHotspotHelperResultUnsupportedNetwork = 5,

	kNEHotspotHelperResultTemporaryFailure = 6
}

/**
 * @since 9.0
 */
export class NEHotspotNetwork extends NSObject {

	/**
	 * @since 14.0
	 */
	static fetchCurrentWithCompletionHandler(completionHandler: (p1: NEHotspotNetwork | null) => void): void;

	/**
	 * @since 9.0
	 */
	readonly BSSID: string;

	/**
	 * @since 9.0
	 */
	readonly SSID: string;

	/**
	 * @since 9.0
	 */
	readonly autoJoined: boolean;

	/**
	 * @since 9.0
	 */
	readonly chosenHelper: boolean;

	/**
	 * @since 9.0
	 */
	readonly justJoined: boolean;

	/**
	 * @since 9.0
	 */
	readonly secure: boolean;

	/**
	 * @since 15.0
	 */
	readonly securityType: NEHotspotNetworkSecurityType;

	/**
	 * @since 9.0
	 */
	readonly signalStrength: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEHotspotNetwork.Initializers>);

	/**
	 * @since 9.0
	 */
	setConfidence(confidence: NEHotspotHelperConfidence): void;

	/**
	 * @since 9.0
	 */
	setPassword(password: string): void;
}

export namespace NEHotspotNetwork {
	/** The initializer token objects NEHotspotNetwork answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum NEHotspotNetworkSecurityType {

	Open = 0,

	WEP = 1,

	Personal = 2,

	Enterprise = 3,

	Unknown = 4
}

/**
 * @since 9.0
 */
export class NEIPv4Route extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static defaultRoute(): NEIPv4Route;

	/**
	 * @since 9.0
	 */
	readonly destinationAddress: string;

	/**
	 * @since 9.0
	 */
	readonly destinationSubnetMask: string;

	/**
	 * @since 9.0
	 */
	gatewayAddress: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { destinationAddress: string; subnetMask: string; });

	constructor(args: interop.Args<{}, NEIPv4Route.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithDestinationAddressSubnetMask(address: string, subnetMask: string): this;
}

export namespace NEIPv4Route {
	/** The initializer token objects NEIPv4Route answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { destinationAddress: string; subnetMask: string; };
}

/**
 * @since 9.0
 */
export class NEIPv4Settings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly addresses: NSArray<string>;

	/**
	 * @since 9.0
	 */
	excludedRoutes: NSArray<NEIPv4Route> | null;

	/**
	 * @since 9.0
	 */
	includedRoutes: NSArray<NEIPv4Route> | null;

	/**
	 * @since 9.0
	 */
	readonly subnetMasks: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 */
	constructor(o: { addresses: NSArray<string> | string[]; subnetMasks: NSArray<string> | string[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEIPv4Settings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 9.0
	 */
	initWithAddressesSubnetMasks(addresses: NSArray<string> | string[], subnetMasks: NSArray<string> | string[]): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEIPv4Settings {
	/** The initializer token objects NEIPv4Settings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { addresses: NSArray<string> | string[]; subnetMasks: NSArray<string> | string[]; } | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEIPv6Route extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static defaultRoute(): NEIPv6Route;

	/**
	 * @since 9.0
	 */
	readonly destinationAddress: string;

	/**
	 * @since 9.0
	 */
	readonly destinationNetworkPrefixLength: number;

	/**
	 * @since 9.0
	 */
	gatewayAddress: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { destinationAddress: string; networkPrefixLength: number; });

	constructor(args: interop.Args<{}, NEIPv6Route.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithDestinationAddressNetworkPrefixLength(address: string, networkPrefixLength: number): this;
}

export namespace NEIPv6Route {
	/** The initializer token objects NEIPv6Route answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { destinationAddress: string; networkPrefixLength: number; };
}

/**
 * @since 9.0
 */
export class NEIPv6Settings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly addresses: NSArray<string>;

	/**
	 * @since 9.0
	 */
	excludedRoutes: NSArray<NEIPv6Route> | null;

	/**
	 * @since 9.0
	 */
	includedRoutes: NSArray<NEIPv6Route> | null;

	/**
	 * @since 9.0
	 */
	readonly networkPrefixLengths: NSArray<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 */
	constructor(o: { addresses: NSArray<string> | string[]; networkPrefixLengths: NSArray<number> | number[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEIPv6Settings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 9.0
	 */
	initWithAddressesNetworkPrefixLengths(addresses: NSArray<string> | string[], networkPrefixLengths: NSArray<number> | number[]): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEIPv6Settings {
	/** The initializer token objects NEIPv6Settings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { addresses: NSArray<string> | string[]; networkPrefixLengths: NSArray<number> | number[]; } | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEOnDemandRule extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	DNSSearchDomainMatch: NSArray<string> | null;

	/**
	 * @since 8.0
	 */
	DNSServerAddressMatch: NSArray<string> | null;

	/**
	 * @since 8.0
	 */
	SSIDMatch: NSArray<string> | null;

	/**
	 * @since 8.0
	 */
	readonly action: NEOnDemandRuleAction;

	/**
	 * @since 8.0
	 */
	interfaceTypeMatch: NEOnDemandRuleInterfaceType;

	/**
	 * @since 8.0
	 */
	probeURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEOnDemandRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEOnDemandRule {
	/** The initializer token objects NEOnDemandRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NEOnDemandRuleAction {

	Connect = 1,

	Disconnect = 2,

	EvaluateConnection = 3,

	Ignore = 4
}

/**
 * @since 8.0
 */
export class NEOnDemandRuleConnect extends NEOnDemandRule {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEOnDemandRuleConnect.Initializers>);
}

export namespace NEOnDemandRuleConnect {
	/** The initializer token objects NEOnDemandRuleConnect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEOnDemandRuleDisconnect extends NEOnDemandRule {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEOnDemandRuleDisconnect.Initializers>);
}

export namespace NEOnDemandRuleDisconnect {
	/** The initializer token objects NEOnDemandRuleDisconnect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEOnDemandRuleEvaluateConnection extends NEOnDemandRule {

	/**
	 * @since 8.0
	 */
	connectionRules: NSArray<NEEvaluateConnectionRule> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEOnDemandRuleEvaluateConnection.Initializers>);
}

export namespace NEOnDemandRuleEvaluateConnection {
	/** The initializer token objects NEOnDemandRuleEvaluateConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEOnDemandRuleIgnore extends NEOnDemandRule {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEOnDemandRuleIgnore.Initializers>);
}

export namespace NEOnDemandRuleIgnore {
	/** The initializer token objects NEOnDemandRuleIgnore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NEOnDemandRuleInterfaceType {

	Any = 0,

	Ethernet = 1,

	WiFi = 2,

	Cellular = 3
}

/**
 * @since 10.0
 */
export class NEPacket extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 10.0
	 */
	readonly data: NSData;

	/**
	 * @since 10.0
	 */
	readonly metadata: NEFlowMetaData | null;

	/**
	 * @since 10.0
	 */
	readonly protocolFamily: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 */
	constructor(o: { data: NSData; protocolFamily: number; });

	constructor(args: interop.Args<{}, NEPacket.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 10.0
	 */
	initWithDataProtocolFamily(data: NSData, protocolFamily: number): this;
}

export namespace NEPacket {
	/** The initializer token objects NEPacket answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { data: NSData; protocolFamily: number; };
}

/**
 * @since 9.0
 */
export class NEPacketTunnelFlow extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEPacketTunnelFlow.Initializers>);

	/**
	 * @since 10.0
	 */
	readPacketObjectsWithCompletionHandler(completionHandler: (p1: NSArray<NEPacket>) => void): void;

	/**
	 * @since 9.0
	 */
	readPacketsWithCompletionHandler(completionHandler: (p1: NSArray<NSData>, p2: NSArray<number>) => void): void;

	/**
	 * @since 10.0
	 */
	writePacketObjects(packets: NSArray<NEPacket> | NEPacket[]): boolean;

	/**
	 * @since 9.0
	 */
	writePacketsWithProtocols(packets: NSArray<NSData> | NSData[], protocols: NSArray<number> | number[]): boolean;
}

export namespace NEPacketTunnelFlow {
	/** The initializer token objects NEPacketTunnelFlow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NEPacketTunnelNetworkSettings extends NETunnelNetworkSettings {

	/**
	 * @since 9.0
	 */
	IPv4Settings: NEIPv4Settings | null;

	/**
	 * @since 9.0
	 */
	IPv6Settings: NEIPv6Settings | null;

	/**
	 * @since 9.0
	 */
	MTU: number | null;

	/**
	 * @since 9.0
	 */
	tunnelOverheadBytes: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { tunnelRemoteAddress: string; }); // inherited from NETunnelNetworkSettings

	constructor(args: interop.Args<{}, NEPacketTunnelNetworkSettings.Initializers>);
}

export namespace NEPacketTunnelNetworkSettings {
	/** The initializer token objects NEPacketTunnelNetworkSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { tunnelRemoteAddress: string; };
}

/**
 * @since 9.0
 */
export class NEPacketTunnelProvider extends NETunnelProvider {

	/**
	 * @since 9.0
	 */
	readonly packetFlow: NEPacketTunnelFlow;

	/**
	 * @since 18.0
	 */
	readonly virtualInterface: NSObject & OS_nw_interface | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEPacketTunnelProvider.Initializers>);

	/**
	 * @since 9.0
	 */
	cancelTunnelWithError(error: NSError | null): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createTCPConnectionThroughTunnelToEndpointEnableTLSTLSParametersDelegate(remoteEndpoint: NWEndpoint, enableTLS: boolean, TLSParameters: NWTLSParameters | null, delegate: any | null): NWTCPConnection;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createUDPSessionThroughTunnelToEndpointFromEndpoint(remoteEndpoint: NWEndpoint, localEndpoint: NWHostEndpoint | null): NWUDPSession;

	/**
	 * @since 9.0
	 */
	startTunnelWithOptionsCompletionHandler(options: NSDictionary<string, NSObject> | null, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	stopTunnelWithReasonCompletionHandler(reason: NEProviderStopReason, completionHandler: () => void): void;
}

export namespace NEPacketTunnelProvider {
	/** The initializer token objects NEPacketTunnelProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class NEPrivateLTENetwork extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 15.0
	 */
	mobileCountryCode: string;

	/**
	 * @since 15.0
	 */
	mobileNetworkCode: string;

	/**
	 * @since 15.0
	 */
	trackingAreaCode: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEPrivateLTENetwork.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEPrivateLTENetwork {
	/** The initializer token objects NEPrivateLTENetwork answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEProvider extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly defaultPath: NWPath | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEProvider.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createTCPConnectionToEndpointEnableTLSTLSParametersDelegate(remoteEndpoint: NWEndpoint, enableTLS: boolean, TLSParameters: NWTLSParameters | null, delegate: any | null): NWTCPConnection;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	createUDPSessionToEndpointFromEndpoint(remoteEndpoint: NWEndpoint, localEndpoint: NWHostEndpoint | null): NWUDPSession;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	displayMessageCompletionHandler(message: string, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 9.0
	 */
	sleepWithCompletionHandler(completionHandler: () => void): void;

	/**
	 * @since 9.0
	 */
	wake(): void;
}

export namespace NEProvider {
	/** The initializer token objects NEProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum NEProviderStopReason {

	None = 0,

	UserInitiated = 1,

	ProviderFailed = 2,

	NoNetworkAvailable = 3,

	UnrecoverableNetworkChange = 4,

	ProviderDisabled = 5,

	AuthenticationCanceled = 6,

	ConfigurationFailed = 7,

	IdleTimeout = 8,

	ConfigurationDisabled = 9,

	ConfigurationRemoved = 10,

	Superceded = 11,

	UserLogout = 12,

	UserSwitch = 13,

	ConnectionFailed = 14,

	Sleep = 15,

	AppUpdate = 16,

	InternalError = 17
}

/**
 * @since 9.0
 */
export class NEProxyServer extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	readonly address: string;

	/**
	 * @since 9.0
	 */
	authenticationRequired: boolean;

	/**
	 * @since 9.0
	 */
	password: string | null;

	/**
	 * @since 9.0
	 */
	readonly port: number;

	/**
	 * @since 9.0
	 */
	username: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 */
	constructor(o: { address: string; port: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEProxyServer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 9.0
	 */
	initWithAddressPort(address: string, port: number): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEProxyServer {
	/** The initializer token objects NEProxyServer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { address: string; port: number; } | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NEProxySettings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	HTTPEnabled: boolean;

	/**
	 * @since 9.0
	 */
	HTTPSEnabled: boolean;

	/**
	 * @since 9.0
	 */
	HTTPSServer: NEProxyServer | null;

	/**
	 * @since 9.0
	 */
	HTTPServer: NEProxyServer | null;

	/**
	 * @since 9.0
	 */
	autoProxyConfigurationEnabled: boolean;

	/**
	 * @since 9.0
	 */
	exceptionList: NSArray<string> | null;

	/**
	 * @since 9.0
	 */
	excludeSimpleHostnames: boolean;

	/**
	 * @since 9.0
	 */
	matchDomains: NSArray<string> | null;

	/**
	 * @since 9.0
	 */
	proxyAutoConfigurationJavaScript: string | null;

	/**
	 * @since 9.0
	 */
	proxyAutoConfigurationURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEProxySettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEProxySettings {
	/** The initializer token objects NEProxySettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NERelay extends NSObject implements NSCopying, NSSecureCoding {

	HTTP2RelayURL: NSURL | null;

	HTTP3RelayURL: NSURL | null;

	additionalHTTPHeaderFields: NSDictionary<string, string>;

	dnsOverHTTPSURL: NSURL | null;

	identityData: NSData | null;

	identityDataPassword: string | null;

	rawPublicKeys: NSArray<NSData> | null;

	syntheticDNSAnswerIPv4Prefix: string | null;

	syntheticDNSAnswerIPv6Prefix: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NERelay.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NERelay {
	/** The initializer token objects NERelay answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export var NERelayClientErrorDomain: string;

/**
 * @since 17.0
 */
export var NERelayConfigurationDidChangeNotification: string;

/**
 * @since 17.0
 */
export var NERelayErrorDomain: string;

/**
 * @since 17.0
 */
export class NERelayManager extends NSObject {

	static loadAllManagersFromPreferencesWithCompletionHandler(completionHandler: (p1: NSArray<NERelayManager>, p2: NSError | null) => void): void;

	static sharedManager(): NERelayManager;

	UIToggleEnabled: boolean;

	/**
	 * @since 26.0
	 */
	allowDNSFailover: boolean;

	enabled: boolean;

	excludedDomains: NSArray<string> | null;

	excludedFQDNs: NSArray<string> | null;

	localizedDescription: string | null;

	matchDomains: NSArray<string> | null;

	matchFQDNs: NSArray<string> | null;

	onDemandRules: NSArray<NEOnDemandRule> | null;

	relays: NSArray<NERelay> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NERelayManager.Initializers>);

	/**
	 * @since 18.0
	 */
	getLastClientErrorsCompletionHandler(seconds: number, completionHandler: (p1: NSArray<NSError> | null) => void): void;

	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NERelayManager {
	/** The initializer token objects NERelayManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum NERelayManagerClientError {

	None = 1,

	DNSFailed = 2,

	ServerUnreachable = 3,

	ServerDisconnected = 4,

	CertificateMissing = 5,

	CertificateInvalid = 6,

	CertificateExpired = 7,

	ServerCertificateInvalid = 8,

	ServerCertificateExpired = 9,

	Other = 10,

	PvDConfigurationTruncated = 11
}

/**
 * @since 17.0
 */
export const enum NERelayManagerError {

	ConfigurationInvalid = 1,

	ConfigurationDisabled = 2,

	ConfigurationStale = 3,

	ConfigurationCannotBeRemoved = 4
}

/**
 * @since 13.0
 */
export const enum NETrafficDirection {

	Any = 0,

	Inbound = 1,

	Outbound = 2
}

/**
 * @since 9.0
 */
export class NETunnelNetworkSettings extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	DNSSettings: NEDNSSettings | null;

	/**
	 * @since 9.0
	 */
	proxySettings: NEProxySettings | null;

	/**
	 * @since 9.0
	 */
	readonly tunnelRemoteAddress: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { tunnelRemoteAddress: string; });

	constructor(args: interop.Args<{}, NETunnelNetworkSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithTunnelRemoteAddress(address: string): this;
}

export namespace NETunnelNetworkSettings {
	/** The initializer token objects NETunnelNetworkSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { tunnelRemoteAddress: string; };
}

/**
 * @since 9.0
 */
export class NETunnelProvider extends NEProvider {

	/**
	 * @since 9.0
	 */
	readonly appRules: NSArray<NEAppRule> | null;

	/**
	 * @since 9.0
	 */
	readonly protocolConfiguration: NEVPNProtocol;

	/**
	 * @since 9.0
	 */
	reasserting: boolean;

	/**
	 * @since 9.0
	 */
	readonly routingMethod: NETunnelProviderRoutingMethod;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NETunnelProvider.Initializers>);

	/**
	 * @since 9.0
	 */
	handleAppMessageCompletionHandler(messageData: NSData, completionHandler: (p1: NSData | null) => void | null): void;

	/**
	 * @since 9.0
	 */
	setTunnelNetworkSettingsCompletionHandler(tunnelNetworkSettings: NETunnelNetworkSettings | null, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace NETunnelProvider {
	/** The initializer token objects NETunnelProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum NETunnelProviderError {

	NetworkSettingsInvalid = 1,

	NetworkSettingsCanceled = 2,

	NetworkSettingsFailed = 3
}

/**
 * @since 9.0
 */
export var NETunnelProviderErrorDomain: string;

/**
 * @since 9.0
 */
export class NETunnelProviderManager extends NEVPNManager {

	/**
	 * @since 9.0
	 */
	static loadAllFromPreferencesWithCompletionHandler(completionHandler: (p1: NSArray<NETunnelProviderManager> | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	readonly routingMethod: NETunnelProviderRoutingMethod;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NETunnelProviderManager.Initializers>);

	/**
	 * @since 9.0
	 */
	copyAppRules(): NSArray<NEAppRule> | null;
}

export namespace NETunnelProviderManager {
	/** The initializer token objects NETunnelProviderManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class NETunnelProviderProtocol extends NEVPNProtocol {

	/**
	 * @since 9.0
	 */
	providerBundleIdentifier: string | null;

	/**
	 * @since 9.0
	 */
	providerConfiguration: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NETunnelProviderProtocol.Initializers>);
}

export namespace NETunnelProviderProtocol {
	/** The initializer token objects NETunnelProviderProtocol answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum NETunnelProviderRoutingMethod {

	DestinationIP = 1,

	SourceApplication = 2,

	NetworkRule = 3
}

/**
 * @since 9.0
 */
export class NETunnelProviderSession extends NEVPNConnection {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NETunnelProviderSession.Initializers>);

	/**
	 * @since 9.0
	 */
	sendProviderMessageReturnErrorResponseHandler(messageData: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, responseHandler: (p1: NSData | null) => void | null): boolean;

	/**
	 * @since 9.0
	 */
	startTunnelWithOptionsAndReturnError(options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	stopTunnel(): void;
}

export namespace NETunnelProviderSession {
	/** The initializer token objects NETunnelProviderSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export class NEURLFilter extends NSObject {

	/**
	 * @since 26.0
	 */
	static verdictForURLCompletionHandler(url: NSURL, completionHandler: (p1: NEURLFilterVerdict) => void): void;
}

export namespace NEURLFilter {
	/** The initializer token objects NEURLFilter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export const enum NEURLFilterVerdict {

	Unknown = 1,

	Allow = 2,

	Deny = 3
}

/**
 * @since 8.0
 */
export var NEVPNConfigurationChangeNotification: string;

/**
 * @since 8.0
 */
export class NEVPNConnection extends NSObject {

	/**
	 * @since 9.0
	 */
	readonly connectedDate: Date | null;

	/**
	 * @since 10.0
	 */
	readonly manager: NEVPNManager;

	/**
	 * @since 8.0
	 */
	readonly status: NEVPNStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEVPNConnection.Initializers>);

	/**
	 * @since 16.0
	 */
	fetchLastDisconnectErrorWithCompletionHandler(handler: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	startVPNTunnelAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	startVPNTunnelWithOptionsAndReturnError(options: NSDictionary<string, NSObject> | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 */
	stopVPNTunnel(): void;
}

export namespace NEVPNConnection {
	/** The initializer token objects NEVPNConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum NEVPNConnectionError {

	Overslept = 1,

	NoNetworkAvailable = 2,

	UnrecoverableNetworkChange = 3,

	ConfigurationFailed = 4,

	ServerAddressResolutionFailed = 5,

	ServerNotResponding = 6,

	ServerDead = 7,

	AuthenticationFailed = 8,

	ClientCertificateInvalid = 9,

	ClientCertificateNotYetValid = 10,

	ClientCertificateExpired = 11,

	PluginFailed = 12,

	ConfigurationNotFound = 13,

	PluginDisabled = 14,

	NegotiationFailed = 15,

	ServerDisconnected = 16,

	ServerCertificateInvalid = 17,

	ServerCertificateNotYetValid = 18,

	ServerCertificateExpired = 19
}

/**
 * @since 16.0
 */
export var NEVPNConnectionErrorDomain: string;

/**
 * @since 9.0
 */
export var NEVPNConnectionStartOptionPassword: string;

/**
 * @since 9.0
 */
export var NEVPNConnectionStartOptionUsername: string;

/**
 * @since 8.0
 */
export const enum NEVPNError {

	ConfigurationInvalid = 1,

	ConfigurationDisabled = 2,

	ConnectionFailed = 3,

	ConfigurationStale = 4,

	ConfigurationReadWriteFailed = 5,

	ConfigurationUnknown = 6
}

/**
 * @since 8.0
 */
export var NEVPNErrorDomain: string;

/**
 * @since 8.0
 */
export const enum NEVPNIKEAuthenticationMethod {

	None = 0,

	Certificate = 1,

	SharedSecret = 2
}

/**
 * @since 8.3
 */
export const enum NEVPNIKEv2CertificateType {

	RSA = 1,

	ECDSA256 = 2,

	ECDSA384 = 3,

	ECDSA521 = 4,

	Ed25519 = 5,

	RSAPSS = 6
}

/**
 * @since 8.0
 */
export const enum NEVPNIKEv2DeadPeerDetectionRate {

	None = 0,

	Low = 1,

	Medium = 2,

	High = 3
}

/**
 * @since 8.0
 */
export const enum NEVPNIKEv2DiffieHellmanGroup {

	GroupInvalid = 0,

	Group1 = 1,

	Group2 = 2,

	Group5 = 5,

	Group14 = 14,

	Group15 = 15,

	Group16 = 16,

	Group17 = 17,

	Group18 = 18,

	Group19 = 19,

	Group20 = 20,

	Group21 = 21,

	Group31 = 31,

	Group32 = 32
}

/**
 * @since 8.0
 */
export const enum NEVPNIKEv2EncryptionAlgorithm {

	AlgorithmDES = 1,

	Algorithm3DES = 2,

	AlgorithmAES128 = 3,

	AlgorithmAES256 = 4,

	AlgorithmAES128GCM = 5,

	AlgorithmAES256GCM = 6,

	AlgorithmChaCha20Poly1305 = 7
}

/**
 * @since 8.0
 */
export const enum NEVPNIKEv2IntegrityAlgorithm {

	SHA96 = 1,

	SHA160 = 2,

	SHA256 = 3,

	SHA384 = 4,

	SHA512 = 5
}

/**
 * @since 18.0
 */
export class NEVPNIKEv2PPKConfiguration extends NSObject implements NSCopying {

	readonly identifier: string;

	isMandatory: boolean;

	readonly keychainReference: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { identifier: string; keychainReference: NSData; });

	constructor(args: interop.Args<{}, NEVPNIKEv2PPKConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithIdentifierKeychainReference(identifier: string, keychainReference: NSData): this;
}

export namespace NEVPNIKEv2PPKConfiguration {
	/** The initializer token objects NEVPNIKEv2PPKConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; keychainReference: NSData; };
}

/**
 * @since 26.0
 */
export const enum NEVPNIKEv2PostQuantumKeyExchangeMethod {

	MethodNone = 0,

	Method36 = 36,

	Method37 = 37
}

/**
 * @since 8.0
 */
export class NEVPNIKEv2SecurityAssociationParameters extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	diffieHellmanGroup: NEVPNIKEv2DiffieHellmanGroup;

	/**
	 * @since 8.0
	 */
	encryptionAlgorithm: NEVPNIKEv2EncryptionAlgorithm;

	/**
	 * @since 8.0
	 */
	integrityAlgorithm: NEVPNIKEv2IntegrityAlgorithm;

	/**
	 * @since 8.0
	 */
	lifetimeMinutes: number;

	/**
	 * @since 26.0
	 */
	postQuantumKeyExchangeMethods: NSArray<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEVPNIKEv2SecurityAssociationParameters.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEVPNIKEv2SecurityAssociationParameters {
	/** The initializer token objects NEVPNIKEv2SecurityAssociationParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum NEVPNIKEv2TLSVersion {

	VersionDefault = 0,

	Version1_0 = 1,

	Version1_1 = 2,

	Version1_2 = 3,

	Version1_3 = 4
}

/**
 * @since 8.0
 */
export class NEVPNManager extends NSObject {

	/**
	 * @since 8.0
	 */
	static sharedManager(): NEVPNManager;

	/**
	 * @since 8.0
	 */
	readonly connection: NEVPNConnection;

	/**
	 * @since 8.0
	 */
	enabled: boolean;

	/**
	 * @since 8.0
	 */
	localizedDescription: string | null;

	/**
	 * @since 8.0
	 */
	onDemandEnabled: boolean;

	/**
	 * @since 8.0
	 */
	onDemandRules: NSArray<NEOnDemandRule> | null;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	protocol: NEVPNProtocol | null;

	/**
	 * @since 9.0
	 */
	protocolConfiguration: NEVPNProtocol | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NEVPNManager.Initializers>);

	/**
	 * @since 8.0
	 */
	loadFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	removeFromPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	saveToPreferencesWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace NEVPNManager {
	/** The initializer token objects NEVPNManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class NEVPNProtocol extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	disconnectOnSleep: boolean;

	/**
	 * @since 14.2
	 */
	enforceRoutes: boolean;

	/**
	 * @since 16.4
	 */
	excludeAPNs: boolean;

	/**
	 * @since 16.4
	 */
	excludeCellularServices: boolean;

	/**
	 * @since 17.4
	 */
	excludeDeviceCommunication: boolean;

	/**
	 * @since 14.2
	 */
	excludeLocalNetworks: boolean;

	/**
	 * @since 8.0
	 */
	identityData: NSData | null;

	/**
	 * @since 8.0
	 */
	identityDataPassword: string | null;

	/**
	 * @since 9.0
	 */
	identityReference: NSData | null;

	/**
	 * @since 14.0
	 */
	includeAllNetworks: boolean;

	/**
	 * @since 8.0
	 */
	passwordReference: NSData | null;

	/**
	 * @since 9.0
	 */
	proxySettings: NEProxySettings | null;

	/**
	 * @since 8.0
	 */
	serverAddress: string | null;

	/**
	 * @since 18.0
	 */
	sliceUUID: string | null;

	/**
	 * @since 8.0
	 */
	username: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEVPNProtocol.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NEVPNProtocol {
	/** The initializer token objects NEVPNProtocol answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEVPNProtocolIKEv2 extends NEVPNProtocolIPSec {

	/**
	 * @since 8.0
	 */
	readonly IKESecurityAssociationParameters: NEVPNIKEv2SecurityAssociationParameters;

	/**
	 * @since 26.0
	 */
	allowPostQuantumKeyExchangeFallback: boolean;

	/**
	 * @since 8.3
	 */
	certificateType: NEVPNIKEv2CertificateType;

	/**
	 * @since 8.0
	 */
	readonly childSecurityAssociationParameters: NEVPNIKEv2SecurityAssociationParameters;

	/**
	 * @since 8.0
	 */
	deadPeerDetectionRate: NEVPNIKEv2DeadPeerDetectionRate;

	/**
	 * @since 9.0
	 */
	disableMOBIKE: boolean;

	/**
	 * @since 9.0
	 */
	disableRedirect: boolean;

	/**
	 * @since 13.0
	 */
	enableFallback: boolean;

	/**
	 * @since 9.0
	 */
	enablePFS: boolean;

	/**
	 * @since 9.0
	 */
	enableRevocationCheck: boolean;

	/**
	 * @since 11.0
	 */
	maximumTLSVersion: NEVPNIKEv2TLSVersion;

	/**
	 * @since 11.0
	 */
	minimumTLSVersion: NEVPNIKEv2TLSVersion;

	/**
	 * @since 14.0
	 */
	mtu: number;

	/**
	 * @since 18.0
	 */
	ppkConfiguration: NEVPNIKEv2PPKConfiguration | null;

	/**
	 * @since 8.0
	 */
	serverCertificateCommonName: string | null;

	/**
	 * @since 8.0
	 */
	serverCertificateIssuerCommonName: string | null;

	/**
	 * @since 9.0
	 */
	strictRevocationCheck: boolean;

	/**
	 * @since 9.0
	 */
	useConfigurationAttributeInternalIPSubnet: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEVPNProtocolIKEv2.Initializers>);
}

export namespace NEVPNProtocolIKEv2 {
	/** The initializer token objects NEVPNProtocolIKEv2 answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NEVPNProtocolIPSec extends NEVPNProtocol {

	/**
	 * @since 8.0
	 */
	authenticationMethod: NEVPNIKEAuthenticationMethod;

	/**
	 * @since 8.0
	 */
	localIdentifier: string | null;

	/**
	 * @since 8.0
	 */
	remoteIdentifier: string | null;

	/**
	 * @since 8.0
	 */
	sharedSecretReference: NSData | null;

	/**
	 * @since 8.0
	 */
	useExtendedAuthentication: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NEVPNProtocolIPSec.Initializers>);
}

export namespace NEVPNProtocolIPSec {
	/** The initializer token objects NEVPNProtocolIPSec answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NEVPNStatus {

	Invalid = 0,

	Disconnected = 1,

	Connecting = 2,

	Connected = 3,

	Reasserting = 4,

	Disconnecting = 5
}

/**
 * @since 8.0
 */
export var NEVPNStatusDidChangeNotification: string;

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWBonjourServiceEndpoint extends NWEndpoint {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	static endpointWithNameTypeDomain(name: string, type: string, domain: string): NWBonjourServiceEndpoint;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly domain: string;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly name: string;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NWBonjourServiceEndpoint.Initializers>);
}

export namespace NWBonjourServiceEndpoint {
	/** The initializer token objects NWBonjourServiceEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWEndpoint extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NWEndpoint.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NWEndpoint {
	/** The initializer token objects NWEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWHostEndpoint extends NWEndpoint {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	static endpointWithHostnamePort(hostname: string, port: string): NWHostEndpoint;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly hostname: string;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly port: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NWHostEndpoint.Initializers>);
}

export namespace NWHostEndpoint {
	/** The initializer token objects NWHostEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWPath extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly constrained: boolean;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly expensive: boolean;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly status: NWPathStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NWPath.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	isEqualToPath(path: NWPath): boolean;
}

export namespace NWPath {
	/** The initializer token objects NWPath answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export const enum NWPathStatus {

	Invalid = 0,

	Satisfied = 1,

	Unsatisfied = 2,

	Satisfiable = 3
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWTCPConnection extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly connectedPath: NWPath | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly endpoint: NWEndpoint;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly error: NSError | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly hasBetterPath: boolean;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly localAddress: NWEndpoint | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly remoteAddress: NWEndpoint | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly state: NWTCPConnectionState;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly txtRecord: NSData | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly viable: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	constructor(o: { upgradeForConnection: NWTCPConnection; });

	constructor(args: interop.Args<{}, NWTCPConnection.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	cancel(): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	initWithUpgradeForConnection(connection: NWTCPConnection): this;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readLengthCompletionHandler(length: number, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readMinimumLengthMaximumLengthCompletionHandler(minimum: number, maximum: number, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	writeClose(): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	writeCompletionHandler(data: NSData, completion: (p1: NSError | null) => void): void;
}

export namespace NWTCPConnection {
	/** The initializer token objects NWTCPConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { upgradeForConnection: NWTCPConnection; };
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export interface NWTCPConnectionAuthenticationDelegate extends NSObjectProtocol {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	evaluateTrustForConnectionPeerCertificateChainCompletionHandler?(connection: NWTCPConnection, peerCertificateChain: NSArray<any> | any[], completion: (p1: any) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	provideIdentityForConnectionCompletionHandler?(connection: NWTCPConnection, completion: (p1: any, p2: NSArray<any>) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	shouldEvaluateTrustForConnection?(connection: NWTCPConnection): boolean;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	shouldProvideIdentityForConnection?(connection: NWTCPConnection): boolean;
}
export var NWTCPConnectionAuthenticationDelegate: {

	prototype: NWTCPConnectionAuthenticationDelegate;
};

/**
 * @since 9.0
 * @deprecated 18.0
 */
export const enum NWTCPConnectionState {

	Invalid = 0,

	Connecting = 1,

	Waiting = 2,

	Connected = 3,

	Disconnected = 4,

	Cancelled = 5
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWTLSParameters extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	SSLCipherSuites: NSSet<number> | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	TLSSessionID: NSData | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	maximumSSLProtocolVersion: number;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	minimumSSLProtocolVersion: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NWTLSParameters.Initializers>);
}

export namespace NWTLSParameters {
	/** The initializer token objects NWTLSParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export class NWUDPSession extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly currentPath: NWPath | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly endpoint: NWEndpoint;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly hasBetterPath: boolean;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly maximumDatagramLength: number;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly resolvedEndpoint: NWEndpoint | null;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly state: NWUDPSessionState;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	readonly viable: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	constructor(o: { upgradeForSession: NWUDPSession; });

	constructor(args: interop.Args<{}, NWUDPSession.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	cancel(): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	initWithUpgradeForSession(session: NWUDPSession): this;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	setReadHandlerMaxDatagrams(handler: (p1: NSArray<NSData> | null, p2: NSError | null) => void, maxDatagrams: number): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	tryNextResolvedEndpoint(): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	writeDatagramCompletionHandler(datagram: NSData, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	writeMultipleDatagramsCompletionHandler(datagramArray: NSArray<NSData> | NSData[], completionHandler: (p1: NSError | null) => void): void;
}

export namespace NWUDPSession {
	/** The initializer token objects NWUDPSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { upgradeForSession: NWUDPSession; };
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export const enum NWUDPSessionState {

	Invalid = 0,

	Waiting = 1,

	Preparing = 2,

	Ready = 3,

	Failed = 4,

	Cancelled = 5
}

/**
 * @since 9.0
 */
export var kNEHotspotHelperOptionDisplayName: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { NEHotspotHelperCommand } from "ns:native/ios/NetworkExtension";

export interface NSMutableURLRequest {

	/**
	 * @since 9.0
	 */
	bindToHotspotHelperCommand(command: NEHotspotHelperCommand): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NetworkExtension": typeof import("ns:native/ios/NetworkExtension");
	}
}

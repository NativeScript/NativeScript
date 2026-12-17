/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MultipeerConnectivity" {
import type * as interop from "ns:interop";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSInputStream, NSOutputStream, NSProgress, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/UIKit";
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
 * @since 7.0
 * @deprecated 27.0
 */
export class MCAdvertiserAssistant extends NSObject {

	delegate: MCAdvertiserAssistantDelegate | null;

	readonly discoveryInfo: NSDictionary<string, string> | null;

	readonly serviceType: string;

	readonly session: MCSession;

	constructor(); // inherited from NSObject

	constructor(o: { serviceType: string; discoveryInfo: NSDictionary<string, string> | null; session: MCSession; });

	constructor(args: interop.Args<{}, MCAdvertiserAssistant.Initializers>);

	initWithServiceTypeDiscoveryInfoSession(serviceType: string, info: NSDictionary<string, string> | null, session: MCSession): this;

	start(): void;

	stop(): void;
}

export namespace MCAdvertiserAssistant {
	/** The initializer token objects MCAdvertiserAssistant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { serviceType: string; discoveryInfo: NSDictionary<string, string> | null; session: MCSession; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export interface MCAdvertiserAssistantDelegate extends NSObjectProtocol {

	advertiserAssistantDidDismissInvitation?(advertiserAssistant: MCAdvertiserAssistant): void;

	advertiserAssistantWillPresentInvitation?(advertiserAssistant: MCAdvertiserAssistant): void;
}
export var MCAdvertiserAssistantDelegate: {

	prototype: MCAdvertiserAssistantDelegate;
};

/**
 * @since 7.0
 * @deprecated 27.0
 */
export class MCBrowserViewController extends UIViewController implements MCNearbyServiceBrowserDelegate {

	readonly browser: MCNearbyServiceBrowser | null;

	delegate: MCBrowserViewControllerDelegate | null;

	maximumNumberOfPeers: number;

	minimumNumberOfPeers: number;

	readonly session: MCSession;

	constructor(); // inherited from NSObject

	constructor(o: { browser: MCNearbyServiceBrowser; session: MCSession; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { serviceType: string; session: MCSession; });

	constructor(args: interop.Args<{}, MCBrowserViewController.Initializers>);

	browserDidNotStartBrowsingForPeers(browser: MCNearbyServiceBrowser, error: NSError): void;

	browserFoundPeerWithDiscoveryInfo(browser: MCNearbyServiceBrowser, peerID: MCPeerID, info: NSDictionary<string, string> | null): void;

	browserLostPeer(browser: MCNearbyServiceBrowser, peerID: MCPeerID): void;

	initWithBrowserSession(browser: MCNearbyServiceBrowser, session: MCSession): this;

	initWithServiceTypeSession(serviceType: string, session: MCSession): this;
}

export namespace MCBrowserViewController {
	/** The initializer token objects MCBrowserViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { browser: MCNearbyServiceBrowser; session: MCSession; } | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { serviceType: string; session: MCSession; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export interface MCBrowserViewControllerDelegate extends NSObjectProtocol {

	browserViewControllerDidFinish(browserViewController: MCBrowserViewController): void;

	browserViewControllerShouldPresentNearbyPeerWithDiscoveryInfo?(browserViewController: MCBrowserViewController, peerID: MCPeerID, info: NSDictionary<string, string> | null): boolean;

	browserViewControllerWasCancelled(browserViewController: MCBrowserViewController): void;
}
export var MCBrowserViewControllerDelegate: {

	prototype: MCBrowserViewControllerDelegate;
};

/**
 * @since 7.0
 * @deprecated 27.0
 */
export const enum MCEncryptionPreference {

	Optional = 0,

	Required = 1,

	None = 2
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export const enum MCErrorCode {

	Unknown = 0,

	NotConnected = 1,

	InvalidParameter = 2,

	Unsupported = 3,

	TimedOut = 4,

	Cancelled = 5,

	Unavailable = 6
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export var MCErrorDomain: string;

/**
 * @since 7.0
 * @deprecated 27.0
 */
export class MCNearbyServiceAdvertiser extends NSObject {

	delegate: MCNearbyServiceAdvertiserDelegate | null;

	readonly discoveryInfo: NSDictionary<string, string> | null;

	readonly myPeerID: MCPeerID;

	readonly serviceType: string;

	constructor(); // inherited from NSObject

	constructor(o: { peer: MCPeerID; discoveryInfo: NSDictionary<string, string> | null; serviceType: string; });

	constructor(args: interop.Args<{}, MCNearbyServiceAdvertiser.Initializers>);

	initWithPeerDiscoveryInfoServiceType(myPeerID: MCPeerID, info: NSDictionary<string, string> | null, serviceType: string): this;

	startAdvertisingPeer(): void;

	stopAdvertisingPeer(): void;
}

export namespace MCNearbyServiceAdvertiser {
	/** The initializer token objects MCNearbyServiceAdvertiser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { peer: MCPeerID; discoveryInfo: NSDictionary<string, string> | null; serviceType: string; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export interface MCNearbyServiceAdvertiserDelegate extends NSObjectProtocol {

	advertiserDidNotStartAdvertisingPeer?(advertiser: MCNearbyServiceAdvertiser, error: NSError): void;

	advertiserDidReceiveInvitationFromPeerWithContextInvitationHandler(advertiser: MCNearbyServiceAdvertiser, peerID: MCPeerID, context: NSData | null, invitationHandler: (p1: boolean, p2: MCSession | null) => void): void;
}
export var MCNearbyServiceAdvertiserDelegate: {

	prototype: MCNearbyServiceAdvertiserDelegate;
};

/**
 * @since 7.0
 * @deprecated 27.0
 */
export class MCNearbyServiceBrowser extends NSObject {

	delegate: MCNearbyServiceBrowserDelegate | null;

	readonly myPeerID: MCPeerID;

	readonly serviceType: string;

	constructor(); // inherited from NSObject

	constructor(o: { peer: MCPeerID; serviceType: string; });

	constructor(args: interop.Args<{}, MCNearbyServiceBrowser.Initializers>);

	initWithPeerServiceType(myPeerID: MCPeerID, serviceType: string): this;

	invitePeerToSessionWithContextTimeout(peerID: MCPeerID, session: MCSession, context: NSData | null, timeout: number): void;

	startBrowsingForPeers(): void;

	stopBrowsingForPeers(): void;
}

export namespace MCNearbyServiceBrowser {
	/** The initializer token objects MCNearbyServiceBrowser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { peer: MCPeerID; serviceType: string; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export interface MCNearbyServiceBrowserDelegate extends NSObjectProtocol {

	browserDidNotStartBrowsingForPeers?(browser: MCNearbyServiceBrowser, error: NSError): void;

	browserFoundPeerWithDiscoveryInfo(browser: MCNearbyServiceBrowser, peerID: MCPeerID, info: NSDictionary<string, string> | null): void;

	browserLostPeer(browser: MCNearbyServiceBrowser, peerID: MCPeerID): void;
}
export var MCNearbyServiceBrowserDelegate: {

	prototype: MCNearbyServiceBrowserDelegate;
};

/**
 * @since 7.0
 * @deprecated 27.0
 */
export class MCPeerID extends NSObject implements NSCopying, NSSecureCoding {

	readonly displayName: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { displayName: string; });

	constructor(args: interop.Args<{}, MCPeerID.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDisplayName(myDisplayName: string): this;
}

export namespace MCPeerID {
	/** The initializer token objects MCPeerID answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { displayName: string; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export class MCSession extends NSObject {

	readonly connectedPeers: NSArray<MCPeerID>;

	delegate: MCSessionDelegate | null;

	readonly encryptionPreference: MCEncryptionPreference;

	readonly myPeerID: MCPeerID;

	readonly securityIdentity: NSArray<any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { peer: MCPeerID; });

	constructor(o: { peer: MCPeerID; securityIdentity: NSArray<any> | any[] | null; encryptionPreference: MCEncryptionPreference; });

	constructor(args: interop.Args<{}, MCSession.Initializers>);

	cancelConnectPeer(peerID: MCPeerID): void;

	connectPeerWithNearbyConnectionData(peerID: MCPeerID, data: NSData): void;

	disconnect(): void;

	initWithPeer(myPeerID: MCPeerID): this;

	initWithPeerSecurityIdentityEncryptionPreference(myPeerID: MCPeerID, identity: NSArray<any> | any[] | null, encryptionPreference: MCEncryptionPreference): this;

	nearbyConnectionDataForPeerWithCompletionHandler(peerID: MCPeerID, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	sendDataToPeersWithModeError(data: NSData, peerIDs: NSArray<MCPeerID> | MCPeerID[], mode: MCSessionSendDataMode, error?: interop.Reference<NSError>): boolean;

	sendResourceAtURLWithNameToPeerWithCompletionHandler(resourceURL: NSURL, resourceName: string, peerID: MCPeerID, completionHandler: (p1: NSError | null) => void | null): NSProgress | null;

	startStreamWithNameToPeerError(streamName: string, peerID: MCPeerID, error?: interop.Reference<NSError>): NSOutputStream | null;
}

export namespace MCSession {
	/** The initializer token objects MCSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { peer: MCPeerID; } | { peer: MCPeerID; securityIdentity: NSArray<any> | any[] | null; encryptionPreference: MCEncryptionPreference; };
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export interface MCSessionDelegate extends NSObjectProtocol {

	sessionDidFinishReceivingResourceWithNameFromPeerAtURLWithError(session: MCSession, resourceName: string, peerID: MCPeerID, localURL: NSURL | null, error: NSError | null): void;

	sessionDidReceiveCertificateFromPeerCertificateHandler?(session: MCSession, certificate: NSArray<any> | any[] | null, peerID: MCPeerID, certificateHandler: (p1: boolean) => void): void;

	sessionDidReceiveDataFromPeer(session: MCSession, data: NSData, peerID: MCPeerID): void;

	sessionDidReceiveStreamWithNameFromPeer(session: MCSession, stream: NSInputStream, streamName: string, peerID: MCPeerID): void;

	sessionDidStartReceivingResourceWithNameFromPeerWithProgress(session: MCSession, resourceName: string, peerID: MCPeerID, progress: NSProgress): void;

	sessionPeerDidChangeState(session: MCSession, peerID: MCPeerID, state: MCSessionState): void;
}
export var MCSessionDelegate: {

	prototype: MCSessionDelegate;
};

/**
 * @since 7.0
 * @deprecated 27.0
 */
export const enum MCSessionSendDataMode {

	Reliable = 0,

	Unreliable = 1
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export const enum MCSessionState {

	NotConnected = 0,

	Connecting = 1,

	Connected = 2
}

/**
 * @since 7.0
 * @deprecated 27.0
 */
export var kMCSessionMaximumNumberOfPeers: number;

/**
 * @since 7.0
 * @deprecated 27.0
 */
export var kMCSessionMinimumNumberOfPeers: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MultipeerConnectivity": typeof import("ns:native/ios/MultipeerConnectivity");
	}
}

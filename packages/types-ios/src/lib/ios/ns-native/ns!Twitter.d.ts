/// <reference path="./ns!Accounts.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!Social.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Twitter" {
import type * as interop from "ns:interop";
import { ACAccount } from "ns:native/ios/Accounts";
import { NSBundle, NSCoder, NSData, NSDictionary, NSError, NSHTTPURLResponse, NSURL, NSURLRequest } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { SLComposeViewControllerResult, SLRequestMethod } from "ns:native/ios/Social";
import { UIImage, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Social";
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
 * @since 5.0
 * @deprecated 6.0
 */
export class TWRequest extends NSObject {

	readonly URL: NSURL;

	account: ACAccount;

	readonly parameters: NSDictionary<any, any>;

	readonly requestMethod: SLRequestMethod;

	constructor(); // inherited from NSObject

	constructor(o: { URL: NSURL; parameters: NSDictionary<any, any>; requestMethod: SLRequestMethod; });

	constructor(args: interop.Args<{}, TWRequest.Initializers>);

	addMultiPartDataWithNameType(data: NSData, name: string, type: string): void;

	initWithURLParametersRequestMethod(url: NSURL, parameters: NSDictionary<any, any>, requestMethod: SLRequestMethod): this;

	performRequestWithHandler(handler: (p1: NSData, p2: NSHTTPURLResponse, p3: NSError) => void): void;

	signedURLRequest(): NSURLRequest;
}

export namespace TWRequest {
	/** The initializer token objects TWRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { URL: NSURL; parameters: NSDictionary<any, any>; requestMethod: SLRequestMethod; };
}

export const TWRequestMethodDELETE: number;

export const TWRequestMethodGET: number;

export const TWRequestMethodPOST: number;

/**
 * @since 5.0
 * @deprecated 6.0
 */
export class TWTweetComposeViewController extends UIViewController {

	static canSendTweet(): boolean;

	completionHandler: (p1: SLComposeViewControllerResult) => void;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, TWTweetComposeViewController.Initializers>);

	addImage(image: UIImage): boolean;

	addURL(url: NSURL): boolean;

	removeAllImages(): boolean;

	removeAllURLs(): boolean;

	setInitialText(text: string): boolean;
}

export namespace TWTweetComposeViewController {
	/** The initializer token objects TWTweetComposeViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export const TWTweetComposeViewControllerResultCancelled: number;

export const TWTweetComposeViewControllerResultDone: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Twitter": typeof import("ns:native/ios/Twitter");
	}
}

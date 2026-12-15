/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/AppTrackingTransparency" {
import type * as interop from "ns:interop";
import { NSObject } from "ns:native/ios/ObjectiveC";

/**
 * @since 14
 */
export class ATTrackingManager extends NSObject {

	/**
	 * @since 27.2
	 */
	static requestTrackingAuthorizationPreferringExpandedInterfaceAdditionalInformationActionCompletionHandler(preferExpandedInterface: boolean, additionalInformationAction: () => void | null, completion: (p1: ATTrackingManagerAuthorizationStatus) => void): void;

	static requestTrackingAuthorizationWithCompletionHandler(completion: (p1: ATTrackingManagerAuthorizationStatus) => void): void;

	static readonly trackingAuthorizationStatus: ATTrackingManagerAuthorizationStatus;
}

export namespace ATTrackingManager {
	/** The initializer token objects ATTrackingManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14
 */
export const enum ATTrackingManagerAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

export var AppTrackingTransparencyVersionNumber: number;

export var AppTrackingTransparencyVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AppTrackingTransparency": typeof import("ns:native/ios/AppTrackingTransparency");
	}
}

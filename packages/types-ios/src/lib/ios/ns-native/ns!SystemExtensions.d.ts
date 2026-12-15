/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/SystemExtensions" {
import type * as interop from "ns:interop";
import { NSError, NSSet } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";

/**
 * @since 18.4
 */
export var NSSystemExtensionUsageDescriptionKey: string;

/**
 * @since 18.4
 */
export var OSBundleUsageDescriptionKey: string;

/**
 * @since 18.4
 */
export const enum OSSystemExtensionErrorCode {

	Unknown = 1,

	MissingEntitlement = 2,

	UnsupportedParentBundleLocation = 3,

	ExtensionNotFound = 4,

	ExtensionMissingIdentifier = 5,

	DuplicateExtensionIdentifer = 6,

	UnknownExtensionCategory = 7,

	CodeSignatureInvalid = 8,

	ValidationFailed = 9,

	ForbiddenBySystemPolicy = 10,

	RequestCanceled = 11,

	RequestSuperseded = 12,

	AuthorizationRequired = 13
}

/**
 * @since 18.4
 */
export var OSSystemExtensionErrorDomain: string;

/**
 * @since 18.4
 */
export class OSSystemExtensionProperties extends NSObject {

	/**
	 * @since 18.4
	 */
	readonly bundleIdentifier: string;

	/**
	 * @since 18.4
	 */
	readonly bundleShortVersion: string;

	/**
	 * @since 18.4
	 */
	readonly bundleVersion: string;

	/**
	 * @since 18.4
	 */
	readonly isEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OSSystemExtensionProperties.Initializers>);
}

export namespace OSSystemExtensionProperties {
	/** The initializer token objects OSSystemExtensionProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.4
 */
export class OSSystemExtensionsWorkspace extends NSObject {

	static readonly sharedWorkspace: OSSystemExtensionsWorkspace;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OSSystemExtensionsWorkspace.Initializers>);

	/**
	 * @since 18.4
	 */
	systemExtensionsForApplicationWithBundleIDError(bundleID: string, error?: interop.Reference<NSError>): NSSet<OSSystemExtensionProperties> | null;
}

export namespace OSSystemExtensionsWorkspace {
	/** The initializer token objects OSSystemExtensionsWorkspace answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SystemExtensions": typeof import("ns:native/ios/SystemExtensions");
	}
}

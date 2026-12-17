/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SharedWithYouCore" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSCopying, NSData, NSMutableCopying, NSPersonNameComponents, NSSecureCoding, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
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
 * @since 16.0
 */
export class SWAction extends NSObject implements NSCopying, NSSecureCoding {

	readonly complete: boolean;

	readonly uuid: NSUUID;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	fail(): void;

	fulfill(): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SWAction {
	/** The initializer token objects SWAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export interface SWCollaborationActionHandler extends NSObjectProtocol {

	collaborationCoordinatorHandleStartCollaborationAction(coordinator: SWCollaborationCoordinator, action: SWStartCollaborationAction): void;

	collaborationCoordinatorHandleUpdateCollaborationParticipantsAction(coordinator: SWCollaborationCoordinator, action: SWUpdateCollaborationParticipantsAction): void;
}
export var SWCollaborationActionHandler: {

	prototype: SWCollaborationActionHandler;
};

/**
 * @since 16.0
 */
export class SWCollaborationCoordinator extends NSObject {

	actionHandler: SWCollaborationActionHandler | null;

	static readonly sharedCoordinator: SWCollaborationCoordinator;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SWCollaborationCoordinator.Initializers>);
}

export namespace SWCollaborationCoordinator {
	/** The initializer token objects SWCollaborationCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class SWCollaborationMetadata extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly collaborationIdentifier: string;

	defaultShareOptions: SWCollaborationShareOptions | null;

	initiatorHandle: string | null;

	initiatorNameComponents: NSPersonNameComponents | null;

	readonly localIdentifier: string;

	title: string | null;

	userSelectedShareOptions: SWCollaborationShareOptions | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { collaborationIdentifier: string; });

	constructor(o: { localIdentifier: string; });

	constructor(args: interop.Args<{}, SWCollaborationMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCollaborationIdentifier(collaborationIdentifier: string): this;

	initWithLocalIdentifier(localIdentifier: string): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace SWCollaborationMetadata {
	/** The initializer token objects SWCollaborationMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { collaborationIdentifier: string; } | { localIdentifier: string; };
}

/**
 * @since 16.0
 */
export class SWCollaborationOption extends NSObject implements NSCopying, NSSecureCoding {

	static optionWithTitleIdentifier(title: string, identifier: string): SWCollaborationOption;

	readonly identifier: string;

	requiredOptionsIdentifiers: NSArray<string>;

	selected: boolean;

	subtitle: string;

	title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string; identifier: string; });

	constructor(args: interop.Args<{}, SWCollaborationOption.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleIdentifier(title: string, identifier: string): this;
}

export namespace SWCollaborationOption {
	/** The initializer token objects SWCollaborationOption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; identifier: string; };
}

/**
 * @since 16.0
 */
export class SWCollaborationOptionsGroup extends NSObject implements NSCopying, NSSecureCoding {

	static optionsGroupWithIdentifierOptions(identifier: string, options: NSArray<SWCollaborationOption> | SWCollaborationOption[]): SWCollaborationOptionsGroup;

	footer: string;

	readonly identifier: string;

	options: NSArray<SWCollaborationOption>;

	title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; options: NSArray<SWCollaborationOption> | SWCollaborationOption[]; });

	constructor(args: interop.Args<{}, SWCollaborationOptionsGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierOptions(identifier: string, options: NSArray<SWCollaborationOption> | SWCollaborationOption[]): this;
}

export namespace SWCollaborationOptionsGroup {
	/** The initializer token objects SWCollaborationOptionsGroup answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; options: NSArray<SWCollaborationOption> | SWCollaborationOption[]; };
}

/**
 * @since 16.0
 */
export class SWCollaborationOptionsPickerGroup extends SWCollaborationOptionsGroup {

	selectedOptionIdentifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; options: NSArray<SWCollaborationOption> | SWCollaborationOption[]; }); // inherited from SWCollaborationOptionsGroup

	constructor(args: interop.Args<{}, SWCollaborationOptionsPickerGroup.Initializers>);
}

export namespace SWCollaborationOptionsPickerGroup {
	/** The initializer token objects SWCollaborationOptionsPickerGroup answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; options: NSArray<SWCollaborationOption> | SWCollaborationOption[]; };
}

/**
 * @since 16.0
 */
export class SWCollaborationShareOptions extends NSObject implements NSCopying, NSSecureCoding {

	static shareOptionsWithOptionsGroups(optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]): SWCollaborationShareOptions;

	static shareOptionsWithOptionsGroupsSummary(optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[], summary: string): SWCollaborationShareOptions;

	optionsGroups: NSArray<SWCollaborationOptionsGroup>;

	summary: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]; });

	constructor(o: { optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]; summary: string; });

	constructor(args: interop.Args<{}, SWCollaborationShareOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithOptionsGroups(optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]): this;

	initWithOptionsGroupsSummary(optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[], summary: string): this;
}

export namespace SWCollaborationShareOptions {
	/** The initializer token objects SWCollaborationShareOptions answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]; } | { optionsGroups: NSArray<SWCollaborationOptionsGroup> | SWCollaborationOptionsGroup[]; summary: string; };
}

/**
 * @since 16.0
 */
export class SWPerson extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { handle: string | null; identity: SWPersonIdentity | null; displayName: string; thumbnailImageData: NSData | null; });

	constructor(args: interop.Args<{}, SWPerson.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHandleIdentityDisplayNameThumbnailImageData(handle: string | null, identity: SWPersonIdentity | null, displayName: string, thumbnailImageData: NSData | null): this;
}

export namespace SWPerson {
	/** The initializer token objects SWPerson answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handle: string | null; identity: SWPersonIdentity | null; displayName: string; thumbnailImageData: NSData | null; };
}

/**
 * @since 16.0
 */
export class SWPersonIdentity extends NSObject implements NSCopying, NSSecureCoding {

	readonly rootHash: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rootHash: NSData; });

	constructor(args: interop.Args<{}, SWPersonIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRootHash(rootHash: NSData): this;
}

export namespace SWPersonIdentity {
	/** The initializer token objects SWPersonIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { rootHash: NSData; };
}

/**
 * @since 16.0
 */
export class SWPersonIdentityProof extends NSObject implements NSCopying, NSSecureCoding {

	readonly inclusionHashes: NSArray<NSData>;

	readonly publicKey: NSData;

	readonly publicKeyIndex: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWPersonIdentityProof.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SWPersonIdentityProof {
	/** The initializer token objects SWPersonIdentityProof answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class SWSignedPersonIdentityProof extends SWPersonIdentityProof {

	readonly signatureData: NSData;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { personIdentityProof: SWPersonIdentityProof; signatureData: NSData; });

	constructor(args: interop.Args<{}, SWSignedPersonIdentityProof.Initializers>);

	initWithPersonIdentityProofSignatureData(personIdentityProof: SWPersonIdentityProof, data: NSData): this;
}

export namespace SWSignedPersonIdentityProof {
	/** The initializer token objects SWSignedPersonIdentityProof answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { personIdentityProof: SWPersonIdentityProof; signatureData: NSData; };
}

/**
 * @since 16.0
 */
export class SWStartCollaborationAction extends SWAction implements NSCopying, NSSecureCoding {

	readonly collaborationMetadata: SWCollaborationMetadata;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWStartCollaborationAction.Initializers>);

	fulfillUsingURLCollaborationIdentifier(url: NSURL, collaborationIdentifier: string): void;
}

export namespace SWStartCollaborationAction {
	/** The initializer token objects SWStartCollaborationAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class SWUpdateCollaborationParticipantsAction extends SWAction implements NSCopying, NSSecureCoding {

	readonly addedIdentities: NSArray<SWPersonIdentity>;

	readonly collaborationMetadata: SWCollaborationMetadata;

	readonly removedIdentities: NSArray<SWPersonIdentity>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SWUpdateCollaborationParticipantsAction.Initializers>);
}

export namespace SWUpdateCollaborationParticipantsAction {
	/** The initializer token objects SWUpdateCollaborationParticipantsAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export var SharedWithYouCoreVersionNumber: number;

export var SharedWithYouCoreVersionString: interop.Reference<number>;

/**
 * @since 16.0
 */
export var UTCollaborationOptionsTypeIdentifier: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SharedWithYouCore": typeof import("ns:native/ios/SharedWithYouCore");
	}
}

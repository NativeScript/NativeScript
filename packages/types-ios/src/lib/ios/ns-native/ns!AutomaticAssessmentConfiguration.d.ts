/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/AutomaticAssessmentConfiguration" {
import type * as interop from "ns:interop";
import { NSCopying, NSDictionary, NSError } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";

/**
 * @since 15.0
 */
export class AEAssessmentApplication extends NSObject implements NSCopying {

	/**
	 * @since 17.5
	 */
	readonly bundleIdentifier: string;

	/**
	 * @since 27.0
	 */
	readonly teamIdentifier: string | null;

	/**
	 * @since 17.5
	 */
	constructor(o: { bundleIdentifier: string; });

	/**
	 * @since 27.0
	 */
	constructor(o: { bundleIdentifier: string; teamIdentifier: string | null; });

	constructor(args: interop.Args<{}, AEAssessmentApplication.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 17.5
	 */
	initWithBundleIdentifier(bundleIdentifier: string): this;

	/**
	 * @since 27.0
	 */
	initWithBundleIdentifierTeamIdentifier(bundleIdentifier: string, teamIdentifier: string | null): this;
}

export namespace AEAssessmentApplication {
	/** The initializer token objects AEAssessmentApplication answers to, for [interop.initializer.args]. */
	type Initializers = { bundleIdentifier: string; } | { bundleIdentifier: string; teamIdentifier: string | null; };
}

/**
 * @since 13.4
 */
export class AEAssessmentConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 26.1
	 */
	allowsAccessibilityLiveCaptions: boolean;

	/**
	 * @since 26.1
	 */
	allowsAccessibilityReader: boolean;

	/**
	 * @since 14.0
	 * @deprecated 27.0
	 */
	allowsAccessibilitySpeech: boolean;

	/**
	 * @since 27.0
	 */
	allowsAccessibilitySpokenContent: boolean;

	/**
	 * @since 26.0
	 */
	allowsAccessibilityTypingFeedback: boolean;

	/**
	 * @since 27.0
	 */
	allowsAccessibilityVoiceOver: boolean;

	/**
	 * @since 14.0
	 */
	allowsActivityContinuation: boolean;

	/**
	 * @since 14.0
	 */
	allowsContinuousPathKeyboard: boolean;

	/**
	 * @since 14.0
	 */
	allowsDictation: boolean;

	/**
	 * @since 26.4
	 */
	allowsEmojiKeyboard: boolean;

	/**
	 * @since 14.0
	 */
	allowsKeyboardShortcuts: boolean;

	/**
	 * @since 14.0
	 */
	allowsPasswordAutoFill: boolean;

	/**
	 * @since 14.0
	 */
	allowsPredictiveKeyboard: boolean;

	/**
	 * @since 14.0
	 */
	allowsSpellCheck: boolean;

	/**
	 * @since 14.0
	 */
	autocorrectMode: AEAutocorrectMode;

	/**
	 * @since 17.5
	 */
	readonly configurationsByApplication: NSDictionary<AEAssessmentApplication, AEAssessmentParticipantConfiguration>;

	/**
	 * @since 17.5
	 */
	readonly mainParticipantConfiguration: AEAssessmentParticipantConfiguration;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AEAssessmentConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 17.5
	 */
	removeApplication(application: AEAssessmentApplication): void;

	/**
	 * @since 17.5
	 */
	setConfigurationForApplication(configuration: AEAssessmentParticipantConfiguration, application: AEAssessmentApplication): void;
}

export namespace AEAssessmentConfiguration {
	/** The initializer token objects AEAssessmentConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AEAssessmentErrorCode {

	Unknown = 1,

	UnsupportedPlatform = 2,

	MultipleParticipantsNotSupported = 3,

	ConfigurationUpdatesNotSupported = 4,

	RequiredParticipantsNotAvailable = 5
}

/**
 * @since 13.4
 */
export var AEAssessmentErrorDomain: string;

/**
 * @since 15.0
 */
export class AEAssessmentParticipantConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 17.5
	 */
	allowsNetworkAccess: boolean;

	/**
	 * @since 18.0
	 */
	configurationInfo: NSDictionary<string, any>;

	/**
	 * @since 26.0
	 */
	required: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AEAssessmentParticipantConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AEAssessmentParticipantConfiguration {
	/** The initializer token objects AEAssessmentParticipantConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.4
 */
export class AEAssessmentSession extends NSObject {

	readonly active: boolean;

	/**
	 * @since 15.0
	 */
	readonly configuration: AEAssessmentConfiguration;

	delegate: AEAssessmentSessionDelegate | null;

	/**
	 * @since 17.5
	 */
	static readonly supportsConfigurationUpdates: boolean;

	/**
	 * @since 17.5
	 */
	static readonly supportsMultipleParticipants: boolean;

	constructor(o: { configuration: AEAssessmentConfiguration; });

	constructor(args: interop.Args<{}, AEAssessmentSession.Initializers>);

	begin(): void;

	end(): void;

	initWithConfiguration(configuration: AEAssessmentConfiguration): this;

	/**
	 * @since 17.5
	 */
	updateToConfiguration(configuration: AEAssessmentConfiguration): void;
}

export namespace AEAssessmentSession {
	/** The initializer token objects AEAssessmentSession answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: AEAssessmentConfiguration; };
}

/**
 * @since 13.4
 */
export interface AEAssessmentSessionDelegate extends NSObjectProtocol {

	assessmentSessionDidBegin?(session: AEAssessmentSession): void;

	assessmentSessionDidEnd?(session: AEAssessmentSession): void;

	/**
	 * @since 17.5
	 */
	assessmentSessionDidUpdate?(session: AEAssessmentSession): void;

	assessmentSessionFailedToBeginWithError?(session: AEAssessmentSession, error: NSError): void;

	/**
	 * @since 17.5
	 */
	assessmentSessionFailedToUpdateToConfigurationError?(session: AEAssessmentSession, configuration: AEAssessmentConfiguration, error: NSError): void;

	assessmentSessionWasInterruptedWithError?(session: AEAssessmentSession, error: NSError): void;
}
export var AEAssessmentSessionDelegate: {

	prototype: AEAssessmentSessionDelegate;
};

export const enum AEAutocorrectMode {

	None = 0,

	Spelling = 1,

	Punctuation = 2
}

/**
 * @since 26.0
 */
export var AENotInstalledParticipantsKey: string;

/**
 * @since 26.0
 */
export var AERestrictedSystemParticipantsKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AutomaticAssessmentConfiguration": typeof import("ns:native/ios/AutomaticAssessmentConfiguration");
	}
}

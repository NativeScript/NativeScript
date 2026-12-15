/// <reference path="./ns!CoreText.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!IOSurface.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MediaAccessibility" {
import type * as interop from "ns:interop";
import { NSArray, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
import { IOSurface } from "ns:native/ios/IOSurface";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIFontDescriptor } from "ns:native/ios/UIKit";
export * from "ns:native/ios/CoreText";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/IOSurface";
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
 * @since 8.0
 */
export function MAAudibleMediaCopyPreferredCharacteristics(): interop.Unmanaged<NSArray<any>>;

/**
 * @since 7.0
 */
export function MACaptionAppearanceAddSelectedLanguage(domain: MACaptionAppearanceDomain, language: string): boolean;

/**
 * @since 7.0
 */
export const enum MACaptionAppearanceBehavior {

	kMACaptionAppearanceBehaviorUseValue = 0,

	kMACaptionAppearanceBehaviorUseContentIfAvailable = 1
}

/**
 * @since 19.0
 */
export function MACaptionAppearanceCopyActiveProfileID(): string;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopyBackgroundColor(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopyFontDescriptorForStyle(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null, fontStyle: MACaptionAppearanceFontStyle): interop.Unmanaged<UIFontDescriptor>;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopyForegroundColor(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopyPreferredCaptioningMediaCharacteristics(domain: MACaptionAppearanceDomain): interop.Unmanaged<NSArray<any>>;

/**
 * @since 19.0
 */
export function MACaptionAppearanceCopyProfileIDs(): NSArray<any>;

/**
 * @since 19.0
 */
export function MACaptionAppearanceCopyProfileName(profileID: string): string;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopySelectedLanguages(domain: MACaptionAppearanceDomain): interop.Unmanaged<NSArray<any>>;

/**
 * @since 7.0
 */
export function MACaptionAppearanceCopyWindowColor(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

export function MACaptionAppearanceDidDisplayCaptions(strings: NSArray<any> | any[]): void;

/**
 * @since 7.0
 */
export const enum MACaptionAppearanceDisplayType {

	kMACaptionAppearanceDisplayTypeForcedOnly = 0,

	kMACaptionAppearanceDisplayTypeAutomatic = 1,

	kMACaptionAppearanceDisplayTypeAlwaysOn = 2
}

/**
 * @since 7.0
 */
export const enum MACaptionAppearanceDomain {

	kMACaptionAppearanceDomainDefault = 0,

	kMACaptionAppearanceDomainUser = 1,

	kMACaptionAppearanceDomainVideoConferencing = 2
}

/**
 * @since 19.0
 */
export function MACaptionAppearanceExecuteBlockForProfileID(profileID: string, aBlock: () => void): void;

/**
 * @since 7.0
 */
export const enum MACaptionAppearanceFontStyle {

	kMACaptionAppearanceFontStyleDefault = 0,

	kMACaptionAppearanceFontStyleMonospacedWithSerif = 1,

	kMACaptionAppearanceFontStyleProportionalWithSerif = 2,

	kMACaptionAppearanceFontStyleMonospacedWithoutSerif = 3,

	kMACaptionAppearanceFontStyleProportionalWithoutSerif = 4,

	kMACaptionAppearanceFontStyleCasual = 5,

	kMACaptionAppearanceFontStyleCursive = 6,

	kMACaptionAppearanceFontStyleSmallCapital = 7
}

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetBackgroundOpacity(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetDisplayType(domain: MACaptionAppearanceDomain): MACaptionAppearanceDisplayType;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetForegroundOpacity(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetRelativeCharacterSize(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetTextEdgeStyle(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): MACaptionAppearanceTextEdgeStyle;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetWindowOpacity(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function MACaptionAppearanceGetWindowRoundedCornerRadius(domain: MACaptionAppearanceDomain, behavior: interop.Pointer | interop.Reference<MACaptionAppearanceBehavior> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.0
 */
export function MACaptionAppearanceIsCustomized(domain: MACaptionAppearanceDomain): boolean;

/**
 * @since 19.0
 */
export function MACaptionAppearanceSetActiveProfileID(profileID: string): void;

/**
 * @since 7.0
 */
export function MACaptionAppearanceSetDisplayType(domain: MACaptionAppearanceDomain, displayType: MACaptionAppearanceDisplayType): void;

/**
 * @since 7.0
 */
export const enum MACaptionAppearanceTextEdgeStyle {

	kMACaptionAppearanceTextEdgeStyleUndefined = 0,

	kMACaptionAppearanceTextEdgeStyleNone = 1,

	kMACaptionAppearanceTextEdgeStyleRaised = 2,

	kMACaptionAppearanceTextEdgeStyleDepressed = 3,

	kMACaptionAppearanceTextEdgeStyleUniform = 4,

	kMACaptionAppearanceTextEdgeStyleDropShadow = 5
}

/**
 * @since 16.4
 */
export function MADimFlashingLightsEnabled(): boolean;

/**
 * @since 17.0
 */
export class MAFlashingLightsProcessor extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MAFlashingLightsProcessor.Initializers>);

	canProcessSurface(surface: IOSurface): boolean;

	processSurfaceOutSurfaceTimestampOptions(inSurface: IOSurface, outSurface: IOSurface, timestamp: number, options: NSDictionary<string, any> | null): MAFlashingLightsProcessorResult;
}

export namespace MAFlashingLightsProcessor {
	/** The initializer token objects MAFlashingLightsProcessor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class MAFlashingLightsProcessorResult extends NSObject {

	readonly intensityLevel: number;

	readonly mitigationLevel: number;

	readonly surfaceProcessed: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MAFlashingLightsProcessorResult.Initializers>);
}

export namespace MAFlashingLightsProcessorResult {
	/** The initializer token objects MAFlashingLightsProcessorResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export function MAImageCaptioningCopyCaption(url: NSURL, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): string | null;

/**
 * @since 13.0
 */
export function MAImageCaptioningCopyMetadataTagPath(): string;

/**
 * @since 13.0
 */
export function MAImageCaptioningSetCaption(url: NSURL, string: string | null, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 7.0
 */
export var MAMediaCharacteristicDescribesMusicAndSoundForAccessibility: string;

/**
 * @since 8.0
 */
export var MAMediaCharacteristicDescribesVideoForAccessibility: string;

/**
 * @since 7.0
 */
export var MAMediaCharacteristicTranscribesSpokenDialogForAccessibility: string;

/**
 * @since 18.0
 */
export class MAMusicHapticsManager extends NSObject {

	readonly isActive: boolean;

	static readonly sharedManager: MAMusicHapticsManager;

	addStatusObserver(statusHandler: (p1: string, p2: boolean) => void): any | null;

	checkHapticTrackAvailabilityForMediaMatchingCodeCompletionHandler(internationalStandardRecordingCode: string, completionHandler: (p1: boolean) => void | null): void;

	removeStatusObserver(registrationToken: any): void;
}

export namespace MAMusicHapticsManager {
	/** The initializer token objects MAMusicHapticsManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export var MAMusicHapticsManagerActiveStatusDidChangeNotification: string;

export var kMAAudibleMediaSettingsChangedNotification: string;

export var kMACaptionAppearanceSettingsChangedNotification: string;

/**
 * @since 16.4
 */
export var kMADimFlashingLightsChangedNotification: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MediaAccessibility": typeof import("ns:native/ios/MediaAccessibility");
	}
}

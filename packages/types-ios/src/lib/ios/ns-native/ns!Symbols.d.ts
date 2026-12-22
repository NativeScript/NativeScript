/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Symbols" {
import type * as interop from "ns:interop";
import { NSCoder, NSCopying, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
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
 * @since 17.0
 */
export class NSSymbolAppearEffect extends NSSymbolEffect {

	static appearDownEffect(): NSSymbolAppearEffect;

	static appearUpEffect(): NSSymbolAppearEffect;

	static effect(): NSSymbolAppearEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolAppearEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolAppearEffect {
	/** The initializer token objects NSSymbolAppearEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolAutomaticContentTransition extends NSSymbolContentTransition {

	static transition(): NSSymbolAutomaticContentTransition;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolAutomaticContentTransition.Initializers>);
}

export namespace NSSymbolAutomaticContentTransition {
	/** The initializer token objects NSSymbolAutomaticContentTransition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolBounceEffect extends NSSymbolEffect {

	static bounceDownEffect(): NSSymbolBounceEffect;

	static bounceUpEffect(): NSSymbolBounceEffect;

	static effect(): NSSymbolBounceEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolBounceEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolBounceEffect {
	/** The initializer token objects NSSymbolBounceEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class NSSymbolBreatheEffect extends NSSymbolEffect {

	static breathePlainEffect(): NSSymbolBreatheEffect;

	static breathePulseEffect(): NSSymbolBreatheEffect;

	static effect(): NSSymbolBreatheEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolBreatheEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolBreatheEffect {
	/** The initializer token objects NSSymbolBreatheEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolContentTransition extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolContentTransition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSSymbolContentTransition {
	/** The initializer token objects NSSymbolContentTransition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolDisappearEffect extends NSSymbolEffect {

	static disappearDownEffect(): NSSymbolDisappearEffect;

	static disappearUpEffect(): NSSymbolDisappearEffect;

	static effect(): NSSymbolDisappearEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolDisappearEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolDisappearEffect {
	/** The initializer token objects NSSymbolDisappearEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class NSSymbolDrawOffEffect extends NSSymbolEffect {

	static effect(): NSSymbolDrawOffEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolDrawOffEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithIndividually(): this;

	effectWithNonReversed(): this;

	effectWithReversed(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolDrawOffEffect {
	/** The initializer token objects NSSymbolDrawOffEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class NSSymbolDrawOnEffect extends NSSymbolEffect {

	static effect(): NSSymbolDrawOnEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolDrawOnEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithIndividually(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolDrawOnEffect {
	/** The initializer token objects NSSymbolDrawOnEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolEffect extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolEffect.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSSymbolEffect {
	/** The initializer token objects NSSymbolEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolEffectOptions extends NSObject implements NSCopying, NSSecureCoding {

	static options(): NSSymbolEffectOptions;

	static optionsWithNonRepeating(): NSSymbolEffectOptions;

	/**
	 * @since 18.0
	 */
	static optionsWithRepeatBehavior(behavior: NSSymbolEffectOptionsRepeatBehavior): NSSymbolEffectOptions;

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	static optionsWithRepeatCount(count: number): NSSymbolEffectOptions;

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	static optionsWithRepeating(): NSSymbolEffectOptions;

	static optionsWithSpeed(speed: number): NSSymbolEffectOptions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolEffectOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	optionsWithNonRepeating(): this;

	/**
	 * @since 18.0
	 */
	optionsWithRepeatBehavior(behavior: NSSymbolEffectOptionsRepeatBehavior): this;

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	optionsWithRepeatCount(count: number): this;

	/**
	 * @since 17.0
	 * @deprecated 100000
	 */
	optionsWithRepeating(): this;

	optionsWithSpeed(speed: number): this;
}

export namespace NSSymbolEffectOptions {
	/** The initializer token objects NSSymbolEffectOptions answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class NSSymbolEffectOptionsRepeatBehavior extends NSObject implements NSCopying, NSSecureCoding {

	static behaviorContinuous(): NSSymbolEffectOptionsRepeatBehavior;

	static behaviorPeriodic(): NSSymbolEffectOptionsRepeatBehavior;

	static behaviorPeriodicWithCount(count: number): NSSymbolEffectOptionsRepeatBehavior;

	static behaviorPeriodicWithCountDelay(count: number, delay: number): NSSymbolEffectOptionsRepeatBehavior;

	static behaviorPeriodicWithDelay(delay: number): NSSymbolEffectOptionsRepeatBehavior;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolEffectOptionsRepeatBehavior.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSSymbolEffectOptionsRepeatBehavior {
	/** The initializer token objects NSSymbolEffectOptionsRepeatBehavior answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class NSSymbolMagicReplaceContentTransition extends NSSymbolContentTransition {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolMagicReplaceContentTransition.Initializers>);
}

export namespace NSSymbolMagicReplaceContentTransition {
	/** The initializer token objects NSSymbolMagicReplaceContentTransition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolPulseEffect extends NSSymbolEffect {

	static effect(): NSSymbolPulseEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolPulseEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolPulseEffect {
	/** The initializer token objects NSSymbolPulseEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolReplaceContentTransition extends NSSymbolContentTransition {

	/**
	 * @since 18.0
	 */
	static magicTransitionWithFallback(fallback: NSSymbolReplaceContentTransition): NSSymbolMagicReplaceContentTransition;

	static replaceDownUpTransition(): NSSymbolReplaceContentTransition;

	static replaceOffUpTransition(): NSSymbolReplaceContentTransition;

	static replaceUpUpTransition(): NSSymbolReplaceContentTransition;

	static transition(): NSSymbolReplaceContentTransition;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolReplaceContentTransition.Initializers>);

	transitionWithByLayer(): this;

	transitionWithWholeSymbol(): this;
}

export namespace NSSymbolReplaceContentTransition {
	/** The initializer token objects NSSymbolReplaceContentTransition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class NSSymbolRotateEffect extends NSSymbolEffect {

	static effect(): NSSymbolRotateEffect;

	static rotateClockwiseEffect(): NSSymbolRotateEffect;

	static rotateCounterClockwiseEffect(): NSSymbolRotateEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolRotateEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolRotateEffect {
	/** The initializer token objects NSSymbolRotateEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolScaleEffect extends NSSymbolEffect {

	static effect(): NSSymbolScaleEffect;

	static scaleDownEffect(): NSSymbolScaleEffect;

	static scaleUpEffect(): NSSymbolScaleEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolScaleEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolScaleEffect {
	/** The initializer token objects NSSymbolScaleEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSSymbolVariableColorEffect extends NSSymbolEffect {

	static effect(): NSSymbolVariableColorEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolVariableColorEffect.Initializers>);

	effectWithCumulative(): this;

	effectWithDimInactiveLayers(): this;

	effectWithHideInactiveLayers(): this;

	effectWithIterative(): this;

	effectWithNonReversing(): this;

	effectWithReversing(): this;
}

export namespace NSSymbolVariableColorEffect {
	/** The initializer token objects NSSymbolVariableColorEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class NSSymbolWiggleEffect extends NSSymbolEffect {

	static effect(): NSSymbolWiggleEffect;

	static wiggleBackwardEffect(): NSSymbolWiggleEffect;

	static wiggleClockwiseEffect(): NSSymbolWiggleEffect;

	static wiggleCounterClockwiseEffect(): NSSymbolWiggleEffect;

	static wiggleCustomAngleEffect(angle: number): NSSymbolWiggleEffect;

	static wiggleDownEffect(): NSSymbolWiggleEffect;

	static wiggleForwardEffect(): NSSymbolWiggleEffect;

	static wiggleLeftEffect(): NSSymbolWiggleEffect;

	static wiggleRightEffect(): NSSymbolWiggleEffect;

	static wiggleUpEffect(): NSSymbolWiggleEffect;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSSymbolWiggleEffect.Initializers>);

	effectWithByLayer(): this;

	effectWithWholeSymbol(): this;
}

export namespace NSSymbolWiggleEffect {
	/** The initializer token objects NSSymbolWiggleEffect answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Symbols": typeof import("ns:native/ios/Symbols");
	}
}

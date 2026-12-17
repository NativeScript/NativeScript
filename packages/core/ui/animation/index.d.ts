export type { Pair, Transformation, TransformationType, TransformationValue, TransformFunctionsInfo, Point3D, AnimationPromise, Cancelable } from './animation-types';
export { KeyframeAnimation, KeyframeAnimationInfo, KeyframeDeclaration, KeyframeInfo } from './keyframe-animation';
import type { AnimationDefinition, AnimationPromise } from './animation-types';

/**
 * Defines a animation set.
 */
export class Animation {
	/**
	 * When true, cancelling a playing animation rejects its promise with an `Error` whose `name` is `'AbortError'`.
	 * This also covers a target torn down mid-animation, and an animation another one replaces.
	 * The rejection is marked as handled, so a cancel alone does not report an unhandled rejection.
	 * When false, the default, Android resolves the promise and iOS leaves it pending.
	 */
	static rejectOnCancel: boolean;
	constructor(animationDefinitions: Array<AnimationDefinition>, playSequentially?: boolean);
	public play: (resetOnFinish?: boolean) => AnimationPromise;
	public cancel: () => void;
	public isPlaying: boolean;
	public _resolveAnimationCurve(curve: any): any;
	public _stopForTearDown(): void;
}

export function _resolveAnimationCurve(curve: any): any;

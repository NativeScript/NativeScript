// Types.
import { Point3D } from './animation-types';
import { AnimationDefinition, AnimationPromise as AnimationPromiseDefinition, createCancelError, Pair } from './animation-shared';
import { PropertyAnimation } from './animation-shared';
import type { View } from '../core/view';
import { Color } from '../../color';
import { Trace } from '../../trace';
import { PercentLength } from '../styling/length-shared';

export * from './animation-shared';

export namespace Properties {
	export const opacity = 'opacity';
	export const backgroundColor = 'backgroundColor';
	export const translate = 'translate';
	export const rotate = 'rotate';
	export const scale = 'scale';
	export const height = 'height';
	export const width = 'width';
}

export abstract class AnimationBase {
	public static rejectOnCancel = false;

	public _propertyAnimations: Array<PropertyAnimation>;
	public _playSequentially: boolean;
	private _isPlaying: boolean;
	private _resolve;
	private _reject;
	private _finishedPromise: AnimationPromiseDefinition;
	private _pendingTargets: Map<View, () => void>;
	private _nativeStarted: boolean;
	private _playToken: object;

	constructor(animationDefinitions: Array<AnimationDefinition>, playSequentially?: boolean) {
		if (!animationDefinitions || animationDefinitions.length === 0) {
			console.error('No animation definitions specified');
			return;
		}

		if (Trace.isEnabled()) {
			Trace.write('Analyzing ' + animationDefinitions.length + ' animation definitions...', Trace.categories.Animation);
		}

		this._propertyAnimations = new Array<PropertyAnimation>();
		for (let i = 0, length = animationDefinitions.length; i < length; i++) {
			if (animationDefinitions[i].curve) {
				animationDefinitions[i].curve = this._resolveAnimationCurve(animationDefinitions[i].curve);
			}
			this._propertyAnimations = this._propertyAnimations.concat(AnimationBase._createPropertyAnimations(animationDefinitions[i]));
		}

		if (this._propertyAnimations.length === 0) {
			if (Trace.isEnabled()) {
				Trace.write('Nothing to animate.', Trace.categories.Animation);
			}
			return;
		}
		if (Trace.isEnabled()) {
			Trace.write('Created ' + this._propertyAnimations.length + ' individual property animations.', Trace.categories.Animation);
		}

		this._playSequentially = playSequentially;
	}

	abstract _resolveAnimationCurve(curve: any): any;

	protected _rejectAlreadyPlaying(): AnimationPromiseDefinition {
		const reason = 'Animation is already playing.';
		Trace.write(reason, Trace.categories.Animation, Trace.messageType.warn);

		return <AnimationPromiseDefinition>new Promise<void>((resolve, reject) => {
			reject(reason);
		});
	}

	public play(): AnimationPromiseDefinition {
		if (this.isPlaying) {
			return this._rejectAlreadyPlaying();
		}

		// We have to actually create a "Promise" due to a bug in the v8 engine and decedent promises
		// We just cast it to a animationPromise so that all the rest of the code works fine
		const animationFinishedPromise = <AnimationPromiseDefinition>new Promise<void>((resolve, reject) => {
			this._resolve = resolve;
			this._reject = reject;
		});

		this.fixupAnimationPromise(animationFinishedPromise);
		this._finishedPromise = animationFinishedPromise;

		this._isPlaying = true;
		this._nativeStarted = false;
		this._playToken = {};
		this._registerWithTargets();
		this._startWhenTargetsAreReady();

		return animationFinishedPromise;
	}

	// Called only once every target has a native view
	protected abstract _startNative(): void;

	protected abstract _cancelNative(): void;

	// Stops at the end values instead of restoring the original ones
	protected abstract _endNative(): void;

	private _getTargets(): View[] {
		const targets: View[] = [];
		this._propertyAnimations?.forEach((animation) => {
			if (!targets.includes(animation.target)) {
				targets.push(animation.target);
			}
		});

		return targets;
	}

	private _registerWithTargets(): void {
		this._getTargets().forEach((target) => target._addAnimation?.(this));
	}

	private _unregisterFromTargets(): void {
		this._getTargets().forEach((target) => target._removeAnimation?.(this));
	}

	private _startWhenTargetsAreReady(): void {
		const targets = this._getTargets();
		if (this._startOrSkip(targets, true)) {
			return;
		}

		if (Trace.isEnabled()) {
			Trace.write('Animation is pending until its targets are loaded.', Trace.categories.Animation);
		}

		const onLoaded = () => this._startOrSkip(targets, false);
		this._pendingTargets = new Map();
		for (const target of targets) {
			this._pendingTargets.set(target, onLoaded);
			target.on('loaded', onLoaded);
		}
	}

	// Returns false while a target still has to load
	private _startOrSkip(targets: View[], throwErrors: boolean): boolean {
		if (targets.length && targets.every((target) => target.nativeViewProtected)) {
			this._clearPendingTargets();
			this._startNativeOrStop(throwErrors);

			return true;
		}

		// A loaded target without a native view, e.g. a ProxyViewContainer, can never animate
		if (targets.length && !targets.some((target) => !target.nativeViewProtected && target.isLoaded)) {
			return false;
		}

		if (targets.length) {
			Trace.write('Animation target is loaded but has no native view; nothing to animate.', Trace.categories.Animation, Trace.messageType.warn);
		}
		this._clearPendingTargets();
		const token = this._playToken;
		// A macrotask keeps `.then(() => animate())` loops from starving the event loop
		setTimeout(() => {
			if (this._playToken === token && this._isPlaying) {
				this._resolveAnimationFinishedPromise();
			}
		});

		return true;
	}

	private _startNativeOrStop(throwErrors: boolean): void {
		this._nativeStarted = true;
		try {
			this._startNative();
		} catch (error) {
			this._markStopped();
			if (throwErrors) {
				throw error;
			}
			this._reject(error);
		}
	}

	private _markStopped(): void {
		this._isPlaying = false;
		this._nativeStarted = false;
		this._clearPendingTargets();
		this._unregisterFromTargets();
	}

	private _clearPendingTargets(): void {
		this._pendingTargets?.forEach((onLoaded, target) => target.off('loaded', onLoaded));
		this._pendingTargets = null;
	}

	public get _isPending(): boolean {
		return !!this._pendingTargets;
	}

	private fixupAnimationPromise(promise: AnimationPromiseDefinition): void {
		// Since we are using function() below because of arguments, TS won't automatically do a _this for those functions.
		const _this = this;
		promise.cancel = () => {
			_this.cancel();
		};
		const _then = promise.then;
		promise.then = function () {
			// eslint-disable-next-line prefer-rest-params
			const r = _then.apply(promise, arguments);
			_this.fixupAnimationPromise(r);

			return r;
		};
		const _catch = promise.catch;
		promise.catch = function () {
			// eslint-disable-next-line prefer-rest-params
			const r = _catch.apply(promise, arguments);
			_this.fixupAnimationPromise(r);

			return r;
		};
	}

	public cancel(): void {
		if (!this.isPlaying) {
			Trace.write('Animation is not currently playing.', Trace.categories.Animation, Trace.messageType.warn);

			return;
		}

		if (!this._nativeStarted) {
			this._settleCancelled();

			return;
		}

		Trace.write('Cancelling native animations.', Trace.categories.Animation);
		this._cancelNative();
	}

	/**
	 * Stops a running animation at its end values because its target is being torn down.
	 * A pending animation keeps waiting, so it plays if the target is set up again.
	 */
	public _stopForTearDown(): void {
		if (!this.isPlaying || !this._nativeStarted) {
			return;
		}

		this._endNative();
	}

	public get isPlaying(): boolean {
		return this._isPlaying;
	}

	public _resolveAnimationFinishedPromise() {
		this._markStopped();
		this._resolve();
	}

	public _rejectAnimationFinishedPromise() {
		this._markStopped();
		// Like the web's Animation.finished, a cancel alone never reports an unhandled rejection
		this._finishedPromise.catch(() => {});
		this._reject(createCancelError());
	}

	protected _settleCancelled(): void {
		if ((<typeof AnimationBase>this.constructor).rejectOnCancel) {
			this._rejectAnimationFinishedPromise();
		} else if (__ANDROID__) {
			this._resolveAnimationFinishedPromise();
		} else {
			this._markStopped();
		}
	}

	private static _createPropertyAnimations(animationDefinition: AnimationDefinition): Array<PropertyAnimation> {
		if (!animationDefinition.target) {
			throw new Error('No animation target specified.');
		}

		for (const item in animationDefinition) {
			const value = animationDefinition[item];
			if (value === undefined) {
				continue;
			}

			if ((item === Properties.opacity || item === 'duration' || item === 'delay' || item === 'iterations') && typeof value !== 'number') {
				throw new Error(`Property ${item} must be valid number. Value: ${value}`);
			} else if ((item === Properties.scale || item === Properties.translate) && (typeof (<Pair>value).x !== 'number' || typeof (<Pair>value).y !== 'number')) {
				throw new Error(`Property ${item} must be valid Pair. Value: ${value}`);
			} else if (item === Properties.backgroundColor && !Color.isValid(animationDefinition.backgroundColor)) {
				throw new Error(`Property ${item} must be valid color. Value: ${value}`);
			} else if (item === Properties.width || item === Properties.height) {
				// Coerce input into a PercentLength object in case it's a string.
				animationDefinition[item] = PercentLength.parse(<any>value);
			} else if (item === Properties.rotate) {
				const rotate: number | Point3D = value;
				if (typeof rotate !== 'number' && !(typeof rotate.x === 'number' && typeof rotate.y === 'number' && typeof rotate.z === 'number')) {
					throw new Error(`Property ${item} must be valid number or Point3D. Value: ${value}`);
				}
			}
		}

		const propertyAnimations = new Array<PropertyAnimation>();

		// opacity
		if (animationDefinition.opacity !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.opacity,
				value: animationDefinition.opacity,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// backgroundColor
		if (animationDefinition.backgroundColor !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.backgroundColor,
				value: typeof animationDefinition.backgroundColor === 'string' ? new Color(<any>animationDefinition.backgroundColor) : animationDefinition.backgroundColor,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// translate
		if (animationDefinition.translate !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.translate,
				value: animationDefinition.translate,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// scale
		if (animationDefinition.scale !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.scale,
				value: animationDefinition.scale,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// rotate
		if (animationDefinition.rotate !== undefined) {
			// Make sure the value of the rotation property is always Point3D
			let rotationValue: Point3D;
			if (typeof animationDefinition.rotate === 'number') {
				rotationValue = { x: 0, y: 0, z: animationDefinition.rotate };
			} else {
				rotationValue = animationDefinition.rotate;
			}

			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.rotate,
				value: rotationValue,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// height
		if (animationDefinition.height !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.height,
				value: animationDefinition.height,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		// width
		if (animationDefinition.width !== undefined) {
			propertyAnimations.push({
				target: animationDefinition.target,
				property: Properties.width,
				value: animationDefinition.width,
				duration: animationDefinition.duration,
				delay: animationDefinition.delay,
				iterations: animationDefinition.iterations,
				curve: animationDefinition.curve,
			});
		}

		if (propertyAnimations.length === 0) {
			console.error('No known animation properties specified');
		}

		return propertyAnimations;
	}

	public static _getAnimationInfo(animation: PropertyAnimation): string {
		return JSON.stringify({
			target: animation.target.id,
			property: animation.property,
			value: animation.value,
			duration: animation.duration,
			delay: animation.delay,
			iterations: animation.iterations,
			curve: animation.curve,
		});
	}
}

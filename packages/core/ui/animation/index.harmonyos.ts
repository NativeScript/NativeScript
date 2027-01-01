export * from './animation-common';
export * from './animation-shared';
export * from './animation-types';

import { AnimationBase, Properties } from './animation-common';
import type { AnimationDefinitionInternal, PropertyAnimation } from './animation-shared';
import type { View } from '../core/view';
import { Color } from '../../color';
import { animateTo, curveOptions } from '../../utils/arkui.harmonyos';
import { windowHostOf } from '../../application/window-helper.harmonyos';
import { opacityProperty, backgroundColorProperty, rotateProperty, rotateXProperty, rotateYProperty, translateXProperty, translateYProperty, scaleXProperty, scaleYProperty, heightProperty, widthProperty } from '../styling/style-properties';

const DEFAULT_DURATION = 300;

export function _resolveAnimationCurve(curve: any): any {
	return curve;
}

type StyleProperty = { name: string; keyframe: string; setNative: symbol };

function changesOf({ property, value }: PropertyAnimation): [StyleProperty, any][] {
	const to = value as any;
	switch (property) {
		case Properties.opacity:
			return [[opacityProperty, to]];
		case Properties.backgroundColor:
			return [[backgroundColorProperty, to instanceof Color ? to : new Color(to)]];
		case Properties.translate:
			return [
				[translateXProperty, to.x],
				[translateYProperty, to.y],
			];
		case Properties.scale:
			return [
				[scaleXProperty, to.x],
				[scaleYProperty, to.y],
			];
		case Properties.rotate:
			return typeof to === 'number'
				? [[rotateProperty, to]]
				: [
						[rotateXProperty, to.x],
						[rotateYProperty, to.y],
						[rotateProperty, to.z],
					];
		case Properties.width:
			return [[widthProperty, to]];
		case Properties.height:
			return [[heightProperty, to]];
		default:
			return [];
	}
}

/** ArkUI jumps to the end when a value was never set. */
function setCurrent(view: View, property: StyleProperty, from: any, to: any): void {
	if (property === backgroundColorProperty) {
		if (!from) {
			ns_widget_set_color((view as any)._widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, new Color(0, to.r, to.g, to.b).harmonyos);
		}
	} else {
		view[property.setNative]?.(from);
	}
}

export class Animation extends AnimationBase {
	private _run = 0;
	private _restore: (() => void)[] = [];
	private _valueSource: 'animation' | 'keyframe' = 'animation';

	constructor(animationDefinitions: Array<AnimationDefinitionInternal>, playSequentially?: boolean) {
		super(animationDefinitions, playSequentially);
		this._valueSource = animationDefinitions[0]?.valueSource ?? this._valueSource;
	}

	public play(): any {
		if (this.isPlaying) {
			return this._rejectAlreadyPlaying();
		}
		const promise = super.play();
		this._restore = [];
		this._play(
			++this._run,
			(this._propertyAnimations ?? []).filter((animation) => animation.target),
		);
		return promise;
	}

	private async _play(run: number, animations: PropertyAnimation[]): Promise<void> {
		if (this._playSequentially) {
			for (const animation of animations) {
				await this._animate(run, animation);
			}
		} else {
			await Promise.all(animations.map((animation) => this._animate(run, animation)));
		}
		if (run === this._run) {
			this._resolveAnimationFinishedPromise();
		}
	}

	private _animate(run: number, animation: PropertyAnimation): Promise<void> {
		const view = animation.target as View;
		if (run !== this._run || !view.nativeViewProtected) {
			return Promise.resolve();
		}
		const style = view.style as any;
		const changes = changesOf(animation).map(([property, value]) => ({ property, name: this._valueSource === 'keyframe' ? property.keyframe : property.name, value, from: style[property.name] }));
		const host = windowHostOf(view as any);
		const { duration = DEFAULT_DURATION, delay = 0, iterations = 1, curve } = animation;
		this._restore.push(() => {
			// an animation without duration replaces the running one
			animateTo(view.nativeViewProtected, { duration: 0 }, () => {
				changes.forEach(({ name, from }) => (style[name] = from));
				host?.flush();
			});
		});
		return new Promise((resolve) => {
			// earlier changes aren't part of the animation
			host?.flush();
			changes.forEach(({ property, value, from }) => setCurrent(view, property, from, value));
			animateTo(
				view.nativeViewProtected,
				{ duration, delay, iterations: Number.isFinite(iterations) ? iterations : -1, ...curveOptions(curve) },
				() => {
					changes.forEach(({ name, value }) => (style[name] = value));
					host?.flush();
				},
				resolve,
			);
		});
	}

	public cancel(): void {
		if (!this.isPlaying) {
			return;
		}
		this._run++;
		this._restore.splice(0).forEach((restore) => restore());
		this._rejectAnimationFinishedPromise();
	}

	public _resolveAnimationCurve(curve: any): any {
		return _resolveAnimationCurve(curve);
	}
}

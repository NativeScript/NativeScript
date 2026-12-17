import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnimationBase } from './animation-common';

class FakeTarget {
	nativeViewProtected: any = null;
	isLoaded = false;
	animations = new Set<AnimationBase>();
	private listeners = new Map<string, Set<() => void>>();

	on(event: string, listener: () => void) {
		if (!this.listeners.has(event)) {
			this.listeners.set(event, new Set());
		}
		this.listeners.get(event).add(listener);
	}

	off(event: string, listener: () => void) {
		this.listeners.get(event)?.delete(listener);
	}

	listenerCount(event: string) {
		return this.listeners.get(event)?.size ?? 0;
	}

	load(nativeView: any = {}) {
		this.nativeViewProtected = nativeView;
		this.isLoaded = true;
		Array.from(this.listeners.get('loaded') ?? []).forEach((listener) => listener());
	}

	_addAnimation(animation: AnimationBase) {
		this.animations.add(animation);
	}

	_removeAnimation(animation: AnimationBase) {
		return this.animations.delete(animation);
	}
}

class FakeAnimation extends AnimationBase {
	started = 0;
	cancelledNative = 0;
	endedNative = 0;
	startError: Error;

	_resolveAnimationCurve(curve: any) {
		return curve;
	}

	protected _startNative() {
		if (this.startError) {
			throw this.startError;
		}
		this.started++;
	}

	protected _cancelNative() {
		this.cancelledNative++;
		this._settleCancelled();
	}

	protected _endNative() {
		this.endedNative++;
		this._settleCancelled();
	}

	finish() {
		this._resolveAnimationFinishedPromise();
	}
}

function attachedTarget() {
	const target = new FakeTarget();
	target.nativeViewProtected = {};
	target.isLoaded = true;

	return target;
}

function animationOf(...targets: FakeTarget[]) {
	return new FakeAnimation(targets.map((target) => ({ target: <any>target, opacity: 0 })));
}

function settled(promise: Promise<void>) {
	let state = 'pending';
	promise.then(
		() => (state = 'resolved'),
		() => (state = 'rejected'),
	);

	return async () => {
		await new Promise((resolve) => setTimeout(resolve));

		return state;
	};
}

describe('AnimationBase lifecycle', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		FakeAnimation.rejectOnCancel = false;
	});

	it('starts at once and registers with its target when the target has a native view', async () => {
		const target = attachedTarget();
		const animation = animationOf(target);

		const state = settled(animation.play());

		expect(animation.started).toBe(1);
		expect(target.animations.has(animation)).toBe(true);

		animation.finish();

		expect(await state()).toBe('resolved');
		expect(animation.isPlaying).toBe(false);
		expect(target.animations.has(animation)).toBe(false);
	});

	it('stays pending until a target without a native view is loaded', async () => {
		const target = new FakeTarget();
		const animation = animationOf(target);

		const state = settled(animation.play());

		expect(animation.started).toBe(0);
		expect(animation.isPlaying).toBe(true);
		expect(animation._isPending).toBe(true);
		expect(await state()).toBe('pending');

		target.load();

		expect(animation.started).toBe(1);
		expect(animation._isPending).toBe(false);
		expect(target.listenerCount('loaded')).toBe(0);
	});

	it('waits for every target to have a native view', () => {
		const first = new FakeTarget();
		const second = new FakeTarget();
		const animation = animationOf(first, second);

		animation.play();
		first.load();

		expect(animation.started).toBe(0);

		second.load();

		expect(animation.started).toBe(1);
	});

	it('rejects a second play while pending', async () => {
		const animation = animationOf(new FakeTarget());

		animation.play();

		await expect(animation.play()).rejects.toBe('Animation is already playing.');
	});

	it('stops waiting and unregisters when cancelled while pending', () => {
		const target = new FakeTarget();
		const animation = animationOf(target);

		animation.play();
		animation.cancel();

		expect(animation.isPlaying).toBe(false);
		expect(animation.cancelledNative).toBe(0);
		expect(target.listenerCount('loaded')).toBe(0);
		expect(target.animations.has(animation)).toBe(false);

		target.load();

		expect(animation.started).toBe(0);
	});

	it('leaves the promise pending on cancel on iOS', async () => {
		const animation = animationOf(attachedTarget());

		const state = settled(animation.play());
		animation.cancel();

		expect(animation.cancelledNative).toBe(1);
		expect(animation.isPlaying).toBe(false);
		expect(await state()).toBe('pending');
	});

	it('resolves the promise on cancel on Android', async () => {
		vi.stubGlobal('__ANDROID__', true);
		const animation = animationOf(attachedTarget());

		const state = settled(animation.play());
		animation.cancel();

		expect(await state()).toBe('resolved');
	});

	it('can be played again after a cancel', () => {
		const animation = animationOf(attachedTarget());

		animation.play();
		animation.cancel();
		animation.play();

		expect(animation.started).toBe(2);
		expect(animation.isPlaying).toBe(true);
	});

	it('ends a running animation on tear down', () => {
		const target = attachedTarget();
		const animation = animationOf(target);

		animation.play();
		animation._stopForTearDown();

		expect(animation.endedNative).toBe(1);
		expect(animation.isPlaying).toBe(false);
		expect(target.animations.has(animation)).toBe(false);
	});

	it('keeps a pending animation waiting through tear down', () => {
		const target = new FakeTarget();
		const animation = animationOf(target);

		animation.play();
		animation._stopForTearDown();

		expect(animation.endedNative).toBe(0);
		expect(animation._isPending).toBe(true);

		target.load();

		expect(animation.started).toBe(1);
	});

	it('listens on every target, including ones that had a native view at play time', () => {
		const first = new FakeTarget();
		const second = attachedTarget();
		const animation = animationOf(first, second);

		animation.play();
		second.nativeViewProtected = null;
		second.isLoaded = false;
		first.load();

		expect(animation.started).toBe(0);

		second.load();

		expect(animation.started).toBe(1);
	});

	it('resolves without animating when a loaded target has no native view', async () => {
		const target = new FakeTarget();
		target.isLoaded = true;
		const animation = animationOf(target);

		const state = settled(animation.play());

		expect(animation.started).toBe(0);
		expect(animation._isPending).toBe(false);
		expect(await state()).toBe('resolved');
		expect(target.animations.has(animation)).toBe(false);
	});

	it('resolves without animating when a pending target loads without a native view', async () => {
		const target = new FakeTarget();
		const animation = animationOf(target);

		const state = settled(animation.play());
		target.load(null);

		expect(animation.started).toBe(0);
		expect(await state()).toBe('resolved');
		expect(animation.isPlaying).toBe(false);
		expect(target.listenerCount('loaded')).toBe(0);
	});

	it('resolves without animating when one of several pending targets loads without a native view', async () => {
		const regular = new FakeTarget();
		const proxy = new FakeTarget();
		const animation = animationOf(regular, proxy);

		const state = settled(animation.play());
		regular.load();
		proxy.load(null);

		expect(animation.started).toBe(0);
		expect(await state()).toBe('resolved');
		expect(regular.listenerCount('loaded')).toBe(0);
		expect(proxy.listenerCount('loaded')).toBe(0);
	});

	it('resolves an animation with nothing to animate on a later macrotask', async () => {
		const animation = new FakeAnimation([{ target: <any>attachedTarget(), duration: 100 }]);
		let resolved = false;

		animation.play().then(() => (resolved = true));
		await Promise.resolve();

		expect(resolved).toBe(false);

		await new Promise((resolve) => setTimeout(resolve));

		expect(resolved).toBe(true);
	});

	it('cancels an animation that never started natively without touching native code', () => {
		const animation = new FakeAnimation([{ target: <any>attachedTarget(), duration: 100 }]);

		animation.play();
		animation.cancel();
		animation._stopForTearDown();

		expect(animation.isPlaying).toBe(false);
		expect(animation.cancelledNative).toBe(0);
		expect(animation.endedNative).toBe(0);
	});

	it('rethrows a start error and stops playing', () => {
		const target = attachedTarget();
		const animation = animationOf(target);
		animation.startError = new Error('cannot animate');

		expect(() => animation.play()).toThrow('cannot animate');
		expect(animation.isPlaying).toBe(false);
		expect(target.animations.has(animation)).toBe(false);
	});

	it('rejects the promise when a pending start fails', async () => {
		const target = new FakeTarget();
		const animation = animationOf(target);
		animation.startError = new Error('cannot animate');

		const promise = animation.play();
		target.load();

		await expect(promise).rejects.toThrow('cannot animate');
		expect(animation.isPlaying).toBe(false);
		expect(target.animations.has(animation)).toBe(false);
	});

	it('throws on an invalid definition', () => {
		expect(() => new FakeAnimation([{ target: <any>attachedTarget(), opacity: <any>'1' }])).toThrow('Property opacity must be valid number. Value: 1');
		expect(() => new FakeAnimation([{ target: <any>attachedTarget(), rotate: <any>'1' }])).toThrow('Property rotate must be valid number or Point3D. Value: 1');
	});
});

describe('AnimationBase with rejectOnCancel', () => {
	afterEach(() => {
		FakeAnimation.rejectOnCancel = false;
	});

	it('rejects when cancelled', async () => {
		FakeAnimation.rejectOnCancel = true;
		const animation = animationOf(attachedTarget());

		const promise = animation.play();
		animation.cancel();

		await expect(promise).rejects.toMatchObject({ name: 'AbortError', message: 'Animation cancelled.' });
		expect(animation.isPlaying).toBe(false);
	});

	it('does not report an unhandled rejection when nobody listens', async () => {
		FakeAnimation.rejectOnCancel = true;
		const unhandled = vi.fn();
		process.on('unhandledRejection', unhandled);

		const animation = animationOf(attachedTarget());
		animation.play();
		animation.cancel();
		await new Promise((resolve) => setTimeout(resolve, 10));

		process.off('unhandledRejection', unhandled);
		expect(unhandled).not.toHaveBeenCalled();
	});

	it('rejects when cancelled while pending', async () => {
		FakeAnimation.rejectOnCancel = true;
		const animation = animationOf(new FakeTarget());

		const promise = animation.play();
		animation.cancel();

		await expect(promise).rejects.toThrow('Animation cancelled.');
	});

	it('rejects when the target is torn down mid-animation', async () => {
		FakeAnimation.rejectOnCancel = true;
		const animation = animationOf(attachedTarget());

		const promise = animation.play();
		animation._stopForTearDown();

		await expect(promise).rejects.toThrow('Animation cancelled.');
		expect(animation.endedNative).toBe(1);
	});

	it('still resolves when the animation finishes', async () => {
		FakeAnimation.rejectOnCancel = true;
		const animation = animationOf(attachedTarget());

		const promise = animation.play();
		animation.finish();

		await expect(promise).resolves.toBeUndefined();
	});
});

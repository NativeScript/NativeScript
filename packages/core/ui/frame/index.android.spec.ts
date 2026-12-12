import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { Frame } from './index.android';
import { NavigationType } from './frame-common';

const { _setAndroidFragmentTransitions, _updateTransitions, _clearEntry, _clearFragment } = vi.hoisted(() => ({
	_setAndroidFragmentTransitions: vi.fn(),
	_updateTransitions: vi.fn(),
	_clearEntry: vi.fn(),
	_clearFragment: vi.fn(),
}));

vi.mock('./fragment.transitions', () => ({
	_clearEntry,
	_clearFragment,
	_getAnimatedEntries: vi.fn(),
	_getTransitionState: vi.fn(),
	_restoreTransitionState: vi.fn(),
	_reverseTransitions: vi.fn(),
	_setAndroidFragmentTransitions,
	_updateTransitions,
}));
vi.mock('./fragment', () => ({}));
vi.mock('../embedding', () => ({ isEmbedded: () => false }));

const transition = { name: 'slide' };

function createTransaction() {
	const transaction: any = {};
	for (const method of ['replace', 'add', 'hide', 'show', 'remove', 'setMaxLifecycle', 'setReorderingAllowed', 'runOnCommit', 'commitAllowingStateLoss', 'commitNowAllowingStateLoss']) {
		transaction[method] = vi.fn(() => transaction);
	}

	return transaction;
}

function createFragment(state: { added?: boolean; hidden?: boolean; removing?: boolean } = {}) {
	const transaction = createTransaction();
	const fragment = {
		transaction,
		isAdded: () => state.added ?? true,
		isHidden: () => state.hidden ?? false,
		isRemoving: () => state.removing ?? false,
		getParentFragmentManager: () => ({ beginTransaction: () => transaction }),
	};

	return fragment;
}

function createFrame() {
	const transaction = createTransaction();
	const current = { entry: { name: 'current' }, resolvedPage: {}, fragment: createFragment(), fragmentTag: 'current', navDepth: 0 };
	const frame = {
		_android: { frameId: 7, activity: {} },
		_currentEntry: current,
		_executingContext: undefined,
		backStack: [],
		containerViewId: 1,
		direction: 'ltr',
		nativeViewProtected: { isLaidOut: () => true },
		_getFragmentManager: () => ({ beginTransaction: () => transaction }),
		_getIsAnimatedNavigation: vi.fn(() => true),
		_getNavigationTransition: vi.fn(() => transition),
		createFragment: vi.fn((entry: any, tag: string) => {
			entry.fragmentTag = tag;
			entry.fragment = createFragment();
			return entry.fragment;
		}),
	};

	return { frame, transaction, current };
}

function entry(name: string): any {
	return { entry: { name }, resolvedPage: {}, navDepth: undefined, fragmentTag: undefined };
}

beforeAll(() => {
	(global as any).androidx.lifecycle = { Lifecycle: { State: { STARTED: 'STARTED', RESUMED: 'RESUMED' } } };
	(global as any).java = {
		lang: {
			Runnable: class {
				constructor(implementation: { run(): void }) {
					Object.assign(this, implementation);
				}
			},
		},
	};
});

describe('Android Frame navigation with a seeded backstack', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('gives seeded entries unique fragment tags and depths below the navigated entry', () => {
		const { frame } = createFrame();
		const seeds = [entry('bottom'), entry('middle')];
		const top = { ...entry('top'), seededBackstack: seeds };
		top.entry.clearHistory = true;

		Frame.prototype._navigateCore.call(frame, top);

		expect(seeds.map((seed) => seed.navDepth)).toEqual([0, 1]);
		expect(seeds.map((seed) => seed.frameId)).toEqual([7, 7]);
		expect(new Set([...seeds, top].map((e) => e.fragmentTag)).size).toBe(3);
		expect(top.fragmentTag).toMatch(/\[2\]$/);
		seeds.forEach((seed) => expect(seed.fragment).toBeUndefined());
	});

	it('continues the depths of the kept history for seeded entries', () => {
		const { frame } = createFrame();
		const previous = entry('previous');
		previous.entry.clearHistory = true;
		Frame.prototype._navigateCore.call(frame, previous);
		const seeds = [entry('bottom'), entry('middle')];
		const top = { ...entry('top'), seededBackstack: seeds };

		Frame.prototype._navigateCore.call(frame, top);

		expect(seeds.map((seed) => seed.navDepth)).toEqual([1, 2]);
		expect(top.fragmentTag).toMatch(/\[3\]$/);
		expect(new Set([previous, ...seeds, top].map((e) => e.fragmentTag)).size).toBe(4);
	});

	it('keeps the fragment tags of seeded entries when the navigation is run again', () => {
		const { frame } = createFrame();
		const seeds = [entry('bottom')];
		const top = { ...entry('top'), seededBackstack: seeds };
		top.entry.clearHistory = true;
		Frame.prototype._navigateCore.call(frame, top);
		const tag = seeds[0].fragmentTag;

		Frame.prototype._navigateCore.call(frame, top);

		expect(seeds[0].fragmentTag).toBe(tag);
		expect(seeds[0].navDepth).toBe(0);
	});

	it('sets up transitions for a seeded entry from the entry being left', () => {
		const { frame, transaction, current } = createFrame();
		const seed = { ...entry('seed'), fragmentTag: 'seed', navDepth: 0, frameId: 7 };

		Frame.prototype._goBackCore.call(frame, seed);

		expect(frame.createFragment).toHaveBeenCalledWith(seed, 'seed');
		expect(frame._getNavigationTransition).toHaveBeenCalledWith(current.entry);
		expect(_setAndroidFragmentTransitions).toHaveBeenCalledWith(true, transition, null, seed, 7, transaction, 'ltr');
		expect(_updateTransitions).not.toHaveBeenCalled();
		expect(transaction.add).toHaveBeenCalledWith(1, seed.fragment, 'seed');
	});

	it('restores the transitions of an entry whose fragment was destroyed', () => {
		const { frame } = createFrame();
		const visited = { ...entry('visited'), fragmentTag: 'visited', navDepth: 0, frameId: 7, transitionName: 'slide' };

		Frame.prototype._goBackCore.call(frame, visited);

		expect(_updateTransitions).toHaveBeenCalledWith(visited);
		expect(_setAndroidFragmentTransitions).not.toHaveBeenCalled();
	});
});

describe('Android Frame fragment transactions', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('hides the current fragment and caps it at STARTED when navigating forward', () => {
		const { frame, transaction, current } = createFrame();
		const next = entry('next');

		Frame.prototype._navigateCore.call(frame, next);

		expect(transaction.setReorderingAllowed).toHaveBeenCalledWith(true);
		expect(transaction.hide).toHaveBeenCalledWith(current.fragment);
		expect(transaction.setMaxLifecycle).toHaveBeenCalledWith(current.fragment, 'STARTED');
		expect(transaction.add).toHaveBeenCalledWith(1, next.fragment, next.fragmentTag);
		expect(transaction.replace).not.toHaveBeenCalled();
		expect(transaction.remove).not.toHaveBeenCalled();
	});

	it('removes a current fragment that is not kept in the backstack', () => {
		const { frame, transaction, current } = createFrame();
		(current.entry as any).backstackVisible = false;
		const next = entry('next');

		Frame.prototype._navigateCore.call(frame, next);

		expect(transaction.remove).toHaveBeenCalledWith(current.fragment);
		expect(transaction.hide).not.toHaveBeenCalled();
		expect(transaction.add).toHaveBeenCalledWith(1, next.fragment, next.fragmentTag);
	});

	it('removes the current fragment when replacing the page', () => {
		const { frame, transaction, current } = createFrame();
		(frame as any)._executingContext = { navigationType: NavigationType.replace };
		const next = entry('next');

		Frame.prototype._navigateCore.call(frame, next);

		expect(transaction.remove).toHaveBeenCalledWith(current.fragment);
		expect(transaction.hide).not.toHaveBeenCalled();
		expect(transaction.replace).not.toHaveBeenCalled();
	});

	it('replaces every fragment of the container when clearing history', () => {
		const { frame, transaction } = createFrame();
		const next = entry('next');
		next.entry.clearHistory = true;

		Frame.prototype._navigateCore.call(frame, next);

		expect(transaction.replace).toHaveBeenCalledWith(1, next.fragment, next.fragmentTag);
		expect(transaction.hide).not.toHaveBeenCalled();
		expect(transaction.add).not.toHaveBeenCalled();
	});

	it('replaces the container content on the first navigation', () => {
		const { frame, transaction } = createFrame();
		(frame as any)._currentEntry = null;
		const first = entry('first');

		Frame.prototype._navigateCore.call(frame, first);

		expect(transaction.replace).toHaveBeenCalledWith(1, first.fragment, first.fragmentTag);
	});

	it('shows the kept fragment and removes the current and skipped ones when going back', () => {
		const { frame, transaction, current } = createFrame();
		const target = { ...entry('target'), fragmentTag: 'target', navDepth: 0, frameId: 7, transitionName: 'slide', fragment: createFragment({ hidden: true }) };
		const skipped = { ...entry('skipped'), fragmentTag: 'skipped', navDepth: 1, frameId: 7, fragment: createFragment({ hidden: true }) };
		const seeded = { ...entry('seeded'), fragmentTag: 'seeded', navDepth: 2, frameId: 7 };
		frame.backStack = [target, skipped, seeded];

		Frame.prototype._goBackCore.call(frame, target);

		expect(frame.createFragment).not.toHaveBeenCalled();
		expect(transaction.show).toHaveBeenCalledWith(target.fragment);
		expect(transaction.remove).toHaveBeenCalledWith(skipped.fragment);
		expect(transaction.remove).toHaveBeenCalledWith(current.fragment);
		expect(transaction.remove).toHaveBeenCalledTimes(2);
		expect(transaction.add).not.toHaveBeenCalled();
		expect((frame as any)._pendingResume).toBe(target);
	});

	it('leaves completing the back navigation to its effects once the container is laid out', () => {
		vi.useFakeTimers();
		const { frame, transaction } = createFrame();
		frame.nativeViewProtected = { isLaidOut: () => false };
		const target = { ...entry('target'), fragmentTag: 'target', navDepth: 0, frameId: 7, fragment: createFragment({ hidden: true }) };
		frame.backStack = [target];
		(frame as any)._executingContext = { entry: target, navigationType: NavigationType.back };
		(frame as any).setCurrent = vi.fn();

		Frame.prototype._goBackCore.call(frame, target);
		frame.nativeViewProtected = { isLaidOut: () => true };
		transaction.runOnCommit.mock.calls[0][0].run();
		vi.runAllTimers();
		vi.useRealTimers();

		expect((frame as any).setCurrent).not.toHaveBeenCalled();
	});

	it('completes the back navigation itself when the container is not laid out', () => {
		vi.useFakeTimers();
		const { frame, transaction } = createFrame();
		frame.nativeViewProtected = { isLaidOut: () => false };
		const target = { ...entry('target'), fragmentTag: 'target', navDepth: 0, frameId: 7, fragment: createFragment({ hidden: true }) };
		frame.backStack = [target];
		(frame as any)._executingContext = { entry: target, navigationType: NavigationType.back };
		(frame as any).setCurrent = vi.fn();

		Frame.prototype._goBackCore.call(frame, target);
		transaction.runOnCommit.mock.calls[0][0].run();
		vi.runAllTimers();
		vi.useRealTimers();

		expect(transaction.show).toHaveBeenCalledWith(target.fragment);
		expect((frame as any).setCurrent).toHaveBeenCalledWith(target, NavigationType.back);
	});

	it('creates a new fragment when the kept one is no longer added', () => {
		const { frame, transaction } = createFrame();
		const target = { ...entry('target'), fragmentTag: 'target', navDepth: 0, frameId: 7, transitionName: 'slide', fragment: createFragment({ added: false }) };
		frame.backStack = [target];

		Frame.prototype._goBackCore.call(frame, target);

		expect(frame.createFragment).toHaveBeenCalledWith(target, 'target');
		expect(transaction.add).toHaveBeenCalledWith(1, target.fragment, 'target');
		expect(transaction.show).not.toHaveBeenCalled();
	});

	it('removes a still added fragment of a removed entry', () => {
		const orphan = createFragment({ hidden: true });
		const removed = { ...entry('removed'), resolvedPage: null, fragment: orphan };

		Frame.prototype._removeEntry.call({}, removed);

		expect(orphan.transaction.remove).toHaveBeenCalledWith(orphan);
		expect(orphan.transaction.commitAllowingStateLoss).toHaveBeenCalled();
		expect(removed.fragment).toBeNull();
	});

	it('leaves a fragment that a navigation is already removing', () => {
		const removing = createFragment({ removing: true });
		const removed = { ...entry('removed'), resolvedPage: null, fragment: removing };

		Frame.prototype._removeEntry.call({}, removed);

		expect(removing.transaction.remove).not.toHaveBeenCalled();
	});

	it('removes only hidden fragments when disposing entries', () => {
		const hidden = createFragment({ hidden: true });
		const shown = createFragment();
		const page = { _tearDownUI: vi.fn() };

		Frame.prototype['_disposeBackstackEntry'].call({}, { ...entry('hidden'), resolvedPage: page, fragment: hidden });
		Frame.prototype['_disposeBackstackEntry'].call({}, { ...entry('shown'), resolvedPage: page, fragment: shown });

		expect(hidden.transaction.remove).toHaveBeenCalledWith(hidden);
		expect(shown.transaction.remove).not.toHaveBeenCalled();
	});
});

describe('Android Frame interactive back', () => {
	let animationListener: { onAnimationEnd(): void };

	beforeAll(() => {
		(global as any).android.view.animation = { DecelerateInterpolator: class {} };
		(global as any).android.animation = {
			Animator: {
				AnimatorListener: class {
					constructor(implementation: object) {
						Object.assign(this, implementation);
					}
				},
			},
		};
	});

	beforeEach(() => {
		vi.clearAllMocks();
		animationListener = undefined;
	});

	function createView() {
		const animator: any = {};
		for (const method of ['cancel', 'scaleX', 'scaleY', 'translationX', 'alpha', 'setDuration', 'setInterpolator']) {
			animator[method] = vi.fn(() => animator);
		}
		animator.setListener = vi.fn((listener) => {
			animationListener = listener ?? animationListener;
			return animator;
		});

		return {
			animator,
			animate: () => animator,
			getWidth: () => 1000,
			getScaleX: () => 0.9,
			setScaleX: vi.fn(),
			setScaleY: vi.fn(),
			setTranslationX: vi.fn(),
			setAlpha: vi.fn(),
		};
	}

	function createInteractiveFrame(previousFragment = createFragment({ hidden: true })) {
		const previous: any = { ...entry('previous'), fragment: previousFragment, resolvedPage: { nativeViewProtected: createView(), isLoaded: true, callUnloaded: vi.fn() } };
		const current: any = { ...entry('current'), fragment: createFragment(), resolvedPage: { nativeViewProtected: createView() } };
		const frame: any = Object.create(Frame.prototype);
		Object.defineProperty(frame, 'nativeViewProtected', { value: { isLaidOut: () => true }, writable: true });
		Object.defineProperty(frame, 'backStack', { value: [previous] });
		frame._currentEntry = current;
		frame._startInteractiveBackNavigation = vi.fn(() => {
			frame._executingContext = { entry: previous, navigationType: NavigationType.back };
			return previous;
		});
		frame._abortInteractiveBackNavigation = vi.fn();
		frame.setCurrent = vi.fn();

		return { frame, previous, current };
	}

	it('reveals the kept previous page without its transitions', () => {
		const { frame, previous } = createInteractiveFrame();

		expect(frame._startInteractiveBack(0)).toBe(true);

		expect(frame._startInteractiveBackNavigation).toHaveBeenCalled();
		expect(_clearFragment).toHaveBeenCalledWith(previous);
		expect(previous.fragment.transaction.show).toHaveBeenCalledWith(previous.fragment);
		expect(previous.fragment.transaction.commitNowAllowingStateLoss).toHaveBeenCalled();
	});

	it('does not follow the gesture when the previous page has no kept fragment', () => {
		const { frame } = createInteractiveFrame(createFragment({ hidden: false }));

		expect(frame._startInteractiveBack(0)).toBe(false);
		expect(frame._startInteractiveBackNavigation).not.toHaveBeenCalled();
	});

	it('scales the current page and shifts it away from the gesture edge', () => {
		const { frame, current } = createInteractiveFrame();
		frame._startInteractiveBack(1);

		frame._updateInteractiveBack(0.5);

		const view = current.resolvedPage.nativeViewProtected;
		expect(view.setScaleX).toHaveBeenLastCalledWith(0.95);
		expect(view.setTranslationX.mock.lastCall[0]).toBeLessThan(0);
	});

	it('completes the navigation once the commit animation ends', () => {
		const { frame, previous, current } = createInteractiveFrame();
		frame._startInteractiveBack(0);

		expect(frame._commitInteractiveBack()).toBe(true);
		expect(frame.setCurrent).not.toHaveBeenCalled();
		animationListener.onAnimationEnd();

		const transaction = previous.fragment.transaction;
		expect(_clearEntry).toHaveBeenCalledWith(current);
		expect(transaction.remove).toHaveBeenCalledWith(current.fragment);
		expect(transaction.setMaxLifecycle).toHaveBeenCalledWith(previous.fragment, 'RESUMED');
		expect(_updateTransitions).toHaveBeenCalledWith(previous);
		expect(frame.setCurrent).toHaveBeenCalledWith(previous, NavigationType.back);
		expect(frame._commitInteractiveBack()).toBe(false);
	});

	it('leaves completing the navigation to the gesture while it is active', () => {
		const { frame, previous, current } = createInteractiveFrame();
		frame._startInteractiveBack(0);

		Frame.prototype.setCurrent.call(frame, previous, NavigationType.back);

		expect(frame._currentEntry).toBe(current);
	});

	it('hides the previous page again once the cancel animation ends', () => {
		const { frame, previous, current } = createInteractiveFrame();
		frame._startInteractiveBack(0);

		frame._cancelInteractiveBack();
		animationListener.onAnimationEnd();

		expect(previous.fragment.transaction.hide).toHaveBeenCalledWith(previous.fragment);
		expect(_updateTransitions).toHaveBeenCalledWith(previous);
		expect(previous.resolvedPage.callUnloaded).toHaveBeenCalled();
		expect(frame._resolvedPage).toBe(current.resolvedPage);
		expect(frame._abortInteractiveBackNavigation).toHaveBeenCalled();
		expect(frame.setCurrent).not.toHaveBeenCalled();
	});
});

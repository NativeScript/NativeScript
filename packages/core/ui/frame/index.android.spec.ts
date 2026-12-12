import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Frame } from './index.android';

const { _setAndroidFragmentTransitions, _updateTransitions } = vi.hoisted(() => ({
	_setAndroidFragmentTransitions: vi.fn(),
	_updateTransitions: vi.fn(),
}));

vi.mock('./fragment.transitions', () => ({
	_clearEntry: vi.fn(),
	_clearFragment: vi.fn(),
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

function createFrame() {
	const transaction = { replace: vi.fn(), commitAllowingStateLoss: vi.fn() };
	const current = { entry: { name: 'current' }, resolvedPage: {}, fragment: {}, fragmentTag: 'current', navDepth: 0 };
	const frame = {
		_android: { frameId: 7, activity: {} },
		_currentEntry: current,
		_executingContext: undefined,
		containerViewId: 1,
		direction: 'ltr',
		_getFragmentManager: () => ({ beginTransaction: () => transaction }),
		_getIsAnimatedNavigation: vi.fn(() => true),
		_getNavigationTransition: vi.fn(() => transition),
		createFragment: vi.fn((entry: any, tag: string) => {
			entry.fragmentTag = tag;
			return {};
		}),
	};

	return { frame, transaction, current };
}

function entry(name: string): any {
	return { entry: { name }, resolvedPage: {}, navDepth: undefined, fragmentTag: undefined };
}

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
		expect(transaction.replace).toHaveBeenCalledWith(1, seed.fragment, 'seed');
	});

	it('restores the transitions of an entry whose fragment was destroyed', () => {
		const { frame } = createFrame();
		const visited = { ...entry('visited'), fragmentTag: 'visited', navDepth: 0, frameId: 7, transitionName: 'slide' };

		Frame.prototype._goBackCore.call(frame, visited);

		expect(_updateTransitions).toHaveBeenCalledWith(visited);
		expect(_setAndroidFragmentTransitions).not.toHaveBeenCalled();
	});
});

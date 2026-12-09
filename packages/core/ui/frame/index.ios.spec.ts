import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Frame } from './index.ios';
import { IOSHelper } from '../core/view/view-helper';
import { NavigationType } from './frame-interfaces';

const animation = 'navigationControllerAnimationControllerForOperationFromViewControllerToViewController';
const interaction = 'navigationControllerInteractionControllerForAnimationController';
const didShow = 'navigationControllerDidShowViewControllerAnimated';

function navigate(transition?: any, controller: any = {}, animated = true, viewController: any = { navigationItem: {} }) {
	controller.pushViewControllerAnimated = vi.fn();
	const frame = {
		_ios: { controller },
		currentPage: {},
		_currentEntry: { entry: {} },
		_getIsAnimatedNavigation: () => animated,
		_getNavigationTransition: () => transition,
		direction: 'ltr',
	};
	Frame.prototype._navigateCore.call(frame as any, { entry: {}, resolvedPage: { ios: viewController } } as any);
	return { controller, viewController, delegate: controller.delegate };
}

describe('iOS Frame navigation delegates', () => {
	beforeAll(() => {
		vi.spyOn(IOSHelper, 'invalidateStatusBarAppearance').mockImplementation(() => {});
	});

	afterAll(() => {
		vi.restoreAllMocks();
	});

	it('does not advertise custom transition callbacks for default navigation', () => {
		const { delegate, viewController } = navigate();
		expect(delegate[animation]).toBeUndefined();
		expect(delegate[interaction]).toBeUndefined();
		expect(viewController._delegate).toBe(delegate);
		expect(delegate[didShow]).toBeTypeOf('function');
	});

	it('keeps custom animator forwarding and the departing page delegate', () => {
		const animator = {};
		const instance = { id: 123, iosNavigatedController: vi.fn(() => animator) };
		const custom = navigate({ instance });
		expect(custom.delegate[animation](custom.controller, 1, {}, custom.viewController)).toBe(animator);
		expect(custom.delegate[animation](custom.controller, 2, custom.viewController, {})).toBe(animator);
		expect(custom.delegate[interaction]).toBeTypeOf('function');
		const standard = navigate(undefined, custom.controller);
		expect(standard.delegate[animation]).toBeUndefined();
		expect(custom.viewController._delegate).toBe(custom.delegate);
		expect(custom.viewController._delegate).not.toBe(standard.delegate);
	});

	it('keeps named transitions on the custom delegate', () => {
		const { delegate } = navigate({ name: 'fade' });
		expect(delegate[animation]).toBeTypeOf('function');
		expect(delegate[interaction]).toBeTypeOf('function');
	});

	it('keeps didShow bookkeeping for both delegate types', () => {
		for (const transition of [undefined, { name: 'fade' }]) {
			const { delegate, controller, viewController } = navigate(transition);
			controller.owner = { _onViewControllerShown: vi.fn() };
			delegate[didShow](controller, viewController, true);
			expect(controller.owner._onViewControllerShown).toHaveBeenCalledExactlyOnceWith(viewController);
		}
	});

	it('does not expose a custom animator when animation is disabled', () => {
		const { delegate, viewController } = navigate({ name: 'fade' }, {}, false);
		expect(delegate[animation]).toBeUndefined();
		expect(viewController._transition).toEqual({ name: 'non-animated' });
	});

	it('clears old transition metadata when a Page is reused with default navigation', () => {
		const { viewController } = navigate({ name: 'fade' });
		const reused = navigate(undefined, {}, true, viewController);
		expect(reused.delegate[animation]).toBeUndefined();
		expect(viewController._transition).toBeUndefined();
	});
});

/**
 * Minimal NSArray/NSMutableArray stand-ins: `_navigateCore` only builds controller lists.
 */
class FakeMutableArray extends Array<any> {
	static alloc() {
		return new FakeMutableArray();
	}
	static arrayWithArray(items: any[]) {
		return FakeMutableArray.from(items);
	}
	initWithCapacity() {
		return this;
	}
	initWithArray(items: any[]) {
		this.push(...items);
		return this;
	}
	get count() {
		return this.length;
	}
	get lastObject() {
		return this[this.length - 1];
	}
	objectAtIndex(i: number) {
		return this[i];
	}
	addObject(item: any) {
		this.push(item);
	}
	removeLastObject() {
		this.pop();
	}
}

function seededFrame(options: { first?: boolean; transition?: any; navigationType?: NavigationType; controllers?: any[]; clearHistory?: boolean; currentHidden?: boolean } = {}) {
	const controller = {
		modalPresentationStyle: 1,
		viewControllers: FakeMutableArray.arrayWithArray(options.controllers ?? []),
		setViewControllersAnimated: vi.fn(),
		pushViewControllerAnimated: vi.fn(),
	};
	const current = options.first ? undefined : { entry: { backstackVisible: !options.currentHidden }, resolvedPage: {} };
	const frame = {
		_ios: { controller },
		currentPage: current?.resolvedPage ?? null,
		_currentEntry: current,
		_executingContext: options.navigationType === undefined ? undefined : { navigationType: options.navigationType },
		backStack: [],
		_updateActionBar: vi.fn(),
		_getIsAnimatedNavigation: () => true,
		_getNavigationTransition: () => options.transition,
		direction: 'ltr',
	};
	const entry = (name: string) => ({ entry: { name }, resolvedPage: { ios: { name, navigationItem: {} } } }) as any;
	const seeds = [entry('bottom'), entry('middle')];
	const top = { ...entry('top'), seededBackstack: seeds };
	top.entry.clearHistory = options.clearHistory;

	return { frame, controller, seeds, top, navigate: () => Frame.prototype._navigateCore.call(frame as any, top) };
}

describe('iOS Frame navigation with a seeded backstack', () => {
	beforeAll(() => {
		vi.spyOn(IOSHelper, 'invalidateStatusBarAppearance').mockImplementation(() => {});
		vi.stubGlobal('NSArray', FakeMutableArray);
		vi.stubGlobal('NSMutableArray', FakeMutableArray);
	});

	afterAll(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it('replaces the controllers with the seeded ones and the navigated one when clearing history', () => {
		const { controller, seeds, top, navigate } = seededFrame({ controllers: [{}, {}], clearHistory: true });

		navigate();

		const [controllers, animated] = controller.setViewControllersAnimated.mock.calls[0];
		expect([...controllers]).toEqual([seeds[0].resolvedPage.ios, seeds[1].resolvedPage.ios, top.resolvedPage.ios]);
		expect(animated).toBe(true);
		expect([...seeds, top].map((e) => e._navDepth)).toEqual([0, 1, 2]);
		[...seeds, top].forEach((e) => {
			expect(e.resolvedPage.ios._entry).toBe(e);
			expect(e.resolvedPage.ios._delegate).toBeDefined();
		});
		expect(top.resolvedPage.ios.navigationItem.hidesBackButton).toBe(false);
	});

	it('puts the seeded controllers between the existing ones and the navigated one', () => {
		const existing = [{}, {}];
		const { controller, seeds, top, navigate } = seededFrame({ controllers: existing });

		navigate();

		expect(controller.pushViewControllerAnimated).not.toHaveBeenCalled();
		const [controllers, animated] = controller.setViewControllersAnimated.mock.calls[0];
		expect([...controllers]).toEqual([...existing, ...[...seeds, top].map((e) => e.resolvedPage.ios)]);
		expect(animated).toBe(true);
		const [bottomDepth, middleDepth, topDepth] = [...seeds, top].map((e) => e._navDepth);
		expect([middleDepth - bottomDepth, topDepth - middleDepth]).toEqual([1, 1]);
	});

	it('drops a current controller hidden from the backstack below the seeded ones', () => {
		const below = {};
		const { controller, seeds, top, navigate } = seededFrame({ controllers: [below, {}], currentHidden: true });

		navigate();

		const [controllers] = controller.setViewControllersAnimated.mock.calls[0];
		expect([...controllers]).toEqual([below, ...[...seeds, top].map((e) => e.resolvedPage.ios)]);
		expect(top.resolvedPage.ios.navigationItem.hidesBackButton).toBe(false);
	});

	it('records the custom transition of seeded entries so popping from them animates', () => {
		const transition = { name: 'fade' };
		const { seeds, navigate } = seededFrame({ transition });

		navigate();

		seeds.forEach((seed) => {
			expect(seed.resolvedPage.ios._transition).toBe(transition);
			expect(seed.resolvedPage.ios._delegate[animation]).toBeTypeOf('function');
		});
	});

	it('seeds a first navigation without animating it, keeping the transition for popping back', () => {
		const transition = { name: 'fade' };
		const { controller, seeds, top, navigate } = seededFrame({ first: true, transition });

		navigate();

		expect(controller.pushViewControllerAnimated).not.toHaveBeenCalled();
		const [controllers, animated] = controller.setViewControllersAnimated.mock.calls[0];
		expect([...controllers]).toEqual([...seeds, top].map((e) => e.resolvedPage.ios));
		expect(animated).toBe(false);
		expect(top.resolvedPage.ios._transition).toBe(transition);
		expect(top.resolvedPage.ios.navigationItem.hidesBackButton).toBe(false);
	});

	it('keeps the native stack when a seeded page is replaced', () => {
		const below = {};
		const { controller, seeds, top, navigate } = seededFrame({ navigationType: NavigationType.replace, controllers: [below, {}] });
		top.entry.clearHistory = true;

		navigate();

		const [controllers] = controller.setViewControllersAnimated.mock.calls[0];
		expect([...controllers]).toEqual([below, top.resolvedPage.ios]);
		seeds.forEach((seed) => expect(seed.resolvedPage.ios._entry).toBeUndefined());
	});
});

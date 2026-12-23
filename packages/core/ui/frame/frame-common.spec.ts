import { describe, it, expect, afterEach, vi } from 'vitest';
import { FrameBase } from './frame-common';
import { frameStack, topmostForWindow, _pushInFrameStack } from './frame-stack';
import { setActiveWindow } from '../../application/helpers-common';
import type { NativeWindow } from '../../native-window';
import type { BackstackEntry, NavigationEntry } from './frame-interfaces';
import { NavigationType } from './frame-interfaces';
import { View } from '../core/view';
import { ViewBase } from '../core/view-base';
import { TabViewBase, TabViewItemBase } from '../tab-view/tab-view-common';

/**
 * `FrameBase` is used directly instead of the platform `Frame`: the navigation queue and the
 * frame stack live in the common layer, while `Frame` only adds native fragment/controller work.
 */
function createFrame(canGoBack: boolean): FrameBase {
	const frame = new FrameBase();

	if (canGoBack) {
		const entry: BackstackEntry = {
			entry: {},
			resolvedPage: undefined,
			navDepth: undefined,
			fragmentTag: undefined,
		};
		backStackOf(frame).push(entry);
	}

	return frame;
}

function backStackOf(frame: FrameBase): Array<BackstackEntry> {
	return frame['_backStack'];
}

function navigationQueueOf(frame: FrameBase) {
	return frame['_navigationQueue'];
}

function isNavigatingBack(frame: FrameBase): boolean {
	return navigationQueueOf(frame).some((context) => context.navigationType === NavigationType.back);
}

describe('FrameBase.goBack', () => {
	afterEach(() => {
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
	});

	it('navigates the topmost frame when no frame is given', () => {
		const first = createFrame(true);
		const second = createFrame(true);
		_pushInFrameStack(first);
		_pushInFrameStack(second);

		expect(FrameBase.goBack()).toBe(true);

		expect(isNavigatingBack(second)).toBe(true);
		expect(isNavigatingBack(first)).toBe(false);
	});

	it('navigates the given frame even when another frame is topmost', () => {
		const first = createFrame(true);
		const second = createFrame(true);
		_pushInFrameStack(first);
		_pushInFrameStack(second);

		expect(FrameBase.goBack(first)).toBe(true);

		expect(isNavigatingBack(first)).toBe(true);
		expect(isNavigatingBack(second)).toBe(false);
	});

	it('falls back to an ancestor frame of the given frame', () => {
		const parent = createFrame(true);
		const child = createFrame(false);
		child.parent = parent;
		const topmost = createFrame(true);
		_pushInFrameStack(child);
		_pushInFrameStack(topmost);

		expect(FrameBase.goBack(child)).toBe(true);

		expect(isNavigatingBack(parent)).toBe(true);
		expect(isNavigatingBack(child)).toBe(false);
		expect(isNavigatingBack(topmost)).toBe(false);
	});

	it('falls back to an ancestor frame of the topmost frame when no frame is given', () => {
		const parent = createFrame(true);
		const child = createFrame(false);
		child.parent = parent;
		_pushInFrameStack(child);

		expect(FrameBase.goBack()).toBe(true);

		expect(isNavigatingBack(parent)).toBe(true);
		expect(isNavigatingBack(child)).toBe(false);
	});

	it('reports no navigation when the given frame is not topmost', () => {
		const first = createFrame(false);
		const second = createFrame(true);
		_pushInFrameStack(first);
		_pushInFrameStack(second);

		expect(FrameBase.goBack(first)).toBe(false);

		expect(frameStack).toEqual([first, second]);
		expect(isNavigatingBack(second)).toBe(false);
	});

	it("navigates a nested frame with history when given the window's topmost frame", () => {
		const window = createWindow('a');
		const root = createFrameInWindow(window);
		const nested = createFrame(true);
		nested.parent = root;
		nested._nativeWindow = window;
		_pushInFrameStack(nested);

		expect(FrameBase.goBack(FrameBase.topmost(window))).toBe(true);

		expect(isNavigatingBack(nested)).toBe(true);
		expect(isNavigatingBack(root)).toBe(false);
	});

	it('does not reach a nested frame with history when given its root frame', () => {
		const window = createWindow('a');
		const root = createFrameInWindow(window);
		const nested = createFrame(true);
		nested.parent = root;
		nested._nativeWindow = window;
		_pushInFrameStack(nested);

		expect(FrameBase.goBack(root)).toBe(false);

		expect(isNavigatingBack(nested)).toBe(false);
	});
});

/**
 * Window doubles: `topmost()` only ever compares window references, so a bare object is
 * enough and keeps the real window lifecycle out of these tests.
 */
function createWindow(id: string): NativeWindow {
	return { id } as unknown as NativeWindow;
}

function createFrameInWindow(window: NativeWindow | undefined): FrameBase {
	const frame = new FrameBase();
	frame._nativeWindow = window;
	_pushInFrameStack(frame);

	return frame;
}

describe('topmostForWindow', () => {
	afterEach(() => {
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
	});

	it('returns the frame highest in the stack that belongs to the window', () => {
		const window = createWindow('a');
		const other = createWindow('b');
		const first = createFrameInWindow(window);
		const second = createFrameInWindow(window);
		createFrameInWindow(other);

		expect(topmostForWindow(window)).toBe(second);
		expect(first._isInFrameStack).toBe(true);
	});

	it('returns undefined when the window hosts no frame in the stack', () => {
		createFrameInWindow(createWindow('a'));

		expect(topmostForWindow(createWindow('b'))).toBeUndefined();
	});
});

describe('FrameBase.topmost', () => {
	afterEach(() => {
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
		setActiveWindow(undefined);
	});

	it("returns the given window's frame while another window sits at the top of the stack", () => {
		const window = createWindow('a');
		const scoped = createFrameInWindow(window);
		const other = createFrameInWindow(createWindow('b'));

		expect(FrameBase.topmost(window)).toBe(scoped);
		expect(FrameBase.topmost()).toBe(other);
	});

	it('scopes to the active window when no window is given', () => {
		const active = createWindow('a');
		const scoped = createFrameInWindow(active);
		createFrameInWindow(createWindow('b'));
		setActiveWindow(active);

		expect(FrameBase.topmost()).toBe(scoped);
	});

	it('falls back to the topmost frame of the stack when the window hosts none', () => {
		const other = createFrameInWindow(createWindow('b'));

		expect(FrameBase.topmost(createWindow('a'))).toBe(other);
	});

	it('returns the frame highest in the stack while it belongs to no window', () => {
		setActiveWindow(createWindow('a'));
		createFrameInWindow(undefined);
		const unattached = createFrameInWindow(undefined);

		expect(FrameBase.topmost()).toBe(unattached);
	});

	it('returns an unattached top frame in a single-window arrangement', () => {
		const window = createWindow('a');
		createFrameInWindow(window);
		const unattached = createFrameInWindow(undefined);
		setActiveWindow(window);

		expect(FrameBase.topmost()).toBe(unattached);
	});

	it('returns an unattached top frame even to a caller scoped to a window that hosts one', () => {
		const window = createWindow('a');
		const hosted = createFrameInWindow(window);
		const unattached = createFrameInWindow(undefined);

		expect(FrameBase.topmost(window)).toBe(unattached);
		expect(topmostForWindow(window)).toBe(hosted);
	});

	it('matches the unscoped topmost when every frame belongs to the same window', () => {
		const window = createWindow('a');
		createFrameInWindow(window);
		const last = createFrameInWindow(window);
		setActiveWindow(window);

		expect(FrameBase.topmost()).toBe(last);
		expect(FrameBase.topmost()).toBe(frameStack[frameStack.length - 1]);
	});

	it('returns undefined when the stack is empty', () => {
		setActiveWindow(createWindow('a'));

		expect(FrameBase.topmost()).toBeUndefined();
	});

	it("leaves the stack alone when the active window's frame cannot go back and is not the last entry", () => {
		const active = createWindow('a');
		const scoped = createFrameInWindow(active);
		const other = createFrameInWindow(createWindow('b'));
		setActiveWindow(active);

		expect(FrameBase.goBack()).toBe(false);

		expect(frameStack).toEqual([scoped, other]);
	});
});

/** A container that shows a single child, like a TabView does with its items. */
class SingleChildHost extends ViewBase {
	public shown: ViewBase;

	public _isChildPresented(child: ViewBase): boolean {
		return child === this.shown;
	}
}

class TabViewItem extends TabViewItemBase {
	public _update() {
		// no native tab to refresh in the common layer
	}
}

function createTabItem(frame: FrameBase): TabViewItem {
	const item = new TabViewItem();
	item.view = frame;

	return item;
}

function stackIds(): string[] {
	return frameStack.map((frame) => frame.id);
}

describe('frame stack presentation', () => {
	afterEach(() => {
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
	});

	it('puts a frame nobody hides on top', () => {
		const host = new SingleChildHost();
		const frame = new FrameBase();
		host._addView(frame);
		host.shown = frame;

		frame._pushInFrameStack();

		expect(FrameBase.topmost()).toBe(frame);
	});

	it('keeps a hidden frame in the stack without making it topmost', () => {
		const shownFrame = new FrameBase();
		shownFrame.id = 'shown';
		const hiddenFrame = new FrameBase();
		hiddenFrame.id = 'hidden';
		const host = new SingleChildHost();
		host._addView(shownFrame);
		host._addView(hiddenFrame);
		host.shown = shownFrame;
		shownFrame._pushInFrameStack();

		hiddenFrame._pushInFrameStack();

		expect(FrameBase.topmost()).toBe(shownFrame);
		expect(FrameBase.getFrameById('hidden')).toBe(hiddenFrame);
		expect(stackIds()).toEqual(['hidden', 'shown']);
	});

	it('leaves a hidden frame where it is when it is already in the stack', () => {
		const shownFrame = new FrameBase();
		shownFrame.id = 'shown';
		const hiddenFrame = new FrameBase();
		hiddenFrame.id = 'hidden';
		const host = new SingleChildHost();
		host._addView(shownFrame);
		host._addView(hiddenFrame);
		host.shown = hiddenFrame;
		hiddenFrame._pushInFrameStack();
		host.shown = shownFrame;
		shownFrame._pushInFrameStack();

		hiddenFrame._pushInFrameStack();

		expect(stackIds()).toEqual(['hidden', 'shown']);
	});

	it('does not let a frame hidden further up the tree reach the top', () => {
		const host = new SingleChildHost();
		const shownPane = new View();
		const hiddenPane = new View();
		host._addView(shownPane);
		host._addView(hiddenPane);
		host.shown = shownPane;
		const shownFrame = new FrameBase();
		const hiddenFrame = new FrameBase();
		shownPane._addView(shownFrame);
		hiddenPane._addView(hiddenFrame);
		shownFrame._pushInFrameStack();

		hiddenFrame._pushInFrameStack();

		expect(FrameBase.topmost()).toBe(shownFrame);
	});

	it('keeps the selected tab frame topmost while a preloaded tab frame navigates', () => {
		const tabView = new TabViewBase();
		const homeFrame = new FrameBase();
		homeFrame.id = 'home';
		const demosFrame = new FrameBase();
		demosFrame.id = 'demos';
		tabView.items = [createTabItem(homeFrame), createTabItem(demosFrame)];
		tabView.selectedIndex = 0;
		homeFrame.navigate({ create: () => new View() });

		demosFrame.navigate({ create: () => new View() });

		expect(FrameBase.topmost()).toBe(homeFrame);
		expect(FrameBase.getFrameById('demos')).toBe(demosFrame);
	});

	it('promotes the frame of a tab once that tab is selected', () => {
		const tabView = new TabViewBase();
		const homeFrame = new FrameBase();
		homeFrame.id = 'home';
		const demosFrame = new FrameBase();
		demosFrame.id = 'demos';
		tabView.items = [createTabItem(homeFrame), createTabItem(demosFrame)];
		tabView.selectedIndex = 0;
		homeFrame.navigate({ create: () => new View() });
		demosFrame.navigate({ create: () => new View() });

		tabView.selectedIndex = 1;
		demosFrame._pushInFrameStackRecursive();

		expect(FrameBase.topmost()).toBe(demosFrame);
		expect(stackIds()).toEqual(['home', 'demos']);
	});
});

describe('navigating with a seeded backstack', () => {
	afterEach(() => {
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
	});

	/**
	 * Page doubles: the frame only calls into a page to raise events and to tear it down,
	 * which is what these tests observe.
	 */
	function createPage(name: string): any {
		return {
			name,
			isLoaded: false,
			frame: undefined,
			onNavigatedFrom: vi.fn(),
			_tearDownUI: vi.fn(),
		};
	}

	function entryFor(page: any, navigationEntry: NavigationEntry = {}): BackstackEntry {
		return { entry: navigationEntry, resolvedPage: page, navDepth: undefined, fragmentTag: undefined };
	}

	function withHistory(frame: FrameBase, length: number): BackstackEntry[] {
		const history = Array.from({ length }, (_, i) => entryFor(createPage(`old${i}`)));
		backStackOf(frame).push(...history);
		frame._currentEntry = entryFor(createPage('current'));

		return history;
	}

	function queuedEntry(frame: FrameBase): BackstackEntry {
		return navigationQueueOf(frame)[navigationQueueOf(frame).length - 1].entry;
	}

	it('creates the seeded pages bottom first, before the navigated page, without showing them', () => {
		const frame = new FrameBase();
		const created: string[] = [];
		const create = (name: string) => () => {
			created.push(name);
			return createPage(name);
		};
		const bottom: NavigationEntry = { create: create('bottom'), context: 1 };
		const middle: NavigationEntry = { create: create('middle'), context: 2 };

		frame.navigate({ create: create('top'), backstack: [bottom, middle] });

		expect(created).toEqual(['bottom', 'middle', 'top']);
		const seeded = queuedEntry(frame).seededBackstack;
		expect(seeded.map((seed) => seed.entry)).toEqual([bottom, middle]);
		expect(seeded.map((seed) => seed.resolvedPage.name)).toEqual(['bottom', 'middle']);
		expect(frame.backStack).toEqual([]);
	});

	it('reports back navigation for a pending first navigation with a single seed', () => {
		const frame = new FrameBase();

		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('seed') }] });

		expect(frame.canGoBack()).toBe(true);
	});

	it('reports back navigation for a single seed queued behind a pending first navigation', () => {
		const frame = new FrameBase();

		frame.navigate({ create: () => createPage('default') });
		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('seed') }] });

		expect(frame.canGoBack()).toBe(true);
	});

	it('reports back navigation for a forward navigation queued behind a pending first clearHistory navigation', () => {
		const frame = new FrameBase();

		frame.navigate({ create: () => createPage('first'), clearHistory: true });
		frame.navigate({ create: () => createPage('second') });

		expect(frame.canGoBack()).toBe(true);
	});

	it('treats an empty seed like a plain navigation unless it clears history', () => {
		const first = new FrameBase();
		first.navigate({ create: () => createPage('top'), backstack: [] });
		const later = new FrameBase();
		withHistory(later, 2);
		later.navigate({ create: () => createPage('top'), backstack: [] });
		const cleared = new FrameBase();
		withHistory(cleared, 2);
		cleared.navigate({ create: () => createPage('top'), clearHistory: true, backstack: [] });

		expect(first.canGoBack()).toBe(false);
		expect(later.canGoBack()).toBe(true);
		expect(cleared.canGoBack()).toBe(false);
	});

	it('counts only the seeds of a pending navigation that clears history', () => {
		const frame = new FrameBase();
		withHistory(frame, 3);

		frame.navigate({ create: () => createPage('top'), clearHistory: true, backstack: [{ create: () => createPage('seed') }] });
		frame.goBack();

		expect(frame.canGoBack()).toBe(false);
	});

	it('counts the history, the current page and the seeds of a pending navigation that keeps history', () => {
		const frame = new FrameBase();
		withHistory(frame, 1);

		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('seed') }] });
		frame.goBack();
		frame.goBack();

		expect(frame.canGoBack()).toBe(true);
		frame.goBack();
		expect(frame.canGoBack()).toBe(false);
	});

	it('does not count a current page hidden from the backstack', () => {
		const frame = new FrameBase();
		frame._currentEntry = entryFor(createPage('hidden'), { backstackVisible: false });

		frame.navigate({ create: () => createPage('top') });

		expect(frame.canGoBack()).toBe(false);
	});

	it('does not clear history for a backstack without clearHistory', () => {
		const entry = entryFor(createPage('top'));
		entry.seededBackstack = [entryFor(createPage('seed'))];

		expect(FrameBase._clearsHistory(entry, NavigationType.forward)).toBe(false);
	});

	it('puts the seeds above the history and the current page when history is kept', () => {
		const frame = new FrameBase();
		const history = withHistory(frame, 2);
		const current = frame._currentEntry;
		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('bottom') }, { create: () => createPage('middle') }] });
		const top = queuedEntry(frame);
		const seeded = top.seededBackstack;
		const removed = vi.spyOn(frame, '_removeEntry');

		frame._updateBackstack(top, NavigationType.forward);

		expect(frame.backStack).toEqual([...history, current, ...seeded]);
		expect(top.seededBackstack).toBeUndefined();
		expect(removed).not.toHaveBeenCalled();
	});

	it('drops a current page hidden from the backstack below the seeds', () => {
		const frame = new FrameBase();
		const history = withHistory(frame, 1);
		const hidden = entryFor(createPage('hidden'), { backstackVisible: false });
		frame._currentEntry = hidden;
		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('seed') }] });
		const top = queuedEntry(frame);
		const seeded = top.seededBackstack;
		const removed = vi.spyOn(frame, '_removeEntry');

		frame._updateBackstack(top, NavigationType.forward);

		expect(frame.backStack).toEqual([...history, ...seeded]);
		expect(removed.mock.calls.map(([entry]) => entry)).toEqual([hidden]);
	});

	it('goes back past the seeds into the kept history', () => {
		const frame = new FrameBase();
		const [old] = withHistory(frame, 1);
		const previous = frame._currentEntry;
		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('seed') }] });
		const top = queuedEntry(frame);
		const [seed] = top.seededBackstack;
		frame._updateBackstack(top, NavigationType.forward);
		frame._currentEntry = top;
		navigationQueueOf(frame).length = 0;

		frame.goBack(previous);

		expect(queuedEntry(frame)).toBe(previous);
		expect(frame.canGoBack()).toBe(true);

		const removed = vi.spyOn(frame, '_removeEntry');
		frame._updateBackstack(previous, NavigationType.back);
		expect(frame.backStack).toEqual([old]);
		expect(removed.mock.calls.map(([entry]) => entry)).toEqual([seed, top]);
	});

	it('replaces the history with the seeds when navigating with clearHistory', () => {
		const frame = new FrameBase();
		const history = withHistory(frame, 2);
		const current = frame._currentEntry;
		frame.navigate({ create: () => createPage('top'), clearHistory: true, backstack: [{ create: () => createPage('bottom') }, { create: () => createPage('middle') }] });
		const top = queuedEntry(frame);
		const seeded = top.seededBackstack;
		const removed = vi.spyOn(frame, '_removeEntry');

		frame._updateBackstack(top, NavigationType.forward);

		expect(frame.backStack).toEqual(seeded);
		expect(top.seededBackstack).toBeUndefined();
		expect(removed.mock.calls.map(([entry]) => entry)).toEqual([...history, current]);
		seeded.forEach((seed) => expect(seed.resolvedPage._tearDownUI).not.toHaveBeenCalled());
	});

	it('goes back to a seeded entry below the top of the backstack', () => {
		const frame = new FrameBase();
		frame.navigate({ create: () => createPage('top'), backstack: [{ create: () => createPage('bottom') }, { create: () => createPage('middle') }] });
		const top = queuedEntry(frame);
		const [bottom] = top.seededBackstack;
		frame._updateBackstack(top, NavigationType.forward);
		frame._currentEntry = top;
		navigationQueueOf(frame).length = 0;

		frame.goBack(bottom);

		expect(queuedEntry(frame)).toBe(bottom);
		expect(frame.canGoBack()).toBe(false);
	});

	it('gives seeded pages the bindingContext of their entry', () => {
		const frame = new FrameBase();
		const viewModel = { name: 'seed' };
		const own = createPage('own');
		own.bindingContext = 'own';

		frame.navigate({
			create: () => createPage('top'),
			backstack: [{ create: () => createPage('seed'), bindingContext: viewModel }, { create: () => own }],
		});

		const pages = queuedEntry(frame).seededBackstack.map((seed) => seed.resolvedPage);
		expect(pages.map((page) => page.bindingContext)).toEqual([viewModel, 'own']);
	});

	it('skips seeds hidden from the backstack without creating their pages', () => {
		const frame = new FrameBase();
		const createHidden = vi.fn(() => createPage('hidden'));

		frame.navigate({
			create: () => createPage('top'),
			backstack: [{ create: createHidden, backstackVisible: false }],
		});

		expect(createHidden).not.toHaveBeenCalled();
		expect(queuedEntry(frame).seededBackstack).toEqual([]);
		expect(frame.canGoBack()).toBe(false);
	});

	it('accepts a function as a seed, like navigate() does', () => {
		const frame = new FrameBase();

		frame.navigate({ create: () => createPage('top'), backstack: [(() => createPage('seed')) as any] });

		expect(queuedEntry(frame).seededBackstack[0].resolvedPage).toMatchObject({ name: 'seed' });
	});

	it.each([{ clearHistory: true }, {}])('does not count a pending replace of a root page navigated with %o', (navigationEntry) => {
		const frame = new FrameBase();
		frame._currentEntry = entryFor(createPage('root'), navigationEntry);

		frame.replacePage({ create: () => createPage('replacement') });

		expect(frame.canGoBack()).toBe(false);
		frame.navigate({ create: () => createPage('next') });
		expect(frame.canGoBack()).toBe(true);
	});

	it('does not count a replaced page hidden from the backstack for the next navigation', () => {
		const frame = new FrameBase();
		frame._currentEntry = entryFor(createPage('hidden'), { backstackVisible: false });

		frame.replacePage({ create: () => createPage('replacement') });
		frame.navigate({ create: () => createPage('next') });

		expect(frame.canGoBack()).toBe(false);
	});

	it('keeps the history when a page navigated with a backstack is replaced', () => {
		const frame = new FrameBase();
		const history = withHistory(frame, 2);
		const replacement = entryFor(createPage('replacement'), { clearHistory: true, backstack: [{}] });

		expect(FrameBase._clearsHistory(replacement, NavigationType.replace)).toBe(false);
		navigationQueueOf(frame).push({ entry: replacement, isBackNavigation: false, navigationType: NavigationType.replace });
		expect(frame.canGoBack()).toBe(true);

		frame._updateBackstack(replacement, NavigationType.replace);

		expect(frame.backStack).toEqual(history);
	});
});

describe('interactive back navigation', () => {
	function createInteractiveFrame() {
		const frame = createFrame(true);
		const target = backStackOf(frame)[0];
		target.resolvedPage = { onNavigatingTo: vi.fn() } as any;
		const navigatingTo = vi.fn();
		frame.on(FrameBase.navigatingToEvent, navigatingTo);
		const processNext = vi.spyOn(frame as any, '_processNextNavigationEntry').mockImplementation(() => {});

		return { frame, target, navigatingTo, processNext };
	}

	it('starts a back navigation to the last backstack entry and raises navigating events', () => {
		const { frame, target, navigatingTo, processNext } = createInteractiveFrame();

		expect(frame._startInteractiveBackNavigation()).toBe(target);

		expect(frame._executingContext).toMatchObject({ entry: target, navigationType: NavigationType.back });
		expect(navigationQueueOf(frame)).toEqual([frame._executingContext]);
		expect(target.resolvedPage.onNavigatingTo).toHaveBeenCalledWith(undefined, true, undefined);
		expect(navigatingTo).toHaveBeenCalledWith(expect.objectContaining({ isBack: true, entry: target }));
		expect(processNext).not.toHaveBeenCalled();
	});

	it('does not start while another navigation is pending', () => {
		const { frame, navigatingTo } = createInteractiveFrame();
		frame.goBack();

		expect(frame._startInteractiveBackNavigation()).toBeNull();
		expect(navigatingTo).not.toHaveBeenCalled();
	});

	it('does not start without history', () => {
		const frame = createFrame(false);

		expect(frame._startInteractiveBackNavigation()).toBeNull();
	});

	it('aborts without navigated events and processes navigations queued meanwhile', () => {
		const { frame, processNext } = createInteractiveFrame();
		const navigatedTo = vi.fn();
		frame.on(FrameBase.navigatedToEvent, navigatedTo);
		frame._startInteractiveBackNavigation();
		const queued = { entry: undefined, isBackNavigation: false, navigationType: NavigationType.forward };
		navigationQueueOf(frame).push(queued);

		frame._abortInteractiveBackNavigation();

		expect(frame._executingContext).toBeNull();
		expect(navigationQueueOf(frame)).toEqual([queued]);
		expect(processNext).toHaveBeenCalledTimes(1);
		expect(navigatedTo).not.toHaveBeenCalled();
	});
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Frame, _activityHandlesBackPressed, _dispatchActivityBackPressed, _interactiveBackFrame, _trackBackPressedCallback } from './index.android';
import { CALLBACKS } from './frame-helper-for-android';
import { _onEventListenersChanged } from '../../application/back-pressed-listeners';
import { View } from '../core/view';
import { View as AndroidView } from '../core/view/index.android';
import { Application } from '../../application/application';

const { stack } = vi.hoisted(() => ({ stack: { topmost: undefined as any } }));

vi.mock('./frame-stack', async (importOriginal) => ({
	...(await importOriginal<typeof import('./frame-stack')>()),
	topmost: () => stack.topmost,
}));
vi.mock('./fragment.transitions', () => ({}));
vi.mock('./fragment', () => ({}));
vi.mock('../embedding', () => ({ isEmbedded: () => false }));

const activity: any = {};
const nativeWindow: any = { notify: vi.fn(), hasListeners: vi.fn(() => false) };

function stubView<T>(proto: T, state: { canGoBack?: boolean; queueEmpty?: boolean; parent?: any } = {}): any {
	const view = Object.create(proto as any);
	Object.assign(view, {
		parent: state.parent,
		notify: vi.fn(),
		hasListeners: vi.fn(() => false),
		getNativeWindow: () => nativeWindow,
		canGoBack: () => state.canGoBack ?? false,
		goBack: vi.fn(),
		navigationQueueIsEmpty: () => state.queueEmpty ?? true,
		_getFragmentManager: () => ({ executePendingTransactions: vi.fn() }),
	});

	return view;
}

function expectParity(view: any): boolean {
	const handles = _activityHandlesBackPressed(activity, view);
	expect(_dispatchActivityBackPressed(activity, view)).toBe(handles);

	return handles;
}

describe('Android activity back press enabled state', () => {
	let androidApplication: any;
	let previousAndroid: PropertyDescriptor;

	beforeEach(() => {
		stack.topmost = undefined;
		// Specs resolve '../core/view' to the iOS View.
		vi.spyOn(View.prototype, 'onBackPressed').mockImplementation(AndroidView.prototype.onBackPressed);
		androidApplication = { _getWindowForActivity: vi.fn(() => nativeWindow), hasListeners: vi.fn(() => false), notify: vi.fn() };
		previousAndroid = Object.getOwnPropertyDescriptor(Application, 'android');
		Object.defineProperty(Application, 'android', { configurable: true, get: () => androidApplication });
	});

	afterEach(() => {
		vi.restoreAllMocks();
		if (previousAndroid) {
			Object.defineProperty(Application, 'android', previousAndroid);
		} else {
			delete (Application as any).android;
		}
	});

	it('handles back when the root frame can go back', () => {
		const frame = stubView(Frame.prototype, { canGoBack: true });
		stack.topmost = frame;

		expect(expectParity(frame)).toBe(true);
		expect(frame.goBack).toHaveBeenCalled();
	});

	it('handles back when an ancestor of the topmost frame can go back', () => {
		const root = stubView(Frame.prototype, { canGoBack: true });
		stack.topmost = stubView(Frame.prototype, { parent: root });

		expect(expectParity(root)).toBe(true);
	});

	it('leaves back to the system when no frame can go back', () => {
		const frame = stubView(Frame.prototype);
		stack.topmost = frame;

		expect(expectParity(frame)).toBe(false);
	});

	it('handles back for a non-frame root whose descendant frame can go back', () => {
		const root = stubView(View.prototype);
		stack.topmost = stubView(Frame.prototype, { canGoBack: true, parent: root });

		expect(expectParity(root)).toBe(true);
	});

	it('handles back for a non-frame root whose descendant frame is navigating', () => {
		const root = stubView(View.prototype);
		stack.topmost = stubView(Frame.prototype, { queueEmpty: false, parent: root });

		expect(expectParity(root)).toBe(true);
	});

	it('leaves back to the system for a non-frame root without a descendant frame', () => {
		const root = stubView(View.prototype);
		stack.topmost = stubView(Frame.prototype, { canGoBack: true });

		expect(expectParity(root)).toBe(false);
	});

	it('handles back without a root view', () => {
		expect(expectParity(null)).toBe(true);
	});

	it('handles back when the root view overrides onBackPressed', () => {
		const root = stubView(View.prototype);
		root.onBackPressed = () => false;

		expect(_activityHandlesBackPressed(activity, root)).toBe(true);
	});

	it.each([
		['application', () => androidApplication.hasListeners.mockReturnValue(true)],
		['window', () => nativeWindow.hasListeners.mockReturnValueOnce(true)],
	])('handles back when the %s has back pressed listeners', (_, listen) => {
		const frame = stubView(Frame.prototype);
		stack.topmost = frame;
		listen();

		expect(_activityHandlesBackPressed(activity, frame)).toBe(true);
	});

	it('handles back when the root view has back pressed listeners', () => {
		const frame = stubView(Frame.prototype);
		stack.topmost = frame;
		frame.hasListeners.mockReturnValue(true);

		expect(_activityHandlesBackPressed(activity, frame)).toBe(true);
	});

	it('enables the callback when a back pressed listener is added', async () => {
		const frame = stubView(Frame.prototype);
		stack.topmost = frame;
		const trackedActivity: any = { isDestroyed: () => false, [CALLBACKS]: { getRootView: () => frame } };
		const callback: any = { _activity: new WeakRef(trackedActivity), setEnabled: vi.fn() };

		_trackBackPressedCallback(callback);
		await Promise.resolve();
		expect(callback.setEnabled).toHaveBeenLastCalledWith(false);

		frame.hasListeners.mockReturnValue(true);
		_onEventListenersChanged('loaded,activityBackPressed');
		await Promise.resolve();
		expect(callback.setEnabled).toHaveBeenLastCalledWith(true);

		trackedActivity.isDestroyed = () => true;
		_onEventListenersChanged('activityBackPressed');
		await Promise.resolve();
		expect(callback.setEnabled).toHaveBeenLastCalledWith(false);
	});

	it('lets the frame that would go back follow a back gesture', () => {
		const root = stubView(Frame.prototype, { canGoBack: true });
		stack.topmost = stubView(Frame.prototype, { parent: root });

		expect(_interactiveBackFrame(activity, root)).toBe(root);
	});

	it('lets the descendant frame of a non-frame root follow a back gesture', () => {
		const root = stubView(View.prototype);
		const frame = stubView(Frame.prototype, { canGoBack: true, parent: root });
		stack.topmost = frame;

		expect(_interactiveBackFrame(activity, root)).toBe(frame);
	});

	it('lets no frame follow a back gesture that a listener could cancel', () => {
		const frame = stubView(Frame.prototype, { canGoBack: true });
		stack.topmost = frame;
		androidApplication.hasListeners.mockReturnValue(true);

		expect(_interactiveBackFrame(activity, frame)).toBeNull();
	});

	it('lets no frame follow a back gesture when none can go back', () => {
		const frame = stubView(Frame.prototype, { queueEmpty: false });
		stack.topmost = frame;

		expect(_interactiveBackFrame(activity, frame)).toBeNull();
	});
});

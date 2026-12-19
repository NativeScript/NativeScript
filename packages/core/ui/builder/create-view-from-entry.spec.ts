import { describe, it, expect, afterEach, vi } from 'vitest';
import { Builder } from './index';
import { FrameBase } from '../frame/frame-common';
import { frameStack, _pushInFrameStack } from '../frame/frame-stack';
import type { BackstackEntry } from '../frame/frame-interfaces';
import { ViewCommon } from '../core/view/view-common';
import type { View } from '../core/view';
import type { ViewBase } from '../core/view-base';
import '../../globals';

describe('Builder.createViewFromEntry host forwarding', () => {
	const registeredModules: string[] = [];

	function registerTestModule(name: string, loader: () => any) {
		registeredModules.push(name);
		global.registerModule(name, loader);
	}

	afterEach(() => {
		vi.restoreAllMocks();
		while (registeredModules.length) {
			global._unregisterModule(registeredModules.pop());
		}
		frameStack.splice(0).forEach((frame) => (frame._isInFrameStack = false));
	});

	it('passes host to entry.create(host)', () => {
		const host = new ViewCommon();
		const created = new ViewCommon() as unknown as View;
		const create = vi.fn((receivedHost?: ViewBase) => {
			expect(receivedHost).toBe(host);
			return created;
		});

		const result = Builder.createViewFromEntry({ create }, host);

		expect(create).toHaveBeenCalledWith(host);
		expect(result).toBe(created);
	});

	it('passes host to moduleExports.createPage(host)', () => {
		const host = new ViewCommon();
		const created = new ViewCommon() as unknown as View;
		const createPage = vi.fn((receivedHost?: ViewBase) => {
			expect(receivedHost).toBe(host);
			return created;
		});
		registerTestModule('host-test-page', () => ({ createPage }));

		const result = Builder.createViewFromEntry({ moduleName: 'host-test-page' }, host);

		expect(createPage).toHaveBeenCalledWith(host);
		expect(result).toBe(created);
	});

	it('calls createPage with undefined when no host is provided', () => {
		const created = new ViewCommon() as unknown as View;
		const createPage = vi.fn(() => created);
		registerTestModule('no-host-page', () => ({ createPage }));

		const result = Builder.createViewFromEntry({ moduleName: 'no-host-page' });

		expect(createPage).toHaveBeenCalledWith(undefined);
		expect(result).toBe(created);
	});

	it('passes the Frame instance as host from FrameBase.navigate', () => {
		const frame = new FrameBase();
		const created = new ViewCommon() as unknown as View;
		const spy = vi.spyOn(Builder, 'createViewFromEntry').mockReturnValue(created);
		vi.spyOn(frame as any, '_processNavigationQueue').mockImplementation(() => {});

		frame.navigate('details-page');

		expect(spy).toHaveBeenCalledWith(expect.objectContaining({ moduleName: 'details-page' }), frame);
	});

	it('passes the target Frame (not Frame.topmost) as host from FrameBase.replacePage', () => {
		const backgroundFrame = new FrameBase();
		const activeFrame = new FrameBase();
		_pushInFrameStack(backgroundFrame);
		_pushInFrameStack(activeFrame);

		backgroundFrame['_currentEntry'] = {
			entry: { moduleName: 'old-page' },
			resolvedPage: undefined,
			navDepth: 0,
			fragmentTag: 'frag-0',
			frameId: backgroundFrame._domId,
		} as BackstackEntry;

		const created = new ViewCommon() as unknown as View;
		const spy = vi.spyOn(Builder, 'createViewFromEntry').mockReturnValue(created);
		vi.spyOn(backgroundFrame as any, '_processNavigationQueue').mockImplementation(() => {});

		backgroundFrame.replacePage('reloaded-page');

		expect(spy).toHaveBeenCalledWith(expect.objectContaining({ moduleName: 'reloaded-page' }), backgroundFrame);
	});

	it('passes the Frame as host to entry.create during livesync without a module context', () => {
		const frame = new FrameBase();
		const created = new ViewCommon() as unknown as View;
		const create = vi.fn((_host?: ViewBase) => created);
		frame['_currentEntry'] = {
			entry: { create },
			resolvedPage: undefined,
			navDepth: 0,
			fragmentTag: 'frag-0',
			frameId: frame._domId,
		} as BackstackEntry;
		vi.spyOn(frame as any, '_processNavigationQueue').mockImplementation(() => {});

		frame['_onLivesyncWithoutContext']();

		expect(create).toHaveBeenCalledTimes(2);
		expect(create.mock.calls.every(([host]) => host === frame)).toBe(true);
	});

	it('passes the calling View instance as host from ViewCommon.showModal', () => {
		const ownerView = new ViewCommon();
		const modalView = new ViewCommon();
		const showNativeSpy = vi.spyOn(modalView as any, '_showNativeModalView').mockImplementation(() => {});
		const builderSpy = vi.spyOn(Builder, 'createViewFromEntry').mockReturnValue(modalView as unknown as View);

		ownerView.showModal('modal-sheet', { context: {}, closeCallback: () => {} });

		expect(builderSpy).toHaveBeenCalledWith({ moduleName: 'modal-sheet' }, ownerView);
		expect(showNativeSpy).toHaveBeenCalled();
	});
});

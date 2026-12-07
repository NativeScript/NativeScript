import { forEachLoadedView, setToggleApplicationEventListenersCallback, toggleApplicationEventListeners } from './helpers-common';

describe('toggleApplicationEventListeners', () => {
	it('replays listeners requested before the platform handler is installed', () => {
		const handled: Array<[boolean, (args: any) => void]> = [];
		const early = () => {};
		const withdrawn = () => {};

		toggleApplicationEventListeners(true, early);
		toggleApplicationEventListeners(true, withdrawn);
		toggleApplicationEventListeners(false, withdrawn);

		setToggleApplicationEventListenersCallback((toAdd, callback) => handled.push([toAdd, callback]));

		expect(handled).toEqual([[true, early]]);

		const late = () => {};
		toggleApplicationEventListeners(true, late);

		expect(handled).toEqual([
			[true, early],
			[true, late],
		]);
	});
});

describe('forEachLoadedView', () => {
	function node(name: string, children: any[] = [], modals: any[] = []) {
		return {
			name,
			eachChild(cb: (child: any) => boolean) {
				for (const child of children) {
					if (cb(child) === false) break;
				}
			},
			_getRootModalViews: () => modals,
		};
	}

	it('visits primary root, additional window roots, and modals once each, supporting early exit', () => {
		const modalChild = node('modal-child');
		const modal = node('modal', [modalChild]);
		const primaryChild = node('primary-child');
		const primary = node('primary', [primaryChild], [modal]);
		const win2Child = node('win2-child');
		const win2 = node('win2', [win2Child]);

		const app = {
			getRootView: () => primary,
			_getWindows: () => [{ rootView: primary }, { rootView: win2 }],
		};

		const visited: string[] = [];
		forEachLoadedView(app, (view) => {
			visited.push(view.name);
		});
		expect(visited).toEqual(['primary', 'primary-child', 'win2', 'win2-child', 'modal', 'modal-child']);

		const stopped: string[] = [];
		forEachLoadedView(app, (view) => {
			stopped.push(view.name);
			if (view.name === 'win2') return false;
		});
		expect(stopped).toEqual(['primary', 'primary-child', 'win2']);
	});
});

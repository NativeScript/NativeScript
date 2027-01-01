import { host } from 'ns:arkts';
import { Color } from '../../color';
import { getPrimaryHost, getSystemAppearance, windowBackground } from '../../application/window-helper.harmonyos';

interface Visible {
	page: any;
	/** Its bar is at the bottom of the window. */
	tabs: any;
}

function find(view: any, tabs: any = null): Visible | null {
	if (!view) {
		return null;
	}
	if ('currentPage' in view) {
		return find(view.currentPage, tabs);
	}
	if (view.items && 'tabBackgroundColor' in view) {
		return find(view.items[view.selectedIndex]?.view, tabs ?? view);
	}
	if ('actionBarHidden' in view) {
		return (!barOf(view) && find(view.content, tabs)) || { page: view, tabs };
	}
	let found: Visible | null = null;
	view.eachChildView?.((child: any) => !(found = find(child, tabs)));
	return found;
}

const barOf = (page: any) => (page.hasActionBar && page.frame?._getNavBarVisible(page) ? page.actionBar : null);

const hex = (argb: number) => `#${argb.toString(16).padStart(8, '0')}`;

const isDark = (color: Color | null) => (color?.a > 127 ? color.isDark() : getSystemAppearance() === 'dark');

let pending = false;
let applied = '';

function apply(): void {
	pending = false;
	const root = getPrimaryHost()?.topView;
	const visible = find(root);
	if (!root || !host.windowStage) {
		return;
	}
	const { page = root, tabs = null } = visible ?? {};
	const background: Color = page.backgroundColor ?? (root as any).backgroundColor;
	const top: Color = barOf(page)?.backgroundColor ?? background;
	const bottom: Color = tabs?.tabBackgroundColor ?? background;
	const style = page.statusBarStyle ?? (root as any).statusBarStyle;
	const content = (light: boolean) => (light ? '#FFFFFFFF' : '#FF000000');
	const bars = {
		statusBarColor: hex(top?.harmonyos ?? 0),
		statusBarContentColor: content(style ? style === 'light' : isDark(top)),
		navigationBarColor: hex(bottom?.harmonyos ?? windowBackground()),
		navigationBarContentColor: content(isDark(bottom)),
	};
	const key = JSON.stringify(bars);
	if (key !== applied) {
		applied = key;
		const window = host.windowStage.getMainWindowSync();
		window.setWindowBackgroundColor(bars.navigationBarColor);
		window.setWindowSystemBarProperties(bars).catch(() => (applied = ''));
	}
}

/** Colors the status and navigation bars like the visible page. */
export function syncSystemBars(): void {
	if (!pending) {
		pending = true;
		queueMicrotask(apply);
	}
}

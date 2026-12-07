/**
 * Re-running styling after a CSS hot update.
 *
 * `_onCssStateChange()` walks the view it is called on plus its descendants, so
 * calling it on `Application.getRootView()` covers the app tree — and nothing
 * else. A presented modal is not in that tree: core keeps modal roots in their
 * own list (`_getRootModalViews()`), reachable from any view but never through
 * `eachDescendant` from the app root. Restyling only the app root therefore
 * leaves an open sheet showing the stylesheet it was presented with, and the
 * hot update looks like it silently did nothing.
 */

/** Minimal shape of the core views this touches — the realm rule forbids importing them. */
interface StyleRoot {
	_onCssStateChange?: () => void;
	_getRootModalViews?: () => unknown[];
}

function restyleView(view: StyleRoot | null | undefined): void {
	try {
		view?._onCssStateChange?.();
	} catch {}
}

/** Restyle a root view and every modal presented over it. */
export function restyleRootAndModals(rootView: unknown): void {
	if (!rootView) return;
	const root = rootView as StyleRoot;
	restyleView(root);
	let modals: unknown[] = [];
	try {
		modals = typeof root._getRootModalViews === 'function' ? root._getRootModalViews() || [] : [];
	} catch {}
	for (const modal of modals) {
		restyleView(modal as StyleRoot);
	}
}

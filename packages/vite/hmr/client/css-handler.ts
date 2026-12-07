import { getCore } from './utils.js';
import { getGlobalScope } from '../shared/runtime/global-scope.js';
import { restyleRootAndModals } from '../shared/runtime/restyle-roots.js';

const VERBOSE = !!getGlobalScope().__NS_ENV_VERBOSE__;

// Use the boot stylesheet tag so live updates replace its rules.
export const APP_CSS_TAG = 'app.css';

function getPreferredCssApplier(): ((cssText: string, refreshRoot?: boolean) => void) | null {
	try {
		const applier = getGlobalScope().__NS_HMR_APPLY_CSS__;
		if (typeof applier === 'function') {
			return applier;
		}
	} catch {}
	return null;
}

function resolveTaggedCssReplace(): ((cssText: string, tag: string) => unknown) | undefined {
	const replace = getCore('replaceTaggedAdditionalCSS');
	if (typeof replace === 'function') {
		return replace;
	}
	const add = getCore('addTaggedAdditionalCSS');
	const remove = getCore('removeTaggedAdditionalCSS');
	if (typeof add === 'function' && typeof remove === 'function') {
		return (css, tag) => {
			remove(tag);
			add(css, tag);
		};
	}
}

// CSS helper: apply CSS and refresh the current page so new styles render.
//
// `tag` identifies the stylesheet to replace. It defaults to {@link APP_CSS_TAG}
// (`'app.css'`) so a global stylesheet edit replaces the boot-time selectors.
// Component `styleUrls` edits pass the style file's own path as the tag so a
// component's rules replace independently — applying a component's CSS under
// the shared `app.css` tag would otherwise wipe the global stylesheet.
export function applyCssText(cssText: string, tag: string = APP_CSS_TAG): void {
	if (typeof cssText !== 'string' || !cssText.length) return;

	try {
		// The HTTP-core-realm applier (entry-runtime's `__NS_HMR_APPLY_CSS__`)
		// always replaces under the global `app.css` tag, so it is only correct
		// for GLOBAL stylesheet updates — routing a component-tagged update
		// through it would wipe the global stylesheet and install the
		// component's rules in its place.
		if (tag === APP_CSS_TAG) {
			const applyInHttpCoreRealm = getPreferredCssApplier();
			if (applyInHttpCoreRealm) {
				applyInHttpCoreRealm(cssText, true);
				if (VERBOSE) console.info('[ns-hmr] CSS applied through HTTP core realm');
				return;
			}
		}

		const replaceTaggedCss = resolveTaggedCssReplace();
		const Application = getCore('Application');
		let appliedTagged = false;
		if (replaceTaggedCss) {
			try {
				replaceTaggedCss(cssText, tag);
				appliedTagged = true;
				if (VERBOSE) console.info(`[ns-hmr] CSS applied via tagged replace (tag=${tag})`);
			} catch (taggedError: any) {
				console.warn('[ns-hmr] tagged CSS replace failed, falling back to addCss:', taggedError?.message || String(taggedError));
			}
		}
		if (!appliedTagged && Application && Application.addCss) {
			Application.addCss(cssText);
			if (VERBOSE) console.info('[ns-hmr] CSS applied via addCss (additive fallback)');
		}
		// NS caches computed styles — re-trigger styling on the root
		// (propagates to descendants via `eachDescendant`) and on every
		// presented modal, which is a root of its own.
		try {
			restyleRootAndModals(Application?.getRootView?.());
		} catch {}
	} catch (e) {
		console.warn('[ns-hmr] CSS apply failed:', e?.message || String(e));
	}
}

// Fetch helper
export async function fetchText(url: string): Promise<string> {
	try {
		const g = getGlobalScope();
		if (typeof g.fetch === 'function') {
			const res = await g.fetch(url);
			return await res.text();
		}
		const Http = g.Http;
		if (Http && Http.getString) {
			return await Http.getString(url);
		}
		if (VERBOSE) console.warn('[ns-hmr] No fetch method available');
		return '';
	} catch (e) {
		console.warn('[ns-hmr] Fetch failed:', e?.message || String(e));
		return '';
	}
}

// Handle CSS updates from Vite
export async function handleCssUpdates(cssUpdates: any[], httpOrigin: string): Promise<void> {
	if (VERBOSE) console.info('[ns-hmr] handleCssUpdates called, updates:', cssUpdates?.length, 'origin:', httpOrigin);
	for (const update of cssUpdates) {
		try {
			const cssPath = update.path || update.acceptedPath || '';
			if (!cssPath || !httpOrigin) continue;

			// Build URL: origin + path + ?direct=1&t=<timestamp>
			const timestamp = update.timestamp || Date.now();
			const sep = cssPath.includes('?') ? '&' : '?';
			const url = `${httpOrigin}${cssPath}${sep}direct=1&t=${timestamp}`;

			if (VERBOSE) console.info('[ns-hmr] Fetching CSS:', url);
			const cssText = await fetchText(url);
			if (cssText) {
				// `tag` scopes the replace: app entry CSS (no tag) uses the
				// default `app.css` tag; component `styleUrls` edits carry their
				// own path so they replace independently of the global stylesheet.
				const tag = typeof update.tag === 'string' && update.tag ? update.tag : undefined;
				applyCssText(cssText, tag);
			}
		} catch (e) {
			console.warn('[ns-hmr] CSS update fetch/apply failed:', e?.message || String(e));
		}
	}
}

// Handle custom CSS events
export function handleCustomCss(cssText: string): void {
	if (typeof cssText === 'string' && cssText.length) {
		applyCssText(cssText);
	}
}

/**
 * NativeScript implementation of the `/@vite/client` surface that Vite's
 * client-environment import analysis injects into served modules
 * (`createHotContext`, `updateStyle`, `removeStyle`, `injectQuery`), plus
 * `registerEntryBoundary` for the code the server injects into the app entry.
 *
 * Holds no state: this file is reachable at two URLs (`/@vite/client` and its
 * own path), and the hot contexts must live in one module instance.
 */
import * as core from '@nativescript/core';
import { scheduleRestyle } from './restyle.js';

import { noteDynamicImport } from './hot-state.js';

export { createHotContext, registerEntryBoundary } from './hot-state.js';

export function updateStyle(id: string, css: string): void {
	// Older core lacks in-place replacement; remove+add moves the sheet last.
	const replace: typeof core.replaceTaggedAdditionalCSS | undefined = core.replaceTaggedAdditionalCSS;
	if (typeof replace === 'function') {
		replace(css, id);
	} else {
		core.removeTaggedAdditionalCSS(id);
		core.addTaggedAdditionalCSS(css, id);
	}
	scheduleRestyle();
}

export function removeStyle(id: string): void {
	core.removeTaggedAdditionalCSS(id);
	scheduleRestyle();
}

export function injectQuery(url: string, queryToInject: string): string {
	const injected = withQuery(url, queryToInject);
	noteDynamicImport(injected);
	return injected;
}

function withQuery(url: string, queryToInject: string): string {
	if (url[0] !== '.' && url[0] !== '/') {
		return url;
	}
	const pathname = url.replace(/[?#].*$/, '');
	const { search, hash } = new URL(url, 'http://vite.dev');
	return `${pathname}?${queryToInject}${search ? `&${search.slice(1)}` : ''}${hash || ''}`;
}

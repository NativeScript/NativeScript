/**
 * The device's one HMR client. App modules create their hot contexts here
 * through `/@vite/client` (`thin-vite-client.ts`) while the app boots; the
 * device entry (`index.ts`) attaches the socket to the same instance once
 * boot completes. Both reach this file at a single URL, so it is a plain
 * module singleton.
 */
import { HMRClient, HMRContext } from './hmr-client.js';
import { ENV_VERBOSE } from './utils.js';

export const hmrClient = new HMRClient({
	error: (err) => console.error('[vite]', err),
	debug: (...msg) => {
		if (ENV_VERBOSE) console.log('[vite]', ...msg);
	},
});

export function createHotContext(ownerPath: string): HMRContext {
	return new HMRContext(hmrClient, ownerPath);
}

let importsStarted: string[] | undefined;

/**
 * Runs `run` and returns, with its result, the URLs of the non-literal
 * `import()`s it started synchronously (Vite routes each through
 * `injectQuery`).
 */
export function collectDynamicImports<T>(run: () => T): { result: T; urls: string[] } {
	const outer = importsStarted;
	const urls: string[] = [];
	importsStarted = urls;
	try {
		return { result: run(), urls };
	} finally {
		importsStarted = outer;
	}
}

/** Called by `injectQuery` with the URL an `import()` is about to load. */
export function noteDynamicImport(url: string): void {
	importsStarted?.push(url);
}

let entryBoundarySettled: (() => unknown) | null = null;

/**
 * Called by the app entry on every evaluation. `settled` resolves once the
 * framework has finished booting the re-evaluated entry; a soft reboot awaits
 * it before `nativescript:afterReboot`.
 */
export function registerEntryBoundary(settled?: () => unknown): void {
	entryBoundarySettled = settled ?? (() => undefined);
}

/** The provider registered since the last {@link clearEntryBoundary}, if any. */
export function getEntryBoundarySettled(): (() => unknown) | null {
	return entryBoundarySettled;
}

export function clearEntryBoundary(): void {
	entryBoundarySettled = null;
}

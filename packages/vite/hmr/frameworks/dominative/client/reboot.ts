import { Application } from '@nativescript/core';
import { setAppMainEntry } from '@nativescript/core/application/helpers-common';

/** What {@link whenHmrRebootSettled} resolves to: `{ error }` when the app could not be re-rendered. */
export type HmrRebootResult = void | { error: unknown };

type RunEntry = Parameters<typeof Application.run>[0];

const mounts = new Set<() => void>();
let redirect: { restore(): void } | null = null;
let outcome: { ran: boolean; error?: unknown } = { ran: false };
let unmountError: unknown;

/**
 * Records a renderer mount so the next soft reboot unmounts it. Returns a
 * disposer that also forgets the mount.
 */
export function trackHmrMount(dispose: () => void): () => void {
	mounts.add(dispose);
	return () => {
		mounts.delete(dispose);
		dispose();
	};
}

function unmountAll(): void {
	for (const dispose of [...mounts]) {
		mounts.delete(dispose);
		try {
			dispose();
		} catch (error) {
			unmountError ??= error;
		}
	}
}

// Armed at dispose time only, so the entry's first `Application.run` (the
// launch) is the real one; calling the original after launch fails (Android:
// "Application is already started").
function armRedirect(): void {
	const app = Application as any;
	const hadOwnRun = Object.prototype.hasOwnProperty.call(app, 'run');
	const previousRun = app.run;
	const armed = {
		restore() {
			if (redirect !== armed) return;
			redirect = null;
			if (hadOwnRun) app.run = previousRun;
			else delete app.run;
		},
	};
	redirect = armed;
	app.run = function hmrRebootRun(entry?: RunEntry): void {
		armed.restore();
		outcome = { ran: true };
		try {
			if (!entry) throw new Error('Application.run() was called without an entry, so the app was not re-rendered.');
			// Unmounted only now, so an edit that fails to load leaves the old app running.
			unmountAll();
			if (typeof entry === 'string' || typeof entry.create !== 'function') {
				Application.resetRootView(entry);
				return;
			}
			// DOMiNATIVE apps render into the long-lived `document` and return it;
			// the root view only changes when `create` returns another view.
			const view = entry.create();
			if (view !== Application.getRootView()) Application.resetRootView({ create: () => view });
			// Android recreates its activity from the main entry, which must be the new one.
			setAppMainEntry(entry);
		} catch (error) {
			outcome.error = error;
		}
	};
}

/**
 * Prepares the running DOMiNATIVE app (Solid, React) for a soft reboot. The
 * dev server calls it from the app entry's `import.meta.hot.dispose`: it
 * closes open modals and makes the re-evaluated entry's
 * `Application.run(entry)` unmount every tracked renderer mount, then call
 * `entry.create()` again. Both apps render into the same `document.body`, so
 * the old one is unmounted before the new one renders.
 *
 * Idempotent: a retry after a failed reboot calls it again.
 */
export function prepareHmrReboot(): void {
	(Application.getRootView() as any)?._closeAllModalViewsInternal?.();
	outcome = { ran: false };
	unmountError = undefined;
	if (!redirect) armRedirect();
}

/**
 * Settles once the re-rendered root view is loaded. Resolves `{ error }` when
 * unmounting the old app or re-rendering threw, and right away when the entry
 * never called `Application.run`. Never rejects.
 */
export function whenHmrRebootSettled(): Promise<HmrRebootResult> {
	try {
		const { ran, error } = outcome;
		outcome = { ran: false };
		const previousUnmountError = unmountError;
		unmountError = undefined;
		if (redirect || !ran) {
			redirect?.restore();
			return Promise.resolve(previousUnmountError === undefined ? undefined : { error: previousUnmountError });
		}
		if (error !== undefined) return Promise.resolve({ error });
		if (previousUnmountError !== undefined) return Promise.resolve({ error: previousUnmountError });
		const root = Application.getRootView();
		if (!root) return Promise.resolve({ error: new Error('The app has no root view after the reboot.') });
		if (root.isLoaded) return Promise.resolve();
		return new Promise((resolve) => {
			const onLoaded = () => {
				root.off('loaded', onLoaded);
				resolve();
			};
			root.on('loaded', onLoaded);
		});
	} catch (error) {
		return Promise.resolve({ error });
	}
}

import { verifyAngularComponentOutput } from '../frameworks/angular/server/compile-check.js';

/**
 * The dev-time teardown a framework exposes for a soft reboot. The dev server
 * makes the app entry self-accepting and wires these into its `hot.dispose`
 * and the device's reboot sequence (`hmr/server/entry-boundary.ts`).
 */
export interface FrameworkEntryBoundary {
	/** Module specifier the entry imports them from, e.g. `@nativescript/angular`. */
	module: string;
	/** Export called from the entry's `hot.dispose`; tears the running app down. May return a promise. */
	dispose: string;
	/** Export returning a promise that settles once the re-evaluated entry's app has started. */
	settled?: string;
}

/**
 * What a framework flavor contributes to the dev server: device loader
 * configuration (the import map) and the entry boundary that turns an
 * edit below the app entry into a soft reboot. Updates themselves are the
 * framework's own Vite plugin's business.
 */
export interface FrameworkServerStrategy {
	readonly flavor: string;

	/** Bare specifiers the device import map must carry for this framework. */
	importMapSpecifiers?(): string[];

	/**
	 * URL substrings the device runtime drops from its registry before every
	 * dynamic import of a matching URL, so each import re-fetches.
	 */
	volatilePatterns?(): string[];

	/**
	 * Without one, an edit that reaches the entry has no HMR boundary: Vite
	 * sends `full-reload`, which restarts the app.
	 */
	entryBoundary?: FrameworkEntryBoundary;

	/**
	 * Rejects a module whose transform succeeded but whose output can't run,
	 * before an update carrying it goes out (Angular: a component its compiler
	 * gave up on). The rejection reaches the device as Vite's `error` payload.
	 */
	verifyTransform?(module: { id: string; url: string; code: string }): Promise<Error | undefined> | Error | undefined;

	/**
	 * Custom events the dev server holds until the update of the same save has
	 * passed its compile check, and drops when it failed (Angular's in-place
	 * `angular:component-update`).
	 */
	gatedEvents?: readonly string[];
}

// Analog serves recompiled component metadata at `<importer dir>/@ng/component?c=<id>&t=<ts>`;
// each `t` is a distinct recompile.
const angularServerStrategy: FrameworkServerStrategy = {
	flavor: 'angular',
	volatilePatterns: () => ['/@ng/component'],
	entryBoundary: { module: '@nativescript/angular', dispose: 'prepareHmrReboot', settled: 'whenHmrRebootSettled' },
	verifyTransform: (module) => verifyAngularComponentOutput(module),
	gatedEvents: ['angular:component-update'],
};

// The entry calls `Application.run(entry)` on every evaluation; the reboot
// module turns that call into `Application.resetRootView(entry)`.
const coreEntryBoundary: FrameworkEntryBoundary = { module: '@nativescript/vite/hmr/frameworks/core/client/reboot.js', dispose: 'prepareHmrReboot', settled: 'whenHmrRebootSettled' };

// `createApp(...).start()` calls `Application.run`; the module redirects it
// like the core one and unmounts the replaced app.
const vueEntryBoundary: FrameworkEntryBoundary = { module: '@nativescript/vite/hmr/frameworks/vue/client/reboot.js', dispose: 'prepareHmrReboot', settled: 'whenHmrRebootSettled' };

// Solid and React render into DOMiNATIVE's long-lived `document`; the module
// unmounts the app's tracked renderer mounts and re-runs the entry's `create`.
const dominativeEntryBoundary: FrameworkEntryBoundary = { module: '@nativescript/vite/hmr/frameworks/dominative/client/reboot.js', dispose: 'prepareHmrReboot', settled: 'whenHmrRebootSettled' };

const BUILT_IN_STRATEGIES = new Map<string, FrameworkServerStrategy>([
	['angular', angularServerStrategy],
	// Key order is significant for the import map.
	['vue', { flavor: 'vue', importMapSpecifiers: () => ['nativescript-vue', 'vue'], entryBoundary: vueEntryBoundary }],
	['solid', { flavor: 'solid', importMapSpecifiers: () => ['solid-js'], entryBoundary: dominativeEntryBoundary }],
	['react', { flavor: 'react', entryBoundary: dominativeEntryBoundary }],
	['typescript', { flavor: 'typescript', entryBoundary: coreEntryBoundary }],
	['javascript', { flavor: 'javascript', entryBoundary: coreEntryBoundary }],
]);

export function getBuiltInServerStrategy(flavor: string): FrameworkServerStrategy | undefined {
	return BUILT_IN_STRATEGIES.get(flavor);
}

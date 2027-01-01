import type { Plugin, ResolvedConfig } from 'vite';
import { NS_DEV_EXPR } from '../hmr/shared/runtime/dev-globals.js';
import { keepSharedCodeOutOfEntries, runEachEntryInImportOrder, turnsCodeSplittingOff } from './separate-entries.js';

/** The file the runtimes load before `bundle.mjs`, in debuggable apps only. */
export const INSPECTOR_ENTRY_FILE = 'tns_modules/inspector_modules.mjs';
export const INSPECTOR_MODULE = '@nativescript/core/inspector_modules';

// Under HMR, a module of its own so that the dev server can warm it up by id.
export const DEV_INSPECTOR_VIRTUAL_ID = 'virtual:ns-dev-inspector';
export const DEV_INSPECTOR_RESOLVED = '\0' + DEV_INSPECTOR_VIRTUAL_ID;

const PLUGIN_NAME = 'ns-inspector-entry';

/**
 * {@link INSPECTOR_ENTRY_FILE} for an app that can't have the inspector modules
 * in a file of their own: has the boot code load them ({@link inspectorImportCode}).
 * It can't load them itself: it runs before the dev server is known to be reachable.
 */
export const INSPECTOR_STUB = `${NS_DEV_EXPR}.inspector = true;\nexport {};\n`;

/** Boot code that loads the inspector modules if {@link INSPECTOR_STUB} ran. */
export function inspectorImportCode(specifier: string): string {
	return `${NS_DEV_EXPR}.inspector && import(${JSON.stringify(specifier)}).catch((error) => console.error('[ns-entry] the inspector modules failed to load', error))`;
}

/** Whether {@link inspectorEntryPlugin} bundles the inspector modules as an entry, not a stub. */
export function bundlesInspectorEntry(config: Pick<ResolvedConfig, 'plugins' | 'build'>): boolean {
	return config.plugins.some((plugin) => plugin.name === PLUGIN_NAME) && ![config.build.rolldownOptions.output ?? {}].flat().some(turnsCodeSplittingOff);
}

/** Emits {@link INSPECTOR_ENTRY_FILE} in builds: an entry that shares core with the app. */
export function inspectorEntryPlugin(): Plugin {
	let bundled = false;

	return {
		name: PLUGIN_NAME,
		apply: 'build',
		configResolved(config) {
			bundled = bundlesInspectorEntry(config);
		},
		options: (options) => (bundled ? keepSharedCodeOutOfEntries(options) : null),
		outputOptions: (options) => (bundled ? runEachEntryInImportOrder(options) : null),
		buildStart() {
			this.emitFile(bundled ? { type: 'chunk', id: INSPECTOR_MODULE, fileName: INSPECTOR_ENTRY_FILE } : { type: 'asset', source: INSPECTOR_STUB, fileName: INSPECTOR_ENTRY_FILE });
		},
	};
}

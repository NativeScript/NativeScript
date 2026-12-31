import type { NsDevPlatform } from '../shared/runtime/browser-runtime-contract.js';
import { nsHmrClientVitePlugin, nsViteClientPlugin } from './vite-plugin.js';
import { nsDevApplicationHotUpdatePlugin, type DevOutputOptions } from './dev-output.js';
import { nsDevStaticCopyPlugin, type DevStaticCopySource } from './dev-static-copy.js';
import { nsImportMapPlugin } from './import-map-route.js';
import { nsAppRestartPlugin } from './app-restart.js';
import { nsAppCssModulePlugins } from './app-css-module.js';
import { nsEntryBoundaryPlugin } from './entry-boundary.js';
import { nsRerunPlugin } from './update-gate.js';
import { nsModuleRequirePlugin } from './module-require.js';
import { nsPreBundleWatchPlugin } from './prebundle-watch.js';
import { nsPreBundleEpochPlugin } from './prebundle-epoch.js';
import { nsWarmupAfterLaunchPlugin } from './warmup-after-launch.js';

export function getHMRPlugins(opts: { platform: NsDevPlatform; flavor: string; verbose: boolean; devOutput: DevOutputOptions }) {
	// The pre-bundle watch hot-update hook ahead of the app restart one: both
	// are `pre`, and rebuilding the pre-bundles supersedes any other handling
	// of the same file. The custom `Application` one between them: it empties
	// the update of a file the Application chunk bundles, which the chunk's
	// rebuild restarts the app for, so the app restart hook must not.
	// The app CSS hot-update hook ahead of `nsRerunPlugin`'s: both are `post`,
	// and the update gate must record the stylesheet's modules, not the ones a
	// framework hook swapped in.
	const staticCopy: DevStaticCopySource = { plugins: [] };
	return [nsViteClientPlugin(), nsDevStaticCopyPlugin(staticCopy), nsHmrClientVitePlugin({ ...opts, devOutput: { ...opts.devOutput, staticCopy } }), nsImportMapPlugin(opts), nsPreBundleWatchPlugin(), nsPreBundleEpochPlugin(), opts.platform === 'android' ? nsDevApplicationHotUpdatePlugin() : undefined, nsAppRestartPlugin(), ...nsAppCssModulePlugins({ platform: opts.platform }), nsRerunPlugin(opts), nsEntryBoundaryPlugin(opts), nsModuleRequirePlugin(), nsWarmupAfterLaunchPlugin()].filter((plugin) => !!plugin);
}

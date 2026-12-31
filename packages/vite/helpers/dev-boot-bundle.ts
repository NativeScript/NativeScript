import { deviceUrlForGraphUrl } from '../hmr/server/vite-url.js';
import type { DevBootLoaderOptions } from '../runtime/dev-boot-loader.js';

// Under HMR, everything `bundle.mjs` boots with is this one module, served by
// the dev server: Vite's import analysis then writes every URL it imports,
// exactly as it does for the app graph, so each file has one device URL.
export const DEV_BOOT_VIRTUAL_ID = 'virtual:ns-dev-boot';
export const DEV_BOOT_RESOLVED = '\0' + DEV_BOOT_VIRTUAL_ID;
/** The root-relative URL the device requests the dev boot module under. */
export const DEV_BOOT_DEVICE_PATH = deviceUrlForGraphUrl(DEV_BOOT_RESOLVED);

/**
 * What the dev `bundle.mjs` passes `bootFromDevServer`. No origin and no
 * token: the device reads both from the `dev-server.json` the CLI writes for it.
 */
export function devBootLoaderOptions(verbose: boolean, fromFiles = false): DevBootLoaderOptions {
	return { bootPath: DEV_BOOT_DEVICE_PATH, verbose, ...(fromFiles ? { fromFiles } : {}) };
}

/**
 * The dev `bundle.mjs` as the dev server writes it: the compiled dev boot
 * loader (`runtime/dev-boot-loader.js`, which imports nothing) and one call.
 * Its source map stays behind: the comment would name a file the app doesn't
 * ship.
 */
export function composeDevBootBundle(loaderSource: string, options: DevBootLoaderOptions): string {
	const loader = loaderSource.replace(/\/\/# sourceMappingURL=\S*\s*$/, '').trimEnd();
	return `${loader}\nawait ${options.fromFiles ? 'bootFromAppFiles()' : `bootFromDevServer(${JSON.stringify(options)})`};\n`;
}

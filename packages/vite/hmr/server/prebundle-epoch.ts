import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';

const PLUGIN_NAME = 'nativescript-prebundle-epoch';
const EPOCH_FILE = 'nativescript-prebundle-epoch';

/**
 * Returns the id of the client pre-bundles' current generation, stored in
 * `cacheDir`. A new id is written when the optimizer is about to bundle from
 * scratch (`force`, or no metadata of earlier pre-bundles); otherwise the
 * stored one is kept.
 */
export function resolvePreBundleEpoch(cacheDir: string, force: boolean, createId: () => string = () => randomBytes(8).toString('hex')): string {
	const file = path.join(cacheDir, EPOCH_FILE);
	const rebundles = force || !fs.existsSync(path.join(cacheDir, 'deps', '_metadata.json'));
	if (!rebundles) {
		try {
			const stored = fs.readFileSync(file, 'utf8').trim();
			if (stored) return stored;
		} catch {
			// No id yet: a new one makes Vite bundle from scratch once.
		}
	}
	const id = createId();
	fs.mkdirSync(cacheDir, { recursive: true });
	const temp = `${file}.${process.pid}.tmp`;
	fs.writeFileSync(temp, id);
	fs.renameSync(temp, file);
	return id;
}

function forcesOptimize(config: ResolvedConfig): boolean {
	return !!(config.environments?.client?.optimizeDeps?.force ?? config.optimizeDeps?.force);
}

/**
 * Vite serves pre-bundles under `?v=<hash>` as `immutable`, but derives the
 * hash from the lockfile, the config and the dependency ids, not from the
 * bundled code, and devices keep an HTTP cache across launches. A rebuild from
 * scratch can change the code behind the same URLs. Plugin names are part of
 * Vite's config hash, so this plugin carries the generation id in its name:
 * each from-scratch rebuild gets URLs no device has cached, and other starts
 * keep theirs.
 */
export function nsPreBundleEpochPlugin(): Plugin {
	const plugin: Plugin = {
		name: PLUGIN_NAME,
		apply: 'serve',
		configResolved(config) {
			plugin.name = `${PLUGIN_NAME}:${resolvePreBundleEpoch(config.cacheDir, forcesOptimize(config))}`;
		},
	};
	return plugin;
}

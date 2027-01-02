import path from 'path';
import { readdirSync, statSync, existsSync, mkdirSync } from 'fs';
import { stripVTControlCharacters } from 'util';
import type { ResolvedConfig } from 'vite';
import type { CliSyncFilesMessage } from '../hmr/server/offline-snapshot.js';

let isInitialBuild = true;

/** The boot bundle the CLI copies into the app; the HMR dev server serves everything else. */
export const BOOT_BUNDLE_FILE = 'bundle.mjs';

/**
 * The message the NativeScript CLI copies and syncs files on: the first one
 * (`initial`) launches the app, a later one restarts it with the files.
 * `emittedFiles` and `removedFiles` are relative to the output directory; a
 * CLI that doesn't know `removedFiles` ignores it.
 */
export interface CliBuildMessage {
	emittedFiles: string[];
	chunkFiles: string[];
	hash: string;
	isHMR: false;
	buildType: 'initial' | 'incremental';
	timestamp: number;
	removedFiles?: string[];
}

export function cliBuildMessage(files: string[], buildType: CliBuildMessage['buildType'], removedFiles?: string[]): CliBuildMessage {
	return {
		emittedFiles: files,
		chunkFiles: files.filter((f) => f.includes('chunk')),
		hash: Date.now().toString(),
		isHMR: false,
		buildType,
		timestamp: Date.now(),
		...(removedFiles?.length ? { removedFiles } : {}),
	};
}

/**
 * Sent when a `vite build --watch` build fails, so the CLI can stop waiting
 * for that build's {@link CliBuildMessage}. `buildType` is `initial` until a
 * build has succeeded.
 */
export interface CliBuildErrorMessage {
	type: 'nativescript:build-error';
	buildType: CliBuildMessage['buildType'];
	message: string;
}

export function cliBuildErrorMessage(message: string, buildType: CliBuildMessage['buildType']): CliBuildErrorMessage {
	return {
		type: 'nativescript:build-error',
		buildType,
		message: stripVTControlCharacters(message)
			.split('\n')
			.filter((line) => !/^\s+at /.test(line))
			.join('\n')
			.trim(),
	};
}

// NativeScript CLI integration for live reloads, non-HMR rebuilds
export function cliPlugin(opts: { distOutputFolder: string; isDevMode: boolean; verbose: boolean }) {
	// Capture emitted files directly from Rollup hooks to avoid relying on FS state
	const lastBundleFiles = new Set<string>();
	let previousBundleFiles: string[] = [];
	let lastOutDir: string | undefined;
	return {
		name: 'nativescript-cli-integration',
		apply: 'build',
		// Ensure we run after other plugins (like vite-plugin-static-copy)
		enforce: 'post' as const,
		configResolved(config: ResolvedConfig) {
			if (!opts.isDevMode || !config.build.watch || typeof process.send !== 'function') return;
			// Vite logs every failed watch build here with `{ error }`. closeBundle
			// can't carry the failure: rolldown skips it when another plugin's
			// buildEnd throws.
			const logError = config.logger.error;
			config.logger.error = (msg, options) => {
				if (options?.error) {
					process.send(cliBuildErrorMessage(msg, isInitialBuild ? 'initial' : 'incremental'));
				}
				logError.call(config.logger, msg, options);
			};
		},
		// Use Rollup hook to record emitted file names (relative to output dir)
		generateBundle(options, bundle) {
			try {
				const keys = Object.keys(bundle);
				for (const k of keys) lastBundleFiles.add(k);
				// Remember outDir/file from Rollup options if provided
				lastOutDir = (options as any).dir || ((options as any).file && path.dirname((options as any).file)) || undefined;
				if (opts.verbose) {
					console.log(`[cliPlugin] generateBundle: files=${keys.length}, dir=${lastOutDir ?? '(unknown)'}`);
					if (keys.length) {
						console.log('[cliPlugin] bundle keys:', keys);
					}
				}
			} catch {
				// noop
			}
		},
		// called only when writing to disk
		writeBundle(options, bundle) {
			try {
				const keys = Object.keys(bundle);
				for (const k of keys) lastBundleFiles.add(k);
				lastOutDir = (options as any).dir || ((options as any).file && path.dirname((options as any).file)) || lastOutDir;
				if (opts.verbose) {
					console.log(`[cliPlugin] writeBundle: files=${keys.length}, dir=${lastOutDir ?? '(unknown)'}`);
				}
			} catch {
				// noop
			}
		},
		// Defer CLI notification until after all plugins (including static copy) are done.
		closeBundle(error?: Error) {
			// The CLI copies whatever a message lists and launches the app on the
			// initial one, so a failed build sends none.
			if (error) {
				lastBundleFiles.clear();
				lastOutDir = undefined;
				return;
			}
			if (!opts.isDevMode) return;

			const buildType = isInitialBuild ? 'initial' : 'incremental';
			if (opts.verbose) {
				console.log(`NativeScript: ${buildType} build completed.`);
			}

			// Determine outDir and ensure it exists in dev for a clean start
			const distDir = (lastOutDir as string) || opts.distOutputFolder;
			if (!existsSync(distDir)) {
				try {
					mkdirSync(distDir, { recursive: true });
				} catch {
					// ignore; listing will just return []
				}
			}

			// Prefer Rollup-reported bundle files; fall back to FS scan
			const emittedFiles = lastBundleFiles.size ? Array.from(lastBundleFiles) : listFilesFlat(distDir);
			if (opts.verbose) {
				console.log(`[cliPlugin] closeBundle: distDir=${distDir}, captured=${lastBundleFiles.size}, fsScan=${emittedFiles.length}`);
			}

			if (opts.verbose) {
				console.log(`Emitted ${emittedFiles.length} files in ${buildType} build.`);
			}

			if (process.send) {
				const sendMessage = (files: string[]) => {
					if (opts.verbose) {
						console.log(`Sending ${buildType} build notification to CLI.`);
					}
					process.send(cliBuildMessage(files, buildType));
				};
				if (emittedFiles.length === 0) {
					// Allow a short delay for any late FS writes by other post plugins
					setTimeout(() => {
						const rescanned = listFilesFlat(distDir);
						if (opts.verbose) {
							console.log(`[cliPlugin] delayed rescan found ${rescanned.length} files in ${distDir}`);
						}
						sendMessage(rescanned);
					}, 50);
				} else {
					sendMessage(emittedFiles);
					const droppedFiles = previousBundleFiles.filter((file) => !lastBundleFiles.has(file) && !existsSync(path.join(distDir, file)));
					// After the build message, so the app restarts without these files before they are deleted.
					if (droppedFiles.length) {
						process.send({ type: 'nativescript:sync-files', files: [], removedFiles: droppedFiles } satisfies CliSyncFilesMessage);
					}
					previousBundleFiles = emittedFiles;
				}
			}

			if (isInitialBuild) {
				isInitialBuild = false;
				if (opts.verbose) {
					console.log('Initial build complete - subsequent changes will trigger fast rebuilds');
				}
			}
			lastBundleFiles.clear();
			lastOutDir = undefined;
		},
	};
}

// Recursively list files under a directory and return relative paths
function listFilesFlat(rootDir: string): string[] {
	const results: string[] = [];
	function walk(dir: string, relBase = '') {
		let entries: string[] = [];
		try {
			entries = readdirSync(dir);
		} catch {
			return;
		}
		for (const name of entries) {
			const abs = path.join(dir, name);
			const rel = path.join(relBase, name);
			let s;
			try {
				s = statSync(abs);
			} catch {
				continue;
			}
			if (s.isDirectory()) {
				walk(abs, rel);
			} else if (s.isFile()) {
				results.push(rel);
			}
		}
	}
	walk(rootDir);
	return results;
}

import type { ViteDevServer } from 'vite';
import { spawn, type ChildProcess } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { OFFLINE_SNAPSHOT_DIR, OFFLINE_SNAPSHOT_MANIFEST, type OfflineSnapshotManifest } from '../../runtime/dev-boot-loader.js';
import { BOOT_BUNDLE_FILE, type CliBuildErrorMessage, type CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { OFFLINE_FALLBACK_BUILD_ENV } from '../../helpers/dev-server-options.js';
import { OFFLINE_SNAPSHOT_PACKAGE_JSON, writeOfflineSnapshotPackageJson, type CliSyncFilesMessage } from './offline-snapshot.js';
import { getServedModules } from './served-modules.js';

/** Flags that make a build an HMR one, or that the fallback build overrides. */
const DEV_SERVER_ONLY_FLAG = /^--env\.(hmr|typecheck|type-check|typeCheck|offlineFallback)(=|$)/;

/** The env flags after `--` for the fallback build: the dev server's, as a `--no-hmr` run passes them. */
export function fallbackBuildFlags(argv: string[]): string[] {
	const separator = argv.indexOf('--');
	return separator === -1 ? [] : argv.slice(separator + 1).filter((flag) => !DEV_SERVER_ONLY_FLAG.test(flag));
}

function listFiles(dir: string): string[] {
	const out: string[] = [];
	const walk = (current: string, relative: string) => {
		let entries: fs.Dirent[];
		try {
			entries = fs.readdirSync(current, { withFileTypes: true });
		} catch {
			return;
		}
		for (const entry of entries) {
			const rel = relative ? `${relative}/${entry.name}` : entry.name;
			if (entry.isDirectory()) walk(path.join(current, entry.name), rel);
			else out.push(rel);
		}
	};
	walk(dir, '');
	return out;
}

// Source maps stay on the host: the device never reads them. The dev server writes the other two.
const isSynced = (file: string) => !file.endsWith('.map') && file !== OFFLINE_SNAPSHOT_MANIFEST && file !== OFFLINE_SNAPSHOT_PACKAGE_JSON;

export interface FallbackBuildSyncOptions {
	/** The fallback build's output directory, `<outDir>/ns-vite-dev-snapshot`. */
	dir: string;
	send?: (message: CliSyncFilesMessage) => void;
	now?: () => Date;
}

export interface FallbackBuildSync {
	/** Takes the files in `dir` before the first build as ones a device may hold. */
	start(): void;
	/** After a build that wrote `emittedFiles`: deletes the stale files and has the CLI sync the changes; resolves the changed files. */
	apply(emittedFiles: string[]): string[];
}

export function createFallbackBuildSync(options: FallbackBuildSyncOptions): FallbackBuildSync {
	const prefix = (file: string) => `${OFFLINE_SNAPSHOT_DIR}/${file}`;
	let synced = new Map<string, string>();
	let previous = new Set<string>();

	return {
		start() {
			previous = new Set(listFiles(options.dir).filter(isSynced));
		},
		apply(emittedFiles) {
			const current = new Map<string, string>();
			for (const file of emittedFiles) {
				if (!isSynced(file)) continue;
				try {
					current.set(
						file,
						createHash('sha1')
							.update(fs.readFileSync(path.join(options.dir, file)))
							.digest('hex'),
					);
				} catch {}
			}
			// Not a whole build output: the offline boot imports this file.
			if (!current.has(BOOT_BUNDLE_FILE)) return [];

			const changed = [...current].filter(([file, hash]) => synced.get(file) !== hash).map(([file]) => file);
			if (writeOfflineSnapshotPackageJson(options.dir)) changed.push(OFFLINE_SNAPSHOT_PACKAGE_JSON);
			const removed = [...new Set([...previous, ...synced.keys()])].filter((file) => !current.has(file));
			for (const file of removed) fs.rmSync(path.join(options.dir, file), { force: true });
			synced = current;
			previous = new Set();

			const manifestFile = path.join(options.dir, OFFLINE_SNAPSHOT_MANIFEST);
			if (!changed.length && !removed.length && fs.existsSync(manifestFile)) return [];
			const manifest: OfflineSnapshotManifest = { modules: [BOOT_BUNDLE_FILE], kind: 'build', writtenAt: (options.now?.() ?? new Date()).toISOString() };
			// Last: the device boots what the manifest names.
			fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
			options.send?.({ type: 'nativescript:sync-files', files: [...changed, OFFLINE_SNAPSHOT_MANIFEST].map(prefix), ...(removed.length ? { removedFiles: removed.map(prefix) } : {}) });
			return changed;
		},
	};
}

function isBuildMessage(message: unknown): message is CliBuildMessage {
	return !!message && typeof message === 'object' && Array.isArray((message as CliBuildMessage).emittedFiles);
}

function isBuildErrorMessage(message: unknown): message is CliBuildErrorMessage {
	return !!message && typeof message === 'object' && (message as CliBuildErrorMessage).type === 'nativescript:build-error';
}

/**
 * Keeps `<outDir>/ns-vite-dev-snapshot` a full development build of the app,
 * for `bundle.mjs` to boot when the dev server is unreachable: runs the
 * `vite build --watch` a `--no-hmr` run would, into that directory, once a
 * device has loaded from this server, and has the CLI sync each build's
 * changes to the device without restarting the app.
 */
export function startOfflineFallbackBuild(server: ViteDevServer, options: { outDir: string; verbose?: boolean }): void {
	const logger = server.config.logger;
	const configFile = server.config.configFile;
	if (!configFile) {
		logger.warn('[NativeScript] the offline fallback build needs a Vite config file; the app has no offline fallback.', { timestamp: true });
		return;
	}
	const dir = path.join(options.outDir, OFFLINE_SNAPSHOT_DIR);
	const sync = createFallbackBuildSync({ dir, send: typeof process.send === 'function' ? (message) => process.send!(message) : undefined });

	let child: ChildProcess | undefined;
	let stopped = false;
	const stop = () => {
		stopped = true;
		child?.kill();
	};
	server.httpServer?.once('close', stop);
	process.once('exit', stop);

	const start = () => {
		removeListener();
		if (stopped) return;
		let viteBin: string;
		try {
			// `vite` exports only its package.json, not the CLI script.
			const vitePackage = createRequire(path.join(server.config.root, 'package.json')).resolve('vite/package.json');
			viteBin = path.join(path.dirname(vitePackage), JSON.parse(fs.readFileSync(vitePackage, 'utf8')).bin.vite);
		} catch (error: any) {
			logger.warn(`[NativeScript] could not start the offline fallback build: ${error?.message ?? error}`, { timestamp: true });
			return;
		}
		sync.start();
		const nodeArgs = process.execArgv.filter((arg) => /^--(max[-_]old[-_]space[-_]size|preserve-symlinks)/.test(arg));
		child = spawn(process.execPath, [...nodeArgs, viteBin, 'build', `--config=${configFile}`, `--mode=${server.config.mode}`, '--watch', '--', ...fallbackBuildFlags(process.argv)], {
			cwd: server.config.root,
			stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
			env: { ...process.env, NS_VITE_DIST_DIR: dir, NS_VITE_TYPECHECK: 'off', [OFFLINE_FALLBACK_BUILD_ENV]: '1' },
		});
		// Behind the dev server, whose updates the developer is waiting on.
		try {
			if (child.pid) os.setPriority(child.pid, 10);
		} catch {}
		const output: string[] = [];
		const collect = (chunk: Buffer) => {
			const text = chunk.toString();
			if (options.verbose) process.stdout.write(text);
			output.push(text);
			if (output.length > 50) output.shift();
		};
		child.stdout?.on('data', collect);
		child.stderr?.on('data', collect);
		child.on('message', (message) => {
			if (isBuildErrorMessage(message)) {
				logger.warn(`[NativeScript] the offline fallback build failed; the device keeps the last one that built.\n${message.message}`, { timestamp: true });
			} else if (isBuildMessage(message)) {
				try {
					sync.apply(message.emittedFiles);
				} catch (error: any) {
					logger.warn(`[NativeScript] could not sync the offline fallback build: ${error?.message ?? error}`, { timestamp: true });
				}
			}
		});
		child.on('exit', (code, signal) => {
			if (stopped) return;
			logger.warn(`[NativeScript] the offline fallback build stopped (${signal ?? `exit code ${code}`}); the device keeps the last one that built.\n${output.join('').trim()}`, { timestamp: true });
		});
	};
	// After the CLI's initial copy, which carries the output directory as it is then.
	const removeListener = getServedModules(server).onRecord(start);
}

/**
 * For `offlineFallback: 'off'`: deletes `<outDir>/ns-vite-dev-snapshot` before
 * the CLI's initial copy, and once a device has loaded from this server, has
 * the CLI delete the files a device may still hold from an earlier session.
 */
export function removeOfflineFallback(server: ViteDevServer, outDir: string): void {
	const dir = path.join(outDir, OFFLINE_SNAPSHOT_DIR);
	const files = listFiles(dir).map((file) => `${OFFLINE_SNAPSHOT_DIR}/${file}`);
	if (!files.length) return;
	fs.rmSync(dir, { recursive: true, force: true });
	if (typeof process.send !== 'function') return;
	const remove = getServedModules(server).onRecord(() => {
		remove();
		process.send!({ type: 'nativescript:sync-files', files: [], removedFiles: files } satisfies CliSyncFilesMessage);
	});
}

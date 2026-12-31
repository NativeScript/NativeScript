import type { ErrorPayload, ViteDevServer } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { BOOT_BUNDLE_FILE, cliBuildMessage, type CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { OFFLINE_SNAPSHOT_DIR } from '../../runtime/dev-boot-loader.js';
import { NS_RESTART_REQUIRED_EVENT, type RestartEventData } from '../shared/protocol.js';
import { bundleApp, bundleError, createCompiledModuleSource, type AppBundle } from './app-bundle.js';
import type { FrameworkServerStrategy } from './framework-strategy.js';
import { listFiles, OFFLINE_SNAPSHOT_PACKAGE_JSON, writeOfflineSnapshotPackageJson, type CliSyncFilesMessage } from './offline-snapshot.js';
import { toErrorPayloadErr } from './update-gate.js';

/** Saves this close together, such as a "save all", go in one pass. */
const UPDATE_DEBOUNCE_MS = 100;
const MAX_ATTEMPTS = 20;

export interface AppFilesOptions {
	/** The directory the CLI copies into the app (`build.outDir`). */
	outDir: string;
	mapDir: string;
	bundle: () => Promise<AppBundle>;
	/** Changes identity when the modules of a pass in progress stop being the ones the server serves. */
	generation?: () => Promise<unknown>;
	/** Whether the CLI has already launched the app from this process's output. */
	launched: boolean;
	send?: (message: CliSyncFilesMessage | CliBuildMessage) => void;
	/** Tells connected devices a restart is coming. */
	notifyDevices: (data: RestartEventData) => void;
	showError: (err: ErrorPayload['err']) => void;
	info: (message: string) => void;
	error: (message: string) => void;
	debounceMs?: number;
}

export interface AppFiles {
	/** Resolves once every file the app boots from is written. */
	readonly written: Promise<void>;
	/** The CLI was sent its `initial` message, which covers everything written so far. */
	launched(): void;
	/** Names a file whose edit the next pass covers. */
	noteEdit(name: string): void;
	/** Bundles the app again and, if that changed its files, syncs them and restarts it; `force` restarts it either way. */
	update(options?: { reason?: string; force?: boolean }): void;
	/** Why the device doesn't have the last edits. */
	failure(): ErrorPayload['err'] | undefined;
	/** The last pass that succeeded. */
	current(): AppBundle | undefined;
	close(): void;
}

function readIfExists(file: string): Buffer | undefined {
	try {
		return fs.readFileSync(file);
	} catch {
		return undefined;
	}
}

interface DirChanges {
	changed(name: string): void;
	removed(name: string): void;
}

/** Makes `dir` hold exactly `files`, but for the names in `keep`; writes only what differs, and reports it as it goes. */
function writeDir(dir: string, files: ReadonlyMap<string, string | Uint8Array>, previous: ReadonlyMap<string, string | Uint8Array> | undefined, keep: readonly string[] = [], report?: DirChanges): void {
	fs.mkdirSync(dir, { recursive: true });
	for (const [name, content] of files) {
		if (previous?.get(name) === content) continue;
		if (readIfExists(path.join(dir, name))?.equals(Buffer.from(content))) continue;
		fs.writeFileSync(path.join(dir, name), content);
		report?.changed(name);
	}
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (files.has(entry.name) || keep.includes(entry.name)) continue;
		const names = entry.isDirectory() ? listFiles(path.join(dir, entry.name)).map((name) => `${entry.name}/${name}`) : [entry.name];
		fs.rmSync(path.join(dir, entry.name), { recursive: true, force: true });
		for (const name of names) report?.removed(name);
	}
}

/**
 * Keeps the files the app boots from under `bootFromFiles` current. A pass
 * bundles the whole app in memory and writes nothing unless all of it
 * compiled, so the files on disk always are one working version of the app.
 */
export function createAppFiles(options: AppFilesOptions): AppFiles {
	const dir = path.join(options.outDir, OFFLINE_SNAPSHOT_DIR);
	const debounceMs = options.debounceMs ?? UPDATE_DEBOUNCE_MS;
	let launched = options.launched;
	let closed = false;
	let failure: ErrorPayload['err'] | undefined;
	let current: AppBundle | undefined;
	let resolveWritten!: () => void;
	const allWritten = new Promise<void>((resolve) => (resolveWritten = resolve));

	// Written, but not sent to the device: the CLI hasn't launched the app yet, or a write failed halfway.
	const changed = new Set<string>();
	const removed = new Set<string>();
	const edits = new Set<string>();
	const reasons = new Set<string>();
	let force = false;

	let timer: ReturnType<typeof setTimeout> | undefined;
	let queue: Promise<void> = Promise.resolve();
	let queued = false;

	const bundle = async (): Promise<AppBundle | undefined> => {
		for (let attempt = 1; !closed; attempt++) {
			const generation = await options.generation?.();
			let result: { bundle: AppBundle } | { error: unknown };
			try {
				result = { bundle: await options.bundle() };
			} catch (error) {
				result = { error };
			}
			if ((await options.generation?.()) === generation || attempt === MAX_ATTEMPTS) {
				if ('error' in result) throw result.error;
				return result.bundle;
			}
		}
		return undefined;
	};

	const pass = async () => {
		queued = false;
		const started = Date.now();
		let next: AppBundle | undefined;
		try {
			next = await bundle();
		} catch (error) {
			if (closed || (error as { code?: string })?.code === 'ERR_CLOSED_SERVER') return;
			const err = toErrorPayloadErr(bundleError(error));
			const repeated = failure?.message === err.message;
			failure = err;
			if (repeated) return;
			options.error(`[NativeScript] ${current ? 'the app keeps running without the last edits' : 'the app launches once this is fixed'}: ${err.message}${err.frame ? `\n${err.frame}` : ''}`);
			options.showError(err);
			return;
		}
		// The server that replaced this one writes the same directory.
		if (closed || !next) return;
		// A save during this pass has one of its own. Files written now would be on disk but not on the device until then.
		if (launched && queued) return;

		let written = 0;
		const report: DirChanges = {
			changed(name) {
				written++;
				changed.add(name);
				removed.delete(name);
			},
			removed(name) {
				removed.add(name);
				changed.delete(name);
			},
		};
		writeDir(options.mapDir, next.maps, current?.maps);
		writeDir(dir, next.files, current?.files, [OFFLINE_SNAPSHOT_PACKAGE_JSON], report);
		if (writeOfflineSnapshotPackageJson(dir)) report.changed(OFFLINE_SNAPSHOT_PACKAGE_JSON);
		current = next;
		if (written) options.info(`[NativeScript] wrote ${written} app file(s) in ${Date.now() - started} ms`);
		// A device may be showing the error.
		if (failure) force = true;
		failure = undefined;
		resolveWritten();
		if (!launched) return;
		if (changed.size || removed.size || force) restart();
		edits.clear();
		reasons.clear();
	};

	const restart = () => {
		if (edits.size) reasons.add(`${[...edits].slice(0, 3).join(', ')}${edits.size > 3 ? ', …' : ''} changed`);
		const reason = [...reasons].join('; ') || 'the app changed';
		options.notifyDevices({ reason });
		if (options.send) {
			const inDir = (names: Set<string>) => [...names].map((name) => `${OFFLINE_SNAPSHOT_DIR}/${name}`);
			if (changed.size || removed.size) options.send({ type: 'nativescript:sync-files', files: inDir(changed), ...(removed.size ? { removedFiles: inDir(removed) } : {}) });
			// The CLI runs a build message after the syncs ahead of it, which a `nativescript:restart` can overtake.
			// Without a hash it doesn't wait for the app to report an HMR status first.
			options.send({ ...cliBuildMessage([BOOT_BUNDLE_FILE], 'incremental'), hash: '' });
		} else {
			options.info(`[NativeScript] restart the app to apply: ${reason}`);
		}
		changed.clear();
		removed.clear();
		force = false;
	};

	const files: AppFiles = {
		written: allWritten,
		launched() {
			launched = true;
			changed.clear();
			removed.clear();
			force = false;
		},
		noteEdit: (name) => void edits.add(name),
		update(update = {}) {
			if (closed) return;
			if (update.reason) reasons.add(update.reason);
			if (update.force) force = true;
			queued = true;
			clearTimeout(timer);
			timer = setTimeout(() => {
				queue = queue.then(pass).catch((error) => options.error(`[NativeScript] could not write the app's files: ${error?.stack ?? error}`));
			}, debounceMs);
		},
		failure: () => failure,
		current: () => current,
		close() {
			closed = true;
			clearTimeout(timer);
		},
	};
	return files;
}

let active: { server: ViteDevServer; files: AppFiles } | undefined;

/** The files `server` writes under `bootFromFiles`; undefined when the app boots over HTTP. */
export function getAppFiles(server: Pick<ViteDevServer, 'config'>): AppFiles | undefined {
	return active?.server.config === server.config ? active.files : undefined;
}

export interface StartAppFilesOptions {
	outDir: string;
	roots: () => Record<string, string>;
	strategy?: Pick<FrameworkServerStrategy, 'verifyTransform'>;
	launched: boolean;
}

/** Stops the writer of the server this one replaces: Vite configures a restarted server before it closes the old one. */
export function closeAppFiles(): void {
	active?.files.close();
	active = undefined;
}

/** Writes the app's files once `warmedUp` resolves, then again for every {@link AppFiles.update}. */
export function startAppFiles(server: ViteDevServer, options: StartAppFilesOptions, warmedUp: Promise<void>): AppFiles {
	closeAppFiles();
	const env = server.environments.client;
	const { logger } = server.config;
	const mapDir = path.join(server.config.cacheDir, 'ns-app-files');
	const source = createCompiledModuleSource(server, options.strategy);
	const files = createAppFiles({
		outDir: options.outDir,
		mapDir,
		bundle: () => bundleApp({ roots: options.roots, source, mapDir }),
		// A dependency first met in a lazy route makes the optimizer run again, which can change the URL of every pre-bundle.
		async generation() {
			const optimizer = env.depsOptimizer;
			if (!optimizer) return undefined;
			await Promise.all(Object.values(optimizer.metadata.discovered).map((dep) => dep.processing));
			return optimizer.metadata;
		},
		launched: options.launched,
		send: typeof process.send === 'function' ? (message) => process.send!(message) : undefined,
		notifyDevices: (data) => server.ws.send(NS_RESTART_REQUIRED_EVENT, data),
		showError: (err) => server.ws.send({ type: 'error', err }),
		info: (message) => logger.info(message, { timestamp: true }),
		error: (message) => logger.error(message, { timestamp: true }),
	});
	active = { server, files };

	// Before that, transforms race the optimizer's own discovery and wait on it.
	void warmedUp.then(() => files.update());
	server.ws.on('vite:client:connect', (_data: unknown, client: { send: (payload: ErrorPayload) => void }) => {
		const err = files.failure();
		if (err) client.send({ type: 'error', err });
	});
	// Files the module graph doesn't know get no update from Vite: an asset copied as it is, one whose absence is the error.
	for (const event of ['add', 'change', 'unlink'] as const) {
		server.watcher.on(event, (file: string) => {
			if (files.failure() || files.current()?.assets.has(file)) files.update();
		});
	}
	return files;
}

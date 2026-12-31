import { normalizePath, type HotUpdateOptions, type Plugin, type ViteDevServer } from 'vite';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { composeDevBootBundle, devBootLoaderOptions } from '../../helpers/dev-boot-bundle.js';
import { BOOT_BUNDLE_FILE, cliBuildMessage, type CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { nsConfigToJson } from '../../helpers/utils.js';
import { getApplicationAppComponent } from '../../helpers/app-components.js';
import { buildDevApplication, createDevApplicationChunk, type DevApplicationChunk } from './dev-application-build.js';
import { requestAppRestart } from './app-restart.js';
import { OFFLINE_SNAPSHOT_DIR } from '../../runtime/dev-boot-loader.js';
import { createDevStaticCopy, type DevStaticCopySource } from './dev-static-copy.js';
import type { AppFiles } from './app-files.js';
import type { CliSyncFilesMessage } from './offline-snapshot.js';

/** How long the first sync waits for the boot graph warm-up before writing anyway. */
const WARM_WAIT_CAP_MS = 30_000;

export interface DevOutputOptions {
	platform: string;
	/** The directory the CLI copies into the app (`build.outDir`). */
	outDir: string;
	/** The static copies the build runs, copied into the output too. */
	staticCopy?: DevStaticCopySource;
}

export interface DevOutputWriterOptions {
	outDir: string;
	/** Generated files by output-relative path, read on every sync. */
	files: () => Record<string, string | Uint8Array>;
	/** Copied files by output-relative path, with the file holding each one's content. */
	copies?: () => Map<string, string>;
	send?: (message: CliBuildMessage | CliSyncFilesMessage) => void;
	state?: DevOutputProcessState;
}

export interface DevOutputProcessState {
	initialSent: boolean;
	/** The files this process wrote, which it deletes once nothing produces them. */
	generated?: string[];
	copied?: string[];
	/** Every other file in the output as the CLI last got it: its size and mtime, and its content's hash. */
	synced?: Record<string, SyncedFile>;
}

interface SyncedFile {
	stamp: string;
	hash: string;
}

// Module state outlives `server.restart()`, which builds a new writer: the
// CLI takes the first message as the initial build and launches the app on it.
const processState: DevOutputProcessState = { initialSent: false };
let processCleaned = false;

export interface DevOutputSyncResult {
	/** A build message went out: the CLI syncs the files and restarts the app. */
	built: boolean;
	/** Other files of the output the CLI was told to sync, without a restart. */
	files: string[];
}

export interface DevOutputWriter {
	/**
	 * Writes the generated and copied files, and tells the CLI about every
	 * file of the output directory: everything the first time in this
	 * process, afterwards what changed. Changes to generated files go in a
	 * build message, which restarts the app; changes to the other files, the
	 * copies and anything else written there, are synced without a restart.
	 */
	sync(): DevOutputSyncResult;
}

function isInside(parent: string, child: string): boolean {
	const relative = path.relative(parent, child);
	return !!relative && !relative.startsWith('..') && !path.isAbsolute(relative);
}

const inSnapshot = (rel: string) => rel === OFFLINE_SNAPSHOT_DIR || rel.startsWith(`${OFFLINE_SNAPSHOT_DIR}/`);

/** Output-relative posix paths of the files under `dir`, the offline snapshot's left out. */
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
			if (inSnapshot(rel)) continue;
			if (entry.isDirectory()) walk(path.join(current, entry.name), rel);
			else out.push(rel);
		}
	};
	walk(dir, '');
	return out;
}

/** Writes `content` to `file` unless it already holds it; true when written. */
function writeIfChanged(file: string, content: string | Uint8Array): boolean {
	const next = Buffer.from(content);
	try {
		if (fs.readFileSync(file).equals(next)) return false;
	} catch {}
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, next);
	return true;
}

/** The file as `previous` saw it when only its mtime changed, as a rewrite with the same content does. */
function syncedFile(file: string, previous: SyncedFile | undefined): SyncedFile | undefined {
	try {
		const stat = fs.statSync(file);
		const stamp = `${stat.size}:${stat.mtimeMs}`;
		if (previous?.stamp === stamp) return previous;
		return { stamp, hash: createHash('sha1').update(fs.readFileSync(file)).digest('hex') };
	} catch {
		return undefined;
	}
}

/**
 * Empties the output directory of what an earlier build or session left,
 * the offline snapshot excepted, so that what the session syncs is what it
 * writes. Only inside the project, as Vite's `emptyOutDir` decides for builds.
 */
export function cleanDevOutput(root: string, outDir: string): void {
	if (!isInside(root, outDir)) return;
	let entries: fs.Dirent[];
	try {
		entries = fs.readdirSync(outDir, { withFileTypes: true });
	} catch {
		return;
	}
	for (const entry of entries) {
		if (entry.name !== OFFLINE_SNAPSHOT_DIR) fs.rmSync(path.join(outDir, entry.name), { recursive: true, force: true });
	}
}

export function createDevOutputWriter(options: DevOutputWriterOptions): DevOutputWriter {
	const state = options.state ?? processState;
	const out = (rel: string) => path.join(options.outDir, rel);

	return {
		sync() {
			const generated = options.files();
			const changedGenerated: string[] = [];
			for (const [rel, content] of Object.entries(generated)) {
				if (writeIfChanged(out(rel), content)) changedGenerated.push(rel);
			}
			const copies = options.copies?.() ?? new Map<string, string>();
			const changedCopies = new Set<string>();
			for (const [rel, source] of copies) {
				if (rel in generated) continue;
				if (writeIfChanged(out(rel), fs.readFileSync(source))) changedCopies.add(rel);
			}
			const removedGenerated = (state.generated ?? []).filter((rel) => !(rel in generated));
			const staleCopies = (state.copied ?? []).filter((rel) => !(rel in generated) && !copies.has(rel));
			for (const rel of [...removedGenerated, ...staleCopies]) fs.rmSync(out(rel), { force: true });
			state.generated = Object.keys(generated);
			state.copied = [...copies.keys()];

			const previous = state.synced ?? {};
			const current: Record<string, SyncedFile> = {};
			for (const rel of listFiles(options.outDir)) {
				const file = rel in generated ? undefined : syncedFile(out(rel), previous[rel]);
				if (file) current[rel] = file;
			}
			state.synced = current;

			if (!state.initialSent) {
				state.initialSent = true;
				options.send?.(cliBuildMessage([...Object.keys(generated), ...Object.keys(current)], 'initial'));
				return { built: true, files: [] };
			}
			const files = Object.keys(current).filter((rel) => changedCopies.has(rel) || previous[rel]?.hash !== current[rel].hash);
			const removedFiles = Object.keys(previous).filter((rel) => !(rel in current));
			// Ahead of a build message, whose restart then runs with these files.
			if (files.length || removedFiles.length) options.send?.({ type: 'nativescript:sync-files', files, ...(removedFiles.length ? { removedFiles } : {}) });
			const built = !!(changedGenerated.length || removedGenerated.length);
			if (built) options.send?.(cliBuildMessage(changedGenerated, 'incremental', removedGenerated));
			return { built, files: [...files, ...removedFiles] };
		},
	};
}

// Set by each server start's `startDevOutput`, read by the hot-update hook of the same process.
let currentApplication: Pick<DevApplicationChunk, 'isSource'> | undefined;

/**
 * Drops the hot update of an edit to a source of the custom `Application`
 * chunk (Android). That code evaluates once per process, from disk, so the
 * edit applies through the chunk's rebuild, its sync and the CLI's app
 * restart; a module the served app shares with it must not update in place
 * ahead of that restart, nor trigger a second one.
 */
export function nsDevApplicationHotUpdatePlugin(options: { isSource?: (file: string) => boolean } = {}): Plugin {
	const isSource = options.isSource ?? ((file: string) => !!currentApplication?.isSource(file));
	return {
		name: 'nativescript-dev-application-hot-update',
		apply: 'serve',
		hotUpdate: {
			order: 'pre',
			handler(ctx: HotUpdateOptions) {
				if (this.environment.name !== 'client' || ctx.type === 'delete' || !isSource(ctx.file)) return;
				return [];
			},
		},
	};
}

/** Whether the CLI has launched the app from this process's output. */
export const isInitialOutputSent = (): boolean => processState.initialSent;

const DEV_BOOT_LOADER_FILE = fileURLToPath(new URL('../../runtime/dev-boot-loader.js', import.meta.url));

/**
 * Writes the files the CLI copies into the app (`bundle.mjs`, `package.json`,
 * what the config's static copies write, and on Android a custom
 * `Application` chunk) once the server listens and its boot graph is warm,
 * keeps them current, and sends the CLI a build's messages, so `vite serve`
 * alone runs a dev session. The only builds the process runs are that
 * `Application` chunk (`dev-application-build.ts`) and the static copies
 * (`dev-static-copy.ts`).
 *
 * With `appFiles` the app boots from those instead of the dev server, so the
 * CLI launches it only once they are all written.
 */
export function startDevOutput(server: ViteDevServer, options: DevOutputOptions & { verbose?: boolean }, warmedUp: Promise<void>, appFiles?: AppFiles): void {
	const logger = server.config.logger;
	const applicationComponent = options.platform === 'android' ? getApplicationAppComponent() : undefined;
	// A rebuild before the first sync must not send the CLI's `initial` message early.
	let synced = false;
	const resync = (what: string) => {
		try {
			return writer.sync();
		} catch (error: any) {
			logger.error(`[NativeScript] could not write ${what} to ${options.outDir}: ${error?.message ?? error}`, { timestamp: true });
			return undefined;
		}
	};
	const application = applicationComponent
		? createDevApplicationChunk({
				component: applicationComponent,
				build: (component) => buildDevApplication(server, component),
				// The CLI syncs the chunk and restarts the app, which evaluates it from disk.
				onRebuilt: (files) => {
					if (!synced) return;
					const result = resync('the custom Application chunk');
					if (result === undefined) return;
					// The hot-update hook dropped the served app's update of these files, and an unchanged chunk gets the CLI no message to restart on.
					const served = result.built && !appFiles ? [] : files.filter((file) => server.environments.client.moduleGraph.getModulesByFile(normalizePath(file))?.size);
					if (served.length) requestAppRestart(`${served.map((file) => path.relative(server.config.root, file) || file).join(', ')} changed`);
				},
				error: (message) => logger.error(message, { timestamp: true }),
				watch: (files) => server.watcher.add(files.filter((file) => !isInside(server.config.root, file))),
			})
		: undefined;
	currentApplication = application;
	if (!processCleaned) {
		processCleaned = true;
		cleanDevOutput(server.config.root, options.outDir);
	}
	const staticCopy = createDevStaticCopy({
		plugins: () => options.staticCopy?.plugins ?? [],
		root: server.config.root,
		mode: server.config.mode,
		dir: path.join(server.config.cacheDir, 'ns-static-copy'),
		error: (message) => logger.error(message, { timestamp: true }),
	});
	const writer = createDevOutputWriter({
		outDir: options.outDir,
		copies: () => staticCopy.files(),
		files: () => ({
			[BOOT_BUNDLE_FILE]: composeDevBootBundle(fs.readFileSync(DEV_BOOT_LOADER_FILE, 'utf8'), devBootLoaderOptions(!!options.verbose, !!appFiles)),
			'package.json': JSON.stringify(nsConfigToJson(), null, 2),
			...application?.files(),
		}),
		send: typeof process.send === 'function' ? (message) => process.send!(message) : undefined,
	});
	if (application) {
		for (const event of ['add', 'change', 'unlink'] as const) server.watcher.on(event, (file: string) => application.onFileEvent(file));
	}
	let copyTimer: ReturnType<typeof setTimeout> | undefined;
	if (options.staticCopy) {
		options.staticCopy.onChange = () => {
			clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				void staticCopy.run().then(() => {
					if (!synced) return;
					const result = resync('the static files');
					// The copies reach the device without a restart; the app reads them again when it restarts.
					if (result && !result.built && result.files.length) requestAppRestart(`${result.files.slice(0, 3).join(', ')}${result.files.length > 3 ? ', …' : ''} changed`);
				});
			}, 100);
		};
	}
	const applicationBuilt = application ? application.build() : Promise.resolve(true);
	const copied = staticCopy.run();
	let capTimer: ReturnType<typeof setTimeout> | undefined;
	const capped = new Promise<void>((resolve) => {
		capTimer = setTimeout(resolve, WARM_WAIT_CAP_MS);
		capTimer.unref?.();
	});
	const bootable = appFiles && !processState.initialSent ? appFiles.written : Promise.race([warmedUp, capped]);
	void Promise.all([bootable, applicationBuilt, copied]).then(([, built]) => {
		clearTimeout(capTimer);
		const firstSync = !processState.initialSent;
		// The CLI's native build, binding generator included, runs on the first message.
		if (firstSync && !built) {
			logger.error(`[NativeScript] the native build needs the custom Application chunk: fix it and run again.`, { timestamp: true });
			process.exit(1);
		}
		synced = true;
		try {
			writer.sync();
			if (firstSync) appFiles?.launched();
		} catch (error: any) {
			logger.error(`[NativeScript] could not write the dev output to ${options.outDir}: ${error?.stack ?? error}`, { timestamp: true });
			// The CLI launches the app on the first sync's message; without it the session never starts.
			if (firstSync) process.exit(1);
			return;
		}
		if (firstSync) logger.info(`[NativeScript] wrote ${BOOT_BUNDLE_FILE} and the app's static files to ${path.relative(server.config.root, options.outDir) || '.'}`, { timestamp: true });
	});
}

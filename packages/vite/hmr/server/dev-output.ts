import { normalizePath, type HotUpdateOptions, type Plugin, type ViteDevServer } from 'vite';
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

/** How long the first sync waits for the boot graph warm-up before writing anyway. */
const WARM_WAIT_CAP_MS = 30_000;

export interface DevOutputCopyDir {
	/** Absolute source directory, laid out as in a build's output; it may not exist. */
	dir: string;
	/** Output-relative destination directory. */
	dest: string;
}

export interface DevOutputOptions {
	platform: string;
	/** The directory the CLI copies into the app (`build.outDir`). */
	outDir: string;
	/** The static copies the build runs, copied into the output too. */
	staticCopy?: DevStaticCopySource;
}

export interface DevOutputWriterOptions {
	root: string;
	outDir: string;
	copyDirs: DevOutputCopyDir[];
	/** Generated files by output-relative path, read on every sync. */
	files: () => Record<string, string | Uint8Array>;
	send?: (message: CliBuildMessage) => void;
	state?: DevOutputProcessState;
}

export interface DevOutputProcessState {
	initialSent: boolean;
}

// Module state outlives `server.restart()`, which builds a new writer: the
// CLI takes the first message as the initial build and launches the app on it.
const processState: DevOutputProcessState = { initialSent: false };

export interface DevOutputWriter {
	/**
	 * Makes the output directory match the generated files and the copy
	 * sources, and tells the CLI: everything the first time in this process,
	 * afterwards only what changed. True when it sent the CLI a message.
	 */
	sync(): boolean;
}

function isInside(parent: string, child: string): boolean {
	const relative = path.relative(parent, child);
	return !!relative && !relative.startsWith('..') && !path.isAbsolute(relative);
}

/** Output-relative posix paths of the files under `dir`. */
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

export function createDevOutputWriter(options: DevOutputWriterOptions): DevOutputWriter {
	const state = options.state ?? processState;
	// Deleting files the sources no longer have is only safe in a directory
	// this project owns, as Vite's `emptyOutDir` decides for builds.
	const mayDelete = isInside(options.root, options.outDir);

	const send = (message: CliBuildMessage) => options.send?.(message);

	return {
		sync() {
			const desired = new Set<string>();
			const changed: string[] = [];
			for (const [rel, content] of Object.entries(options.files())) {
				desired.add(rel);
				if (writeIfChanged(path.join(options.outDir, rel), content)) changed.push(rel);
			}
			for (const { dir, dest } of options.copyDirs) {
				for (const rel of listFiles(dir)) {
					const outRel = path.posix.join(dest, rel);
					desired.add(outRel);
					if (writeIfChanged(path.join(options.outDir, outRel), fs.readFileSync(path.join(dir, rel)))) changed.push(outRel);
				}
			}
			const removed: string[] = [];
			if (mayDelete) {
				for (const rel of listFiles(options.outDir)) {
					if (desired.has(rel) || rel.startsWith(`${OFFLINE_SNAPSHOT_DIR}/`)) continue;
					fs.rmSync(path.join(options.outDir, rel), { force: true });
					removed.push(rel);
				}
			}
			if (!state.initialSent) {
				state.initialSent = true;
				send(cliBuildMessage([...desired], 'initial'));
				return true;
			}
			if (!changed.length && !removed.length) return false;
			send(cliBuildMessage(changed, 'incremental', removed));
			return true;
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

const DEV_BOOT_LOADER_FILE = fileURLToPath(new URL('../../runtime/dev-boot-loader.js', import.meta.url));

/**
 * Writes the files the CLI copies into the app (`bundle.mjs`, `package.json`,
 * what the config's static copies write, and on Android a custom
 * `Application` chunk) once the server listens and its boot graph is warm,
 * keeps them current, and sends the CLI a build's messages, so `vite serve`
 * alone runs a dev session. The only builds the process runs are that
 * `Application` chunk (`dev-application-build.ts`) and the static copies
 * (`dev-static-copy.ts`).
 */
export function startDevOutput(server: ViteDevServer, options: DevOutputOptions & { verbose?: boolean }, warmedUp: Promise<void>): void {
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
					const sent = resync('the custom Application chunk');
					if (sent === undefined) return;
					// The hot-update hook dropped the served app's update of these files, and an unchanged chunk gets the CLI no message to restart on.
					const served = sent ? [] : files.filter((file) => server.environments.client.moduleGraph.getModulesByFile(normalizePath(file))?.size);
					if (served.length) requestAppRestart(`${served.map((file) => path.relative(server.config.root, file) || file).join(', ')} changed`);
				},
				error: (message) => logger.error(message, { timestamp: true }),
				watch: (files) => server.watcher.add(files.filter((file) => !isInside(server.config.root, file))),
			})
		: undefined;
	currentApplication = application;
	const staticCopy = createDevStaticCopy({
		plugins: () => options.staticCopy?.plugins ?? [],
		root: server.config.root,
		mode: server.config.mode,
		dir: path.join(server.config.cacheDir, 'ns-static-copy'),
		error: (message) => logger.error(message, { timestamp: true }),
	});
	const writer = createDevOutputWriter({
		root: server.config.root,
		outDir: options.outDir,
		copyDirs: [{ dir: staticCopy.dir, dest: '' }],
		files: () => ({
			[BOOT_BUNDLE_FILE]: composeDevBootBundle(fs.readFileSync(DEV_BOOT_LOADER_FILE, 'utf8'), devBootLoaderOptions(!!options.verbose)),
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
				void staticCopy.run().then((copied) => {
					if (copied && synced) resync('the static files');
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
	void Promise.all([Promise.race([warmedUp, capped]), applicationBuilt, copied]).then(([, built]) => {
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
		} catch (error: any) {
			logger.error(`[NativeScript] could not write the dev output to ${options.outDir}: ${error?.stack ?? error}`, { timestamp: true });
			// The CLI launches the app on the first sync's message; without it the session never starts.
			if (firstSync) process.exit(1);
			return;
		}
		if (firstSync) logger.info(`[NativeScript] wrote ${BOOT_BUNDLE_FILE} and the app's static files to ${path.relative(server.config.root, options.outDir) || '.'}`, { timestamp: true });
	});
}

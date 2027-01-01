import type { TransformResult, ViteDevServer } from 'vite';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { initSync, parse } from 'es-module-lexer';
import { OFFLINE_SNAPSHOT_DIR, OFFLINE_SNAPSHOT_MANIFEST, type OfflineSnapshotManifest } from '../../runtime/dev-boot-loader.js';
import { rewriteDeviceImports } from './device-imports.js';
import { getServedModules } from './served-modules.js';
import { transformIdForViteUrl } from './vite-url.js';

/** Quiet time after the last device fetch or file change before the snapshot is written. */
const SNAPSHOT_DEBOUNCE_MS = 1500;

/** IPC message the NativeScript CLI answers by copying the files to the devices, without refreshing or restarting the app. */
export interface CliSyncFilesMessage {
	type: 'nativescript:sync-files';
	/** Output-relative paths. */
	files: string[];
	/** Output-relative paths deleted from the output directory. */
	removedFiles?: string[];
}

export interface OfflineSnapshotModule {
	/** Code with every import of another snapshot module rewritten to its file. */
	code: string;
	/** Graph URLs it imports statically. */
	staticImports: string[];
	/** Graph URLs it imports dynamically that a device loaded. */
	servedDynamicImports: string[];
	/** Graph URLs it imports dynamically that no device loaded yet, left as dev server URLs. */
	unservedDynamicImports: string[];
}

export interface OfflineSnapshotSource {
	/** The current device code of a client module-graph URL; undefined when it can't be transformed. */
	load(url: string): Promise<{ code: string; result: TransformResult } | undefined>;
	/** The graph URL a root-relative device specifier names, undefined when it names no graph module. */
	graphUrl(specifier: string): Promise<string | undefined>;
	/** True once a device loaded the graph URL. */
	isServed(url: string): boolean;
}

/** The snapshot file name of a graph URL: stable across edits, unique per URL. */
export function offlineFileName(url: string): string {
	const pathname = url.split('?', 1)[0];
	const base = (pathname.slice(pathname.lastIndexOf('/') + 1) || 'module').replace(/[^\w.-]/g, '_').slice(0, 60);
	return `${base}-${createHash('sha1').update(url).digest('hex').slice(0, 10)}.mjs`;
}

/**
 * Rewrites the root-relative imports of `code` that name snapshot modules to
 * relative file imports. Static imports are always part of the snapshot, a
 * dynamic import only once a device loaded its target: a lazy route the
 * device never opened stays a dev server URL, which fails to load offline.
 */
export async function rewriteForSnapshot(code: string, source: Pick<OfflineSnapshotSource, 'graphUrl' | 'isServed'>): Promise<OfflineSnapshotModule> {
	initSync();
	const [imports] = parse(code);
	const staticImports: string[] = [];
	const servedDynamicImports: string[] = [];
	const unservedDynamicImports: string[] = [];
	let out = '';
	let last = 0;
	for (const imp of imports) {
		const specifier = imp.n;
		if (imp.d === -2 || !specifier || specifier[0] !== '/' || specifier[1] === '/') continue;
		const dynamic = imp.d > -1;
		const start = dynamic ? imp.s + 1 : imp.s;
		const end = dynamic ? imp.e - 1 : imp.e;
		if (dynamic && code[imp.s] !== '"' && code[imp.s] !== "'") continue;
		const url = await source.graphUrl(specifier);
		if (!url) continue;
		if (dynamic && !source.isServed(url)) {
			unservedDynamicImports.push(url);
			continue;
		}
		(dynamic ? servedDynamicImports : staticImports).push(url);
		out += code.slice(last, start) + `./${offlineFileName(url)}`;
		last = end;
	}
	return { code: last === 0 ? code : out + code.slice(last), staticImports, servedDynamicImports, unservedDynamicImports };
}

export interface OfflineSnapshotWriterOptions {
	/** The directory the CLI copies into the app (`build.outDir`). */
	outDir: string;
	/** URLs (or graph ids) of the modules the offline boot imports, in order. */
	roots: () => string[];
	source: OfflineSnapshotSource;
	send?: (message: CliSyncFilesMessage) => void;
	now?: () => Date;
}

export interface OfflineSnapshotWriter {
	/** Writes the snapshot reachable from the roots; resolves the output-relative files it changed. */
	write(): Promise<string[]>;
}

function writeIfChanged(file: string, content: string): boolean {
	try {
		if (fs.readFileSync(file, 'utf8') === content) return false;
	} catch {}
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
	return true;
}

/** The files under `dir`, as `/`-separated paths relative to it. */
export function listFiles(dir: string): string[] {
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

export const OFFLINE_SNAPSHOT_PACKAGE_JSON = 'package.json';

/**
 * Writes the directory's package.json, without a `nativescript` key, so that
 * Android's static binding generator skips the directory. Otherwise it can bind
 * the app's Java classes, such as its activity, to a module in it, and the app
 * fails to start once a sync deletes that module. Resolves whether it changed.
 */
export function writeOfflineSnapshotPackageJson(dir: string): boolean {
	return writeIfChanged(path.join(dir, OFFLINE_SNAPSHOT_PACKAGE_JSON), JSON.stringify({ name: OFFLINE_SNAPSHOT_DIR, private: true }, null, 2));
}

export function createOfflineSnapshotWriter(options: OfflineSnapshotWriterOptions): OfflineSnapshotWriter {
	const dir = path.join(options.outDir, OFFLINE_SNAPSHOT_DIR);
	// Keyed by Vite's cached transform result, which Vite replaces whenever the module changes.
	const rewritten = new WeakMap<TransformResult, OfflineSnapshotModule>();
	let previousManifest: string | undefined;

	return {
		async write() {
			// The offline boot imports every root, so a snapshot missing one (a pass
			// while the device is still booting) would replace a good one with one
			// that boots nothing.
			const roots: string[] = [];
			for (const root of options.roots()) {
				const url = await options.source.graphUrl(root);
				if (!url || !options.source.isServed(url)) return [];
				roots.push(url);
			}
			if (!roots.length) return [];
			const modules = new Map<string, OfflineSnapshotModule>();
			const queue = [...roots];
			while (queue.length) {
				const url = queue.shift()!;
				if (modules.has(url)) continue;
				const loaded = await options.source.load(url);
				if (!loaded) return [];
				let entry = rewritten.get(loaded.result);
				if (!entry || entry.unservedDynamicImports.some((target) => options.source.isServed(target))) {
					entry = await rewriteForSnapshot(loaded.code, options.source);
					rewritten.set(loaded.result, entry);
				}
				modules.set(url, entry);
				for (const next of [...entry.staticImports, ...entry.servedDynamicImports]) if (!modules.has(next)) queue.push(next);
			}

			const changed: string[] = [];
			if (writeOfflineSnapshotPackageJson(dir)) changed.push(`${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_PACKAGE_JSON}`);
			const keep = new Set<string>([OFFLINE_SNAPSHOT_MANIFEST, OFFLINE_SNAPSHOT_PACKAGE_JSON]);
			for (const [url, entry] of modules) {
				const name = offlineFileName(url);
				keep.add(name);
				if (writeIfChanged(path.join(dir, name), entry.code)) changed.push(`${OFFLINE_SNAPSHOT_DIR}/${name}`);
			}
			const removed: string[] = [];
			for (const name of listFiles(dir)) {
				if (keep.has(name)) continue;
				fs.rmSync(path.join(dir, name), { force: true });
				removed.push(`${OFFLINE_SNAPSHOT_DIR}/${name}`);
			}
			// A fallback build's chunk directories: the snapshot's files are all at the top.
			for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
				if (entry.isDirectory()) fs.rmSync(path.join(dir, entry.name), { recursive: true, force: true });
			}
			const manifest: OfflineSnapshotManifest = { modules: roots.map(offlineFileName) };
			const manifestJson = JSON.stringify(manifest);
			// Last, and only when a file changed: the device boots the files the manifest names.
			if (changed.length || manifestJson !== previousManifest) {
				const content = JSON.stringify({ ...manifest, writtenAt: (options.now?.() ?? new Date()).toISOString() } satisfies OfflineSnapshotManifest, null, 2);
				fs.writeFileSync(path.join(dir, OFFLINE_SNAPSHOT_MANIFEST), content);
				changed.push(`${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_MANIFEST}`);
				previousManifest = manifestJson;
			}
			if (changed.length || removed.length) options.send?.({ type: 'nativescript:sync-files', files: changed, ...(removed.length ? { removedFiles: removed } : {}) });
			return changed;
		},
	};
}

/**
 * Keeps `<outDir>/ns-vite-dev-snapshot` a snapshot of the app as the device last loaded
 * it, for `bundle.mjs` to boot when the dev server is unreachable, and has
 * the CLI sync each change to the device without restarting the app.
 */
export function startOfflineSnapshot(server: ViteDevServer, options: { outDir: string; roots: () => string[] }): void {
	const env = server.environments.client;
	const served = getServedModules(server);
	const logger = server.config.logger;
	const writer = createOfflineSnapshotWriter({
		outDir: options.outDir,
		roots: options.roots,
		source: {
			async load(url) {
				try {
					const result = await env.transformRequest(url);
					return result ? { code: rewriteDeviceImports(result.code), result } : undefined;
				} catch {
					return undefined;
				}
			},
			async graphUrl(specifier) {
				try {
					const mod = await env.moduleGraph.getModuleByUrl(transformIdForViteUrl(decodeURI(specifier)));
					return mod?.url;
				} catch {
					return undefined;
				}
			},
			isServed: (url) => served.isServed(url),
		},
		send: typeof process.send === 'function' ? (message) => process.send!(message) : undefined,
	});

	let timer: ReturnType<typeof setTimeout> | undefined;
	let running: Promise<unknown> = Promise.resolve();
	const schedule = () => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			running = running.then(() => writer.write()).catch((error: any) => logger.warn(`[NativeScript] could not write the offline snapshot: ${error?.message ?? error}`, { timestamp: true }));
		}, SNAPSHOT_DEBOUNCE_MS);
		timer.unref?.();
	};
	served.onRecord(schedule);
	server.watcher.on('change', schedule);
	server.watcher.on('add', schedule);
	server.watcher.on('unlink', schedule);
}

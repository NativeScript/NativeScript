import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OFFLINE_SNAPSHOT_DIR } from '../../runtime/dev-boot-loader.js';
import type { AppBundle } from './app-bundle.js';
import { createAppFiles, type AppFiles, type AppFilesOptions } from './app-files.js';

const inDir = (...names: string[]) => names.map((name) => `${OFFLINE_SNAPSHOT_DIR}/${name}`);
const RESTART = expect.objectContaining({ buildType: 'incremental', emittedFiles: ['bundle.mjs'], hash: '' });

describe('createAppFiles', () => {
	let root: string;
	let outDir: string;
	let app: Record<string, string>;
	let bundle: ReturnType<typeof vi.fn<() => Promise<AppBundle>>>;
	let files: AppFiles;
	let events: unknown[][];

	const bundleOf = (contents: Record<string, string>): AppBundle => ({ files: new Map(Object.entries(contents)), maps: new Map(Object.keys(contents).map((name) => [`${name}.map`, '{}'])), assets: new Set() });
	const onDisk = () => Object.fromEntries(fs.readdirSync(path.join(outDir, OFFLINE_SNAPSHOT_DIR)).map((name) => [name, fs.readFileSync(path.join(outDir, OFFLINE_SNAPSHOT_DIR, name), 'utf8')]));
	const sent = () => events.filter(([kind]) => kind === 'send').map(([, message]) => message);
	const settle = () => vi.advanceTimersByTimeAsync(60);

	function create(options: Partial<AppFilesOptions> = {}): AppFiles {
		const record =
			(kind: string) =>
			(...args: unknown[]) =>
				void events.push([kind, ...args]);
		files = createAppFiles({ outDir, mapDir: path.join(root, 'maps'), bundle, launched: false, send: record('send'), notifyDevices: record('notify'), showError: record('showError'), info: record('info'), error: record('error'), debounceMs: 5, ...options });
		return files;
	}

	async function pass(options?: Parameters<AppFiles['update']>[0]) {
		events.length = 0;
		files.update(options);
		await settle();
	}

	/** An app the CLI launched from `main.mjs` and `route.mjs`. */
	async function launch(options?: Partial<AppFilesOptions>) {
		create(options);
		await pass();
		files.launched();
	}

	beforeEach(() => {
		vi.useFakeTimers();
		root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-app-files-'));
		outDir = path.join(root, 'dist');
		app = { 'main.mjs': 'main 1', 'route.mjs': 'route 1' };
		bundle = vi.fn(async () => bundleOf(app));
		events = [];
	});

	afterEach(() => {
		vi.useRealTimers();
		files?.close();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('writes the app before the first launch without sending the CLI anything', async () => {
		create();
		await pass();
		await files.written;
		expect(onDisk()).toEqual({ ...app, 'package.json': expect.any(String) });
		// Android's static binding generator skips a directory with a package.json like this.
		expect(JSON.parse(onDisk()['package.json'])).not.toHaveProperty('nativescript');
		expect(sent()).toEqual([]);
	});

	it('is not ready for the first launch while the app does not compile', async () => {
		bundle.mockRejectedValue(new Error('broken'));
		create();
		const ready = vi.fn();
		void files.written.then(ready);
		await pass();
		expect(ready).not.toHaveBeenCalled();
		expect(fs.existsSync(path.join(outDir, OFFLINE_SNAPSHOT_DIR))).toBe(false);
		bundle.mockImplementation(async () => bundleOf(app));
		await pass();
		expect(ready).toHaveBeenCalledOnce();
	});

	it('for an edit: tells the devices, syncs the changed files, then has the CLI restart the app', async () => {
		await launch();
		app = { ...app, 'route.mjs': 'route 2' };
		files.noteEdit('src/route.ts');
		await pass();
		expect(events.filter(([kind]) => kind !== 'info')).toEqual([
			['notify', { reason: 'src/route.ts changed' }],
			['send', { type: 'nativescript:sync-files', files: inDir('route.mjs') }],
			['send', RESTART],
		]);
		expect(onDisk()).toMatchObject(app);
	});

	it('removes the files of modules that are gone', async () => {
		await launch();
		app = { 'main.mjs': 'main 2', 'page.mjs': 'page 1' };
		await pass();
		expect(sent()).toEqual([{ type: 'nativescript:sync-files', files: inDir('main.mjs', 'page.mjs'), removedFiles: inDir('route.mjs') }, RESTART]);
		expect(Object.keys(onDisk()).sort()).toEqual(['main.mjs', 'package.json', 'page.mjs']);
	});

	it('replaces what another mode left in the directory', async () => {
		const dir = path.join(outDir, OFFLINE_SNAPSHOT_DIR);
		fs.mkdirSync(path.join(dir, 'vendor/deep'), { recursive: true });
		fs.writeFileSync(path.join(dir, 'manifest.json'), '{}');
		fs.writeFileSync(path.join(dir, 'vendor/deep/old.mjs'), '');
		create({ launched: true });
		await pass();
		expect(sent()[0]).toMatchObject({ removedFiles: expect.arrayContaining(inDir('manifest.json', 'vendor/deep/old.mjs')) });
		expect(Object.keys(onDisk()).sort()).toEqual(['main.mjs', 'package.json', 'route.mjs']);
	});

	it('does nothing for an edit that changes no file, unless the restart is forced', async () => {
		await launch();
		await pass();
		expect(events).toEqual([]);
		await pass({ reason: 'the device asked', force: true });
		expect(events).toEqual([
			['notify', { reason: 'the device asked' }],
			['send', RESTART],
		]);
	});

	it('shows an edit that does not compile, writes nothing, and restarts for the one that fixes it', async () => {
		await launch();
		const before = onDisk();
		bundle.mockRejectedValue(new Error('broken'));
		files.noteEdit('src/a.ts');
		await pass();
		expect(events.map(([kind]) => kind)).toEqual(['error', 'showError']);
		expect(events[1][1]).toMatchObject({ message: 'broken' });
		expect(files.failure()).toMatchObject({ message: 'broken' });
		expect(onDisk()).toEqual(before);
		// The same error again is no news.
		await pass();
		expect(events).toEqual([]);

		// Undone, so no file changes, but the device still shows the error.
		bundle.mockImplementation(async () => bundleOf(app));
		await pass();
		expect(events).toEqual([
			['notify', { reason: 'src/a.ts changed' }],
			['send', RESTART],
		]);
		expect(files.failure()).toBeUndefined();
	});

	it('covers saves close together with one pass, and one made during a pass with a second one that syncs both', async () => {
		await launch();
		bundle.mockClear();
		let release!: () => void;
		bundle.mockImplementationOnce(() => new Promise((resolve) => (release = () => resolve(bundleOf({ ...app, 'main.mjs': 'main 2' })))));
		events.length = 0;
		for (let i = 0; i < 5; i++) files.update();
		await settle();
		expect(bundle).toHaveBeenCalledTimes(1);

		app = { 'main.mjs': 'main 2', 'route.mjs': 'route 2' };
		files.update();
		release();
		await settle();
		expect(bundle).toHaveBeenCalledTimes(2);
		expect(sent()).toEqual([{ type: 'nativescript:sync-files', files: inDir('main.mjs', 'route.mjs') }, RESTART]);
	});

	it('syncs files again after a write that failed halfway', async () => {
		await launch();
		app = { 'main.mjs': 'main 2', 'route.mjs': 'route 2' };
		const route = path.join(outDir, OFFLINE_SNAPSHOT_DIR, 'route.mjs');
		fs.rmSync(route);
		fs.mkdirSync(path.join(route, 'in the way'), { recursive: true });
		await pass();
		expect(events.map(([kind]) => kind)).toEqual(['error']);
		fs.rmSync(route, { recursive: true });
		await pass();
		expect(sent()).toEqual([{ type: 'nativescript:sync-files', files: inDir('main.mjs', 'route.mjs') }, RESTART]);
	});

	it('bundles again when the dependencies were optimized again meanwhile, whatever that pass said', async () => {
		let generation = 1;
		await launch({ generation: async () => generation });
		bundle.mockClear();
		bundle.mockImplementationOnce(async () => {
			generation = 2;
			throw new Error('outdated optimized dep');
		});
		app = { ...app, 'main.mjs': 'main 2' };
		await pass();
		expect(bundle).toHaveBeenCalledTimes(2);
		expect(events.filter(([kind]) => kind !== 'info').map(([kind]) => kind)).toEqual(['notify', 'send', 'send']);
	});

	it('leaves the directory to the next writer once closed', async () => {
		await launch();
		const before = onDisk();
		app = { ...app, 'main.mjs': 'main 2' };
		let release!: () => void;
		bundle.mockImplementationOnce(() => new Promise((resolve) => (release = () => resolve(bundleOf(app)))));
		events.length = 0;
		files.update();
		await settle();
		files.close();
		release();
		await settle();
		expect(onDisk()).toEqual(before);
		expect(events).toEqual([]);
	});

	it('without a CLI, says to restart the app', async () => {
		await launch({ send: undefined });
		app = { ...app, 'main.mjs': 'main 2' };
		await pass({ reason: 'main.ts changed' });
		expect(events).toContainEqual(['info', '[NativeScript] restart the app to apply: main.ts changed']);
	});
});

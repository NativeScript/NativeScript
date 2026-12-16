import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { HotUpdateOptions } from 'vite';
import type { CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { cleanDevOutput, createDevOutputWriter, nsDevApplicationHotUpdatePlugin, type DevOutputProcessState, type DevOutputWriterOptions } from './dev-output.js';
import type { CliSyncFilesMessage } from './offline-snapshot.js';

describe('createDevOutputWriter', () => {
	let root: string;
	let outDir: string;
	let staged: string;
	let sent: Array<CliBuildMessage | CliSyncFilesMessage>;
	let state: DevOutputProcessState;
	let files: Record<string, string>;

	const write = (file: string, content: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, content);
	};
	const read = (rel: string) => fs.readFileSync(path.join(outDir, rel), 'utf8');
	const exists = (rel: string) => fs.existsSync(path.join(outDir, rel));
	const copies = () => new Map(['assets/logo.png', 'assets/img/nested.txt', 'assets/.nomedia', 'fonts/icons.ttf'].filter((rel) => fs.existsSync(path.join(staged, rel))).map((rel) => [rel, path.join(staged, rel)]));
	const writer = (overrides: Partial<DevOutputWriterOptions> = {}) =>
		createDevOutputWriter({
			outDir,
			files: () => files,
			copies,
			send: (message) => sent.push(message),
			state,
			...overrides,
		});
	const later = (rel: string, content: string) => {
		write(rel, content);
		const time = new Date(Date.now() + 5_000);
		fs.utimesSync(rel, time, time);
	};

	beforeEach(() => {
		root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-'));
		outDir = path.join(root, '.ns-vite-build/ios');
		staged = path.join(root, 'node_modules/.vite/ios/ns-static-copy/0');
		sent = [];
		state = { initialSent: false };
		files = { 'bundle.mjs': 'boot', 'package.json': '{}' };
		write(path.join(staged, 'assets/logo.png'), 'png');
		write(path.join(staged, 'assets/img/nested.txt'), 'nested');
		write(path.join(staged, 'assets/.nomedia'), '');
	});

	afterEach(() => {
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('writes the generated files and the copies, and lists every file of the output in the initial build', () => {
		write(path.join(outDir, 'media/placed.png'), 'placed');
		write(path.join(outDir, 'ns-vite-dev-snapshot/manifest.json'), '{}');
		writer().sync();
		expect(read('bundle.mjs')).toBe('boot');
		expect(read('package.json')).toBe('{}');
		expect(read('assets/logo.png')).toBe('png');
		expect(read('assets/img/nested.txt')).toBe('nested');
		expect(read('assets/.nomedia')).toBe('');
		expect(sent).toHaveLength(1);
		expect(sent[0]).toMatchObject({ buildType: 'initial', isHMR: false });
		expect((sent[0] as CliBuildMessage).emittedFiles.sort()).toEqual(['assets/.nomedia', 'assets/img/nested.txt', 'assets/logo.png', 'bundle.mjs', 'media/placed.png', 'package.json']);
	});

	it('sends the initial build once per process, and nothing for a sync that changes nothing', () => {
		writer().sync();
		expect(writer().sync()).toEqual({ built: false, files: [] });
		expect(sent).toHaveLength(1);
	});

	it('has the CLI sync changed and removed copies without a build, which would restart the app', () => {
		writer().sync();
		write(path.join(staged, 'assets/logo.png'), 'png 2');
		fs.rmSync(path.join(staged, 'assets/img/nested.txt'));
		write(path.join(staged, 'fonts/icons.ttf'), 'ttf');
		expect(writer().sync()).toEqual({ built: false, files: ['assets/logo.png', 'fonts/icons.ttf', 'assets/img/nested.txt'] });
		expect(read('assets/logo.png')).toBe('png 2');
		expect(exists('assets/img/nested.txt')).toBe(false);
		expect(sent[1]).toEqual({ type: 'nativescript:sync-files', files: ['assets/logo.png', 'fonts/icons.ttf'], removedFiles: ['assets/img/nested.txt'] });
		expect(sent).toHaveLength(2);
	});

	it('syncs files something else writes to the output, and leaves them there', () => {
		writer().sync();
		later(path.join(outDir, 'media/placed.png'), 'placed');
		expect(writer().sync().files).toEqual(['media/placed.png']);
		later(path.join(outDir, 'media/placed.png'), 'placed 2');
		expect(writer().sync().files).toEqual(['media/placed.png']);
		later(path.join(outDir, 'media/placed.png'), 'placed 2');
		expect(writer().sync().files).toEqual([]);
		fs.rmSync(path.join(outDir, 'media/placed.png'));
		expect(writer().sync().files).toEqual(['media/placed.png']);
		expect(sent.slice(1)).toEqual([
			{ type: 'nativescript:sync-files', files: ['media/placed.png'] },
			{ type: 'nativescript:sync-files', files: ['media/placed.png'] },
			{ type: 'nativescript:sync-files', files: [], removedFiles: ['media/placed.png'] },
		]);
	});

	it('sends a build for changed generated files, after the sync of the other files the restart needs', () => {
		writer().sync();
		files = { 'bundle.mjs': 'boot', 'Application.mjs': 'app' };
		write(path.join(staged, 'assets/logo.png'), 'png 2');
		expect(writer().sync()).toEqual({ built: true, files: ['assets/logo.png'] });
		expect(exists('package.json')).toBe(false);
		expect(sent.slice(1)).toEqual([{ type: 'nativescript:sync-files', files: ['assets/logo.png'] }, expect.objectContaining({ buildType: 'incremental', emittedFiles: ['Application.mjs'], removedFiles: ['package.json'] })]);
	});

	it('never reports the offline snapshot, which the dev server syncs on its own', () => {
		writer().sync();
		later(path.join(outDir, 'ns-vite-dev-snapshot/manifest.json'), '{}');
		expect(writer().sync()).toEqual({ built: false, files: [] });
		expect(sent).toHaveLength(1);
	});
});

describe('cleanDevOutput', () => {
	let root: string;

	beforeEach(() => {
		root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-clean-'));
	});

	afterEach(() => {
		fs.rmSync(root, { recursive: true, force: true });
	});

	const write = (file: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, 'x');
	};

	it('removes what an earlier build left, but not the offline snapshot', () => {
		const outDir = path.join(root, '.ns-vite-build/android');
		write(path.join(outDir, 'bundle.mjs'));
		write(path.join(outDir, 'chunks/old-abc123.mjs'));
		write(path.join(outDir, 'ns-vite-dev-snapshot/bundle.mjs'));
		cleanDevOutput(root, outDir);
		expect(fs.readdirSync(outDir)).toEqual(['ns-vite-dev-snapshot']);
		expect(fs.existsSync(path.join(outDir, 'ns-vite-dev-snapshot/bundle.mjs'))).toBe(true);
	});

	it('deletes nothing in an output directory outside the project', () => {
		const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-outside-'));
		try {
			write(path.join(outside, 'keep.txt'));
			cleanDevOutput(root, outside);
			expect(fs.existsSync(path.join(outside, 'keep.txt'))).toBe(true);
		} finally {
			fs.rmSync(outside, { recursive: true, force: true });
		}
	});
});

describe('nsDevApplicationHotUpdatePlugin', () => {
	const source = '/app/src/utils/shared.ts';
	const update = (environment: string, ctx: Partial<HotUpdateOptions>, isSource?: (file: string) => boolean) => {
		const hook = nsDevApplicationHotUpdatePlugin({ isSource: isSource ?? ((file) => file === source) }).hotUpdate as { order: string; handler: (this: unknown, ctx: HotUpdateOptions) => unknown };
		expect(hook.order).toBe('pre');
		return hook.handler.call({ environment: { name: environment } }, { type: 'update', file: source, modules: [{ url: '/src/utils/shared.ts' }], ...ctx } as HotUpdateOptions);
	};

	it('drops the update of a source of the Application chunk', () => {
		expect(update('client', {})).toEqual([]);
		expect(update('client', { type: 'create' })).toEqual([]);
	});

	it('leaves other files, deletions and other environments alone', () => {
		expect(update('client', { file: '/app/src/other.ts' })).toBeUndefined();
		expect(update('client', { type: 'delete' })).toBeUndefined();
		expect(update('ssr', {})).toBeUndefined();
	});

	it('acts on no file before a server start created the chunk', () => {
		const hook = nsDevApplicationHotUpdatePlugin().hotUpdate as { handler: (this: unknown, ctx: HotUpdateOptions) => unknown };
		expect(hook.handler.call({ environment: { name: 'client' } }, { type: 'update', file: source, modules: [] } as unknown as HotUpdateOptions)).toBeUndefined();
	});
});

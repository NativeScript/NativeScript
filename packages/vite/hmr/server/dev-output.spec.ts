import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { HotUpdateOptions } from 'vite';
import type { CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { createDevOutputWriter, nsDevApplicationHotUpdatePlugin, type DevOutputProcessState, type DevOutputWriterOptions } from './dev-output.js';

describe('createDevOutputWriter', () => {
	let root: string;
	let outDir: string;
	let assets: string;
	let sent: CliBuildMessage[];
	let state: DevOutputProcessState;
	let files: Record<string, string>;

	const write = (file: string, content: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, content);
	};
	const read = (rel: string) => fs.readFileSync(path.join(outDir, rel), 'utf8');
	const exists = (rel: string) => fs.existsSync(path.join(outDir, rel));
	const writer = (overrides: Partial<DevOutputWriterOptions> = {}) =>
		createDevOutputWriter({
			root,
			outDir,
			copyDirs: [
				{ dir: assets, dest: 'assets' },
				{ dir: path.join(root, 'app/fonts'), dest: 'fonts' },
			],
			files: () => files,
			send: (message) => sent.push(message),
			state,
			...overrides,
		});

	beforeEach(() => {
		root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-'));
		outDir = path.join(root, '.ns-vite-build/ios');
		assets = path.join(root, 'app/assets');
		sent = [];
		state = { initialSent: false };
		files = { 'bundle.mjs': 'boot', 'package.json': '{}' };
		write(path.join(assets, 'logo.png'), 'png');
		write(path.join(assets, 'img/nested.txt'), 'nested');
		write(path.join(assets, '.nomedia'), '');
	});

	afterEach(() => {
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('writes the generated files and the copies, drops stale output, and sends the initial build', () => {
		write(path.join(outDir, 'bundle.mjs.map'), 'stale map');
		write(path.join(outDir, 'assets/removed.png'), 'stale');
		writer().sync();
		expect(read('bundle.mjs')).toBe('boot');
		expect(read('package.json')).toBe('{}');
		expect(read('assets/logo.png')).toBe('png');
		expect(read('assets/img/nested.txt')).toBe('nested');
		expect(read('assets/.nomedia')).toBe('');
		expect(exists('bundle.mjs.map')).toBe(false);
		expect(exists('assets/removed.png')).toBe(false);
		expect(sent).toHaveLength(1);
		expect(sent[0]).toMatchObject({ buildType: 'initial', isHMR: false });
		expect(sent[0].emittedFiles.sort()).toEqual(['assets/.nomedia', 'assets/img/nested.txt', 'assets/logo.png', 'bundle.mjs', 'package.json']);
		expect(sent[0].removedFiles).toBeUndefined();
	});

	it('leaves the offline snapshot, which the dev server writes on its own, in place', () => {
		write(path.join(outDir, 'ns-vite-dev-snapshot/manifest.json'), '{}');
		writer().sync();
		expect(read('ns-vite-dev-snapshot/manifest.json')).toBe('{}');
		expect(sent[0].removedFiles).toBeUndefined();
	});

	it('sends the initial build once per process, then only what a later sync changed', () => {
		expect(writer().sync()).toBe(true);
		expect(writer().sync()).toBe(false);
		expect(sent).toHaveLength(1);
		files = { ...files, 'bundle.mjs': 'boot 2' };
		fs.rmSync(path.join(assets, 'logo.png'));
		expect(writer().sync()).toBe(true);
		expect(sent).toHaveLength(2);
		expect(sent[1]).toMatchObject({ buildType: 'incremental', emittedFiles: ['bundle.mjs'], removedFiles: ['assets/logo.png'] });
	});

	it('deletes nothing in an output directory outside the project', () => {
		const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-outside-'));
		try {
			write(path.join(outside, 'keep.txt'), 'keep');
			outDir = outside;
			writer().sync();
			expect(read('keep.txt')).toBe('keep');
			expect(read('bundle.mjs')).toBe('boot');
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

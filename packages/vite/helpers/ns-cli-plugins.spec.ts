import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Bundle = Record<string, { type: string; code?: string; source?: string }>;

const chunk = (code: string) => ({ type: 'chunk', code });

describe('cliPlugin build notifications', () => {
	let distDir: string;
	let sent: any[];
	const originalSend = process.send;

	beforeEach(() => {
		vi.resetModules();
		distDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-cli-plugin-'));
		sent = [];
		process.send = ((message: unknown) => {
			sent.push(message);
			return true;
		}) as typeof process.send;
	});

	afterEach(() => {
		process.send = originalSend;
		fs.rmSync(distDir, { recursive: true, force: true });
	});

	async function createPlugin() {
		const { cliPlugin } = await import('./ns-cli-plugins.js');
		const plugin: any = cliPlugin({ distOutputFolder: distDir, isDevMode: true, verbose: false });
		const build = (bundle: Bundle) => {
			plugin.generateBundle({ dir: distDir }, bundle);
			plugin.writeBundle({ dir: distDir }, bundle);
			return plugin.closeBundle();
		};
		build.fail = () => plugin.closeBundle(new Error('[ns-vite] TypeScript found 2 errors.'));
		return build;
	}

	it('notifies the CLI after every build', async () => {
		const build = await createPlugin();
		await build({ 'bundle.mjs': chunk('boot v1') });
		await build({ 'bundle.mjs': chunk('boot v1') });
		expect(sent.map((m) => m.buildType)).toEqual(['initial', 'incremental']);
	});

	it('sends nothing for a failed build, so the first good build is still the initial one', async () => {
		const build = await createPlugin();
		await build.fail();
		await new Promise((resolve) => setTimeout(resolve, 100));
		expect(sent).toEqual([]);
		await build({ 'bundle.mjs': chunk('boot v1') });
		await build.fail();
		await new Promise((resolve) => setTimeout(resolve, 100));
		expect(sent.map((m) => [m.buildType, m.emittedFiles])).toEqual([['initial', ['bundle.mjs']]]);
	});

	it('has the CLI delete the files a rebuild dropped, after the build message', async () => {
		const build = await createPlugin();
		await build({ 'bundle.mjs': chunk('boot v1'), 'lazy-1.mjs': chunk('lazy v1'), 'lazy-1.mjs.map': chunk('{}') });
		await build.fail();
		await build({ 'bundle.mjs': chunk('boot v2'), 'lazy-2.mjs': chunk('lazy v2') });
		await build({ 'bundle.mjs': chunk('boot v3'), 'lazy-2.mjs': chunk('lazy v2') });

		expect(sent.map((m) => m.type ?? m.buildType)).toEqual(['initial', 'incremental', 'nativescript:sync-files', 'incremental']);
		expect(sent[2]).toEqual({ type: 'nativescript:sync-files', files: [], removedFiles: ['lazy-1.mjs', 'lazy-1.mjs.map'] });
	});

	it('keeps a file that left the bundle but is still in the output directory', async () => {
		const build = await createPlugin();
		fs.writeFileSync(path.join(distDir, 'data.json'), '{}');
		await build({ 'bundle.mjs': chunk('boot v1'), 'data.json': chunk('{}') });
		await build({ 'bundle.mjs': chunk('boot v2') });
		expect(sent.map((m) => m.buildType)).toEqual(['initial', 'incremental']);
	});
});

describe('cliPlugin build error notifications', () => {
	let sent: any[];
	const originalSend = process.send;
	const failure = '\x1b[31m[plugin ns-vite-angular] src/app.ts:3:1 - TS2304: Cannot find name foo.\x1b[39m\nRolldownError: Cannot find name foo.\n    at error (file:///rolldown/logs.mjs:1:1)\n    at handler (file:///plugin.js:2:2)';

	beforeEach(() => {
		vi.resetModules();
		sent = [];
		process.send = ((message: unknown) => {
			sent.push(message);
			return true;
		}) as typeof process.send;
	});

	afterEach(() => {
		process.send = originalSend;
	});

	async function setup({ isDevMode = true, watch = {} as object | null } = {}) {
		const { cliPlugin } = await import('./ns-cli-plugins.js');
		const plugin: any = cliPlugin({ distOutputFolder: os.tmpdir(), isDevMode, verbose: false });
		const originalError = vi.fn();
		const config: any = { build: { watch }, logger: { error: originalError } };
		plugin.configResolved(config);
		return { plugin, config, originalError };
	}

	const errorMessages = () => sent.filter((m) => m.type === 'nativescript:build-error');

	it('sends a failed watch build to the CLI and still logs it', async () => {
		const { config, originalError } = await setup();
		const error = new Error('Cannot find name foo.');
		config.logger.error(failure, { error });
		expect(errorMessages()).toEqual([{ type: 'nativescript:build-error', buildType: 'initial', message: '[plugin ns-vite-angular] src/app.ts:3:1 - TS2304: Cannot find name foo.\nRolldownError: Cannot find name foo.' }]);
		expect(originalError).toHaveBeenCalledWith(failure, { error });
	});

	it('ignores errors logged without an error object', async () => {
		const { config, originalError } = await setup();
		config.logger.error('file watcher error: EMFILE');
		expect(sent).toEqual([]);
		expect(originalError).toHaveBeenCalledWith('file watcher error: EMFILE', undefined);
	});

	it('reports failures after a successful build as incremental', async () => {
		const { plugin, config } = await setup();
		config.logger.error(failure, { error: new Error('x') });
		plugin.generateBundle({ dir: os.tmpdir() }, { 'bundle.mjs': chunk('boot v1') });
		await plugin.closeBundle();
		config.logger.error(failure, { error: new Error('x') });
		expect(errorMessages().map((m) => m.buildType)).toEqual(['initial', 'incremental']);
	});

	it.each([
		['not watching', { watch: null }],
		['not in dev mode', { isDevMode: false }],
	])('leaves the logger alone when %s', async (_label, options) => {
		const { config, originalError } = await setup(options);
		expect(config.logger.error).toBe(originalError);
	});

	it('leaves the logger alone without an IPC channel', async () => {
		process.send = undefined;
		const { config, originalError } = await setup();
		expect(config.logger.error).toBe(originalError);
	});
});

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
});

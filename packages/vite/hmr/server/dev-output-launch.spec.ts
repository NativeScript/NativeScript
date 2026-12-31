import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { ViteDevServer } from 'vite';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('../../helpers/utils.js', async (original) => ({ ...(await original<object>()), nsConfigToJson: () => ({ main: 'bundle' }) }));

import type { AppFiles } from './app-files.js';
import { isInitialOutputSent, startDevOutput } from './dev-output.js';

let root: string;
let toCli: any[];
const send = process.send;

beforeEach(() => {
	root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-output-launch-'));
	toCli = [];
	// The test runner may talk to this process over the same channel.
	process.send = ((message: any, ...rest: any[]) => (message?.buildType ? !!toCli.push(message) : (send as any)?.call(process, message, ...rest))) as typeof process.send;
	const read = fs.readFileSync;
	// Only the built package has the compiled loader.
	vi.spyOn(fs, 'readFileSync').mockImplementation(((file: any, ...rest: any[]) => (String(file).endsWith('dev-boot-loader.js') ? '// loader' : (read as any)(file, ...rest))) as typeof read);
});

afterEach(() => {
	process.send = send;
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

it('has the CLI launch an app that boots from its files only once they are written, however long that takes', async () => {
	const server = { config: { root, mode: 'development', cacheDir: path.join(root, 'cache'), logger: { info: () => {}, error: () => {} } }, watcher: { on: () => {}, add: () => {} } } as unknown as ViteDevServer;
	const outDir = path.join(root, 'dist');
	let write!: () => void;
	const appFiles = { written: new Promise<void>((resolve) => (write = resolve)), launched: vi.fn(() => expect(toCli).toHaveLength(1)) } as unknown as AppFiles;
	vi.useFakeTimers();
	startDevOutput(server, { platform: 'ios', outDir }, Promise.resolve(), appFiles);
	await vi.advanceTimersByTimeAsync(10 * 60_000);
	vi.useRealTimers();
	expect(toCli).toEqual([]);

	write();
	await vi.waitFor(() => expect(appFiles.launched).toHaveBeenCalledOnce());
	expect(toCli).toMatchObject([{ buildType: 'initial' }]);
	expect(isInitialOutputSent()).toBe(true);
	expect(fs.readFileSync(path.join(outDir, 'bundle.mjs'), 'utf8')).toContain('await bootFromAppFiles();');
});

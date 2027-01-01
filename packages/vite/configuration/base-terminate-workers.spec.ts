import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ android: true, hmr: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-base-workers-')));
fs.mkdirSync(path.join(root, 'node_modules/@nativescript/core'), { recursive: true });
fs.writeFileSync(path.join(root, 'package.json'), '{"name":"app","private":true,"main":"src/main.ts"}');
fs.writeFileSync(path.join(root, 'node_modules/@nativescript/core/package.json'), '{"name":"@nativescript/core","version":"9.0.0"}');

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

async function serveWorker(terminateWorkersOnRerun?: boolean): Promise<string> {
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	const config: any = baseConfig({ mode: 'development', flavor: 'typescript', terminateWorkersOnRerun });
	const plugin = config.plugins.flat().find((candidate: any) => candidate?.name === 'nativescript-worker-hmr-url-transform');
	return plugin.transform.call({}, `new Worker(new URL("/src/a.worker.ts?worker_file&type=classic", '' + import.meta.url));`, path.join(root, 'src/a.ts')).code;
}

describe('terminateWorkersOnRerun', () => {
	it('is off by default, and workers still load as modules', async () => {
		expect(await serveWorker()).toBe('new Worker(new URL("/src/a.worker.ts?worker_file&type=module", import.meta.url));');
	});

	it('tracks the workers of a module when on', async () => {
		expect(await serveWorker(true)).toContain('__nsHmrTrackWorker(new Worker(');
	});
});

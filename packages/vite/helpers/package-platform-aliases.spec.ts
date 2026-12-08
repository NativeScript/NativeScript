import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { init, parse } from 'es-module-lexer';
import { createServer, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';

const fixture = vi.hoisted(() => ({ root: '' }));

vi.mock('./project.js', async (importOriginal) => ({
	...(await importOriginal<typeof import('./project.js')>()),
	getProjectRootPath: () => fixture.root,
}));

import NativeScriptPlugin from './resolver.js';
import { buildImportMap } from '../hmr/server/import-map-route.js';

function writeFixture(files: Record<string, string>) {
	fixture.root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-platform-main-url-')));
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(fixture.root, name)), { recursive: true });
		fs.writeFileSync(path.join(fixture.root, name), content);
	}
}

async function importUrls(code: string): Promise<string[]> {
	await init;
	return parse(code)[0].map((imp) => imp.n!);
}

describe('platform-main package served in dev', () => {
	let server: ViteDevServer | undefined;

	afterEach(async () => {
		await server?.close();
		server = undefined;
		fs.rmSync(fixture.root, { recursive: true, force: true });
	});

	it('has one URL whether reached by its bare name or by a relative import', async () => {
		writeFixture({
			'package.json': JSON.stringify({ name: 'app', main: 'src/main.ts', dependencies: { 'platform-plugin': '*' } }),
			'src/main.ts': "import { kind } from 'platform-plugin';\nconsole.log(kind);\n",
			'node_modules/platform-plugin/package.json': JSON.stringify({ name: 'platform-plugin', version: '1.0.0', main: 'index' }),
			'node_modules/platform-plugin/index.ios.js': "import { kind as self } from '.';\nexport const kind = 'ios';\nObject.defineProperty(globalThis, 'platformPlugin', { value: () => self, writable: false });\n",
		});
		vi.resetModules();
		const { packagePlatformResolverPlugin } = await import('./package-platform-aliases.js');
		server = await createServer({
			root: fixture.root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { exclude: ['platform-plugin'], include: [], holdUntilCrawlEnd: false },
			plugins: [packagePlatformResolverPlugin({ tsConfig: null, platform: 'ios' }), NativeScriptPlugin({ platform: 'ios' })],
		});
		const env = server.environments.client;
		await env.depsOptimizer!.init();

		const [bare] = await importUrls((await env.transformRequest('/src/main.ts'))!.code);
		expect(bare.split('?', 1)[0]).toBe('/node_modules/platform-plugin/index.ios.js');
		const [relative] = await importUrls((await env.transformRequest(bare))!.code);
		expect(relative).toBe(bare);
		expect(await buildImportMap(server, ['platform-plugin'])).toEqual({ 'platform-plugin': bare });
	});
});

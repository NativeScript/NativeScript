import fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it } from 'vitest';
import { nativescriptDevServer } from '../../helpers/dev-server-options.js';
import { getServedModules } from './served-modules.js';
import { nsWarmupAfterLaunchPlugin } from './warmup-after-launch.js';

const QUIET_MS = 60;
const FILES = {
	'main.js': "export const open = () => import('./lazy/route.js');\n",
	'slow.js': 'export const slow = 1;\n',
	'lazy/route.js': "import { child } from './child.js';\nexport const route = [child, () => import('./nested.js')];\n",
	'lazy/child.js': "import { deep } from './my deep.js';\nexport const child = deep;\n",
	'lazy/my deep.js': "export const deep = 'd';\n",
	'lazy/nested.js': 'export const nested = 1;\n',
	'other.js': 'export const other = 1;\n',
	'data.js': "import data from './data.json';\nexport const d = data;\n",
	'data.json': '{ "a": 1 }\n',
};

describe('nsWarmupAfterLaunchPlugin', () => {
	let root: string;
	let server: ViteDevServer;
	let transformed: string[];
	let launch: () => void;
	let releaseSlow: () => void;

	async function start(warmupAfterLaunch?: string[]) {
		root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-warmup-')));
		fs.mkdirSync(path.join(root, 'lazy'));
		for (const [name, content] of Object.entries(FILES)) fs.writeFileSync(path.join(root, name), content);
		transformed = [];
		const slow = new Promise<void>((resolve) => (releaseSlow = resolve));
		const spy: Plugin = {
			name: 'spec-spy',
			configureServer(s) {
				(s.ws as any).on = (event: string, listener: () => void) => {
					if (event === 'vite:client:connect') launch = listener;
				};
			},
			async transform(_code, id) {
				if (id.endsWith('slow.js')) await slow;
				transformed.push(path.relative(root, id));
			},
		};
		launch = () => {};
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			optimizeDeps: { noDiscovery: true, include: [] },
			server: { port: 0, host: '127.0.0.1', ws: false, watch: null },
			plugins: [spy, nativescriptDevServer({ warmupAfterLaunch }), nsWarmupAfterLaunchPlugin({ quietMs: QUIET_MS })],
		});
		await server.listen();
	}

	const request = (url: string) => fetch(`http://127.0.0.1:${(server.httpServer!.address() as AddressInfo).port}${url}`).then((res) => res.text());
	const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

	afterEach(async () => {
		releaseSlow();
		await server?.close();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('compiles the listed files and their static imports after the launch, in order', async () => {
		await start(['lazy/route.js', 'other.js']);
		await request('/main.js');
		await wait(QUIET_MS * 2);
		expect(transformed).toEqual(['main.js']);
		launch();
		await expect.poll(() => transformed).toEqual(['main.js', 'lazy/route.js', 'lazy/child.js', 'lazy/my deep.js', 'other.js']);
		// Compiled, but not loaded by the device.
		expect(getServedModules(server).isServed('/lazy/route.js')).toBe(false);
	});

	it('waits while the device has a request in flight, and for the quiet period after it', async () => {
		await start(['other.js']);
		launch();
		const pending = request('/slow.js');
		await wait(QUIET_MS * 4);
		expect(transformed).toEqual([]);
		releaseSlow();
		await pending;
		expect(transformed).toEqual(['slow.js']);
		await expect.poll(() => transformed).toEqual(['slow.js', 'other.js']);
	});

	it('goes on after a file that does not compile, and compiles again only what changed by the next launch', async () => {
		await start(['missing.js', 'lazy/route.js']);
		launch();
		await expect.poll(() => transformed).toHaveLength(3);
		await wait(QUIET_MS);
		const { moduleGraph } = server.environments.client;
		moduleGraph.invalidateAll();
		transformed.length = 0;
		await request('/lazy/child.js');
		launch();
		await expect.poll(() => transformed).toContain('lazy/route.js');
		await wait(QUIET_MS);
		expect(transformed.filter((file) => file === 'lazy/child.js')).toHaveLength(1);
	});

	it('compiles an import Vite marks with ?import under the URL the device requests', async () => {
		await start(['data.js']);
		launch();
		await expect.poll(() => transformed).toContain('data.json');
		await wait(QUIET_MS);
		expect(transformed).toEqual(['data.js', 'data.json']);
		await request('/data.js');
		await request('/data.json?import');
		expect(transformed).toEqual(['data.js', 'data.json']);
	});

	it('does nothing by default', async () => {
		await start();
		launch();
		await wait(QUIET_MS * 3);
		expect(transformed).toEqual([]);
	});
});

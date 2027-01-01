import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it, vi, type Mock } from 'vitest';

vi.mock('./app-restart.js', () => ({ requestAppRestart: vi.fn() }));

import { registerFrameworkFlavor } from '../framework-flavors.js';
import { NS_UPDATE_RERUN_EVENT } from '../shared/protocol.js';
import { requestAppRestart } from './app-restart.js';
import { nsEntryBoundaryPlugin } from './entry-boundary.js';
import { registerDevServerUpdateObserver, type DevServerUpdateObserver } from './extension.js';
import { nsRerunPlugin } from './update-gate.js';

const VIEW = "import { util } from './util.js';\nexport const view = [util];\nif (import.meta.hot) import.meta.hot.accept();\n";

describe('the update gate’s observer on a real Vite server', () => {
	let root: string;
	let server: ViteDevServer;
	let sent: any[];
	let observer: { [K in keyof DevServerUpdateObserver]: Mock<DevServerUpdateObserver[K]> };

	async function start(options: { observe?: boolean; afterSfc?: (file: string) => Promise<void> | undefined } = {}) {
		const files: Record<string, string> = {
			'package.json': JSON.stringify({ main: 'main.js' }),
			'fw.js': 'export function dispose() {}\nexport function settled() {}\n',
			'main.js': "import { one } from './one.js';\nimport { view } from './view.js';\nexport const app = [one, view];\n",
			'view.js': VIEW,
			'util.js': "export const util = 'u1';\n",
			'one.js': "import { child1 } from './child1.js';\nexport const one = [child1];\n",
			'child1.js': "import { child2 } from './child2.js';\nexport const child1 = ['a', child2];\n",
			'child2.js': "export const child2 = 'b';\n",
		};
		root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-update-gate-observer-')));
		for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(root, name), content);
		const flavor = 'update-gate-observer-spec';
		registerFrameworkFlavor({
			flavor,
			server: {
				flavor,
				entryBoundary: { module: './fw.js', dispose: 'dispose', settled: 'settled' },
				verifyTransform: ({ code }) => (code.includes('UNCOMPILABLE') ? Object.assign(new Error('could not compile'), { plugin: 'spec-verifier' }) : undefined),
			},
		});
		sent = [];
		const capture: Plugin = {
			name: 'capture-sends',
			configureServer(s) {
				Object.defineProperty(s.ws, 'clients', { value: new Set([{}]), configurable: true });
				const original = s.ws.send.bind(s.ws) as (...args: any[]) => void;
				(s.ws as any).send = (...args: any[]) => {
					sent.push(typeof args[0] === 'string' ? { type: 'custom', event: args[0], data: args[1] } : args[0]);
					return original(...args);
				};
			},
		};
		// plugin-vue's script parse error: the file only in its message.
		const sfc: Plugin = {
			name: 'spec-sfc',
			async handleHotUpdate(ctx) {
				const code = await ctx.read();
				if (!code.includes('HOOK_THROWS')) return;
				const error = Object.assign(new Error(`[vue/compiler-sfc] Unexpected token (1:10)\n\n${ctx.file}\n1  |  const x = ;\n   |            ^`), { loc: { line: 1, column: 10, index: 10 } });
				if (code.includes('HOOK_THROWS_WITH_ID')) Object.assign(error, { id: `${ctx.file}?vue&type=script&setup=true&lang.ts` });
				throw error;
			},
		};
		const afterSfc: Plugin = {
			name: 'spec-after-sfc',
			handleHotUpdate: (ctx) => options.afterSfc?.(ctx.file),
		};
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			optimizeDeps: { noDiscovery: true, include: [] },
			server: { middlewareMode: true, ws: false, watch: null },
			plugins: [capture, sfc, afterSfc, nsRerunPlugin({ flavor }), nsEntryBoundaryPlugin({ flavor })!],
		});
		observer = { updateAnnounced: vi.fn(), updateRejected: vi.fn(), restartRequested: vi.fn() };
		if (options.observe !== false) registerDevServerUpdateObserver(server, observer);
		for (const name of Object.keys(files).filter((n) => n.endsWith('.js') && n !== 'fw.js')) {
			await server.environments.client.transformRequest(`/${name}`);
		}
	}

	async function edit(name: string, content: string) {
		sent.length = 0;
		write(name, content);
		await expect.poll(() => sent.some((p) => p?.type === 'update' || p?.type === 'error'), { timeout: 5000 }).toBe(true);
		await new Promise((r) => setTimeout(r, 50));
		return sent.map((p) => (p.type === 'custom' ? p.event : p.type));
	}

	function write(name: string, content: string) {
		const file = path.join(root, name);
		fs.writeFileSync(file, content);
		server.watcher.emit('change', file);
	}

	const viteError = (err: Record<string, unknown>) => ({ type: 'error', err: { message: 'boom', stack: '', ...err } });
	const sendError = async (payload: unknown) => {
		sent.length = 0;
		(server.ws as any).send(payload);
		await expect.poll(() => sent.length).toBe(1);
		await new Promise((r) => setTimeout(r, 50));
	};

	// Pauses the hooks of each save of `name` until `resume` gets its index.
	const holdHooksOf = (name: string) => {
		const paused: (() => void)[] = [];
		const afterSfc = (file: string) => (file.endsWith(`/${name}`) ? new Promise<void>((resolve) => paused.push(resolve)) : undefined);
		return { afterSfc, reached: (count: number) => expect.poll(() => paused.length, { timeout: 5000 }).toBe(count), resume: (index: number) => paused[index]() };
	};

	afterEach(async () => {
		await server?.close();
		fs.rmSync(root, { recursive: true, force: true });
		vi.mocked(requestAppRestart).mockClear();
	});

	it('hears of an update as its announcement went out', async () => {
		await start();
		expect(await edit('child1.js', "import { child2 } from './child2.js';\nexport const child1 = ['v2', child2];\n")).toEqual([NS_UPDATE_RERUN_EVENT, 'update']);
		expect(observer.updateAnnounced.mock.calls).toEqual([[sent[0].data]]);
		expect(observer.updateRejected).not.toHaveBeenCalled();
	});

	it('hears of the entry reboot that follows a rejected update', async () => {
		await start();
		expect(await edit('view.js', VIEW.replace('[util]', "[util, 'UNCOMPILABLE']"))).toEqual(['error']);
		expect(observer.updateRejected.mock.calls).toEqual([[sent[0].err, ['/view.js']]]);
		expect(await edit('view.js', VIEW)).toEqual([NS_UPDATE_RERUN_EVENT, 'update']);
		expect(sent[1].updates).toEqual([expect.objectContaining({ path: '/main.js', acceptedPath: '/main.js' })]);
		expect(observer.updateAnnounced.mock.calls).toEqual([[sent[0].data]]);
	});

	it('rejects a save whose hot-update hook threw, after Vite’s error payload went out, once', async () => {
		await start();
		const sentBefore: string[][] = [];
		observer.updateRejected.mockImplementation(() => void sentBefore.push(sent.map((p) => p.type)));
		expect(await edit('child1.js', "export const child1 = 'HOOK_THROWS';\n")).toEqual(['error']);
		expect(sent[0].err).toEqual(expect.objectContaining({ plugin: 'spec-sfc', loc: { line: 1, column: 10, index: 10 } }));
		expect(sent[0].err.id).toBeUndefined();
		expect(observer.updateRejected.mock.calls).toEqual([[sent[0].err, ['/child1.js']]]);
		expect(sentBefore).toEqual([['error']]);

		await sendError(sent[0]);
		expect(observer.updateRejected).toHaveBeenCalledOnce();
		expect(observer.updateAnnounced).not.toHaveBeenCalled();
	});

	it('matches the file an error payload names, query and all, to the save whose hook threw', async () => {
		await start();
		expect(await edit('child1.js', "export const child1 = 'HOOK_THROWS_WITH_ID';\n")).toEqual(['error']);
		expect(sent[0].err.id).toBe(`${path.join(root, 'child1.js')}?vue&type=script&setup=true&lang.ts`);
		expect(observer.updateRejected.mock.calls).toEqual([[sent[0].err, ['/child1.js']]]);
	});

	it('leaves an error payload alone while the hooks of a save are still running', async () => {
		const hooks = holdHooksOf('child2.js');
		await start({ afterSfc: hooks.afterSfc });
		write('child2.js', "export const child2 = 'c';\n");
		await hooks.reached(1);
		await sendError(viteError({ id: path.join(root, 'child2.js') }));
		await sendError(viteError({}));
		expect(observer.updateRejected).not.toHaveBeenCalled();
		hooks.resume(0);
		await expect.poll(() => observer.updateAnnounced.mock.calls.length, { timeout: 5000 }).toBe(1);
	});

	it('leaves an error payload unrelated to a recent save alone', async () => {
		await start();
		await sendError(viteError({}));
		await sendError(viteError({ id: path.join(root, 'child2.js'), loc: { file: path.join(root, 'child2.js'), line: 1, column: 0 } }));
		expect(observer.updateRejected).not.toHaveBeenCalled();
	});

	it('leaves a request-time transform error alone once the save’s update went out', async () => {
		await start();
		expect(await edit('child1.js', "import { child2 } from './child2.js';\nexport const child1 = ['v2', child2];\n")).toEqual([NS_UPDATE_RERUN_EVENT, 'update']);
		const file = path.join(root, 'child1.js');
		await sendError(viteError({ id: file, plugin: 'vite:import-analysis', loc: { file, line: 2, column: 20 } }));
		await sendError(viteError({}));
		expect(observer.updateRejected).not.toHaveBeenCalled();
	});

	it('reports an update the gate withheld once, through its own rejection', async () => {
		await start();
		expect(await edit('child1.js', "import { gone } from './gone.js';\nexport const child1 = [gone];\n")).toEqual(['error']);
		expect(observer.updateRejected.mock.calls).toEqual([[sent[0].err, ['/child1.js']]]);
		await sendError(viteError({ id: path.join(root, 'child1.js') }));
		expect(observer.updateRejected).toHaveBeenCalledOnce();
	});

	it('sends the same payloads for a save whose hook threw whether or not an observer is registered', async () => {
		const run = async (observe: boolean) => {
			await start({ observe });
			const kinds = [await edit('child1.js', "export const child1 = 'HOOK_THROWS';\n"), await edit('child1.js', "import { child2 } from './child2.js';\nexport const child1 = ['v2', child2];\n")];
			await server.close();
			fs.rmSync(root, { recursive: true, force: true });
			return kinds;
		};
		const plain = await run(false);
		expect(observer.updateRejected).not.toHaveBeenCalled();
		expect(plain).toEqual([['error'], [NS_UPDATE_RERUN_EVENT, 'update']]);
		expect(await run(true)).toEqual(plain);
		expect(observer.updateRejected).toHaveBeenCalledOnce();
	});
});

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OFFLINE_SNAPSHOT_DIR } from '../../runtime/dev-boot-loader.js';
import { registerFrameworkFlavor } from '../framework-flavors.js';
import { NS_RESTART_REQUIRED_EVENT } from '../shared/protocol.js';
import { closeAppFiles, startAppFiles, type AppFiles } from './app-files.js';
import { nsEntryBoundaryPlugin } from './entry-boundary.js';
import { nsRerunPlugin } from './update-gate.js';

const FILES = {
	'package.json': JSON.stringify({ main: 'main.js' }),
	'fw.js': 'export function dispose() {}\nexport function settled() {}\n',
	'main.js': "import './app.css';\nimport { view } from './view.js';\nimport { plain } from './plain.js';\nexport const app = [view, plain];\nexport const open = () => import('./route.js');\n",
	// Like an SFC: accepts itself, so an edit of its util stops at it.
	'view.js': "import { util } from './util.js';\nexport const view = [util];\nif (import.meta.hot) import.meta.hot.accept();\n",
	'util.js': "export const util = 'u1';\n",
	'plain.js': "export const plain = 'p1';\n",
	'route.js': "export const route = 'r1';\nexport const logo = new URL('./logo.png', import.meta.url).href;\n",
	'logo.png': 'png 1',
	'app.css': '.a { color: red; }\n',
};

const viteClient: Plugin = {
	name: 'spec-vite-client',
	enforce: 'pre',
	load: (id) => (/vite\/dist\/client\/client\.mjs$/.test(id) ? 'export const createHotContext = () => ({});\nexport const updateStyle = () => {};\nexport const removeStyle = () => {};\nexport const registerEntryBoundary = () => {};\n' : undefined),
};

describe('bootFromFiles on a real Vite server', () => {
	let root: string;
	let server: ViteDevServer;
	let files: AppFiles;
	/** What the devices and the CLI are told. */
	let events: any[];
	let connect: Array<(data: unknown, client: unknown) => void>;
	const send = process.send;

	const settle = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
	const kinds = () => events.map((event) => event.type ?? event.buildType);
	const notices = () => events.filter((event) => event.type === NS_RESTART_REQUIRED_EVENT).map((event) => event.data);
	const toCli = () => events.filter((event) => event.type === 'nativescript:sync-files' || event.buildType);
	const written = () => {
		const dir = path.join(root, 'dist', OFFLINE_SNAPSHOT_DIR);
		return fs
			.readdirSync(dir)
			.map((name) => fs.readFileSync(path.join(dir, name), 'utf8'))
			.join('\n');
	};

	async function start(options: { gated?: 'with-update' | 'alone'; verifyTransform?: (module: { url: string; code: string }) => Promise<Error | undefined> } = {}) {
		root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-boot-from-files-')));
		for (const [name, content] of Object.entries(FILES)) fs.writeFileSync(path.join(root, name), content);
		const flavor = 'boot-from-files-spec';
		registerFrameworkFlavor({ flavor, server: { flavor, entryBoundary: { module: './fw.js', dispose: 'dispose', settled: 'settled' }, gatedEvents: ['spec:in-place'] } });
		events = [];
		connect = [];
		// The test runner may talk to this process over the same channel.
		process.send = ((message: any, ...rest: any[]) => (message?.type === 'nativescript:sync-files' || message?.buildType ? !!events.push(message) : (send as any)?.call(process, message, ...rest))) as typeof process.send;
		const capture: Plugin = {
			name: 'capture-sends',
			configureServer(s) {
				(s.ws as any).send = (payload: any, data?: unknown) => events.push(typeof payload === 'string' ? { type: payload, data } : payload);
				(s.ws as any).on = (event: string, listener: any) => event === 'vite:client:connect' && connect.push(listener);
			},
		};
		const inPlace: Plugin = {
			name: 'spec-in-place',
			hotUpdate(ctx) {
				if (!options.gated || this.environment.name !== 'client') return;
				ctx.server.ws.send('spec:in-place', { file: ctx.file });
				if (options.gated === 'alone') return [];
			},
		};
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			optimizeDeps: { noDiscovery: true, include: [] },
			server: { middlewareMode: true, ws: false, watch: null },
			plugins: [viteClient, capture, inPlace, nsRerunPlugin({ flavor }), nsEntryBoundaryPlugin({ flavor })],
		});
		files = startAppFiles(server, { outDir: path.join(root, 'dist'), roots: () => ({ 'main.mjs': '/main.js' }), strategy: options.verifyTransform && ({ verifyTransform: options.verifyTransform } as any), launched: false }, Promise.resolve());
		await expect.poll(() => files.current() ?? files.failure(), { timeout: 4000 }).toBeTruthy();
		expect(files.failure()).toBeUndefined();
		files.launched();
		events.length = 0;
	}

	async function save(name: string, content: string) {
		events.length = 0;
		const file = path.join(root, name);
		const event = fs.existsSync(file) ? 'change' : 'add';
		fs.writeFileSync(file, content);
		server.watcher.emit(event, file);
		await expect.poll(() => events.length, { timeout: 5000 }).toBeGreaterThan(0);
		await settle();
	}

	function expectRestart() {
		expect(toCli()).toEqual([expect.objectContaining({ type: 'nativescript:sync-files' }), expect.objectContaining({ buildType: 'incremental' })]);
		expect(notices()).toHaveLength(1);
		expect(events).toHaveLength(3);
	}

	afterEach(async () => {
		closeAppFiles();
		await server?.close();
		process.send = send;
		fs.rmSync(root, { recursive: true, force: true });
	});

	it.each([
		['a module accepted in place', 'util.js', "export const util = 'edited';\n"],
		['a module only the entry accepts', 'plain.js', "export const plain = 'edited';\n"],
		['a lazy route no device opened', 'route.js', "export const route = 'edited';\n"],
		['a stylesheet', 'app.css', '.edited { color: blue; }\n'],
	])('writes, syncs and restarts once for an edit of %s, and sends the device no update', async (_what, name, content) => {
		await start();
		expect(written()).not.toContain('edited');
		await save(name, content);
		expectRestart();
		expect(notices()).toEqual([{ reason: `${name} changed` }]);
		expect(toCli()[0].files).toHaveLength(1);
		expect(written()).toContain('edited');
	});

	it('also for a file copied as it is, which is no module', async () => {
		await start();
		await save('logo.png', 'png edited');
		expectRestart();
		expect(written()).toContain('png edited');
	});

	it.each(['with-update', 'alone'] as const)('restarts once for an in-place event sent %s', async (gated) => {
		await start({ gated });
		await save('util.js', "export const util = 'edited';\n");
		expectRestart();
	});

	it('shows an edit that does not compile and writes nothing, also to a device that connects later, until the missing file appears', async () => {
		await start();
		const before = written();
		await save('route.js', "export { gone as route } from './gone.js';\n");
		expect(kinds()).toEqual(['error']);
		expect(events[0].err.message).toContain('gone.js');
		expect(written()).toBe(before);
		const client = { send: vi.fn() };
		for (const listener of connect) listener(undefined, client);
		expect(client.send.mock.calls).toEqual([[events[0]]]);

		await save('gone.js', "export const gone = 'edited';\n");
		expectRestart();
		expect(written()).toContain('edited');
	});

	it('does not restart for an edit the framework says does not compile', async () => {
		await start({ verifyTransform: async ({ url, code }) => (url === '/util.js' && code.includes('broken') ? new Error('template error') : undefined) });
		await save('util.js', "export const util = 'broken';\n");
		expect(kinds()).toEqual(['error']);
		expect(events[0].err.message).toBe('template error');
		expect(written()).not.toContain('broken');
	});

	it('restarts for a full reload that changed the app, and passes on what applies no edit', async () => {
		await start();
		server.ws.send('spec:other', {});
		await settle();
		expect(kinds()).toEqual(['spec:other']);
		events.length = 0;
		fs.writeFileSync(path.join(root, 'plain.js'), "export const plain = 'edited';\n");
		server.environments.client.moduleGraph.invalidateAll();
		server.ws.send({ type: 'full-reload', path: '*' });
		await expect.poll(toCli, { timeout: 5000 }).toHaveLength(2);
		await settle();
		expectRestart();
	});
});

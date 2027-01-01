import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, createLogger, mergeConfig, type Plugin, type Rolldown, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: () => ({ ios: true }),
	resolvePlatform: () => 'ios',
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-share-workers-')));
const core = 'node_modules/@nativescript/core';
const logs = (name: string) => `log.push('${name}');\n`;
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	[`${core}/package.json`]: '{"name":"@nativescript/core","version":"9.0.0"}',
	[`${core}/xhr/index.js`]: 'export {};\n',
	[`${core}/globals/index.js`]: logs('globals'),
	[`${core}/bundle-entry-points.js`]: logs('bundle-entry-points'),
	[`${core}/ui/styling/style-scope.js`]: 'export function addTaggedAdditionalCSS() {}\n',
	'src/polyfills.ts': logs('polyfills'),
	'src/shared.ts': `import './shared-dep';\n${logs('shared')}export const shared = 'shared-value';\n`,
	'src/shared-dep.ts': logs('shared-dep'),
	'src/app-only.ts': `import './shared-dep';\n${logs('app-only')}export const appOnly = 'app-only-value';\n`,
	// Entered from `a` by one worker and from `b` by another.
	'src/cycle-a.ts': `import { b } from './cycle-b';\n${logs('cycle-a')}export class A { b = () => b; }\n`,
	'src/cycle-b.ts': `import { A } from './cycle-a';\n${logs('cycle-b')}export const b = () => new A();\n`,
	// The lazy chunk and one worker share `lazy-shared`, which the other worker loads only lazily.
	'src/lazy-shared.ts': `import './shared-dep';\n${logs('lazy-shared')}export const lazyShared = 1;\n`,
	'src/lazy.ts': `import { lazyShared } from './lazy-shared';\nimport './lazy.css';\n${logs('lazy')}export const lazy = lazyShared;\n`,
	'src/lazy.css': '.lazy { color: blue; }\n',
	'src/workers/one.worker.ts': `import { shared } from '../shared';\nimport { A } from '../cycle-a';\n${logs('one')}log.push(shared, typeof new A().b());\nimport('../lazy').then((m) => log.push('loaded ' + m.lazy));\n`,
	'src/workers/two.worker.ts': `import { b } from '../cycle-b';\nimport '../lazy-shared';\n${logs('two')}log.push(typeof b());\n(globalThis as any).start = () => new Worker(new URL('./three.worker.ts', import.meta.url));\n`,
	'src/workers/three.worker.ts': `import { shared } from '../shared';\n${logs('three')}log.push(shared);\n(globalThis as any).start = () => new Worker(new URL('./two.worker.ts', import.meta.url));\n`,
	'src/workers/query.worker.ts': `import { shared } from '../shared';\n${logs('query')}log.push(shared);\n`,
	'src/workers/inline.worker.ts': `import { shared } from '../shared';\n${logs('inline')}log.push(shared);\n`,
	'src/view.sfc': "<script>\nexport const spawn = () => new Worker(new URL('./workers/two.worker.ts', import.meta.url));\n</script>\n",
	'src/main.ts': `import { shared } from './shared';
import { appOnly } from './app-only';
import { spawn } from './view.sfc';
import QueryWorker from './workers/query.worker?worker';
import queryUrl from './workers/query.worker?worker&url';
import InlineWorker from './workers/inline.worker?worker&inline';
${logs('main')}log.push(shared, appOnly);
(globalThis as any).start = () => [
	new Worker(new URL('./workers/one.worker.ts', import.meta.url), { name: 'one', type: 'module' }),
	new Worker(new URL('workers/one.worker.ts', import.meta.url)),
	new Worker(new URL('~/workers/three.worker.ts', import.meta.url)),
	new Worker(new URL('./workers/query.worker.ts?v=1', import.meta.url)),
	spawn(),
	new QueryWorker({ name: 'query' }),
	new Worker(queryUrl),
	typeof InlineWorker,
];
import('./lazy').then((m) => log.push('loaded ' + m.lazy));
`,
};
function writeFiles(contents: Record<string, string>) {
	for (const [name, content] of Object.entries(contents)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}
}

// Stands in for a framework's compiler, which the app or flavor adds after the base config's plugins.
const sfcPlugin: Plugin = {
	name: 'sfc',
	transform: (code, id) => (id.endsWith('.sfc') ? { code: code.replace(/<\/?script>/g, ''), moduleType: 'js' } : null),
};

type Output = (Rolldown.OutputChunk | Rolldown.OutputAsset)[];
let builds = 0;

async function createConfig({ share, user = {} }: { share?: boolean; user?: UserConfig } = {}) {
	const { baseConfig } = await import('./base.js');
	const warnings: string[] = [];
	const customLogger = { ...createLogger('silent'), warn: (message: string) => warnings.push(message) };
	const outDir = path.join(root, `dist-${builds++}`);
	const config = mergeConfig(mergeConfig(baseConfig({ mode: 'production', flavor: 'vue', dependencyConfigs: false, shareWorkerChunks: share }), { root, mode: 'production', configFile: false, plugins: [sfcPlugin], build: { outDir, minify: false } }), user);
	return { config: { ...config, customLogger } as UserConfig, warnings, outDir };
}

async function buildApp(options?: Parameters<typeof createConfig>[0]) {
	const { config, warnings, outDir } = await createConfig(options);
	const { output } = (await build(config)) as Rolldown.RolldownOutput;
	return { output: output as Output, warnings, outDir };
}

/** Vite can't give workers that start each other a bundle of their own. */
async function buildWithoutWorkerCycle(options?: Parameters<typeof createConfig>[0]) {
	writeFiles({ 'src/workers/three.worker.ts': files['src/workers/query.worker.ts'] });
	return buildApp(options).finally(() => writeFiles(files));
}

const chunksOf = (output: Output) => output.filter((file): file is Rolldown.OutputChunk => file.type === 'chunk');
const fileOf = (output: Output, name: string) => output.find((file) => file.fileName.startsWith(`${name}-`) && file.fileName.endsWith('.mjs'))!;

/** The app's modules in the chunks `entry` loads, statically and lazily. */
function loadedModules(output: Output, entry: string): string[] {
	const chunks = new Map(chunksOf(output).map((chunk) => [chunk.fileName, chunk]));
	const loaded = new Set<string>();
	const load = (fileName: string) => {
		const chunk = chunks.get(fileName);
		if (!chunk || loaded.has(fileName)) return;
		loaded.add(fileName);
		[...chunk.imports, ...chunk.dynamicImports].forEach(load);
	};
	load(entry);
	return [...loaded]
		.flatMap((fileName) => chunks.get(fileName)!.moduleIds)
		.filter((id) => id.startsWith(path.join(root, 'src')))
		.map((id) => path.basename(id, '.ts'))
		.sort();
}

/** Runs an output file like the runtime does an entry: what its modules log, and the workers `start()` creates. */
function run(outDir: string, fileName: string): { log: string[]; workers: string[] } {
	const script = `
		globalThis.log = [];
		const workers = [];
		globalThis.Worker = class { constructor(url) { workers.push(new URL(url).pathname.split('/').pop()); } };
		await import(${JSON.stringify(pathToFileURL(path.join(outDir, fileName)).href)});
		await new Promise((resolve) => setTimeout(resolve, 20));
		globalThis.start?.();
		console.log(JSON.stringify({ log, workers }));`;
	return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' }));
}

const BOOT_LOG = ['globals', 'bundle-entry-points', 'polyfills', 'shared-dep', 'shared', 'app-only', 'main', 'shared-value', 'app-only-value', 'lazy-shared', 'lazy', 'loaded 1'];

beforeAll(() => {
	writeFiles(files);
	vi.spyOn(process, 'cwd').mockReturnValue(root);
});

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

describe('shareWorkerChunks', () => {
	let output: Output;
	let outDir: string;

	beforeAll(async () => {
		({ output, outDir } = await buildApp({ share: true }));
	});

	it('is off by default: each worker is a bundle of its own', async () => {
		const separate = await buildWithoutWorkerCycle();
		for (const name of ['one.worker', 'two.worker', 'query.worker']) expect(fileOf(separate.output, name).type, name).toBe('asset');
		expect(String((fileOf(separate.output, 'one.worker') as Rolldown.OutputAsset).source)).toContain('shared-value');
	});

	it('emits each worker as a chunk and ships what they share once', () => {
		for (const name of ['one.worker', 'two.worker', 'three.worker', 'query.worker']) {
			expect(fileOf(output, name), name).toMatchObject({ type: 'chunk', isEntry: true });
			expect(fileOf(output, name).fileName).toMatch(new RegExp(`^${name}-[\\w-]+\\.mjs$`));
		}
		const ids = chunksOf(output).flatMap((chunk) => chunk.moduleIds.filter((id) => id.startsWith(root)));
		expect(ids).toHaveLength(new Set(ids).size);
		expect(output.filter((file) => file.fileName === 'bundle.mjs')).toHaveLength(1);
	});

	it('loads only modules a worker imports itself, lazily included', () => {
		const load = (name: string) => loadedModules(output, fileOf(output, name).fileName);
		expect(load('one.worker')).toEqual(['cycle-a', 'cycle-b', 'lazy', 'lazy-shared', 'lazy.css', 'one.worker', 'shared', 'shared-dep']);
		expect(load('two.worker')).toEqual(['cycle-a', 'cycle-b', 'lazy-shared', 'shared-dep', 'two.worker']);
		expect(load('three.worker')).toEqual(['shared', 'shared-dep', 'three.worker']);
		expect(load('query.worker')).toEqual(['query.worker', 'shared', 'shared-dep']);
	});

	it('evaluates modules in import order, in the app and in each worker', () => {
		const log = (name: string) => run(outDir, fileOf(output, name).fileName).log;
		expect(run(outDir, 'bundle.mjs').log).toEqual(BOOT_LOG);
		expect(log('one.worker')).toEqual(['shared-dep', 'shared', 'cycle-b', 'cycle-a', 'one', 'shared-value', 'function', 'lazy-shared', 'lazy', 'loaded 1']);
		expect(log('two.worker')).toEqual(['cycle-a', 'cycle-b', 'shared-dep', 'lazy-shared', 'two', 'object']);
	});

	it('points every form at the emitted files, and leaves the ones it does not cover to Vite', () => {
		const [one, two, three, query] = ['one.worker', 'two.worker', 'three.worker', 'query.worker'].map((name) => fileOf(output, name).fileName);
		const { workers } = run(outDir, 'bundle.mjs');
		expect(workers).toEqual([one, one, three, expect.stringMatching(/^query\.worker-[\w-]+\.mjs$/), two, query, query]);
		// `?v=1` got a bundle of its own, `?worker&inline` is in the app's.
		expect(output.find((file) => file.fileName === workers[3])).toMatchObject({ type: 'asset' });
		expect(run(outDir, two).workers).toEqual([three]);
		expect(run(outDir, three).workers).toEqual([two]);
	});

	it('keeps the browser preload helper out of lazy imports', () => {
		for (const chunk of chunksOf(output)) expect(chunk.code, chunk.fileName).not.toMatch(/document\.(?:querySelector|head)|window\.dispatchEvent/);
	});

	it('runs the same when minified, with source maps', async () => {
		const minified = await buildApp({ share: true, user: { build: { minify: true, sourcemap: true } } });
		expect(run(minified.outDir, 'bundle.mjs').log).toEqual(BOOT_LOG);
		const worker = fileOf(minified.output, 'one.worker') as Rolldown.OutputChunk;
		expect(run(minified.outDir, worker.fileName).log).toEqual(run(outDir, fileOf(output, 'one.worker').fileName).log);
		expect(worker.map!.sources).toEqual([expect.stringMatching(/src\/workers\/one\.worker\.ts$/)]);
	});
});

describe('shareWorkerChunks and a worker module the app imports too', () => {
	afterAll(() => writeFiles(files));

	// Rolldown would merge `queue`, which the worker's lazy chunk imports, into the app's entry.
	it('keeps the app out of the worker', async () => {
		writeFiles({
			'src/workers/one.worker.ts': "import('../task');\nlog.push('one');\n",
			'src/task.ts': "import './queue';\nlog.push('task');\n",
			'src/queue.ts': "import './workers/one.worker';\nlog.push('queue');\n",
			'src/main.ts': "import './queue';\nlog.push('main');\n(globalThis as any).start = () => new Worker(new URL('./workers/one.worker.ts', import.meta.url));\n",
		});
		const { output, outDir } = await buildApp({ share: true });
		const [worker] = run(outDir, 'bundle.mjs').workers;
		expect(loadedModules(output, worker)).toEqual(['one.worker', 'queue', 'task']);
		expect(run(outDir, worker).log).toEqual(['one', 'queue', 'task']);
	});
});

describe('shareWorkerChunks and other options', () => {
	it('names the worker options that stop applying, once', async () => {
		const { warnings } = await buildApp({ share: true, user: { worker: { plugins: () => [], rolldownOptions: { external: ['x'], output: { minify: true } } } } });
		expect(warnings.filter((warning) => warning.includes('shareWorkerChunks'))).toEqual([expect.stringContaining('`worker.plugins`, `worker.rolldownOptions.external`, `worker.rolldownOptions.output.minify`')]);
	});

	it('does not warn about the options of the config itself', async () => {
		const { warnings } = await buildApp({ share: true });
		expect(warnings.filter((warning) => warning.includes('shareWorkerChunks'))).toEqual([]);
	});

	const groups = (group: object) => ({ codeSplitting: { groups: [{ name: 'common', test: /src/, ...group }] } });
	it.each([
		['code splitting is off', { codeSplitting: false }, false],
		['manualChunks is set', { manualChunks: () => 'common' }, false],
		['a chunk group mixes entries', groups({}), false],
		['chunk groups keep entries apart', groups({ entriesAware: true }), true],
	])('shares only when workers stay free of app code: %s', async (_name, rolldownOutput: any, shares: boolean) => {
		const built = await buildWithoutWorkerCycle({ share: true, user: { build: { rolldownOptions: { output: rolldownOutput } } } });
		const worker = fileOf(built.output, 'query.worker');
		expect(worker.type).toBe(shares ? 'chunk' : 'asset');
		if (shares) expect(loadedModules(built.output, worker.fileName)).toEqual(['query.worker', 'shared', 'shared-dep']);
		expect(built.warnings.filter((warning) => warning.includes('shareWorkerChunks is off'))).toHaveLength(shares ? 0 : 1);
	});
});

describe('shareWorkerChunks in a watch build', () => {
	let watcher: Rolldown.RolldownWatcher | undefined;

	afterEach(async () => {
		await watcher?.close();
		writeFiles(files);
	});

	it('rebuilds the worker and what it shares after an edit to either', async () => {
		const { config, outDir } = await createConfig({ share: true, user: { build: { watch: {} } } });
		watcher = (await build(config)) as Rolldown.RolldownWatcher;
		let built = false;
		let failure: unknown;
		watcher.on('event', (event: any) => {
			if (event.code === 'END') built = true;
			if (event.code === 'ERROR') failure = event.error;
		});
		await expect.poll(() => failure ?? built, { timeout: 10_000 }).toBe(true);

		// Checks the output, not the number of builds: one edit can start several.
		const expectOutput = (check: (app: string[], worker: string[]) => void) =>
			vi.waitFor(
				() => {
					expect(failure).toBeUndefined();
					const { workers, log } = run(outDir, 'bundle.mjs');
					check(log, run(outDir, workers[0]).log);
				},
				{ timeout: 10_000, interval: 200 },
			);

		writeFiles({ 'src/shared.ts': files['src/shared.ts'].replace('shared-value', 'shared-edited') });
		await expectOutput((app, worker) => {
			expect(app).toContain('shared-edited');
			expect(worker).toContain('shared-edited');
		});
		writeFiles({ 'src/workers/one.worker.ts': files['src/workers/one.worker.ts'].replace("'one'", "'one-edited'") });
		await expectOutput((_app, worker) => expect(worker).toEqual(expect.arrayContaining(['one-edited', 'shared-edited'])));
	}, 30_000);
});

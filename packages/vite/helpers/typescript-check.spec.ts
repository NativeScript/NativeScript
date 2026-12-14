import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { ConfigEnv, Plugin, UserConfig } from 'vite';
import { getTypeCheckPlugins, resolveTypeCheckMode, typescriptCheckPlugin, type TypeCheckSetting } from './typescript-check.js';

const cliFlags = vi.hoisted(() => ({ current: {} as Record<string, string | boolean> }));
vi.mock('./cli-flags.js', () => ({ getCliFlags: () => cliFlags.current, resolvePlatform: () => 'ios' }));

const FAKE_TSRX_TSC = `
const fs = require('node:fs');
const configPath = process.argv[process.argv.indexOf('-p') + 1];
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
fs.writeFileSync(process.env.NS_TSRX_TEST_OUT, JSON.stringify({ argv: process.argv.slice(2), configPath, config }));
process.exit(Number(process.env.NS_TSRX_TEST_EXIT || 0));
`;

interface RecordedRun {
	argv: string[];
	configPath: string;
	config: { extends: string; files: string[]; tsrx?: { platform: string }; compilerOptions: { moduleSuffixes: string[] } };
}

function createProject(): string {
	const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'ns-vite-tsrx-check-'));
	fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'tsrx-check-app', private: true }));
	fs.writeFileSync(
		path.join(root, 'tsconfig.json'),
		JSON.stringify({
			compilerOptions: { target: 'es2020', module: 'esnext', moduleResolution: 'bundler', strict: true, noEmit: true, noEmitOnError: true, skipLibCheck: true, lib: ['es2020'], types: [] },
			include: ['src/**/*.ts'],
		}),
	);
	fs.mkdirSync(path.join(root, 'src'));
	fs.writeFileSync(path.join(root, 'src', 'main.ts'), "import { Greeting } from './Greeting.tsrx';\nexport const el = Greeting();\n");
	fs.writeFileSync(path.join(root, 'src', 'Greeting.tsrx'), 'export function Greeting() @{ <p>hi</p> }\n');
	fs.writeFileSync(path.join(root, 'src', 'util.ios.ts'), "export const platform = 'ios';\n");
	fs.writeFileSync(path.join(root, 'src', 'util.android.ts'), "export const platform = 'android';\n");
	return root;
}

function installFakeTsrxPlugin(root: string): void {
	const pkgDir = path.join(root, 'node_modules', '@tsrx', 'typescript-plugin');
	fs.mkdirSync(pkgDir, { recursive: true });
	fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify({ name: '@tsrx/typescript-plugin', version: '0.0.0', bin: { 'tsrx-tsc': './tsc.js' } }));
	fs.writeFileSync(path.join(pkgDir, 'tsc.js'), FAKE_TSRX_TSC);
}

async function runCheck(opts: Parameters<typeof typescriptCheckPlugin>[0]): Promise<void> {
	const plugin = typescriptCheckPlugin(opts);
	await (plugin.buildStart as unknown as () => Promise<void>)();
}

function readRun(outFile: string): RecordedRun {
	return JSON.parse(fs.readFileSync(outFile, 'utf8'));
}

function baseNames(run: RecordedRun): string[] {
	return run.config.files.map((file) => path.basename(file));
}

describe('typescriptCheckPlugin with .tsrx imports', () => {
	let cwd: string;
	let root: string;
	let outFile: string;

	beforeEach(() => {
		cwd = process.cwd();
		root = createProject();
		outFile = path.join(root, 'tsrx-tsc-run.json');
		process.env.NS_TSRX_TEST_OUT = outFile;
		process.chdir(root);
	});

	afterEach(() => {
		process.chdir(cwd);
		delete process.env.NS_TSRX_TEST_OUT;
		delete process.env.NS_TSRX_TEST_EXIT;
		cliFlags.current = {};
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('delegates to tsrx-tsc with a platform-filtered config inside the project', async () => {
		installFakeTsrxPlugin(root);

		await runCheck({ platform: 'ios' });

		const run = readRun(outFile);
		expect(run.argv).toEqual(['--pretty', '-p', run.configPath]);
		expect(run.configPath.startsWith(path.join(root, 'node_modules', '.ns-vite') + path.sep)).toBe(true);
		expect(run.config.extends).toBe(path.join(root, 'tsconfig.json'));
		expect(baseNames(run)).toEqual(expect.arrayContaining(['main.ts', 'util.ios.ts']));
		expect(baseNames(run)).not.toContain('util.android.ts');
		expect(run.config.compilerOptions.moduleSuffixes).toEqual(['.ios', '.native', '']);
		expect(run.config.tsrx).toEqual({ platform: 'ios' });
		expect(fs.existsSync(path.dirname(run.configPath))).toBe(false);
	});

	it('adds the project tsconfig module suffix tiers after the platform chain', async () => {
		installFakeTsrxPlugin(root);
		const configPath = path.join(root, 'tsconfig.json');
		const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
		config.compilerOptions.moduleSuffixes = ['.ios', '.android', '.mobile', ''];
		fs.writeFileSync(configPath, JSON.stringify(config));

		await runCheck({ platform: 'ios' });
		expect(readRun(outFile).config.compilerOptions.moduleSuffixes).toEqual(['.ios', '.native', '.mobile', '']);

		await runCheck({ platform: 'android' });
		expect(readRun(outFile).config.compilerOptions.moduleSuffixes).toEqual(['.android', '.native', '.mobile', '']);

		await runCheck({ platform: 'tvos' });
		expect(readRun(outFile).config.compilerOptions.moduleSuffixes).toEqual(['.tvos', '.ios', '.native', '.mobile', '']);
	});

	it('selects the android files and maps visionOS and tvOS onto the ios tsrx platform', async () => {
		installFakeTsrxPlugin(root);

		await runCheck({ platform: 'android' });
		const android = readRun(outFile);
		expect(baseNames(android)).toContain('util.android.ts');
		expect(baseNames(android)).not.toContain('util.ios.ts');
		expect(android.config.tsrx).toEqual({ platform: 'android' });

		await runCheck({ platform: 'visionos' });
		const visionos = readRun(outFile);
		expect(visionos.config.tsrx).toEqual({ platform: 'ios' });
		expect(visionos.config.compilerOptions.moduleSuffixes).toEqual(['.visionos', '.ios', '.native', '']);

		await runCheck({ platform: 'tvos' });
		const tvos = readRun(outFile);
		expect(baseNames(tvos)).toContain('util.ios.ts');
		expect(baseNames(tvos)).not.toContain('util.android.ts');
		expect(tvos.config.tsrx).toEqual({ platform: 'ios' });
		expect(tvos.config.compilerOptions.moduleSuffixes).toEqual(['.tvos', '.ios', '.native', '']);
	});

	it('leaves tsrx.platform to the project when no platform is selected', async () => {
		installFakeTsrxPlugin(root);

		await runCheck({});

		expect(readRun(outFile).config.tsrx).toBeUndefined();
	});

	it('fails the build when tsrx-tsc reports errors and removes its scratch config', async () => {
		installFakeTsrxPlugin(root);
		process.env.NS_TSRX_TEST_EXIT = '2';
		vi.spyOn(console, 'error').mockImplementation(() => {});

		await expect(runCheck({ platform: 'ios' })).rejects.toThrow('tsrx-tsc reported type errors');

		expect(fs.readdirSync(path.join(root, 'node_modules', '.ns-vite'))).toEqual([]);
	});

	it('hints at @tsrx/typescript-plugin when the in-process check cannot resolve .tsrx imports', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		await runCheck({ platform: 'ios', failOnError: false });

		expect(warn.mock.calls.flat().join('\n')).toContain('install @tsrx/typescript-plugin');
		expect(fs.existsSync(outFile)).toBe(false);
		expect(fs.existsSync(path.join(root, 'node_modules', '.ns-vite'))).toBe(false);
	});
});

function createProjectWithTypeError(): string {
	const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'ns-vite-type-check-'));
	fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'type-check-app', private: true }));
	fs.writeFileSync(
		path.join(root, 'tsconfig.json'),
		JSON.stringify({
			compilerOptions: { target: 'es2020', module: 'esnext', moduleResolution: 'bundler', strict: true, noEmit: true, noEmitOnError: true, skipLibCheck: true, lib: ['es2020'], types: [] },
			include: ['src/**/*.ts'],
		}),
	);
	fs.mkdirSync(path.join(root, 'src'));
	fs.writeFileSync(path.join(root, 'src', 'main.ts'), "export const count: number = 'one';\n");
	return root;
}

describe('type check failure policy', () => {
	let cwd: string;
	let root: string;
	let warn: ReturnType<typeof vi.spyOn>;
	let error: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		cwd = process.cwd();
		root = createProjectWithTypeError();
		process.chdir(root);
		warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		error = vi.spyOn(console, 'error').mockImplementation(() => {});
	});

	afterEach(() => {
		process.chdir(cwd);
		delete process.env.NS_VITE_TYPECHECK;
		cliFlags.current = {};
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	function pluginFor(build: { mode: string; hmr?: boolean; typecheckFlag?: string }, setting?: TypeCheckSetting): Plugin {
		cliFlags.current = { ...(build.hmr ? { hmr: true } : {}), ...(build.typecheckFlag ? { typecheck: build.typecheckFlag } : {}) };
		const [plugin] = getTypeCheckPlugins('typescript', setting) as Plugin[];
		return plugin;
	}

	const applies = (plugin: Plugin, mode: string) => (plugin.apply as (config: UserConfig, env: ConfigEnv) => boolean)({}, { command: 'build', mode });

	async function runBuild(build: { mode: string; hmr?: boolean; typecheckFlag?: string }, setting?: TypeCheckSetting): Promise<void> {
		const plugin = pluginFor(build, setting);
		expect(applies(plugin, build.mode)).toBe(true);
		await (plugin.buildStart as unknown as () => Promise<void>)();
	}

	const output = (spy: ReturnType<typeof vi.spyOn>) => spy.mock.calls.flat().join('\n');

	it("skips the dev server's in-process build under HMR, even when asked to fail", () => {
		expect(applies(pluginFor({ mode: 'development', hmr: true }), 'development')).toBe(false);
		expect(applies(pluginFor({ mode: 'development', hmr: true, typecheckFlag: 'error' }), 'development')).toBe(false);
		expect(applies(pluginFor({ mode: 'development', hmr: true }, 'error'), 'development')).toBe(false);
	});

	it('follows tsconfig noEmitOnError in dev builds without HMR and in production', async () => {
		await expect(runBuild({ mode: 'development' })).rejects.toThrow('TypeScript found 1 error.');
		await expect(runBuild({ mode: 'production', hmr: true })).rejects.toThrow('TypeScript found 1 error.');
	});

	it('lets an explicit typeCheck option warn in a build without HMR', async () => {
		await runBuild({ mode: 'production' }, 'warn');

		expect(output(warn)).toContain('TypeScript found 1 error; continuing build');
		expect(output(warn)).not.toContain('HMR');
	});

	it("agrees with resolveTypeCheckMode: 'warn' reports and continues, 'error' fails, 'off' skips", async () => {
		process.env.NS_VITE_TYPECHECK = 'warn';
		expect(resolveTypeCheckMode()).toBe('warn');
		await runBuild({ mode: 'production' }, 'error');
		expect(output(warn)).toContain("Type 'string' is not assignable to type 'number'");
		expect(output(warn)).toContain('TypeScript found 1 error; continuing build');

		process.env.NS_VITE_TYPECHECK = 'error';
		expect(resolveTypeCheckMode('warn')).toBe('error');
		await expect(runBuild({ mode: 'production' }, 'warn')).rejects.toThrow('TypeScript found 1 error.');

		process.env.NS_VITE_TYPECHECK = 'off';
		expect(resolveTypeCheckMode('error')).toBe('off');
		expect(getTypeCheckPlugins('typescript', 'error')).toEqual([]);
	});

	it('watches the checked files in watch mode, so fixing a failed build rebuilds it', async () => {
		const addWatchFile = vi.fn();
		const plugin = pluginFor({ mode: 'development' });
		await expect((plugin.buildStart as any).call({ meta: { watchMode: true }, addWatchFile })).rejects.toThrow('TypeScript found 1 error.');
		expect(addWatchFile.mock.calls.flat()).toEqual([path.join(root, 'tsconfig.json'), path.join(root, 'src', 'main.ts')]);
	});

	it('re-checks edited and added files across watch rebuilds of one plugin instance', async () => {
		const plugin = pluginFor({ mode: 'development' });
		const rebuild = () => (plugin.buildStart as unknown as () => Promise<void>)();
		let tick = Date.now() / 1000;
		const write = (file: string, code: string) => {
			fs.writeFileSync(path.join(root, 'src', file), code);
			tick += 10;
			fs.utimesSync(path.join(root, 'src', file), tick, tick);
		};

		await expect(rebuild()).rejects.toThrow('TypeScript found 1 error.');
		write('main.ts', 'export const count: number = 1;\n');
		await expect(rebuild()).resolves.toBeUndefined();
		write('extra.ts', "import { count } from './main';\nexport const label: string = count;\n");
		await expect(rebuild()).rejects.toThrow('TypeScript found 1 error.');
		write('main.ts', "export const count: string = 'one';\n");
		await expect(rebuild()).resolves.toBeUndefined();
	});
});

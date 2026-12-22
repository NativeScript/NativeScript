import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const root = realpathSync(mkdtempSync(path.join(tmpdir(), 'ns-config-')));
let count = 0;

/** A CLI whose `loadConfig` returns what it was called with. */
const ECHO_CLI = (name: string) => `exports.loadConfig = (options) => ({ cli: '${name}', options });`;
const OLD_CLI = 'module.exports = {};';

function project(files: Record<string, string>): string {
	const dir = path.join(root, `app-${count++}`);
	for (const [name, content] of Object.entries({ 'package.json': JSON.stringify({ name: 'my-app', main: 'fallback/main.ts' }), ...files })) {
		const file = path.join(dir, name);
		mkdirSync(path.dirname(file), { recursive: true });
		writeFileSync(file, content);
	}
	return dir;
}

async function load(dir: string) {
	vi.spyOn(process, 'cwd').mockReturnValue(dir);
	vi.resetModules();
	return import('./utils.js');
}

function runBy(dir: string, cliFile?: string, env: Record<string, unknown> = {}) {
	vi.stubEnv('NATIVESCRIPT_BUNDLER_ENV', JSON.stringify({ ...env, ...(cliFile && { nativescriptLibPath: path.join(dir, cliFile) }) }));
}

describe('nsConfigToJson', () => {
	beforeEach(() => {
		vi.stubEnv('NATIVESCRIPT_BUNDLER_ENV', undefined);
		vi.stubEnv('NATIVESCRIPT_CONFIG_ENV', undefined);
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		vi.restoreAllMocks();
	});

	afterAll(() => rmSync(root, { recursive: true, force: true }));

	it('reads the config through the CLI running the build, with the env it handed down', async () => {
		const dir = project({ 'cli.js': ECHO_CLI('running'), 'node_modules/nativescript/index.js': ECHO_CLI('installed') });
		runBy(dir, 'cli.js', { ios: true });
		vi.stubEnv('NATIVESCRIPT_CONFIG_ENV', '{"platform":"ios"}');
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson()).toEqual({ cli: 'running', options: { projectDir: dir, env: undefined }, name: 'my-app', main: 'bundle' });
	});

	it("uses the project's CLI when the running one has no loadConfig, and builds the env itself", async () => {
		const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': ECHO_CLI('installed') });
		runBy(dir, 'cli.js', { android: true });
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson()).toMatchObject({ cli: 'installed', options: { projectDir: dir, env: { platform: 'android', release: false, env: {} } } });
	});

	it('leaves the platform out of the env when it is unknown', async () => {
		const dir = project({ 'node_modules/nativescript/index.js': ECHO_CLI('installed') });
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson().options.env).not.toHaveProperty('platform');
	});

	it('reports an error thrown by the config instead of reading it another way', async () => {
		const dir = project({ 'cli.js': "exports.loadConfig = () => { throw new Error('broken config'); };", 'nativescript.config.ts': "export default { id: 'org.app' };" });
		runBy(dir, 'cli.js');
		const { nsConfigToJson } = await load(dir);
		expect(() => nsConfigToJson()).toThrow('broken config');
	});

	it('reports an error thrown by the config when resolving the app path', async () => {
		const dir = project({ 'cli.js': "exports.loadConfig = () => { throw new Error('broken config'); };" });
		runBy(dir, 'cli.js');
		const { getProjectAppPath } = await load(dir);
		expect(() => getProjectAppPath()).toThrow('broken config');
	});

	it('does not load a running CLI older than 9.2', async () => {
		const dir = project({
			'old/package.json': JSON.stringify({ name: 'nativescript', version: '9.1.2' }),
			'old/lib/cli.js': 'globalThis.__oldCliLoaded = true; module.exports = {};',
			'node_modules/nativescript/package.json': JSON.stringify({ name: 'nativescript', version: '9.2.0-next.1', main: 'index.js' }),
			'node_modules/nativescript/index.js': ECHO_CLI('installed'),
		});
		runBy(dir, 'old/lib/cli.js');
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson()).toMatchObject({ cli: 'installed' });
		expect(globalThis).not.toHaveProperty('__oldCliLoaded');
	});

	it('does not change the object the CLI returns', async () => {
		const dir = project({ 'cli.js': "const config = Object.freeze({ id: 'org.app', name: 'other' }); exports.loadConfig = () => config;" });
		runBy(dir, 'cli.js');
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson()).toEqual({ id: 'org.app', name: 'my-app', main: 'bundle' });
	});

	it('has only the name and main without a config file', async () => {
		const dir = project({ 'cli.js': 'exports.loadConfig = () => undefined;' });
		runBy(dir, 'cli.js');
		const { nsConfigToJson } = await load(dir);
		expect(nsConfigToJson()).toEqual({ name: 'my-app', main: 'bundle' });
	});

	it('takes the app path from the config the CLI resolves', async () => {
		const dir = project({ 'cli.js': "exports.loadConfig = () => ({ appPath: 'from-callback' });", 'nativescript.config.ts': "export default () => ({ appPath: 'from-callback' });" });
		runBy(dir, 'cli.js');
		const { getProjectAppPath } = await load(dir);
		expect(getProjectAppPath()).toBe('from-callback');
	});

	describe('with a CLI that has no loadConfig', () => {
		it('evaluates a config object', async () => {
			const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': OLD_CLI, 'nativescript.config.ts': "export default { id: 'org.app', appPath: 'src' } as any;" });
			runBy(dir, 'cli.js');
			const { nsConfigToJson } = await load(dir);
			expect(nsConfigToJson()).toEqual({ id: 'org.app', appPath: 'src', name: 'my-app', main: 'bundle' });
		});

		it('evaluates an object passed to defineConfig', async () => {
			const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': OLD_CLI, 'nativescript.config.ts': "import { defineConfig } from 'nativescript'; export default defineConfig({ id: 'org.app' });" });
			runBy(dir, 'cli.js');
			const { nsConfigToJson } = await load(dir);
			expect(nsConfigToJson()).toMatchObject({ id: 'org.app' });
		});

		it('evaluates a JavaScript config', async () => {
			const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': OLD_CLI, 'nativescript.config.js': "module.exports = { id: 'org.app' };" });
			runBy(dir, 'cli.js');
			const { nsConfigToJson } = await load(dir);
			expect(nsConfigToJson()).toMatchObject({ id: 'org.app' });
		});

		it('has only the name and main without a config file', async () => {
			const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': OLD_CLI });
			runBy(dir, 'cli.js');
			const { nsConfigToJson, getProjectAppPath } = await load(dir);
			expect(nsConfigToJson()).toEqual({ name: 'my-app', main: 'bundle' });
			expect(getProjectAppPath()).toBe('fallback');
		});

		it.each(['() => ({})', 'defineConfig(() => ({}))'])('says which CLI %s needs', async (config) => {
			const dir = project({ 'cli.js': OLD_CLI, 'node_modules/nativescript/index.js': OLD_CLI, 'nativescript.config.ts': `import { defineConfig } from 'nativescript'; export default ${config};` });
			runBy(dir, 'cli.js');
			const { nsConfigToJson } = await load(dir);
			expect(() => nsConfigToJson()).toThrow('needs NativeScript CLI 9.2 or later');
		});
	});
});

import fs from 'fs';
import path from 'path';
import { transformSync } from 'esbuild';
import { createRequire } from 'node:module';
import { getCliFlags, resolvePlatform } from './cli-flags.js';
import { getProjectFilePath, getProjectRootPath } from './project.js';

const require = createRequire(import.meta.url);

type NsConfig = Record<string, any>;

/** What a `nativescript.config` callback is called with; the CLI fills in the rest. */
interface ConfigEnv {
	platform?: string;
	release?: boolean;
	env?: Record<string, unknown>;
}

type LoadConfig = (options: { projectDir: string; env?: ConfigEnv }) => NsConfig | undefined;

const NEEDS_NEWER_CLI = 'which needs NativeScript CLI 9.2 or later. Update the `nativescript` package.';

/**
 * Whether the CLI at `entry` is 9.1 or older, going by its package.json. Every
 * CLI registers on the same global injector, so loading a second one in this
 * process throws: an old one has to be passed over without loading it.
 */
function isCliWithoutLoadConfig(entry: string): boolean {
	for (let dir = path.dirname(entry); ; dir = path.dirname(dir)) {
		const file = path.join(dir, 'package.json');
		if (fs.existsSync(file)) {
			const { name, version } = JSON.parse(fs.readFileSync(file, 'utf-8'));
			if (name !== 'nativescript') return false;
			const [major, minor] = String(version).split('.').map(Number);
			return major < 9 || (major === 9 && minor < 2);
		}
		if (dir === path.dirname(dir)) return false;
	}
}

/**
 * `loadConfig` from the CLI running this build, else from the one installed in
 * the project. Undefined when neither has it (CLI 9.1 and older).
 */
function findCliLoadConfig(): LoadConfig | undefined {
	let runningCli: string | undefined;
	try {
		runningCli = JSON.parse(process.env.NATIVESCRIPT_BUNDLER_ENV || '{}').nativescriptLibPath;
	} catch {}
	const projectRequire = createRequire(getProjectFilePath('package.json'));
	for (const cli of [runningCli, 'nativescript']) {
		if (!cli) continue;
		try {
			const entry = projectRequire.resolve(cli);
			if (isCliWithoutLoadConfig(entry)) continue;
			const { loadConfig } = projectRequire(entry);
			if (typeof loadConfig === 'function') return loadConfig;
		} catch {}
	}
	return undefined;
}

/**
 * The env for a config callback when the CLI didn't hand one down, as when
 * vite is run directly. Returns undefined when it did: `loadConfig` reads that
 * one itself, and any key passed to it, even an undefined one, would win.
 */
function getDirectRunEnv(): ConfigEnv | undefined {
	if (process.env.NATIVESCRIPT_CONFIG_ENV) return undefined;
	const flags = getCliFlags();
	const platform = resolvePlatform(flags);
	return { ...(platform && { platform }), release: String(flags.production) === 'true', env: flags };
}

/** What a config importing `nativescript` gets when no CLI has `loadConfig`. */
const nativescriptStub = {
	defineConfig: <T>(config: T): T => config,
	mergeConfig: () => {
		throw new Error(`nativescript.config uses mergeConfig, ${NEEDS_NEWER_CLI}`);
	},
};

function evaluateConfigFile(): NsConfig {
	const file = ['nativescript.config.ts', 'nativescript.config.js'].map(getProjectFilePath).find((candidate) => fs.existsSync(candidate));
	if (!file) return {};
	const { code } = transformSync(fs.readFileSync(file, 'utf-8'), { loader: 'ts', format: 'cjs', target: 'esnext' });
	const module = { exports: {} as any };
	const requireFunc = (id: string) => (id === 'nativescript' ? nativescriptStub : require(id));
	new Function('exports', 'require', 'module', '__filename', '__dirname', code)(module.exports, requireFunc, module, file, path.dirname(file));
	const config = module.exports.default ?? module.exports;
	if (typeof config === 'function') {
		throw new Error(`${path.basename(file)} exports a function, ${NEEDS_NEWER_CLI}`);
	}
	return config;
}

/**
 * The project's `nativescript.config`, read through the CLI so that config
 * callbacks, the config file name and imports work as they do there.
 */
export function readNsConfig(): NsConfig {
	const loadConfig = findCliLoadConfig();
	if (!loadConfig) return evaluateConfigFile();
	return loadConfig({ projectDir: getProjectRootPath(), env: getDirectRunEnv() }) ?? {};
}

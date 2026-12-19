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
			const { loadConfig } = projectRequire(cli);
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

function evaluateConfigFile(): NsConfig {
	const tsPath = getProjectFilePath('nativescript.config.ts');
	const { code } = transformSync(fs.readFileSync(tsPath, 'utf-8'), { loader: 'ts', format: 'cjs', target: 'esnext' });
	const module = { exports: {} as any };
	new Function('exports', 'require', 'module', '__filename', '__dirname', code)(module.exports, (id: string) => require(id), module, tsPath, path.dirname(tsPath));
	const config = module.exports.default ?? module.exports;
	if (typeof config === 'function') {
		throw new Error('nativescript.config.ts exports a function, which needs NativeScript CLI 9.2 or later. Update the `nativescript` package.');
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

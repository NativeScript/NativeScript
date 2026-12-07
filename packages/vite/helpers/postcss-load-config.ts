import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// postcss-load-config's search order, which Vite bundles and uses.
export const POSTCSS_CONFIG_FILES = ['package.json', '.postcssrc', '.postcssrc.json', '.postcssrc.yaml', '.postcssrc.yml', '.postcssrc.ts', '.postcssrc.cts', '.postcssrc.mts', '.postcssrc.js', '.postcssrc.cjs', '.postcssrc.mjs', 'postcss.config.ts', 'postcss.config.cts', 'postcss.config.mts', 'postcss.config.js', 'postcss.config.cjs', 'postcss.config.mjs'];

const require = createRequire(import.meta.url);
let importVersion = 0;

export interface PostCssConfigContext {
	cwd: string;
	env: string | undefined;
}

export interface LoadedPostCssConfig {
	/** The file the config came from, if any. */
	file?: string;
	/** PostCSS process options: `parser`, `syntax`, `stringifier`, `map`, ... */
	options: Record<string, any>;
	plugins: any[];
}

async function importFresh(file: string): Promise<any> {
	// The query busts only ES modules; CommonJS caches by real path.
	delete require.cache[fs.realpathSync(file)];
	return (await import(/* @vite-ignore */ `${pathToFileURL(file).href}?t=${Date.now()}.${++importVersion}`)).default;
}

async function requireFrom(name: string, file: string): Promise<any> {
	return (await import(/* @vite-ignore */ pathToFileURL(createRequire(file).resolve(name)).href)).default;
}

async function readConfigFile(file: string): Promise<any> {
	const content = fs.readFileSync(file, 'utf-8');
	const base = path.basename(file);
	if (base === 'package.json') return JSON.parse(content).postcss;
	if (!content.trim()) return {};
	const ext = path.extname(base);
	if (!ext || ext === '.json') return JSON.parse(content);
	if (ext === '.yaml' || ext === '.yml') {
		let yaml: any;
		try {
			yaml = await import('yaml' as string);
		} catch (error) {
			throw new Error(`'yaml' is required for the YAML configuration files. Make sure it is installed\nError: ${(error as Error).message}`);
		}
		return yaml.parse(content);
	}
	return importFresh(file);
}

function findConfigFile(searchPath: string, stopDir: string): string | undefined {
	let dir = path.resolve(searchPath);
	const stop = path.resolve(stopDir);
	while (true) {
		for (const name of POSTCSS_CONFIG_FILES) {
			const file = path.join(dir, name);
			if (!fs.existsSync(file)) continue;
			if (name === 'package.json' && JSON.parse(fs.readFileSync(file, 'utf-8')).postcss == null) continue;
			return file;
		}
		const parent = path.dirname(dir);
		if (dir === stop || parent === dir) return undefined;
		dir = parent;
	}
}

async function loadPlugins(plugins: any, file: string): Promise<any[]> {
	const list: any[] = Array.isArray(plugins)
		? plugins.filter(Boolean)
		: await Promise.all(
				Object.entries(plugins)
					.filter(([, options]) => options !== false)
					.map(async ([name, options]) => {
						try {
							const plugin = await requireFrom(name, file);
							return options == null || !Object.keys(options as object).length ? plugin : plugin(options);
						} catch (error) {
							throw new Error(`Loading PostCSS Plugin failed: ${(error as Error).message}\n\n(@${file})`);
						}
					}),
			);
	list.forEach((entry, index) => {
		let plugin = entry.default ?? entry;
		if (plugin.postcss === true) plugin = plugin();
		else if (plugin.postcss) plugin = plugin.postcss;
		if (!((typeof plugin === 'object' && (Array.isArray(plugin.plugins) || plugin.postcssPlugin)) || typeof plugin === 'function')) {
			throw new TypeError(`Invalid PostCSS Plugin found at: plugins[${index}]\n\n(@${file})`);
		}
	});
	return list;
}

async function loadOptions(config: Record<string, any>, file: string): Promise<Record<string, any>> {
	const options = { ...config };
	delete options.plugins;
	for (const [key, label] of [
		['parser', 'Parser'],
		['syntax', 'Syntax'],
		['stringifier', 'Stringifier'],
	] as const) {
		if (typeof options[key] !== 'string') continue;
		try {
			options[key] = await requireFrom(options[key], file);
		} catch (error) {
			throw new Error(`Loading PostCSS ${label} failed: ${(error as Error).message}\n\n(@${file})`);
		}
	}
	return options;
}

/**
 * Finds and loads the app's PostCSS config the way Vite does through postcss-load-config.
 * @param searchPath Directory the search starts from.
 * @param stopDir Last directory searched, upwards.
 * @param ctx Passed to a function config.
 * @returns The config, or undefined when there is none.
 */
export async function loadPostCssConfig(searchPath: string, stopDir: string, ctx: PostCssConfigContext): Promise<LoadedPostCssConfig | undefined> {
	const file = findConfigFile(searchPath, stopDir);
	if (!file) return undefined;
	try {
		let config = await readConfigFile(file);
		if (config?.__esModule) config = config.default;
		if (typeof config === 'function') config = await config(ctx);
		config ??= {};
		return { file, options: await loadOptions(config, file), plugins: await loadPlugins(config.plugins ?? [], file) };
	} catch (error) {
		throw new Error(`Failed to load PostCSS config (${file}): ${(error as Error).message}`, { cause: error });
	}
}

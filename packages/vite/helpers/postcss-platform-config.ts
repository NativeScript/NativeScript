import path from 'path';
import { existsSync, readFileSync } from 'fs';
import { searchForWorkspaceRoot, type Plugin } from 'vite';
import { preserveCssUrls } from './css-url-preserve.js';
import { platformCssExt } from './platform-types.js';
import { loadPostCssConfig, POSTCSS_CONFIG_FILES, type LoadedPostCssConfig } from './postcss-load-config.js';

interface PostCssConfigOptions {
	platform: string;
	/** The `postcss-import` plugin factory, when it resolves. */
	postcssImport: any;
	appConfig?: LoadedPostCssConfig;
}

function postcssPluginNames(entry: any): string[] {
	let plugin = entry?.default ?? entry;
	// PostCSS itself calls creators without options on every run.
	if (plugin?.postcss === true) plugin = plugin();
	else if (plugin?.postcss) plugin = plugin.postcss;
	if (Array.isArray(plugin?.plugins)) return plugin.plugins.flatMap(postcssPluginNames);
	return typeof plugin?.postcssPlugin === 'string' ? [plugin.postcssPlugin] : [];
}

function platformPostcssImport(postcssImport: any, platform: string) {
	const platformExt = platformCssExt(platform);
	return postcssImport({
		resolve(id: string, basedir: string) {
			if (id.startsWith('.') || id.startsWith('/')) {
				const cleanBasedir = basedir ? basedir.split('?')[0] : basedir;
				const abs = path.resolve(cleanBasedir || '', id);
				if (!existsSync(abs) && /\.css$/.test(abs)) {
					const alt = abs.replace(/\.css$/, platformExt);
					if (existsSync(alt)) return alt;
				}
				return abs;
			}
			return id;
		},
		load(filename: string) {
			try {
				const clean = filename.split('?')[0];
				if (existsSync(clean)) {
					return readFileSync(clean, 'utf-8');
				}
				if (/\.css$/.test(clean)) {
					const alt = clean.replace(/\.css$/, platformExt);
					if (existsSync(alt)) {
						return readFileSync(alt, 'utf-8');
					}
				}
			} catch {}
			return undefined as any;
		},
	});
}

/**
 * Builds the inline PostCSS config: platform-aware postcss-import, the app's plugins, then `preserveCssUrls`.
 * @param opts The platform, the postcss-import factory, and the app's loaded config.
 * @returns The app's process options with the merged plugin list.
 */
export function createPostCssConfig(opts: PostCssConfigOptions) {
	const { platform, postcssImport, appConfig } = opts;
	const appPlugins = appConfig?.plugins ?? [];
	const appHasPostcssImport = appPlugins.some((plugin) => postcssPluginNames(plugin).includes('postcss-import'));
	return {
		...appConfig?.options,
		plugins: [
			// Vite's postcss-import runs first; ours covers preprocessor output it misses.
			...(postcssImport && !appHasPostcssImport ? [platformPostcssImport(postcssImport, platform)] : []),
			...appPlugins,
			// Last, so Vite's url rewrite, which follows it, leaves `url()` alone.
			preserveCssUrls(),
		],
	};
}

/**
 * Sets `css.postcss` to {@link createPostCssConfig} merged with the app's PostCSS config, and restarts the dev server when that config changes.
 * @param opts The platform and the postcss-import factory.
 * @returns The Vite plugin.
 */
export function postcssConfigPlugin(opts: Omit<PostCssConfigOptions, 'appConfig'>): Plugin {
	let root = process.cwd();
	let appConfigFile: string | undefined;
	return {
		name: 'ns-postcss-config',
		config: {
			// Sees any inline `css.postcss` other plugins set.
			order: 'post',
			async handler(config) {
				root = path.resolve(config.root ?? process.cwd());
				const inline = config.css?.postcss;
				let appConfig: LoadedPostCssConfig | undefined;
				if (inline && typeof inline === 'object') {
					const { plugins = [], ...options } = inline as Record<string, any>;
					appConfig = { options, plugins };
				} else {
					// Vite's search: from a `css.postcss` path, else the root.
					appConfig = await loadPostCssConfig(typeof inline === 'string' ? path.resolve(inline) : root, searchForWorkspaceRoot(root), { cwd: process.cwd(), env: process.env.NODE_ENV });
				}
				appConfigFile = appConfig?.file;
				config.css = { ...config.css, postcss: createPostCssConfig({ ...opts, appConfig }) };
			},
		},
		configureServer(server) {
			// Vite caches the PostCSS config and never restarts for it.
			const watched = new Set(POSTCSS_CONFIG_FILES.filter((name) => name !== 'package.json').map((name) => path.join(root, name)));
			if (appConfigFile) {
				watched.add(path.resolve(appConfigFile));
				server.watcher.add(appConfigFile);
			}
			const onFileEvent = (file: string) => {
				if (!watched.has(path.resolve(file))) return;
				server.config.logger.info(`${path.relative(process.cwd(), file)} changed, restarting server...`, { timestamp: true });
				server.restart().catch((error) => server.config.logger.error(String(error)));
			};
			server.watcher.on('add', onFileEvent);
			server.watcher.on('change', onFileEvent);
			server.watcher.on('unlink', onFileEvent);
		},
	};
}

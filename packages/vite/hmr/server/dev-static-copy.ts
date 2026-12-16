import { build, type Plugin, type PluginOption, type ViteDevServer } from 'vite';
import fs from 'node:fs';

/** The two plugins `viteStaticCopy()` from `vite-plugin-static-copy` returns. */
const STATIC_COPY_BUILD = 'vite-plugin-static-copy:build';
const STATIC_COPY_SERVE = 'vite-plugin-static-copy:serve';

const COPY_ENTRY = 'virtual:ns-static-copy-entry';
const RESOLVED_COPY_ENTRY = `\0${COPY_ENTRY}`;

/** The app config's static copies, as {@link nsDevStaticCopyPlugin} finds them. */
export interface DevStaticCopySource {
	/** The build halves of every `viteStaticCopy()` in the config. */
	plugins: Plugin[];
	/** Called when a copy source changes. */
	onChange?: () => void;
}

async function flattenPlugins(options: readonly PluginOption[] | undefined): Promise<Plugin[]> {
	const plugins: Plugin[] = [];
	const visit = async (option: PluginOption): Promise<void> => {
		const value = await option;
		if (Array.isArray(value)) {
			for (const item of value) await visit(item);
		} else if (value) {
			plugins.push(value as Plugin);
		}
	};
	for (const option of options ?? []) await visit(option);
	return plugins;
}

const isFullReload = (payload: unknown) => !!payload && typeof payload === 'object' && (payload as { type?: unknown }).type === 'full-reload';

const routed = new WeakSet<Plugin>();

/**
 * Hands the serve half's `full-reload`, which it sends when a copy source
 * changes, to `onChange` instead of the device: the app restarts once the
 * changed copy is synced, and a reload ahead of that would run without it.
 */
function routeReloads(plugin: Plugin, onChange: () => void): void {
	const hook = plugin.configureServer;
	if (!hook || routed.has(plugin)) return;
	routed.add(plugin);
	const handler = typeof hook === 'function' ? hook : hook.handler;
	const wrapped = function (this: ThisParameterType<typeof handler>, server: ViteDevServer) {
		const ws = Object.create(server.ws, {
			send: {
				value: (...args: unknown[]) => {
					if (isFullReload(args[0])) onChange();
					else (server.ws.send as (...args: unknown[]) => void)(...args);
				},
			},
		});
		return handler.call(this, Object.create(server, { ws: { value: ws } }));
	};
	plugin.configureServer = typeof hook === 'function' ? wrapped : { ...hook, handler: wrapped };
}

/**
 * Finds the `viteStaticCopy()` plugins of an HMR session's config, whose
 * build halves Vite leaves out of `vite serve`, so the dev output can run
 * them (`createDevStaticCopy`).
 */
export function nsDevStaticCopyPlugin(source: DevStaticCopySource): Plugin {
	return {
		name: 'ns-dev-static-copy',
		apply: 'serve',
		async config(config) {
			const plugins = await flattenPlugins(config.plugins);
			source.plugins = plugins.filter((plugin) => plugin.name === STATIC_COPY_BUILD);
			for (const plugin of plugins) {
				if (plugin.name === STATIC_COPY_SERVE) routeReloads(plugin, () => source.onChange?.());
			}
		},
	};
}

/** Restricts a build to its copy plugins: it bundles no module and writes none. */
function copyOnlyPlugin(): Plugin {
	return {
		name: 'ns-static-copy-only',
		resolveId: (id) => (id === COPY_ENTRY ? RESOLVED_COPY_ENTRY : null),
		load: (id) => (id === RESOLVED_COPY_ENTRY ? '' : null),
		generateBundle(_options, bundle) {
			for (const file of Object.keys(bundle)) delete bundle[file];
		},
	};
}

/** Runs the build halves of `viteStaticCopy()` plugins as `vite build` does, with `outDir` as the build's output. */
export async function runStaticCopies(plugins: Plugin[], options: { root: string; mode: string; outDir: string }): Promise<void> {
	await build({
		configFile: false,
		root: options.root,
		mode: options.mode,
		logLevel: 'warn',
		clearScreen: false,
		publicDir: false,
		plugins: [copyOnlyPlugin(), ...plugins],
		build: {
			outDir: options.outDir,
			emptyOutDir: false,
			write: true,
			minify: false,
			sourcemap: false,
			reportCompressedSize: false,
			rolldownOptions: { input: COPY_ENTRY },
		},
	});
}

export interface DevStaticCopy {
	/** The output of the last successful copy, laid out as in a build's output. */
	readonly dir: string;
	/** Copies again, after any copy in flight; resolves whether it succeeded. */
	run(): Promise<boolean>;
}

export interface DevStaticCopyOptions {
	plugins: () => Plugin[];
	root: string;
	mode: string;
	dir: string;
	error: (message: string) => void;
}

/** Keeps `dir` holding what the static copies write; a failed copy leaves the last good one. */
export function createDevStaticCopy(options: DevStaticCopyOptions): DevStaticCopy {
	const next = `${options.dir}.next`;
	let queue: Promise<unknown> = Promise.resolve();

	const copy = async (): Promise<boolean> => {
		fs.rmSync(next, { recursive: true, force: true });
		fs.mkdirSync(next, { recursive: true });
		try {
			const plugins = options.plugins();
			if (plugins.length) await runStaticCopies(plugins, { root: options.root, mode: options.mode, outDir: next });
		} catch (error: any) {
			fs.rmSync(next, { recursive: true, force: true });
			options.error(`[NativeScript] could not copy the static files: ${error?.message ?? error}`);
			return false;
		}
		fs.rmSync(options.dir, { recursive: true, force: true });
		fs.renameSync(next, options.dir);
		return true;
	};

	return {
		dir: options.dir,
		run() {
			const result = queue.then(copy);
			queue = result;
			return result;
		},
	};
}

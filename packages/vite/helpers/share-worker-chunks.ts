import fs from 'node:fs';
import path from 'node:path';
import MagicString from 'magic-string';
import { parseAst, Visitor, type Plugin, type UserConfig } from 'vite';
import { getCliFlags } from './cli-flags.js';
import { getWorkerUrl } from './workers.js';

export interface ShareWorkerChunksOptions {
	/**
	 * Whether builds bundle workers together with the app, so that code they
	 * have in common ships once. Off by default. `--env.shareWorkerChunks` and
	 * `NS_VITE_SHARE_WORKER_CHUNKS` override it.
	 */
	shareWorkerChunks?: boolean;
}

function coerceBoolean(value: unknown): boolean | undefined {
	if (value === true || value === 'true' || value === '1') return true;
	if (value === false || value === 'false' || value === '0') return false;
	return undefined;
}

/** `--env.shareWorkerChunks`, then `NS_VITE_SHARE_WORKER_CHUNKS`, then `option`, then `false`. */
export function resolveShareWorkerChunks(option: boolean | undefined, flags: Record<string, unknown> = getCliFlags(), env: NodeJS.ProcessEnv = process.env): boolean {
	return coerceBoolean(flags.shareWorkerChunks) ?? coerceBoolean(env.NS_VITE_SHARE_WORKER_CHUNKS) ?? option ?? false;
}

const isPlainObject = (value: unknown): value is Record<string, unknown> => Object.prototype.toString.call(value) === '[object Object]';

/** Paths of the options in `value` that `defaults` doesn't have, or has another value for. */
function findChangedOptions(defaults: unknown, value: unknown, at: string): string[] {
	if (value === undefined || value === defaults) return [];
	if (Array.isArray(value) && Array.isArray(defaults) && value.length === defaults.length && value.every((item, i) => item === defaults[i])) return [];
	if (!isPlainObject(value) || (defaults !== undefined && !isPlainObject(defaults))) return [at];
	return Object.keys(value).flatMap((key) => findChangedOptions((defaults as Record<string, unknown>)?.[key], value[key], `${at}.${key}`));
}

/** Why a worker can't be one more entry of a build with these output options, if it can't. */
function findSharingConflict(output: Record<string, any>): string | undefined {
	if (output.codeSplitting === false || output.inlineDynamicImports) return 'turns code splitting off';
	const splitting = output.codeSplitting ?? output.advancedChunks;
	// A group's chunk otherwise holds every match, whichever entry uses it.
	const entriesAware = (group: any) => group.entriesAware && !group.entriesAwareMergeThreshold;
	if (splitting?.groups ? !splitting.groups.every(entriesAware) : output.manualChunks && !splitting) return 'groups chunks without `entriesAware: true`, which would load app code into workers';
	return undefined;
}

const PLUGIN_NAME = 'ns-share-worker-chunks';
const WORKER_QUERY_RE = /[?&]worker(?:&|$)/;
const INLINE_QUERY_RE = /[?&]inline\b/;
const URL_QUERY_RE = /[?&]url\b/;

const isImportMetaUrl = (node: any) => node.type === 'MemberExpression' && !node.computed && node.object.type === 'MetaProperty' && node.object.meta.name === 'import' && node.property.name === 'url';

/**
 * Emits workers as entries of the app's build, in place of the build of its own
 * Vite gives each one. Vite still handles what it leaves alone.
 *
 * `getWorkerDefaults` returns this package's own `worker` config, so that only
 * options the app set count as ignored.
 */
export function shareWorkerChunksPlugin(getWorkerDefaults: () => UserConfig['worker']): Plugin {
	let enabled = false;
	let ignoredOptions: string[] = [];
	const references = new Map<string, string>();

	function emitWorker(context: any, file: string): string {
		let reference = references.get(file);
		if (!reference) {
			reference = context.emitFile({ type: 'chunk', id: file, name: path.parse(file).name }) as string;
			references.set(file, reference);
		}
		return `import.meta.ROLLDOWN_FILE_URL_${reference}`;
	}

	// Vite tries a bare specifier as a relative path first.
	async function resolveWorker(context: any, url: string, importer: string): Promise<string | undefined> {
		for (const specifier of /^[./]/.test(url) ? [url] : [`./${url}`, url]) {
			const resolved = await context.resolve(specifier, importer);
			if (resolved && !resolved.external && fs.existsSync(resolved.id)) return resolved.id;
		}
		return undefined;
	}

	return {
		name: PLUGIN_NAME,
		apply: 'build',
		config: {
			order: 'post',
			handler({ worker }) {
				const workerDefaults = getWorkerDefaults();
				ignoredOptions = [...findChangedOptions(workerDefaults?.format, worker?.format, 'worker.format'), ...findChangedOptions(workerDefaults?.plugins, worker?.plugins, 'worker.plugins'), ...findChangedOptions(workerDefaults?.rolldownOptions, worker?.rolldownOptions, 'worker.rolldownOptions')];
			},
		},
		configResolved(config) {
			const conflict = [config.build.rolldownOptions.output ?? {}].flat().map(findSharingConflict).find(Boolean);
			enabled = !conflict;
			if (conflict) {
				config.logger.warn(`[NativeScript] shareWorkerChunks is off for this build: \`build.rolldownOptions.output\` ${conflict}.`);
				return;
			}
			if (ignoredOptions.length) {
				config.logger.warn(`[NativeScript] shareWorkerChunks builds workers with the app's plugins and options, so these don't apply to them: ${ignoredOptions.map((option) => `\`${option}\``).join(', ')}.`);
			}
			// After the plugins that compile to JavaScript, whatever their place in the config.
			const plugins = config.plugins as Plugin[];
			const [self] = plugins.splice(
				plugins.findIndex((plugin) => plugin.name === PLUGIN_NAME),
				1,
			);
			plugins.splice(
				plugins.findIndex((plugin) => plugin.name === 'vite:worker-import-meta-url'),
				0,
				self,
			);
		},
		options(options) {
			if (!enabled) return null;
			const { chunkOptimization } = options.experimental ?? {};
			if (chunkOptimization === false) return null;
			// Merging moves shared code into an entry, which other workers then load.
			return { ...options, experimental: { ...options.experimental, chunkOptimization: { ...(typeof chunkOptimization === 'object' ? chunkOptimization : {}), mergeCommonChunks: false } } };
		},
		outputOptions(options) {
			// Shared chunks would otherwise run before the app's polyfills.
			return enabled ? { ...options, strictExecutionOrder: true } : null;
		},
		buildStart() {
			references.clear();
		},
		load: {
			// Ahead of `vite:worker`.
			order: 'pre',
			filter: { id: WORKER_QUERY_RE },
			handler(id) {
				if (!enabled || INLINE_QUERY_RE.test(id)) return null;
				const url = emitWorker(this, id.split('?', 1)[0]);
				const code = URL_QUERY_RE.test(id) ? `export default ${url};` : `export default function WorkerWrapper(options) {\n\treturn new Worker(${url}, { type: 'module', name: options?.name });\n}`;
				return { code, map: { mappings: '' }, moduleType: 'js' };
			},
		},
		async transform(code, id) {
			if (!enabled || !code.includes('Worker') || !code.includes('import.meta.url')) return null;
			let program: any;
			try {
				program = parseAst(code, { lang: 'js' });
			} catch {
				return null;
			}
			const urls: NonNullable<ReturnType<typeof getWorkerUrl>>[] = [];
			new Visitor({
				NewExpression(node: any) {
					const url = getWorkerUrl(node);
					if (url && isImportMetaUrl(url.base)) urls.push(url);
				},
			}).visit(program);

			const output = new MagicString(code);
			for (const { start, end, assetPath } of urls) {
				const file = await resolveWorker(this, assetPath, id);
				// The comment and the coercion keep Vite's asset plugin off it.
				if (file) output.update(start, end, `new URL(/* @vite-ignore */ ${emitWorker(this, file)}, '' + import.meta.url)`);
			}
			return output.hasChanged() ? { code: output.toString(), map: output.generateMap({ hires: 'boundary' }) } : null;
		},
	};
}

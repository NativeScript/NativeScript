import type { NsInspectorModule } from './ns-inspector-types';

// Not a literal, so TypeScript needs no declaration for the module.
const NS_INSPECTOR = 'ns:inspector';

/** `module` if it has the `ns:inspector` API core uses; prerelease runtimes shipped an older one. */
export function nsInspectorApi(module: any): NsInspectorModule | null {
	const api = module?.default ?? module;

	return ['provide', 'handle', 'on', 'emit'].every((name) => typeof api?.[name] === 'function') ? api : null;
}

/** The runtime's `ns:inspector`, or null on a runtime without it. */
export function loadNsInspector(): Promise<NsInspectorModule | null> {
	let loading: Promise<unknown>;
	try {
		// The comments keep bundlers from resolving it at build time: they would turn it into a
		// top-level import, which fails to link the whole bundle on a runtime without the module.
		loading = import(/* webpackIgnore: true */ /* @vite-ignore */ NS_INSPECTOR);
	} catch {
		return Promise.resolve(null);
	}

	return loading.then(nsInspectorApi, () => null);
}

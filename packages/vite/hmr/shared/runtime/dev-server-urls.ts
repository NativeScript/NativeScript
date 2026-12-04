import type { NsDevSessionDescriptor, NsRuntimeImportMap } from './browser-runtime-contract.js';

/**
 * Where the device reaches its dev server, from the `dev-server.json` the
 * NativeScript CLI writes next to `bundle.mjs` for that device.
 */
export interface DevServerLocation {
	/** Scheme, host and port, IPv6 bracketed, without a trailing slash. */
	origin: string;
	/** The dev server's WebSocket token. */
	token: string;
}

// Strings only: the runtimes key a module by its URL as written, which a URL
// parser may respell (an IPv6 host, for one).
function onOrigin(origin: string, url: string): string {
	return url.startsWith('/') && !url.startsWith('//') ? `${origin}${url}` : url;
}

function mapOnOrigin(origin: string, map: Record<string, string>): Record<string, string> {
	const out: Record<string, string> = {};
	for (const key of Object.keys(map)) out[key] = onOrigin(origin, map[key]);
	return out;
}

/**
 * The import map with its root-relative URLs (values and scope keys) on
 * `origin`. The runtime resolves a root-relative value against the importer,
 * which is a file for `bundle.mjs`.
 */
export function importMapOnOrigin(importMap: NsRuntimeImportMap, origin: string): NsRuntimeImportMap {
	const out: NsRuntimeImportMap = { imports: mapOnOrigin(origin, importMap.imports ?? {}) };
	if (importMap.scopes) {
		const scopes: Record<string, Record<string, string>> = {};
		for (const scope of Object.keys(importMap.scopes)) scopes[onOrigin(origin, scope)] = mapOnOrigin(origin, importMap.scopes[scope] ?? {});
		out.scopes = scopes;
	}
	return out;
}

/** The HMR WebSocket URL on the dev server at `origin`, with the token Vite checks. */
export function devServerWsUrl(origin: string, session: Pick<NsDevSessionDescriptor, 'wsPath' | 'wsPort'>, token: string): string {
	const secure = origin.startsWith('https:');
	let authority = origin.slice(origin.indexOf('//') + 2);
	if (session.wsPort) {
		const portAt = authority.startsWith('[') ? authority.indexOf(']') + 1 : authority.lastIndexOf(':');
		authority = `${portAt > 0 ? authority.slice(0, portAt) : authority}:${session.wsPort}`;
	}
	return `${secure ? 'wss' : 'ws'}://${authority}${session.wsPath}${token ? `?token=${encodeURIComponent(token)}` : ''}`;
}

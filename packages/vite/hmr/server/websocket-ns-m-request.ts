import type { TransformResult } from 'vite';
import * as path from 'path';

import { filterExistingNodeModulesTransformCandidates, getBlockedDeviceNodeModulesReason, resolveCandidateFilePath, tryReadRawExplicitJavaScriptModule } from './websocket-module-specifiers.js';
import { resolvePlatform } from '../../helpers/cli-flags.js';
import { collapseLegacyNsMTags } from './websocket-ns-m-paths.js';

export interface NsMRequestContext {
	requestUrl: string;
	spec: string;
	forcedVer: string | null;
	bootTaggedRequest: boolean;
	serverRoot: string;
	/**
	 * Optional monorepo workspace root for the dev server. When the app
	 * lives under `apps/<name>/` inside a hoisted-`node_modules` workspace
	 * (Nx / Rush / Turborepo / pnpm / yarn workspaces / npm workspaces),
	 * `serverRoot` is the app dir but most packages live at the workspace
	 * root. Candidates that resolve there are routed through `/@fs/...`
	 * to bypass the package's `package.json#exports` gating which would
	 * otherwise refuse internal sub-paths like `css-tree/lib/syntax/...`.
	 */
	workspaceRoot?: string | null;
	candidates: string[];
	transformCandidates: string[];
}

export type NsMRequestContextResult = { kind: 'next' } | { kind: 'response'; statusCode: number; code: string } | { kind: 'context'; value: NsMRequestContext };

export interface ResolveNsMTransformedModuleOptions {
	context: NsMRequestContext;
	transformRequest: (url: string, timeoutMs?: number) => Promise<TransformResult | null>;
	resolveId: (id: string) => Promise<string | null>;
	/** Matches `pluginContainer.load`'s LoadResult (which includes `void`). */
	loadVirtualId: (id: string) => Promise<string | { code?: string } | TransformResult | null | void>;
	timeoutMs?: number;
}

export interface NsMResolvedTransform {
	transformed: TransformResult | null;
	resolvedCandidate: string | null;
}

function normalizeAbsoluteFilesystemSpec(spec: string, serverRoot: string): string {
	const toPosix = (value: string) => value.replace(/\\/g, '/');
	const rootPosix = toPosix(serverRoot);
	const specPosix = toPosix(spec);
	const isAbsoluteFilesystemPath = /^\//.test(specPosix) || /^[A-Za-z]:\//.test(spec);
	if (!isAbsoluteFilesystemPath) {
		return spec;
	}

	let relative = specPosix.startsWith(rootPosix) ? specPosix.slice(rootPosix.length) : path.posix.relative(rootPosix, specPosix);
	if (relative.startsWith('..')) {
		return spec;
	}
	if (!relative.startsWith('/')) {
		relative = `/${relative}`;
	}
	return relative;
}

const MODULE_CANDIDATE_EXTS = ['ts', 'js', 'tsx', 'jsx', 'mjs', 'mts', 'cts', 'vue'];

/**
 * Extension/index variants of an extensionless spec, active-platform files
 * first: plugins often ship only `index.ios.js`/`index.android.js` behind a
 * `main: './index'`, which has no unsuffixed file to find.
 */
function expandModuleCandidates(spec: string, hasExt: boolean, baseNoExt: string): string[] {
	const platform = resolvePlatform();
	const candidates = hasExt ? [spec] : [];
	for (const base of [baseNoExt, `${baseNoExt}/index`]) {
		if (platform) {
			candidates.push(...MODULE_CANDIDATE_EXTS.map((ext) => `${base}.${platform}.${ext}`));
		}
		candidates.push(...MODULE_CANDIDATE_EXTS.map((ext) => `${base}.${ext}`));
	}
	return candidates;
}

export function createNsMRequestContext(requestUrl: string, serverRoot: string, appVirtualWithSlash: string, workspaceRoot?: string | null): NsMRequestContextResult {
	try {
		const urlObj = new URL(requestUrl || '', 'http://localhost');
		if (!urlObj.pathname.startsWith('/ns/m')) {
			return { kind: 'next' };
		}

		let spec = urlObj.searchParams.get('path') || '';
		let forcedVer = urlObj.searchParams.get('v');
		let bootTaggedRequest = false;
		let specFromPathname = false;

		if (!spec) {
			const base = '/ns/m';
			const rest = urlObj.pathname.slice(base.length);
			if (rest && rest !== '/') {
				spec = rest;
				specFromPathname = true;
			}
		}

		if (spec === '/__invalid_at__.mjs' || spec === '__invalid_at__.mjs') {
			return {
				kind: 'response',
				statusCode: 200,
				code: "// invalid '@' import stub\nexport {}\n",
			};
		}

		if (!spec) {
			return {
				kind: 'response',
				statusCode: 200,
				code: 'export {}\n',
			};
		}

		spec = spec.replace(/[?#].*$/, '');
		// URL.pathname stays percent-encoded (URLSearchParams already decoded
		// `path`). decodeURI matches Vite's transform middleware.
		if (specFromPathname) {
			try {
				spec = decodeURI(spec);
			} catch {}
		}
		const decorated = collapseLegacyNsMTags(spec, 'inbound-request-spec');
		spec = decorated.cleanedSpec;
		bootTaggedRequest = decorated.bootTaggedRequest;
		forcedVer ||= decorated.forcedVer;

		spec = normalizeAbsoluteFilesystemSpec(spec, serverRoot);
		if (spec.startsWith('@/')) {
			spec = appVirtualWithSlash + spec.slice(2);
		}
		if (spec.startsWith('./')) {
			spec = spec.slice(1);
		}

		const blockedNodeModulesReason = getBlockedDeviceNodeModulesReason(spec);
		if (blockedNodeModulesReason) {
			return {
				kind: 'response',
				statusCode: 404,
				code: `// [ns:m] blocked device import\nthrow new Error(${JSON.stringify(`[ns/m] ${blockedNodeModulesReason}`)});\nexport {};\n`,
			};
		}

		if (!spec.startsWith('/')) {
			spec = `/${spec}`;
		}

		const hasExt = /\.(ts|tsx|js|jsx|mjs|mts|cts|vue)$/i.test(spec);
		const baseNoExt = hasExt ? spec.replace(/\.(ts|tsx|js|jsx|mjs|mts|cts)$/i, '') : spec;
		const candidates = expandModuleCandidates(spec, hasExt, baseNoExt);
		const transformCandidates = filterExistingNodeModulesTransformCandidates(spec, candidates, serverRoot, workspaceRoot);

		return {
			kind: 'context',
			value: {
				requestUrl,
				spec,
				forcedVer,
				bootTaggedRequest,
				serverRoot,
				workspaceRoot: workspaceRoot ?? null,
				candidates,
				transformCandidates,
			},
		};
	} catch {
		return { kind: 'next' };
	}
}

async function tryTransformRequest(transformRequest: ResolveNsMTransformedModuleOptions['transformRequest'], url: string, timeoutMs: number): Promise<TransformResult | null> {
	try {
		return await transformRequest(url, timeoutMs);
	} catch {
		return null;
	}
}

function getLoadedCode(loadResult: string | { code?: string } | TransformResult | null | void): string | null {
	if (!loadResult) {
		return null;
	}
	if (typeof loadResult === 'string') {
		return loadResult;
	}
	return typeof loadResult.code === 'string' ? loadResult.code : null;
}

/**
 * Anchors a root-relative spec to the `/@fs/<abs>` id of the file it names,
 * probing the project root, then the monorepo workspace root and linked
 * dependency roots. Vite only
 * resolves root-relative URLs under its configured `root`, so workspace files
 * outside it need the absolute form.
 */
export function resolveFsAnchoredSpec(spec: string, serverRoot: string, workspaceRoot?: string | null): string | null {
	const roots = [serverRoot, ...(workspaceRoot && path.resolve(workspaceRoot) !== path.resolve(serverRoot) ? [workspaceRoot] : [])];
	for (const root of roots) {
		const rootPosix = root.replace(/\\/g, '/').replace(/\/$/, '');
		const fsId = `/@fs${rootPosix}${spec.startsWith('/') ? '' : '/'}${spec}`;
		// The fs id is a guess composed under a root — serve the path the
		// resolver actually found; a fallback hit can live in a linked
		// dependency's node_modules, outside both roots.
		const resolved = resolveCandidateFilePath(fsId, serverRoot, workspaceRoot);
		if (resolved) {
			return `/@fs${resolved.replace(/\\/g, '/')}`;
		}
	}
	return null;
}

export async function resolveNsMTransformedModule(options: ResolveNsMTransformedModuleOptions): Promise<NsMResolvedTransform> {
	const { context, transformRequest, resolveId, loadVirtualId, timeoutMs = 120000 } = options;
	const { spec, serverRoot, workspaceRoot, transformCandidates } = context;
	let transformed: TransformResult | null = null;
	let resolvedCandidate: string | null = null;

	if (spec.startsWith('/@id/')) {
		transformed = await tryTransformRequest(transformRequest, spec, timeoutMs);
		if (transformed?.code) {
			return { transformed, resolvedCandidate };
		}

		try {
			const rawId = spec.slice('/@id/'.length).replace(/__x00__/g, '\0');
			const loadedCode = getLoadedCode(await loadVirtualId(rawId));
			if (loadedCode) {
				return {
					transformed: { code: loadedCode } as TransformResult,
					resolvedCandidate: rawId,
				};
			}
		} catch {}
	}

	const rawExplicitModule = tryReadRawExplicitJavaScriptModule(spec, serverRoot);
	if (rawExplicitModule) {
		return {
			transformed: { code: rawExplicitModule.code } as TransformResult,
			resolvedCandidate: rawExplicitModule.resolvedId,
		};
	}

	for (const candidate of transformCandidates) {
		transformed = await tryTransformRequest(transformRequest, candidate, timeoutMs);
		if (transformed?.code) {
			resolvedCandidate = candidate;
			return { transformed, resolvedCandidate };
		}
	}

	const resolvedId = await resolveId(spec);
	if (resolvedId) {
		transformed = await tryTransformRequest(transformRequest, resolvedId, timeoutMs);
		if (transformed?.code) {
			return { transformed, resolvedCandidate: resolvedId };
		}
	}

	if (spec.includes('/node_modules/')) {
		const nodeModulesIndex = spec.lastIndexOf('/node_modules/');
		const bareSpecifier = spec.slice(nodeModulesIndex + '/node_modules/'.length);
		if (bareSpecifier && !bareSpecifier.startsWith('.')) {
			const resolvedBareId = await resolveId(bareSpecifier);
			if (resolvedBareId) {
				transformed = await tryTransformRequest(transformRequest, resolvedBareId, timeoutMs);
				if (transformed?.code) {
					return { transformed, resolvedCandidate: resolvedBareId };
				}
			}
		}
	}

	const fsId = resolveFsAnchoredSpec(spec, serverRoot, workspaceRoot);
	if (fsId) {
		transformed = await tryTransformRequest(transformRequest, fsId, timeoutMs);
		if (transformed?.code) {
			return { transformed, resolvedCandidate: fsId };
		}
	}

	// An extensionless spec for a file outside the Vite root (e.g. a shared
	// workspace module re-imported by HMR) only resolves once the
	// extension/platform variants are anchored under the roots as well.
	for (const candidate of context.candidates) {
		if (candidate === spec) {
			continue;
		}
		const candidateFsId = resolveFsAnchoredSpec(candidate, serverRoot, workspaceRoot);
		if (!candidateFsId || candidateFsId === fsId) {
			continue;
		}
		transformed = await tryTransformRequest(transformRequest, candidateFsId, timeoutMs);
		if (transformed?.code) {
			return { transformed, resolvedCandidate: candidateFsId };
		}
	}

	for (const candidate of transformCandidates) {
		const importHintCandidate = `${candidate}${candidate.includes('?') ? '&' : '?'}import`;
		transformed = await tryTransformRequest(transformRequest, importHintCandidate, timeoutMs);
		if (transformed?.code) {
			resolvedCandidate = importHintCandidate;
			return { transformed, resolvedCandidate };
		}
	}

	return {
		transformed: null,
		resolvedCandidate,
	};
}

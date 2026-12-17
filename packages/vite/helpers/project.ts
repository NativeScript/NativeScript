import { existsSync, readFileSync, realpathSync, statSync } from 'fs';
import { dirname, join, resolve, sep } from 'path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

export function getProjectRootPath(): string {
	return process.cwd();
}

// Markers that indicate the directory is a monorepo workspace root. Vite's
// own `searchForWorkspaceRoot` only knows about pnpm/lerna/yarn|npm
// `workspaces` and Deno; this list extends it to cover popular JS/TS
// monorepo tools (Nx, Rush, Turborepo) and any future tool by simply adding
// a marker file name. The order doesn't matter — we return the first
// ancestor that has any one of them.
//
// Why this matters: when an app lives at `apps/<name>/` inside a monorepo,
// `process.cwd()` (and therefore Vite's `config.root`) is the app dir. The
// hoisted `node_modules/` is at the workspace root. If Vite's default
// `fs.allow` doesn't reach that high, every transform-time fs read of a
// hoisted package fails with `Failed to load url … Does the file exist?`
// even though the file is right there on disk. The fix is to widen
// `server.fs.allow` to the detected workspace root.
const MONOREPO_WORKSPACE_MARKERS = [
	// Standard JS package-manager workspace files (pnpm/yarn-classic/lerna).
	'pnpm-workspace.yaml',
	'pnpm-workspace.yml',
	'lerna.json',
	// Build orchestrators that are monorepo-by-design.
	'nx.json',
	'rush.json',
	'turbo.json',
	// Deno workspaces.
	'deno.json',
	'deno.jsonc',
];

function packageJsonHasWorkspaces(dir: string): boolean {
	const pkgPath = join(dir, 'package.json');
	if (!existsSync(pkgPath)) return false;
	try {
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
		return !!(pkg && pkg.workspaces);
	} catch {
		return false;
	}
}

function denoConfigHasWorkspace(dir: string): boolean {
	for (const name of ['deno.json', 'deno.jsonc']) {
		const p = join(dir, name);
		if (!existsSync(p)) continue;
		try {
			const cfg = JSON.parse(readFileSync(p, 'utf-8'));
			if (cfg && cfg.workspace) return true;
		} catch {}
	}
	return false;
}

/**
 * Walk up from `start` looking for the nearest monorepo workspace root.
 *
 * Returns the absolute path of the workspace root, or `null` if none of
 * the supported markers are found before reaching the filesystem root. The
 * search returns the FIRST matching ancestor — so a deeply nested app dir
 * inside an Nx monorepo that happens to also live inside a parent pnpm
 * workspace returns the Nx root (closer to the app) rather than the outer
 * pnpm one. This matches Vite's own `searchForWorkspaceRoot` behaviour.
 *
 * Recognized markers (see {@link MONOREPO_WORKSPACE_MARKERS}):
 *  - `pnpm-workspace.yaml` / `pnpm-workspace.yml`
 *  - `lerna.json`
 *  - `nx.json`        (Nx)
 *  - `rush.json`      (Rush)
 *  - `turbo.json`     (Turborepo)
 *  - `deno.json` / `deno.jsonc` containing a `workspace` field
 *  - `package.json` containing a `workspaces` field (npm/yarn workspaces)
 *
 * `pnpm-workspace.yaml` counts only when it declares a top-level `packages:`
 * list. pnpm >= 10 uses the file as its general settings file, so a nested
 * project can legitimately carry a settings-only one (e.g. to pin its own
 * install behavior inside a hoisted monorepo) without being a workspace root.
 */
function pnpmWorkspaceDeclaresPackages(filePath: string): boolean {
	if (!existsSync(filePath)) return false;
	try {
		return /^packages\s*:/m.test(readFileSync(filePath, 'utf-8'));
	} catch {
		return false;
	}
}

export function findMonorepoWorkspaceRoot(start: string = getProjectRootPath()): string | null {
	let current = resolve(start);
	while (true) {
		for (const marker of MONOREPO_WORKSPACE_MARKERS) {
			if (marker.startsWith('deno.')) {
				if (denoConfigHasWorkspace(current)) return current;
				continue;
			}
			if (marker.startsWith('pnpm-workspace.')) {
				if (pnpmWorkspaceDeclaresPackages(join(current, marker))) return current;
				continue;
			}
			if (existsSync(join(current, marker))) return current;
		}
		if (packageJsonHasWorkspaces(current)) return current;
		const parent = dirname(current);
		if (!parent || parent === current) return null;
		current = parent;
	}
}

const monorepoWorkspaceRootCache = new Map<string, string | null>();

/**
 * Memoized variant of {@link findMonorepoWorkspaceRoot}.
 *
 * Each lookup walks the directory tree doing `existsSync` calls, and the
 * dev server repeats it for many files. The workspace layout doesn't change
 * at runtime, so the result is cached per `start` directory for the
 * lifetime of the dev server process.
 */
export function getMonorepoWorkspaceRoot(start: string = getProjectRootPath()): string | null {
	const key = resolve(start);
	if (monorepoWorkspaceRootCache.has(key)) {
		return monorepoWorkspaceRootCache.get(key) ?? null;
	}
	const result = findMonorepoWorkspaceRoot(key);
	monorepoWorkspaceRootCache.set(key, result);
	return result;
}

/**
 * Clear the {@link getMonorepoWorkspaceRoot} memoization cache. Intended
 * for tests that mutate the filesystem inside a temp dir between calls.
 */
export function clearMonorepoWorkspaceRootCache(): void {
	monorepoWorkspaceRootCache.clear();
}

const linkedDependencyRootsCache = new Map<string, string[]>();

/**
 * Directories of the app's dependencies that are installed as source
 * checkouts rather than registry packages — and therefore keep their own
 * `node_modules` outside the app's install tree:
 *  - `link:`, `file:`, and `portal:` specs name the checkout directly.
 *  - Install-time hooks (e.g. a pnpm `readPackage` hook) can swap a
 *    registry spec for an on-disk symlink without touching the manifest,
 *    so `<projectRoot>/node_modules/<name>` is realpath'd as well; the
 *    result counts only when it lives outside any `node_modules` dir,
 *    which excludes registry installs and pnpm/external stores.
 *
 * `file:` entries that name a tarball, and declared-but-missing deps, are
 * skipped. Results are deduped in declaration order and memoized per
 * project root; the set only changes on install.
 * @param projectRoot app root to inspect
 */
export function getLinkedDependencyRoots(projectRoot: string = getProjectRootPath()): string[] {
	const key = resolve(projectRoot);
	const cached = linkedDependencyRootsCache.get(key);
	if (cached) {
		return cached;
	}

	const roots: string[] = [];
	const seen = new Set<string>();
	try {
		const pkg = JSON.parse(readFileSync(join(key, 'package.json'), 'utf-8'));
		for (const section of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) {
			for (const [name, spec] of Object.entries(pkg[section] ?? {})) {
				const candidates: string[] = [];
				const linkTarget = /^(?:link|file|portal):(.+)$/.exec(String(spec))?.[1];
				if (linkTarget) {
					candidates.push(resolve(key, linkTarget));
				}
				try {
					const installed = realpathSync(join(key, 'node_modules', name));
					if (!installed.split(sep).includes('node_modules')) {
						candidates.push(installed);
					}
				} catch {}
				for (const candidate of candidates) {
					try {
						const depDir = realpathSync(candidate);
						if (!seen.has(depDir) && statSync(depDir).isDirectory()) {
							seen.add(depDir);
							roots.push(depDir);
						}
					} catch {}
				}
			}
		}
	} catch {}

	linkedDependencyRootsCache.set(key, roots);
	return roots;
}

/**
 * Clear the {@link getLinkedDependencyRoots} memoization cache. Intended
 * for tests that mutate the filesystem inside a temp dir between calls.
 */
export function clearLinkedDependencyRootsCache(): void {
	linkedDependencyRootsCache.clear();
}

/**
 * Names of the app's declared dependencies (every section) whose installed
 * directory, found as Node resolves it from `projectRoot`, is a real path
 * outside any `node_modules` dir: workspace packages and `link:`/`file:`
 * checkouts, not registry installs.
 * @param projectRoot app root to inspect
 */
export function getLinkedDependencyNames(projectRoot: string = getProjectRootPath()): string[] {
	const names: string[] = [];
	try {
		const pkg = JSON.parse(readFileSync(join(projectRoot, 'package.json'), 'utf-8'));
		const declared = new Set(['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies'].flatMap((section) => Object.keys(pkg[section] ?? {})));
		for (const name of declared) {
			for (let dir = resolve(projectRoot); ; dir = dirname(dir)) {
				const installed = join(dir, 'node_modules', name);
				if (existsSync(installed)) {
					if (!realpathSync(installed).split(sep).includes('node_modules')) names.push(name);
					break;
				}
				if (dir === dirname(dir)) break;
			}
		}
	} catch {}
	return names;
}

/**
 * Compute the dev server's `server.fs.allow` list for `projectRoot`.
 *
 * Returns the existing `[monorepoRoot, projectRoot]` pair when a distinct
 * monorepo workspace root exists, extended with the workspace root of
 * every linked dependency checkout (`getMonorepoWorkspaceRoot(root)` so
 * sibling workspace packages' private `node_modules` stay readable, with
 * the linked dir itself as fallback) — skipping entries equal to or
 * inside `projectRoot`. Returns `[]` when nothing needs widening so the
 * caller can leave `fs.allow` unset and keep Vite's default.
 * @param projectRoot app root to inspect
 */
export function getDevServerFsAllow(projectRoot: string = getProjectRootPath()): string[] {
	const resolvedProject = resolve(projectRoot);
	// Linked roots come back realpath'd, so containment checks need the
	// real project root too (/var vs /private/var on macOS).
	let realProject = resolvedProject;
	try {
		realProject = realpathSync(resolvedProject);
	} catch {}
	const allow: string[] = [];
	const seen = new Set<string>();
	const push = (dir: string | null) => {
		if (dir && !seen.has(dir)) {
			seen.add(dir);
			allow.push(dir);
		}
	};
	const monorepoRoot = findMonorepoWorkspaceRoot(resolvedProject);
	if (monorepoRoot && monorepoRoot !== resolvedProject) {
		push(monorepoRoot);
	}
	const linkedRoots: string[] = [];
	for (const root of getLinkedDependencyRoots(resolvedProject)) {
		const allowRoot = getMonorepoWorkspaceRoot(root) ?? root;
		if (allowRoot === resolvedProject || allowRoot === realProject || allowRoot.startsWith(realProject + sep)) {
			continue;
		}
		linkedRoots.push(allowRoot);
	}
	if (!allow.length && !linkedRoots.length) {
		return [];
	}
	push(resolvedProject);
	for (const root of linkedRoots) {
		push(root);
	}
	return allow;
}

// Get current directory for ES modules (equivalent to __dirname)
export const __dirname = import.meta.dirname;

interface IPackageJson {
	name?: string;
	main?: string;
	dependencies?: {
		[name: string]: string;
	};
	devDependencies?: {
		[name: string]: string;
	};
	// todo: add additional fields as we require them
}

/**
 * Utility function to get the contents of the project package.json
 */
export function getPackageJson() {
	return require(getProjectFilePath('package.json')) as IPackageJson;
}

/**
 * Utility to get project files relative to the project root.
 * @param filePath path to get
 */
export function getProjectFilePath(filePath: string): string {
	return resolve(getProjectRootPath(), filePath);
}

/**
 * The tsconfig @nativescript/vite type-checks the app with: `tsconfig.app.json`
 * in the project root (`process.cwd()`), else `tsconfig.json` there.
 * @returns its absolute path, or `undefined` when the project has neither.
 */
export function getProjectTSConfigPath(): string | undefined {
	return [getProjectFilePath('tsconfig.app.json'), getProjectFilePath('tsconfig.json')].find((path) => existsSync(path));
}

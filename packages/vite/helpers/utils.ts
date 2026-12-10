import path from 'path';
import fs from 'fs';
import { transformSync } from 'esbuild';
import { createRequire } from 'node:module';
import { getPackageJson, getProjectFilePath, getProjectRootPath } from './project.js';
import { platformFallbacks, type Platform } from './platform-types.js';

const require = createRequire(import.meta.url);
// get the name from the package for the output
const packageJson = getPackageJson();

export function nsConfigToJson() {
	const tsPath = getProjectFilePath('nativescript.config.ts');
	const tsCode = fs.readFileSync(tsPath, 'utf-8');

	// a) Transpile your TS config to CommonJS so we can require() it
	const { code: cjsCode } = transformSync(tsCode, {
		loader: 'ts',
		format: 'cjs',
		target: 'esnext',
	});

	// b) Evaluate it in a VM-style sandbox to pull out the default export
	const module = { exports: {} as any };
	const requireFunc = (id: string) => require(id);
	new Function('exports', 'require', 'module', '__filename', '__dirname', cjsCode)(module.exports, requireFunc, module, tsPath, path.dirname(tsPath));
	const configObject: Record<string, any> = module.exports.default ?? module.exports;
	// ensure the config has a name
	configObject.name = packageJson.name;
	// ensure the main entry is set to "bundle"
	configObject.main = 'bundle';
	return configObject;
}

/**
 * Resolves the NativeScript platform-specific file for a given module ID.
 * @param id The module ID to resolve.
 * @param platform The target platform (e.g., "ios", "android").
 * @returns The resolved file path or undefined if not found.
 */
export function resolveNativeScriptPlatformFile(id: string, platform: string): string | undefined {
	const ext = path.extname(id);
	return resolveNativeScriptPlatformModule(id.slice(0, -ext.length), [ext], platform);
}

/**
 * Resolves an extensionless module path the way Node and webpack do: every
 * file candidate (`base.<platform>.ext`, then `base.ext`, per extension)
 * before any directory barrel (`base/index.<platform>.ext`), so a package
 * shipping both `platform.js` and a `platform/` directory gets the file.
 */
export function resolveNativeScriptPlatformModule(base: string, extensions: readonly string[], platform: string): string | undefined {
	const platforms = platformFallbacks(platform);
	for (const ext of extensions) {
		for (const p of platforms) {
			const platformFile = `${base}.${p}${ext}`;
			if (isFile(platformFile)) {
				return platformFile;
			}
		}
		if (isFile(base + ext)) {
			return base + ext;
		}
	}
	// core uses indices for many barrels
	for (const ext of extensions) {
		for (const p of platforms) {
			const platformIndex = `${base}/index.${p}${ext}`;
			if (isFile(platformIndex)) {
				return platformIndex;
			}
		}
	}
	return undefined;
}

function isFile(file: string): boolean {
	try {
		return fs.statSync(file).isFile();
	} catch {
		return false;
	}
}

/**
 * Utility to get all dependencies from the project package.json.
 * The result combines dependencies and devDependencies
 *
 * @returns string[] dependencies
 */
export function getAllDependencies(): string[] {
	return [...Object.keys(packageJson.dependencies ?? {}), ...Object.keys(packageJson.devDependencies ?? {})];
}

/**
 * Utility to get the path (usually nested in node_modules) of a dependency.
 *
 * @param dependencyName
 */
export function getDependencyPath(dependencyName: string): string | null {
	try {
		const resolvedPath = require.resolve(`${dependencyName}/package.json`, {
			paths: [getProjectRootPath()],
		});

		return path.dirname(resolvedPath);
	} catch (err) {
		return null;
	}
}

let cachedAppPath: string | undefined;

function normalizePathSegment(segment?: string | null): string | undefined {
	if (!segment) return undefined;
	const normalized = segment
		.replace(/\\/g, '/')
		.replace(/^\.\/+/, '')
		.replace(/^\/+/, '')
		.replace(/\/+$/, '');
	return normalized || undefined;
}

function deriveAppPathFromPackage(): string | undefined {
	const mainEntry = packageJson?.main;
	const normalized = normalizePathSegment(mainEntry);
	if (!normalized) return undefined;
	const segments = normalized.split('/').filter(Boolean);
	if (segments.length >= 2) {
		return segments[0];
	}
	return undefined;
}

function computeProjectAppPath(): string {
	if (cachedAppPath) return cachedAppPath;
	let candidate: string | undefined;
	try {
		const config = nsConfigToJson();
		candidate = normalizePathSegment((config as any)?.appPath);
	} catch {}
	if (!candidate) {
		candidate = deriveAppPathFromPackage();
	}
	cachedAppPath = candidate || 'src';
	return cachedAppPath;
}

export function getProjectAppPath(): string {
	return computeProjectAppPath();
}

export function getProjectAppRelativePath(subPath = ''): string {
	const base = computeProjectAppPath();
	const cleanSub = normalizePathSegment(subPath);
	if (!cleanSub) return base;
	return `${base}/${cleanSub}`.replace(/\/+/g, '/');
}

export function getProjectAppVirtualPath(subPath = ''): string {
	const rel = getProjectAppRelativePath(subPath).replace(/^\/+/, '');
	return `/${rel.replace(/\/+/g, '/')}`;
}

/**
 * Resolve the project's global stylesheet: webpack's app-css-loader lookup of
 * `app.<platform>.scss`, `app.<platform>.css`, `app.scss`, `app.css`, then
 * `styles.css`, common in web projects that share a codebase with NativeScript
 * (e.g. Vite / TanStack Start). All call sites share this single resolver so
 * the entry generator, the virtual-module loader, and the HMR watcher always
 * agree on the same file.
 * @param platform The build platform; platform-suffixed files are skipped when undefined.
 * @param projectRoot The project root.
 * @returns The absolute path of the first candidate that exists, or `null` when none are present.
 */
export function resolveProjectGlobalCssPath(platform: Platform | undefined, projectRoot: string = getProjectRootPath()): string | null {
	const candidates = [...(platform ? [`app.${platform}.scss`, `app.${platform}.css`] : []), 'app.scss', 'app.css', 'styles.css'];
	for (const name of candidates) {
		const abs = path.resolve(projectRoot, getProjectAppRelativePath(name));
		if (fs.existsSync(abs)) {
			return abs;
		}
	}
	return null;
}

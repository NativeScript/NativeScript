import { existsSync, readFileSync } from 'fs';
import { dirname, join, resolve } from 'path';

export function getProjectRootPath(): string {
	return process.cwd();
}

interface IPackageJson {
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

export function getProjectTSConfigPath(): string | undefined {
	return [
		getProjectFilePath('tsconfig.app.json'),
		getProjectFilePath('tsconfig.json'),
	].find((path) => existsSync(path));
}

function readText(filePath: string): string {
	return existsSync(filePath) ? readFileSync(filePath, 'utf8') : '';
}

function hasJsonField(filePath: string, field: string): boolean {
	try {
		return !!JSON.parse(readText(filePath))?.[field];
	} catch {
		return false;
	}
}

function isWorkspaceRoot(dir: string): boolean {
	return (
		['lerna.json', 'nx.json', 'rush.json', 'turbo.json'].some((marker) =>
			existsSync(join(dir, marker)),
		) ||
		// pnpm also keeps plain settings in this file, outside workspaces
		['pnpm-workspace.yaml', 'pnpm-workspace.yml'].some((marker) =>
			/^packages\s*:/m.test(readText(join(dir, marker))),
		) ||
		['deno.json', 'deno.jsonc'].some((marker) =>
			hasJsonField(join(dir, marker), 'workspace'),
		) ||
		hasJsonField(join(dir, 'package.json'), 'workspaces')
	);
}

export function getDirectoriesUp(dir: string): string[] {
	const parent = dirname(dir);
	return parent === dir ? [dir] : [dir, ...getDirectoriesUp(parent)];
}

/**
 * Utility to find the nearest monorepo workspace root, from the project root
 * upwards. Recognizes the same workspaces as @nativescript/vite.
 *
 * @returns string | null - the workspace root or null if there is none
 */
export function findWorkspaceRoot(): string | null {
	return (
		getDirectoriesUp(resolve(getProjectRootPath())).find(isWorkspaceRoot) ??
		null
	);
}

// unused helper, but keeping it here as we may need it
// todo: remove if unused for next few releases
// function findFile(fileName, currentDir): string | null {
// 	// console.log(`findFile(${fileName}, ${currentDir})`)
// 	const path = resolve(currentDir, fileName);
//
// 	if (existsSync(path)) {
// 		return path;
// 	}
//
// 	// bail if we reached the root dir
// 	if (currentDir === resolve('/')) {
// 		return null;
// 	}
//
// 	// traverse to the parent folder
// 	return findFile(fileName, resolve(currentDir, '..'));
// }

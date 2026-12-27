import { existsSync, readFileSync } from 'node:fs';
import * as path from 'node:path';
import { getAllDependencies } from './utils.js';
import { findMonorepoWorkspaceRoot, getProjectRootPath } from './project.js';

/**
 * A flavor declared by a framework package in its own package.json:
 *
 *   "nativescript": { "vite": { "flavor": "octane", "config": { "import": "octaneConfig", "from": "@nativescript-community/vite-octane" } } }
 *
 * The dependency that carries it identifies the flavor for detection, and
 * `config` tells `nativescript-vite init` which helper to scaffold.
 * `buildDependencies` lists packages `init` adds to the app's devDependencies,
 * each versioned from the first of its `versionFrom` app dependencies, else
 * from the declaring package's `peerDependencies`.
 */
export interface DeclaredViteFlavor {
	flavor: string;
	package: string;
	config?: { import: string; from: string };
	buildDependencies?: DeclaredBuildDependency[];
	/** The declaring package's `peerDependencies`. */
	peerDependencies?: Record<string, string>;
}

export interface DeclaredBuildDependency {
	name: string;
	versionFrom?: string[];
}

/**
 * Flavors detected by a framework dependency whose Vite support ships in a
 * separate package; `init` needs that package installed to scaffold the config.
 */
export const EXTERNAL_FLAVOR_PACKAGES: Readonly<Record<string, string>> = {
	angular: '@nativescript/vite-angular',
	react: '@nativescript-community/vite-react',
	solid: '@nativescript-community/vite-solid',
	svelte: '@nativescript-community/vite-svelte',
	vue: '@nativescript-community/vite-vue',
};

function readBuildDependencies(value: unknown): DeclaredBuildDependency[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return value.flatMap((entry): DeclaredBuildDependency[] => {
		if (typeof entry === 'string' && entry) return [{ name: entry }];
		if (entry && typeof entry.name === 'string' && entry.name) {
			const versionFrom = Array.isArray(entry.versionFrom) ? entry.versionFrom.filter((name: unknown): name is string => typeof name === 'string') : undefined;
			return [{ name: entry.name, ...(versionFrom?.length ? { versionFrom } : {}) }];
		}
		return [];
	});
}

function readDeclaredViteFlavor(dependency: string): DeclaredViteFlavor | null {
	const projectRoot = getProjectRootPath();
	const roots = [projectRoot, findMonorepoWorkspaceRoot(projectRoot)].filter((root): root is string => !!root);
	for (const root of roots) {
		const manifest = path.join(root, 'node_modules', dependency, 'package.json');
		if (!existsSync(manifest)) continue;
		try {
			const json = JSON.parse(readFileSync(manifest, 'utf8'));
			const vite = json?.nativescript?.vite;
			if (vite && typeof vite.flavor === 'string' && vite.flavor) {
				const config = vite.config && typeof vite.config.import === 'string' && typeof vite.config.from === 'string' ? { import: vite.config.import, from: vite.config.from } : undefined;
				const buildDependencies = readBuildDependencies(vite.buildDependencies);
				return { flavor: vite.flavor, package: dependency, config, ...(buildDependencies?.length ? { buildDependencies, peerDependencies: json.peerDependencies ?? {} } : {}) };
			}
		} catch {}
		return null;
	}
	return null;
}

/** The first installed dependency that declares a Vite flavor, if any. */
export function findDeclaredViteFlavor(): DeclaredViteFlavor | null {
	for (const dependency of getAllDependencies()) {
		const declared = readDeclaredViteFlavor(dependency);
		if (declared) return declared;
	}
	return null;
}

let targetFlavor: string;

/**
 * Seed the flavor singleton from an explicit source of truth — the flavor the
 * user's config declared (e.g. `angularConfig()` → `baseConfig({ flavor:
 * 'angular' })`). Dependency-based detection reads only the project's OWN
 * package.json, which misses hoisted framework packages in monorepos (an Nx
 * app depending on a root-level `@nativescript/angular` detects as
 * 'javascript'). A wrong flavor silently disables flavor-gated build steps.
 */
export function setProjectFlavor(flavor: string): void {
	if (flavor) {
		targetFlavor = flavor;
	}
}

export function getProjectFlavor(): string {
	if (!targetFlavor) {
		const detectedFlavor = determineProjectFlavor();
		if (detectedFlavor) {
			targetFlavor = detectedFlavor;
		} else {
			targetFlavor = 'javascript'; // default to javascript if undetectable
		}
	}
	return targetFlavor;
}
/**
 * Utility to determine the project flavor based on installed dependencies
 * (vue, angular, react, svelete, typescript, javascript...)
 */
export function determineProjectFlavor(): string | false {
	const dependencies = getAllDependencies();

	if (dependencies.includes('nativescript-vue')) {
		return 'vue';
	}

	if (dependencies.includes('@nativescript/angular')) {
		return 'angular';
	}

	if (dependencies.includes('@nativescript-community/react')) {
		return 'react';
	}

	if (dependencies.includes('@nativescript-community/solid-js') || dependencies.includes('solid-js')) {
		return 'solid';
	}

	if (dependencies.includes('svelte-native') || dependencies.includes('@nativescript-community/svelte-native')) {
		return 'svelte';
	}

	const declared = findDeclaredViteFlavor();
	if (declared) {
		return declared.flavor;
	}

	// the order is important - angular, react, and svelte also include these deps
	// but should return prior to this condition!
	if (dependencies.includes('@nativescript/core') && dependencies.includes('typescript')) {
		return 'typescript';
	}

	if (dependencies.includes('@nativescript/core')) {
		return 'javascript';
	}

	console.info(`
		Could not determine project flavor.
		Please use the matching <flavor>Config helper from '@nativescript/vite' or the framework's own Vite package in your vite config to explicitly set the base config.
	`);

	return false;
}

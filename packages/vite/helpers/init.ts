import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'node:module';
import { determineProjectFlavor, EXTERNAL_FLAVOR_PACKAGES, findDeclaredViteFlavor, type DeclaredViteFlavor } from './flavor.js';
import { getProjectFilePath, getProjectRootPath } from './project.js';

interface PackageJson {
	name?: string;
	version?: string;
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
	scripts?: Record<string, string>;
	[key: string]: any;
}

const RUNTIME_DEPS = {
	'@valor/nativescript-websockets': '^2.0.4',
} as const;

interface BuildDependency {
	name: string;
	/** App dependencies whose range the package versions with, ahead of the peer range. */
	versionFrom?: readonly string[];
}

/** Packages a built-in flavor's Vite config loads. */
const FLAVOR_BUILD_DEPS: Record<string, readonly BuildDependency[]> = {
	vue: [{ name: '@vitejs/plugin-vue' }, { name: '@vitejs/plugin-vue-jsx' }, { name: 'vue-tsc' }],
	solid: [{ name: '@solidjs/vite-plugin' }],
};

function readPackageJson(): PackageJson {
	const pkgPath = getProjectFilePath('package.json');
	const raw = fs.readFileSync(pkgPath, 'utf8');
	return JSON.parse(raw) as PackageJson;
}

function writePackageJson(pkg: PackageJson) {
	const pkgPath = getProjectFilePath('package.json');
	fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
}

const TVOS_RUNTIME = '@nativescript/tvos';
const OTHER_RUNTIMES = ['@nativescript/ios', '@nativescript/android', '@nativescript/visionos'];

/** True when the only platform runtime the app declares is tvOS. */
export function targetsOnlyTvos(pkg: PackageJson): boolean {
	const declared = (name: string) => !!(pkg.dependencies?.[name] ?? pkg.devDependencies?.[name]);
	return declared(TVOS_RUNTIME) && !OTHER_RUNTIMES.some(declared);
}

function ensureDependencies(pkg: PackageJson) {
	pkg.dependencies = pkg.dependencies ?? {};

	for (const [name, version] of Object.entries(RUNTIME_DEPS)) {
		pkg.dependencies[name] = version;
	}
}

/**
 * Adds the flavor's build plugins to devDependencies; returns the names it
 * added. A flavor a dependency declares brings its own list and peer ranges.
 */
export function ensureFlavorBuildDependencies(pkg: PackageJson, flavor: string, declaredFlavor?: DeclaredViteFlavor | null): string[] {
	const external = declaredFlavor?.flavor === flavor ? declaredFlavor : undefined;
	const peers: Record<string, string> = external ? (external.peerDependencies ?? {}) : (createRequire(import.meta.url)('../package.json').peerDependencies ?? {});
	const added: string[] = [];
	const declared = (name: string): string | undefined => pkg.dependencies?.[name] ?? pkg.devDependencies?.[name];
	for (const { name, versionFrom = [] } of external ? (external.buildDependencies ?? []) : (FLAVOR_BUILD_DEPS[flavor] ?? [])) {
		if (declared(name)) continue;
		const version = versionFrom.map(declared).find(Boolean) ?? peers[name];
		if (!version) continue;
		pkg.devDependencies = { ...pkg.devDependencies, [name]: version };
		added.push(name);
	}
	return added;
}

function ensureGitignore() {
	const root = getProjectRootPath();
	const gitignorePath = path.join(root, '.gitignore');
	let contents = '';
	if (fs.existsSync(gitignorePath)) {
		contents = fs.readFileSync(gitignorePath, 'utf8');
	}
	if (!contents.split(/\r?\n/).includes('.ns-vite-build')) {
		if (contents.length && !contents.endsWith('\n')) {
			contents += '\n';
		}
		contents += '.ns-vite-build\n';
		fs.writeFileSync(gitignorePath, contents, 'utf8');
	}
}

function resolveFlavor(): string {
	const flavor = determineProjectFlavor();
	if (!flavor) {
		return 'javascript';
	}
	return flavor;
}

function getFlavorImportAndConfig(flavor: string): { importLine: string; configExpr: string } {
	switch (flavor) {
		case 'react':
			return {
				importLine: "import { reactConfig } from '@nativescript/vite/react';",
				configExpr: 'reactConfig({ mode })',
			};
		case 'solid':
			return {
				importLine: "import { solidConfig } from '@nativescript/vite/solid';",
				configExpr: 'solidConfig({ mode })',
			};
		case 'vue':
			return {
				importLine: "import { vueConfig } from '@nativescript/vite/vue';",
				configExpr: 'vueConfig({ mode })',
			};
		case 'typescript':
			return {
				importLine: "import { typescriptConfig } from '@nativescript/vite/typescript';",
				configExpr: 'typescriptConfig({ mode })',
			};
		case 'javascript':
			return javascriptImportAndConfig();
		default: {
			const declared = findDeclaredViteFlavor();
			if (declared?.flavor === flavor && declared.config) {
				return {
					importLine: `import { ${declared.config.import} } from '${declared.config.from}';`,
					configExpr: `${declared.config.import}({ mode })`,
				};
			}
			return javascriptImportAndConfig();
		}
	}
}

function javascriptImportAndConfig(): { importLine: string; configExpr: string } {
	return {
		importLine: "import { javascriptConfig } from '@nativescript/vite/javascript';",
		configExpr: 'javascriptConfig({ mode })',
	};
}

const VITE_CONFIG_NAMES = ['vite.config.mts', 'vite.config.ts', 'vite.config.mjs', 'vite.config.js', 'vite.config.cts', 'vite.config.cjs'];

function ensureViteConfig(flavor: string) {
	const root = getProjectRootPath();
	const existing = VITE_CONFIG_NAMES.find((name) => fs.existsSync(path.join(root, name)));
	if (existing) {
		return;
	}
	// `.mts` keeps the config ESM regardless of the app package.json `type`,
	// which NativeScript apps leave unset — a `.ts` config there is CJS-scoped
	// and trips Vite's `configLoader: 'native'` forward-compat warning.
	const fileName = 'vite.config.mts';
	const { importLine, configExpr } = getFlavorImportAndConfig(flavor);
	const contents = `import { defineConfig } from 'vite';\n${importLine}\n\nexport default defineConfig(({ mode }) => ${configExpr});\n`;
	fs.writeFileSync(path.join(root, fileName), contents, 'utf8');
}

const NS_CONFIG_NAMES = ['nativescript.config.ts', 'nativescript.config.js'];

function readsViteBundler(filePath: string): boolean {
	return fs.existsSync(filePath) && /\bbundler\s*:\s*['"`]vite['"`]/.test(fs.readFileSync(filePath, 'utf8'));
}

// The CLI owns nativescript.config edits; `ns config set` exits 0 even when the
// edit fails, so the file is read back to tell.
function ensureViteBundler() {
	const root = getProjectRootPath();
	const fileName = NS_CONFIG_NAMES.find((name) => fs.existsSync(path.join(root, name)));
	const filePath = fileName ? path.join(root, fileName) : undefined;
	if (filePath && readsViteBundler(filePath)) {
		return;
	}
	if (filePath) {
		spawnSync('ns', ['config', 'set', 'bundler', 'vite'], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
		if (readsViteBundler(filePath)) {
			return;
		}
	}
	console.warn(`[@nativescript/vite] Set bundler: 'vite' in ${fileName ?? 'nativescript.config.ts'} (or run \`ns config set bundler vite\`).`);
}

export async function runInit() {
	const flavor = resolveFlavor();
	const declaredFlavor = findDeclaredViteFlavor();
	const flavorPackage = EXTERNAL_FLAVOR_PACKAGES[flavor];
	if (flavorPackage && declaredFlavor?.flavor !== flavor) {
		console.error(`[@nativescript/vite] This is a ${flavor} app: install ${flavorPackage} (npm i -D ${flavorPackage}), then run init again.`);
		process.exitCode = 1;
		return;
	}
	const pkg = readPackageJson();
	const tvosOnly = targetsOnlyTvos(pkg);
	// The WebSocket plugin has no tvOS framework slice and would fail the tvOS link.
	if (!tvosOnly) ensureDependencies(pkg);
	const addedBuildDeps = ensureFlavorBuildDependencies(pkg, flavor, declaredFlavor);
	writePackageJson(pkg);
	ensureGitignore();
	ensureViteConfig(flavor);
	ensureViteBundler();
	console.log('[@nativescript/vite] Project initialized for Vite dev server.');
	if (tvosOnly) {
		console.log(`[@nativescript/vite] tvOS-only app: ${Object.keys(RUNTIME_DEPS).join(', ')} not added; tvOS HMR does not need it. Add it if the app also targets iOS, visionOS or Android.`);
	}
	if (addedBuildDeps.length) {
		console.log(`[@nativescript/vite] Added ${addedBuildDeps.join(', ')} to devDependencies; run your package manager's install.`);
	}
}

import fs from 'fs';
import path from 'path';
import { determineProjectFlavor, findDeclaredViteFlavor } from './flavor.js';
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

function readPackageJson(): PackageJson {
	const pkgPath = getProjectFilePath('package.json');
	const raw = fs.readFileSync(pkgPath, 'utf8');
	return JSON.parse(raw) as PackageJson;
}

function writePackageJson(pkg: PackageJson) {
	const pkgPath = getProjectFilePath('package.json');
	fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
}

function ensureDependencies(pkg: PackageJson) {
	pkg.dependencies = pkg.dependencies ?? {};

	for (const [name, version] of Object.entries(RUNTIME_DEPS)) {
		pkg.dependencies[name] = version;
	}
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
		case 'angular':
			return {
				importLine: "import { angularConfig } from '@nativescript/vite/angular';",
				configExpr: 'angularConfig({ mode })',
			};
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

/** Returns the project's Vite config file name, scaffolding `vite.config.mts` when there is none. */
function ensureViteConfig(): string {
	const root = getProjectRootPath();
	const existing = VITE_CONFIG_NAMES.find((name) => fs.existsSync(path.join(root, name)));
	if (existing) {
		return existing;
	}
	// `.mts` keeps the config ESM regardless of the app package.json `type`,
	// which NativeScript apps leave unset — a `.ts` config there is CJS-scoped
	// and trips Vite's `configLoader: 'native'` forward-compat warning.
	const fileName = 'vite.config.mts';
	const flavor = resolveFlavor();
	const { importLine, configExpr } = getFlavorImportAndConfig(flavor);
	const contents = `import { defineConfig } from 'vite';\n${importLine}\n\nexport default defineConfig(({ mode }) => ${configExpr});\n`;
	fs.writeFileSync(path.join(root, fileName), contents, 'utf8');
	return fileName;
}

const NS_CONFIG_NAMES = ['nativescript.config.ts', 'nativescript.config.js'];

/**
 * Sets `bundler` and `bundlerConfigPath` on the object literal a
 * `nativescript.config` file exports. Returns false when that object can't be
 * located, leaving the file untouched.
 */
export function applyViteBundlerSettings(source: string, viteConfigName: string): string | false {
	const settings: Array<[key: string, value: string]> = [
		['bundler', 'vite'],
		['bundlerConfigPath', viteConfigName],
	];
	let out = source;
	const missing: Array<[string, string]> = [];
	for (const [key, value] of settings) {
		const existing = new RegExp(`(\\b${key}\\s*:\\s*)(['"\`])[^'"\`]*\\2`);
		if (existing.test(out)) {
			out = out.replace(existing, `$1'${value}'`);
		} else {
			missing.push([key, value]);
		}
	}
	if (!missing.length) {
		return out;
	}

	const openBrace = findExportedObjectBrace(out);
	if (openBrace < 0) {
		return false;
	}
	const afterBrace = out.slice(openBrace + 1);
	const indent = /^[^\S\n]*\n([ \t]+)\S/.exec(afterBrace)?.[1] ?? '\t';
	const lines = missing.map(([key, value]) => `\n${indent}${key}: '${value}',`).join('');
	const closesImmediately = /^\s*\}/.test(afterBrace);
	return out.slice(0, openBrace + 1) + lines + (closesImmediately ? '\n' + afterBrace.trimStart() : afterBrace);
}

function findExportedObjectBrace(source: string): number {
	const direct = /(?:export\s+default|module\.exports\s*=)\s*(?:defineConfig\s*\(\s*)?\{/.exec(source);
	if (direct) {
		return direct.index + direct[0].length - 1;
	}
	const exportedName = /(?:export\s+default|module\.exports\s*=)\s*([A-Za-z_$][\w$]*)\s*;?/.exec(source)?.[1];
	if (!exportedName) {
		return -1;
	}
	const declaration = new RegExp(`(?:const|let|var)\\s+${exportedName.replace(/\$/g, '\\$')}\\b[^=]*=\\s*\\{`).exec(source);
	return declaration ? declaration.index + declaration[0].length - 1 : -1;
}

function ensureNativeScriptConfig(viteConfigName: string) {
	const root = getProjectRootPath();
	const fileName = NS_CONFIG_NAMES.find((name) => fs.existsSync(path.join(root, name)));
	const manual = `bundler: 'vite', bundlerConfigPath: '${viteConfigName}'`;
	if (!fileName) {
		console.warn(`[@nativescript/vite] No nativescript.config.ts found; add { ${manual} } to your NativeScript config.`);
		return;
	}
	const filePath = path.join(root, fileName);
	const source = fs.readFileSync(filePath, 'utf8');
	const updated = applyViteBundlerSettings(source, viteConfigName);
	if (updated === false) {
		console.warn(`[@nativescript/vite] Could not update ${fileName}; add { ${manual} } to the exported config.`);
		return;
	}
	if (updated !== source) {
		fs.writeFileSync(filePath, updated, 'utf8');
	}
}

export async function runInit() {
	const pkg = readPackageJson();
	ensureDependencies(pkg);
	writePackageJson(pkg);
	ensureGitignore();
	const viteConfigName = ensureViteConfig();
	ensureNativeScriptConfig(viteConfigName);
	console.log('[@nativescript/vite] Project initialized for Vite dev server.');
}

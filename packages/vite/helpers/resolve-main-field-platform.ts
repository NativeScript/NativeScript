import path from 'path';
import fs from 'fs';
import { initSync, parse } from 'es-module-lexer';
import { normalizeModuleId } from './normalize-id.js';

/**
 * Given a resolved package directory and its `package.json` `main` field, return
 * the platform-specific entry file to use (as a `normalizeModuleId`-canonical
 * absolute id), or `null` when no platform rewrite applies and normal resolution
 * should handle it.
 *
 * Two cases (behavior preserved from the original inline implementations):
 *   1. `main` is extensionless → prefer `<main>.<platform>.js`, else `<main>.js`.
 *   2. `main` has an extension but the file is missing → try `<base>.<platform><ext>`.
 *
 * Note: when an extension-bearing `main` file DOES exist, this returns `null`
 * (the generic file wins) even if a `<base>.<platform><ext>` sibling exists.
 * That is the current, intentional-for-now behavior; revisiting it is tracked
 * separately (it would change resolution for packages shipping both).
 */
export function resolveMainFieldPlatformVariant(packagePath: string, mainField: string | undefined | null, platform: string): string | null {
	if (!mainField) return null;
	const mainFilePath = path.join(packagePath, mainField);

	// Case 1: extensionless main — add platform/.js extensions.
	if (!mainField.includes('.')) {
		const platformFile = path.join(packagePath, `${mainField}.${platform}.js`);
		if (fs.existsSync(platformFile)) return normalizeModuleId(platformFile);
		const jsFile = path.join(packagePath, `${mainField}.js`);
		if (fs.existsSync(jsFile)) return normalizeModuleId(jsFile);
		return null;
	}

	// Case 2: main has an extension but the file is missing — look for a platform variant.
	if (!fs.existsSync(mainFilePath)) {
		const ext = path.extname(mainField);
		const baseName = mainField.slice(0, -ext.length);
		const platformFile = path.join(packagePath, `${baseName}.${platform}${ext}`);
		if (fs.existsSync(platformFile)) return normalizeModuleId(platformFile);
		return null;
	}

	// Main file exists — let normal resolution handle it.
	return null;
}

function hasModuleSyntax(file: string): boolean {
	initSync();
	try {
		return parse(fs.readFileSync(file, 'utf8'))[3];
	} catch {
		return true;
	}
}

/**
 * True when a dev server with a dependency optimizer should leave a bare import
 * of the package to Vite's resolver, which pre-bundles it, instead of serving
 * the platform file: a served module must be ESM, and the file is CommonJS.
 * @param mainField The package's `main` field.
 * @param platformMain The file {@link resolveMainFieldPlatformVariant} returned for it.
 */
export function isPreBundledPlatformMain(mainField: string, platformMain: string): boolean {
	// Only an extensionless `main` resolves to the same file through `resolve.extensions`.
	return !mainField.includes('.') && !hasModuleSyntax(platformMain);
}

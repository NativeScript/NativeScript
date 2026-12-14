import path from 'path';
import fs from 'fs';
import { normalizeModuleId } from './normalize-id.js';
import { getPlatformSuffixes } from './platform-extensions.js';

/**
 * Given a resolved package directory and its `package.json` `main` field, return
 * the platform-specific entry file to use (as a `normalizeModuleId`-canonical
 * absolute id), or `null` when normal resolution should handle it.
 *
 * Only a `main` with an extension whose file is missing is rewritten, to
 * `<base>.<platform><ext>` (on visionOS / tvOS their own suffix, then `.ios`). Vite's
 * resolver can't reach that file. An extensionless `main` is left to Vite,
 * which tries `resolve.extensions` (platform variants first) and pre-bundles
 * the package in dev.
 *
 * When an extension-bearing `main` file exists, this returns `null` (the
 * generic file wins) even if a `<base>.<platform><ext>` sibling exists.
 */
export function resolveMainFieldPlatformVariant(packagePath: string, mainField: string | undefined | null, platform: string): string | null {
	if (!mainField) return null;
	const ext = path.extname(mainField);
	if (!ext || fs.existsSync(path.join(packagePath, mainField))) return null;
	const base = mainField.slice(0, -ext.length);
	const platformFile = getPlatformSuffixes(platform)
		.map((suffix) => path.join(packagePath, `${base}.${suffix}${ext}`))
		.find((file) => fs.existsSync(file));
	return platformFile ? normalizeModuleId(platformFile) : null;
}

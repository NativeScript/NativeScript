import path from 'path';
import fs from 'fs';
import { normalizeModuleId } from './normalize-id.js';
import { platformFallbacks } from './platform-types.js';

/**
 * Given a resolved package directory and its `package.json` `main` field, return
 * the platform-specific entry file to use (as a `normalizeModuleId`-canonical
 * absolute id), or `null` when normal resolution should handle it.
 *
 * Only a `main` with an extension whose file is missing is rewritten, to
 * `<base>.<platform><ext>`. Vite's resolver can't reach that file. An
 * extensionless `main` is left to Vite, which tries `resolve.extensions`
 * (platform variants first) and pre-bundles the package in dev.
 *
 * When an extension-bearing `main` file exists, this returns `null` (the
 * generic file wins) even if a `<base>.<platform><ext>` sibling exists.
 */
export function resolveMainFieldPlatformVariant(packagePath: string, mainField: string | undefined | null, platform: string): string | null {
	if (!mainField) return null;
	const ext = path.extname(mainField);
	if (!ext || fs.existsSync(path.join(packagePath, mainField))) return null;
	for (const p of platformFallbacks(platform)) {
		const platformFile = path.join(packagePath, `${mainField.slice(0, -ext.length)}.${p}${ext}`);
		if (fs.existsSync(platformFile)) return normalizeModuleId(platformFile);
	}
	return null;
}

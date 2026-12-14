import path from 'path';
import { existsSync, readdirSync } from 'fs';

/**
 * Return theme core generic CSS alias list converting imports like
 * nativescript-theme-core/css/core.light.css -> platform specific variant when available.
 */
export function getThemeCoreGenericAliases(themeCoreRoot: string | undefined, platform: string): any[] {
	if (!themeCoreRoot) return [];
	const cssDir = path.join(themeCoreRoot, 'css');
	if (!existsSync(cssDir)) return [];
	const entries = readdirSync(cssDir);
	const bases = new Set<string>();
	for (const file of entries) {
		const m = file.match(/^(.*)\.(android|ios)\.css$/);
		if (m) bases.add(m[1]);
	}
	const platformSuffix = platform === 'android' ? '.android.css' : '.ios.css';
	return Array.from(bases).map((base) => {
		const replacement = path.join(cssDir, base + platformSuffix);
		return {
			find: new RegExp(`^nativescript-theme-core\/css\/${base}\.css$`),
			replacement,
		};
	});
}

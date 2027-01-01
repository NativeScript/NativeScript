import path from 'path';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'fs';
import { PLATFORM_SUFFIX_ALT, isWindowsPlatform, platformCssExt } from './platform-types.js';

const PLATFORM_CSS_RE = new RegExp(`^(.*)\\.(?:${PLATFORM_SUFFIX_ALT})\\.css$`);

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
		const m = file.match(PLATFORM_CSS_RE);
		if (m) bases.add(m[1]);
	}
	const platformSuffix = platformCssExt(platform);
	const aliases: any[] = [];
	const missing: string[] = [];
	for (const base of bases) {
		let replacement = path.join(cssDir, base + platformSuffix);
		if (!existsSync(replacement)) {
			// theme-core ships only android/ios variants. Elsewhere (Windows, Linux, HarmonyOS, Tizen) the generic
			// import would fail the build; resolve it to an empty stylesheet instead of
			// another platform's theme, whose rules don't fit.
			if (!isWindowsPlatform(platform) && platform !== 'linux' && platform !== 'harmonyos' && platform !== 'tizen') continue;
			replacement = emptyStylesheet(themeCoreRoot);
			missing.push(base + '.css');
		}
		aliases.push({ find: new RegExp(`^nativescript-theme-core\/css\/${base}\.css$`), replacement });
	}
	if (missing.length && !warnedMissingThemes) {
		warnedMissingThemes = true;
		console.warn(`[ns-vite] nativescript-theme-core has no ${platformSuffix} variants; imports of ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? ', …' : ''} resolve to an empty stylesheet on ${platform}.`);
	}
	return aliases;
}

let warnedMissingThemes = false;

/** A real (empty) CSS file: `@import` reads files directly, so a virtual module won't do. */
function emptyStylesheet(themeCoreRoot: string): string {
	const dir = path.join(path.dirname(themeCoreRoot), '.cache', 'nativescript-vite');
	const file = path.join(dir, 'empty-theme.css');
	if (!existsSync(file)) {
		mkdirSync(dir, { recursive: true });
		writeFileSync(file, '/* nativescript-theme-core has no variant for this platform */\n');
	}
	return file;
}

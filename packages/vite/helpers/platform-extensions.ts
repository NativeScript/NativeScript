import { isWindowsPlatform, platformFallbacks } from './platform-types.js';

/**
 * `resolve.extensions` for `platform`: every platform variant ahead of every
 * generic file, so `index.ios.js` wins over a sibling `index.ts`. visionOS
 * resolves `.ios` files, and Xbox resolves `.xbox` then `.windows` files.
 */
export function getPlatformExtensions(platform: string): string[] {
	const base = ['.tsx', '.jsx', '.ts', '.js'];
	const suffixes = platform === 'android' || isWindowsPlatform(platform) || platform === 'linux' ? platformFallbacks(platform) : platform === 'ios' || platform === 'visionos' ? ['ios'] : [];
	const platformExts = suffixes.flatMap((suffix) => base.map((ext) => `.${suffix}${ext}`));
	return [...platformExts, ...base, '.mjs', '.json'];
}

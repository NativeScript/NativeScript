/**
 * File-variant suffixes for `platform`, most specific first: visionOS and tvOS
 * try their own files (`.visionos` / `.tvos`), then `.ios` files.
 */
export function getPlatformSuffixes(platform: string | undefined): string[] {
	switch (platform) {
		case 'android':
			return ['android'];
		case 'ios':
			return ['ios'];
		case 'visionos':
			return ['visionos', 'ios'];
		case 'tvos':
			return ['tvos', 'ios'];
		case 'windows':
			return ['windows'];
		case 'xbox':
			return ['xbox', 'windows'];
		case 'linux':
			return ['linux'];
		case 'harmonyos':
			return ['harmonyos'];
		case 'tizen':
			return ['tizen'];
		default:
			return [];
	}
}

/**
 * `resolve.extensions` for `platform`: every platform variant ahead of every
 * generic file, so `index.ios.js` wins over a sibling `index.ts`. On visionOS
 * and tvOS every `.visionos` / `.tvos` variant precedes every `.ios` one, and on
 * Xbox every `.xbox` variant precedes every `.windows` one.
 */
export function getPlatformExtensions(platform: string): string[] {
	const base = ['.tsx', '.jsx', '.ts', '.js'];
	const platformExts = getPlatformSuffixes(platform).flatMap((suffix) => base.map((ext) => `.${suffix}${ext}`));
	return [...platformExts, ...base, '.mjs', '.json'];
}

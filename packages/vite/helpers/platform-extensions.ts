/**
 * `resolve.extensions` for `platform`: every platform variant ahead of every
 * generic file, so `index.ios.js` wins over a sibling `index.ts`. visionOS
 * resolves `.ios` files.
 */
export function getPlatformExtensions(platform: string): string[] {
	const base = ['.tsx', '.jsx', '.ts', '.js'];
	const suffix = platform === 'android' || platform === 'windows' || platform === 'linux' ? platform : platform === 'ios' || platform === 'visionos' ? 'ios' : undefined;
	const platformExts = suffix ? base.map((ext) => `.${suffix}${ext}`) : [];
	return [...platformExts, ...base, '.mjs', '.json'];
}

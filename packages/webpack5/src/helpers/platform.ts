import { dirname, resolve } from 'path';

import { getPackageJson, getProjectRootPath } from './project';
import { error, info, warnOnce } from './log';
import { getValue } from './config';
import { env } from '../';

import AndroidPlatform from '../platforms/android';
import iOSPlatform from '../platforms/ios';
import visionOSPlatform from '../platforms/visionos';
import tvOSPlatform from '../platforms/tvos';
import WindowsPlatform from '../platforms/windows';
import LinuxPlatform from '../platforms/linux';
import HarmonyOSPlatform from '../platforms/harmonyos';
import TizenPlatform from '../platforms/tizen';
import XboxPlatform from '../platforms/xbox';

export interface INativeScriptPlatform {
	getEntryPath?(): string;

	getDistPath?(): string;
}

export type Platform = Extract<keyof typeof platforms, string>;

const platforms: {
	[name: string]: INativeScriptPlatform;
} = {
	android: AndroidPlatform,
	ios: iOSPlatform,
	visionos: visionOSPlatform,
	tvos: tvOSPlatform,
	windows: WindowsPlatform,
	linux: LinuxPlatform,
	harmonyos: HarmonyOSPlatform,
	tizen: TizenPlatform,
	xbox: XboxPlatform,
};

/**
 * Utility to register a new supported platform.
 *
 * @param {string} name The name of the platform (eg. web, desktop)
 * @param platform A platform definition of the platform specifics
 */
export function addPlatform(name: string, platform: INativeScriptPlatform) {
	info(`Adding platform ${name}`, platform);
	platforms[name] = platform;
}

/**
 * Utility to get the currently targeted platform definition
 */
export function getPlatform(): INativeScriptPlatform {
	return platforms[getPlatformName()];
}

/**
 * Utility to get all registered/available platforms
 */
export function getAvailablePlatforms(): string[] {
	return Object.keys(platforms);
}

/**
 * Utility to get the currently targeted platform name
 */
export function getPlatformName(): Platform {
	if (env?.android) {
		return 'android';
	}

	if (env?.ios) {
		return 'ios';
	}

	if (env?.visionos || env?.vision) {
		return 'visionos';
	}

	if (env?.tvos) {
		return 'tvos';
	}

	if (env?.xbox) {
		return 'xbox';
	}

	if (env?.windows) {
		return 'windows';
	}

	if (env?.linux) {
		return 'linux';
	}

	if (env?.harmonyos) {
		return 'harmonyos';
	}

	if (env?.tizen) {
		return 'tizen';
	}

	// support custom platforms
	if (env?.platform) {
		if (platforms[env.platform]) {
			return env.platform;
		}

		throw error(`
			Invalid platform: ${env.platform}

			Valid platforms: ${getAvailablePlatforms().join(', ')}
		`);
	}

	warnOnce(
		'getPlatformName',
		`
		You need to provide a target platform!

		Available platforms: ${Object.keys(platforms).join(', ')}

		Use --env.platform=<platform> or --env.android, --env.ios, --env.visionos, --env.tvos to specify the target platform.

		Defaulting to "ios".
	`,
	);

	return 'ios';
}

/**
 * Utility to get the entry file path for the currently targeted platform
 */
export function getEntryPath() {
	const platform = getPlatform();

	// use platform specific entry path
	if (platform.getEntryPath) {
		return platform.getEntryPath();
	}

	// try main from nativescript.config.ts
	const main = getValue('main');

	if (main) {
		return resolve(getProjectRootPath(), main);
	}

	// fallback to main field in package.json
	const packageJson = getPackageJson();

	return resolve(getProjectRootPath(), packageJson.main);
}

/**
 * Utility to get the entry file directory path for the currently targeted platform
 */
export function getEntryDirPath() {
	return dirname(getEntryPath());
}

/** Platform file suffixes to try, most specific first: Xbox falls back to Windows files. */
export function getPlatformFallbacks(
	platform: string = getPlatformName(),
): string[] {
	return platform === 'xbox' ? ['xbox', 'windows'] : [platform];
}

/** Xbox runs the Windows runtime, so `__WINDOWS__` / `global.isWindows` are true there too. */
export function isWindowsPlatform(
	platform: string = getPlatformName(),
): boolean {
	return platform === 'windows' || platform === 'xbox';
}

/**
 * Utility to get the dist file path for the currently targeted platform
 */
export function getDistPath() {
	const platform = getPlatform();

	// use platform specific entry path
	if (platform.getDistPath) {
		return platform.getDistPath();
	}

	// fallback to a generic platforms/<platform>/dist folder
	return `${env.buildPath ?? 'platforms'}/${getPlatformName()}/dist`;
}

/**
 * Utility to get the absolute dist file path for the currently targeted platform
 */
export function getAbsoluteDistPath() {
	return resolve(getProjectRootPath(), getDistPath());
}

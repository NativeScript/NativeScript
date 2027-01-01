/*
 * Enum holding platform names.
 */
export const platformNames = {
	android: 'Android',
	ios: 'iOS',
	visionos: 'visionOS',
	tvos: 'tvOS',
	apple: 'apple',
	windows: 'Windows',
	linux: 'Linux',
	harmonyos: 'HarmonyOS',
	tizen: 'Tizen',
};

export const isAndroid = !!__ANDROID__;
export const isTvOS = typeof __TVOS__ !== 'undefined' && !!__TVOS__;
export const isIOS = !!__IOS__ || !!__VISIONOS__ || isTvOS;
export const isVisionOS = !!__VISIONOS__;
export const isApple = !!__APPLE__;
export const isWindows = typeof __WINDOWS__ !== 'undefined' && !!__WINDOWS__;
export const isLinux = typeof __LINUX__ !== 'undefined' && !!__LINUX__;
export const isHarmonyOS = typeof __HARMONYOS__ !== 'undefined' && !!__HARMONYOS__;
export const isTizen = typeof __TIZEN__ !== 'undefined' && !!__TIZEN__;

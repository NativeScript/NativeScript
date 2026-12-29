import { INativeScriptPlatform } from '../helpers/platform';
import { env } from '../';

function getDistPath() {
	const project =
		process.env.USER_PROJECT_PLATFORMS_HARMONYOS ||
		`${env.buildPath ?? 'platforms'}/harmonyos`;
	return `${project}/entry/src/main/resources/resfile/app`;
}

const HarmonyOSPlatform: INativeScriptPlatform = {
	getDistPath,
};

export default HarmonyOSPlatform;

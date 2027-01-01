import { INativeScriptPlatform } from '../helpers/platform';
import { env } from '../';

function getDistPath() {
	const project =
		process.env.USER_PROJECT_PLATFORMS_TIZEN ||
		`${env.buildPath ?? 'platforms'}/tizen`;
	return `${project}/res/app`;
}

const TizenPlatform: INativeScriptPlatform = {
	getDistPath,
};

export default TizenPlatform;

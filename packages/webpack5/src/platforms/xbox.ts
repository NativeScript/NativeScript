import { basename } from 'path';

import { INativeScriptPlatform } from '../helpers/platform';
import { getProjectRootPath } from '../helpers/project';
import { env } from '../';
import { sanitizeName } from '../helpers/name';

/** Same layout as Windows: the CLI stages platforms/xbox/<app>/app next to the prebuilt UWP host. */
function getDistPath() {
	const appName = sanitizeName(basename(getProjectRootPath()));
	const platform = process.env.USER_PROJECT_PLATFORMS_XBOX
		? process.env.USER_PROJECT_PLATFORMS_XBOX
		: `${env.buildPath ?? 'platforms'}/xbox`;
	return `${platform}/${appName}/app`;
}

const XboxPlatform: INativeScriptPlatform = {
	getDistPath,
};

export default XboxPlatform;

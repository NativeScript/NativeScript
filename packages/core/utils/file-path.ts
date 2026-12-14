import { knownFolders, path } from '../file-system';
import { appRelativePath, fileUrlToPath } from './file-url';

export function resolveFilePath(pathOrUrl: string): string | null {
	if (typeof pathOrUrl !== 'string') {
		return null;
	}

	const appRelative = appRelativePath(pathOrUrl);
	if (appRelative !== null) {
		return path.join(knownFolders.currentApp().path, appRelative);
	}
	if (pathOrUrl.startsWith('/')) {
		return pathOrUrl;
	}

	return fileUrlToPath(pathOrUrl);
}

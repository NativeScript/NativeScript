const URL_SCHEME = /^([a-zA-Z][a-zA-Z\d+.-]*):/;

function removeDotSegments(path: string): string {
	const segments = path.slice(1).split('/');
	const output: string[] = [];
	segments.forEach((segment, index) => {
		const dots = segment.replace(/%2e/gi, '.');
		const isLast = index === segments.length - 1;
		if (dots === '..') {
			output.pop();
		} else if (dots !== '.') {
			output.push(segment);
			return;
		}
		if (isLast) {
			output.push('');
		}
	});

	return '/' + output.join('/');
}

function decodePath(path: string): string | null {
	try {
		return decodeURIComponent(path);
	} catch (e) {
		return null;
	}
}

function parseLocalUrl(url: string): { scheme: 'app' | 'file'; path: string } | null {
	const match = URL_SCHEME.exec(url);
	if (!match) {
		return null;
	}

	const scheme = match[1].toLowerCase();
	if (scheme !== 'app' && scheme !== 'file') {
		return null;
	}

	let rest = url.slice(match[0].length);
	const queryOrFragment = rest.search(/[?#]/);
	if (queryOrFragment !== -1) {
		rest = rest.slice(0, queryOrFragment);
	}

	if (rest.startsWith('//')) {
		const pathStart = rest.indexOf('/', 2);
		const host = pathStart === -1 ? rest.slice(2) : rest.slice(2, pathStart);
		// file: hosts are case-insensitive; app: hosts are opaque and kept as written.
		if (host !== '' && (scheme === 'file' ? host.toLowerCase() : host) !== 'localhost') {
			return null;
		}
		rest = pathStart === -1 ? '' : rest.slice(pathStart);
	}

	if (!rest.startsWith('/')) {
		return null;
	}

	const path = decodePath(removeDotSegments(rest));

	return path === null ? null : { scheme, path };
}

export function appRelativePath(pathOrUrl: string): string | null {
	if (typeof pathOrUrl !== 'string') {
		return null;
	}
	if (pathOrUrl.startsWith('~/')) {
		return pathOrUrl.slice(2);
	}

	const url = parseLocalUrl(pathOrUrl);

	return url?.scheme === 'app' ? url.path.replace(/^\/+/, '') : null;
}

export function fileUrlToPath(url: string): string | null {
	if (typeof url !== 'string') {
		return null;
	}

	const parsed = parseLocalUrl(url);

	return parsed?.scheme === 'file' ? parsed.path : null;
}

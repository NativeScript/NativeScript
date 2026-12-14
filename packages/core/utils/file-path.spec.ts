import { describe, it, expect, vi } from 'vitest';

vi.mock('../file-system', () => ({
	knownFolders: { currentApp: () => ({ path: '/data/app' }) },
	path: { join: (...paths: string[]) => paths.filter((p) => p !== '').join('/') },
}));

import { resolveFilePath } from './file-path';
import { isFileOrResourcePath } from './common';

describe('resolveFilePath', () => {
	it('resolves ~/ below the app root', () => {
		expect(resolveFilePath('~/a/b.png')).toBe('/data/app/a/b.png');
	});

	it.each(['app:///a/b.png', 'app://localhost/a/b.png', 'app:/a/b.png', 'APP:///a/b.png'])('resolves %s like ~/a/b.png', (url) => {
		expect(resolveFilePath(url)).toBe('/data/app/a/b.png');
	});

	it('keeps app: URLs with extra leading slashes below the app root', () => {
		expect(resolveFilePath('app:////a/b.png')).toBe('/data/app/a/b.png');
	});

	it('resolves app:/// to the app root', () => {
		expect(resolveFilePath('app:///')).toBe('/data/app');
	});

	it('percent-decodes app: URL paths', () => {
		expect(resolveFilePath('app:///my%20image.png')).toBe('/data/app/my image.png');
		expect(resolveFilePath('app:///caf%C3%A9/%23.png')).toBe('/data/app/café/#.png');
	});

	it('does not percent-decode ~/ or absolute paths', () => {
		expect(resolveFilePath('~/my%20image.png')).toBe('/data/app/my%20image.png');
		expect(resolveFilePath('/abs/my%20image.png')).toBe('/abs/my%20image.png');
	});

	it('drops the query and fragment of URLs', () => {
		expect(resolveFilePath('app:///a.png?v=1#top')).toBe('/data/app/a.png');
		expect(resolveFilePath('file:///abs/a.png?v=1#top')).toBe('/abs/a.png');
	});

	it('resolves dot segments of URLs without leaving the root', () => {
		expect(resolveFilePath('app:///a/../b.png')).toBe('/data/app/b.png');
		expect(resolveFilePath('app:///../b.png')).toBe('/data/app/b.png');
		expect(resolveFilePath('app:///a/%2e%2e/b.png')).toBe('/data/app/b.png');
		expect(resolveFilePath('file:///abs/./a/../b.png')).toBe('/abs/b.png');
	});

	it.each(['file:///abs/a.png', 'file://localhost/abs/a.png', 'file://LOCALHOST/abs/a.png', 'file:/abs/a.png'])('resolves %s to its absolute path', (url) => {
		expect(resolveFilePath(url)).toBe('/abs/a.png');
	});

	it('percent-decodes file: URL paths', () => {
		expect(resolveFilePath('file:///abs/my%20image.png')).toBe('/abs/my image.png');
	});

	it('keeps file:///app/ paths as written', () => {
		expect(resolveFilePath('file:///app/a.png')).toBe('/app/a.png');
	});

	it('returns absolute paths unchanged', () => {
		expect(resolveFilePath('/abs/a.png')).toBe('/abs/a.png');
	});

	it.each(['app:x.png', 'app:', 'app://', 'app://localhost', 'app://other/x.png', 'app://LOCALHOST/x.png', 'app://user@localhost/x.png', 'app://localhost:80/x.png', 'app:///bad%zz.png', 'file://other/x.png', 'file:x.png', 'res://icon', 'sys://photo', 'data:image/png;base64,AAAA', 'http://example.com/a.png', 'https://example.com/a.png', 'font://&#xf1e0;', 'a/b.png', './a.png', '~', '~a.png', ''])('returns null for %s', (value) => {
		expect(resolveFilePath(value)).toBeNull();
	});

	it('returns null for non-string values', () => {
		expect(resolveFilePath(undefined)).toBeNull();
		expect(resolveFilePath(null)).toBeNull();
		expect(resolveFilePath(42 as any)).toBeNull();
	});
});

describe('isFileOrResourcePath', () => {
	it.each(['~/a.png', '/abs/a.png', 'res://icon', 'sys://photo', 'app:///a.png', 'app://localhost/a.png', 'app:/a.png'])('accepts %s', (value) => {
		expect(isFileOrResourcePath(value)).toBe(true);
	});

	it.each(['app:x.png', 'app://other/x.png', 'app:///bad%zz.png', 'data:image/png;base64,AAAA', 'file:///abs/a.png', 'http://example.com/a.png', 'a.png', ''])('rejects %s', (value) => {
		expect(isFileOrResourcePath(value)).toBe(false);
	});

	it('rejects non-string values', () => {
		expect(isFileOrResourcePath(undefined)).toBe(false);
	});
});

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTsConfigData, matchesTsConfigPaths } from './ts-config-paths.js';

const tempDirs: string[] = [];

afterEach(() => {
	for (const root of tempDirs.splice(0)) {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

describe('matchesTsConfigPaths', () => {
	const paths = { '@org/lib': [], '@org/*': [], '~/*': [] };

	it('matches exact keys and wildcard patterns', () => {
		for (const spec of ['@org/lib', '@org/shared', '@org/shared/sub', '~/app']) {
			expect(matchesTsConfigPaths(paths, spec)).toBe(true);
		}
	});

	it('leaves other specifiers alone', () => {
		for (const spec of ['@org', '@other/lib', 'lodash', '~']) {
			expect(matchesTsConfigPaths(paths, spec)).toBe(false);
		}
		expect(matchesTsConfigPaths(undefined, '@org/lib')).toBe(false);
		expect(matchesTsConfigPaths({ '*': ['./node_modules/*'] }, 'lodash')).toBe(false);
	});
});

describe('getTsConfigData', () => {
	const cwd = process.cwd();

	function createProject(): { root: string; realRoot: string } {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-tsconfig-data-'));
		tempDirs.push(root);
		return { root, realRoot: fs.realpathSync(root) };
	}

	afterEach(() => {
		process.chdir(cwd);
	});

	it('reads path aliases from jsconfig.json when the project has no tsconfig', () => {
		const { root, realRoot } = createProject();
		fs.writeFileSync(path.join(root, 'jsconfig.json'), JSON.stringify({ compilerOptions: { baseUrl: './', paths: { '~/*': ['app/*'] } } }));
		process.chdir(root);

		expect(getTsConfigData({ platform: 'ios' }).paths).toEqual({ '~/*': [path.join(realRoot, 'app', '*')] });
	});

	it('prefers tsconfig.json over jsconfig.json', () => {
		const { root, realRoot } = createProject();
		fs.writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '@ts/*': ['src/*'] } } }));
		fs.writeFileSync(path.join(root, 'jsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '@js/*': ['app/*'] } } }));
		process.chdir(root);

		expect(getTsConfigData({ platform: 'ios' }).paths).toEqual({ '@ts/*': [path.join(realRoot, 'src', '*')] });
	});

	it('returns no aliases without warning when the project has neither file', () => {
		const { root } = createProject();
		process.chdir(root);
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			expect(getTsConfigData({ platform: 'ios' })).toEqual({ paths: {}, baseUrl: '.' });
			expect(warn).not.toHaveBeenCalled();
		} finally {
			warn.mockRestore();
		}
	});

	it('warns once about a catch-all path into node_modules', () => {
		const { root } = createProject();
		fs.writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '~/*': ['app/*'], '*': ['./node_modules/*'] } } }));
		process.chdir(root);
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			getTsConfigData({ platform: 'ios' });
			getTsConfigData({ platform: 'android' });
			expect(warn).toHaveBeenCalledTimes(1);
			expect(warn.mock.calls[0][0]).toContain('tsconfig.json maps "*"');
		} finally {
			warn.mockRestore();
		}
	});

	it('does not warn about scoped wildcard aliases', () => {
		const { root } = createProject();
		fs.writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '~/*': ['app/*'], '@org/*': ['libs/*'] } } }));
		process.chdir(root);
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			getTsConfigData({ platform: 'ios' });
			expect(warn).not.toHaveBeenCalled();
		} finally {
			warn.mockRestore();
		}
	});
});

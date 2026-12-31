import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createFallbackBuildSync, fallbackBuildFlags } from './offline-fallback-build.js';
import type { CliSyncFilesMessage } from './offline-snapshot.js';

describe('fallbackBuildFlags', () => {
	it("passes the dev server's env flags on, as a --no-hmr run would, without HMR or a type check", () => {
		const argv = ['node', 'vite.js', 'serve', '--config=vite.config.ts', '--', '--env.ios', '--env.hmr', '--env.sourceMap', '--env.typecheck=error', '--env.type-check', '--env.offlineFallback=build', '--env.bootFromFiles', '--env.hmrScope=app'];
		expect(fallbackBuildFlags(argv)).toEqual(['--env.ios', '--env.sourceMap', '--env.hmrScope=app']);
		expect(fallbackBuildFlags(['node', 'vite.js', 'serve'])).toEqual([]);
	});
});

describe('createFallbackBuildSync', () => {
	let dir: string;
	let sent: CliSyncFilesMessage[];
	const write = (file: string, content: string) => {
		fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
		fs.writeFileSync(path.join(dir, file), content);
	};
	const exists = (file: string) => fs.existsSync(path.join(dir, file));
	const manifest = () => JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
	const sync = () => createFallbackBuildSync({ dir, send: (message) => sent.push(message), now: () => new Date('2026-12-01T10:00:00.000Z') });

	beforeEach(() => {
		dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-fallback-build-')), 'ns-vite-dev-snapshot');
		fs.mkdirSync(dir);
		sent = [];
	});

	afterEach(() => {
		fs.rmSync(path.dirname(dir), { recursive: true, force: true });
	});

	it('syncs a build, deleting what an earlier session left, then writes the manifest naming its bundle.mjs', () => {
		write('main.ts-1a2b3c4d5e.mjs', 'snapshot module');
		write('manifest.json', '{}');
		write('package.json', JSON.stringify({ main: 'bundle', nativescript: {} }));
		const fallback = sync();
		fallback.start();
		write('bundle.mjs', 'v1');
		write('bundle.mjs.map', 'map');
		write('chunks/page-abc.mjs', 'page');

		expect(fallback.apply(['bundle.mjs', 'bundle.mjs.map', 'chunks/page-abc.mjs'])).toEqual(['bundle.mjs', 'chunks/page-abc.mjs', 'package.json']);

		expect(exists('main.ts-1a2b3c4d5e.mjs')).toBe(false);
		expect(exists('bundle.mjs.map')).toBe(true);
		expect(manifest()).toEqual({ modules: ['bundle.mjs'], kind: 'build', writtenAt: '2026-12-01T10:00:00.000Z' });
		// Android's static binding generator skips a directory whose package.json has no `nativescript` key.
		expect(JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'))).not.toHaveProperty('nativescript');
		expect(sent).toEqual([
			{
				type: 'nativescript:sync-files',
				files: ['ns-vite-dev-snapshot/bundle.mjs', 'ns-vite-dev-snapshot/chunks/page-abc.mjs', 'ns-vite-dev-snapshot/package.json', 'ns-vite-dev-snapshot/manifest.json'],
				removedFiles: ['ns-vite-dev-snapshot/main.ts-1a2b3c4d5e.mjs'],
			},
		]);
	});

	it('syncs only what a rebuild changed, deletes the chunks it no longer emits, and nothing when nothing changed', () => {
		const fallback = sync();
		fallback.start();
		write('bundle.mjs', 'v1');
		write('chunks/a.mjs', 'a1');
		write('chunks/b.mjs', 'b');
		fallback.apply(['bundle.mjs', 'chunks/a.mjs', 'chunks/b.mjs']);
		sent = [];

		expect(fallback.apply(['bundle.mjs', 'chunks/a.mjs', 'chunks/b.mjs'])).toEqual([]);
		expect(sent).toEqual([]);

		write('chunks/a.mjs', 'a2');
		write('chunks/c.mjs', 'c');
		expect(fallback.apply(['bundle.mjs', 'chunks/a.mjs', 'chunks/c.mjs'])).toEqual(['chunks/a.mjs', 'chunks/c.mjs']);
		expect(exists('chunks/b.mjs')).toBe(false);
		expect(sent).toEqual([
			{
				type: 'nativescript:sync-files',
				files: ['ns-vite-dev-snapshot/chunks/a.mjs', 'ns-vite-dev-snapshot/chunks/c.mjs', 'ns-vite-dev-snapshot/manifest.json'],
				removedFiles: ['ns-vite-dev-snapshot/chunks/b.mjs'],
			},
		]);
	});

	it('writes the manifest again when it is gone, though nothing changed', () => {
		const fallback = sync();
		fallback.start();
		write('bundle.mjs', 'v1');
		fallback.apply(['bundle.mjs']);
		fs.rmSync(path.join(dir, 'manifest.json'));
		sent = [];

		fallback.apply(['bundle.mjs']);
		expect(manifest().modules).toEqual(['bundle.mjs']);
		expect(sent).toEqual([{ type: 'nativescript:sync-files', files: ['ns-vite-dev-snapshot/manifest.json'] }]);
	});

	it('ignores a build without bundle.mjs, which the offline boot imports', () => {
		write('bundle.mjs', 'v1');
		const fallback = sync();
		fallback.start();
		write('chunks/a.mjs', 'a');
		expect(fallback.apply(['chunks/a.mjs'])).toEqual([]);
		expect(exists('bundle.mjs')).toBe(true);
		expect(exists('manifest.json')).toBe(false);
		expect(sent).toEqual([]);
	});
});

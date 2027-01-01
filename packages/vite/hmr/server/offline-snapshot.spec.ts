import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { TransformResult } from 'vite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { OFFLINE_SNAPSHOT_DIR, OFFLINE_SNAPSHOT_MANIFEST } from '../../runtime/dev-boot-loader.js';
import { createOfflineSnapshotWriter, OFFLINE_SNAPSHOT_PACKAGE_JSON, offlineFileName, rewriteForSnapshot, type CliSyncFilesMessage, type OfflineSnapshotSource } from './offline-snapshot.js';

/** A module graph keyed by URL, with `/@id/` specifiers resolving to the id behind them. */
function graph(modules: Record<string, string>, served: Iterable<string> = Object.keys(modules)) {
	const code = new Map(Object.entries(modules));
	const results = new Map<string, TransformResult>();
	const servedUrls = new Set(served);
	const source: OfflineSnapshotSource = {
		async load(url) {
			const current = code.get(url);
			if (current === undefined) return undefined;
			let result = results.get(url);
			if (!result || result.code !== current) results.set(url, (result = { code: current, map: null } as TransformResult));
			return { code: current, result };
		},
		async graphUrl(specifier) {
			const url = specifier.startsWith('/@id/') ? specifier.slice('/@id'.length) : specifier;
			return code.has(url) ? url : undefined;
		},
		isServed: (url) => servedUrls.has(url),
	};
	return { source, code, served: servedUrls };
}

const file = (url: string) => `./${offlineFileName(url)}`;

describe('offlineFileName', () => {
	it('keeps the basename readable and the name unique per URL, query included', () => {
		expect(offlineFileName('/src/app/main.ts')).toMatch(/^main\.ts-[0-9a-f]{10}\.mjs$/);
		expect(offlineFileName('/@id/__x00__virtual:ns-dev-boot')).toMatch(/^__x00__virtual_ns-dev-boot-[0-9a-f]{10}\.mjs$/);
		expect(offlineFileName('/src/a/index.ts')).not.toBe(offlineFileName('/src/b/index.ts'));
		expect(offlineFileName('/src/app.ts?v=1')).not.toBe(offlineFileName('/src/app.ts'));
		expect(offlineFileName('/src/app.ts')).toBe(offlineFileName('/src/app.ts'));
	});

	it('names only files the boot loader accepts from a manifest', () => {
		for (const url of ['/', '/src/a b.ts', '/node_modules/.vite/deps/@scope_pkg.js?v=abc', `/src/${'x'.repeat(200)}.ts`]) {
			expect(offlineFileName(url)).toMatch(/^[\w.-]{1,60}-[0-9a-f]{10}\.mjs$/);
		}
	});
});

describe('rewriteForSnapshot', () => {
	it('rewrites root-relative static imports to snapshot files and lists them', async () => {
		const { source } = graph({ '/src/a.ts': '', '/src/b.ts': '' });
		const result = await rewriteForSnapshot(`import a from '/src/a.ts';\nexport * from "/src/b.ts";\nimport x from '@nativescript/core';\nimport y from './c.js';`, source);
		expect(result.code).toBe(`import a from '${file('/src/a.ts')}';\nexport * from "${file('/src/b.ts')}";\nimport x from '@nativescript/core';\nimport y from './c.js';`);
		expect(result.staticImports).toEqual(['/src/a.ts', '/src/b.ts']);
		expect(result.unservedDynamicImports).toEqual([]);
	});

	it('resolves /@id/ specifiers through the graph and leaves specifiers that name no graph module', async () => {
		const { source } = graph({ '/__x00__virtual:ns-bundler-context': '' });
		const result = await rewriteForSnapshot(`import '/@id/__x00__virtual:ns-bundler-context';\nimport '/src/missing.ts';\nimport '//cdn.example/x.js';`, source);
		expect(result.code).toBe(`import '${file('/__x00__virtual:ns-bundler-context')}';\nimport '/src/missing.ts';\nimport '//cdn.example/x.js';`);
		expect(result.staticImports).toEqual(['/__x00__virtual:ns-bundler-context']);
	});

	it('rewrites a dynamic import only once a device loaded its target, and leaves computed ones', async () => {
		const { source } = graph({ '/src/home.ts': '', '/src/lazy.ts': '' }, ['/src/home.ts']);
		const result = await rewriteForSnapshot(`import('/src/home.ts');\nimport("/src/lazy.ts");\nimport(\`/src/\${name}.ts\`);\nconsole.log(import.meta.url);`, source);
		expect(result.code).toBe(`import('${file('/src/home.ts')}');\nimport("/src/lazy.ts");\nimport(\`/src/\${name}.ts\`);\nconsole.log(import.meta.url);`);
		expect(result.staticImports).toEqual([]);
		expect(result.unservedDynamicImports).toEqual(['/src/lazy.ts']);
	});
});

describe('createOfflineSnapshotWriter', () => {
	let outDir: string;
	let sent: CliSyncFilesMessage[];
	const dir = () => path.join(outDir, OFFLINE_SNAPSHOT_DIR);
	const read = (name: string) => fs.readFileSync(path.join(dir(), name), 'utf8');
	const manifest = () => JSON.parse(read(OFFLINE_SNAPSHOT_MANIFEST));
	const rel = (url: string) => `${OFFLINE_SNAPSHOT_DIR}/${offlineFileName(url)}`;
	const MANIFEST = `${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_MANIFEST}`;
	const PACKAGE_JSON = `${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_PACKAGE_JSON}`;

	function writer(source: OfflineSnapshotSource, roots = ['/@vite/env', '/src/main.ts']) {
		return createOfflineSnapshotWriter({ outDir, roots: () => roots, source, send: (message) => sent.push(message), now: () => new Date('2026-12-01T10:00:00.000Z') });
	}

	beforeEach(() => {
		outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-offline-snapshot-'));
		sent = [];
	});

	afterEach(() => {
		fs.rmSync(outDir, { recursive: true, force: true });
	});

	it('writes the static graph of the roots, the manifest naming the roots in order, and has the CLI sync them', async () => {
		const { source } = graph(
			{
				'/@vite/env': 'globalThis.env = 1;',
				'/src/main.ts': `import '/src/app.ts';\nimport('/src/lazy.ts');`,
				'/src/app.ts': `export default 1;`,
				'/src/lazy.ts': `import '/src/only-lazy.ts';`,
				'/src/only-lazy.ts': '',
			},
			['/@vite/env', '/src/main.ts', '/src/app.ts'],
		);

		const changed = await writer(source).write();

		expect(changed).toEqual([PACKAGE_JSON, rel('/@vite/env'), rel('/src/main.ts'), rel('/src/app.ts'), MANIFEST]);
		expect(fs.readdirSync(dir()).sort()).toEqual([offlineFileName('/@vite/env'), offlineFileName('/src/app.ts'), offlineFileName('/src/main.ts'), OFFLINE_SNAPSHOT_MANIFEST, OFFLINE_SNAPSHOT_PACKAGE_JSON].sort());
		// Android's static binding generator skips a directory whose package.json has no `nativescript` key.
		expect(JSON.parse(read(OFFLINE_SNAPSHOT_PACKAGE_JSON))).not.toHaveProperty('nativescript');
		expect(read(offlineFileName('/src/main.ts'))).toBe(`import '${file('/src/app.ts')}';\nimport('/src/lazy.ts');`);
		expect(manifest()).toEqual({ modules: [offlineFileName('/@vite/env'), offlineFileName('/src/main.ts')], writtenAt: '2026-12-01T10:00:00.000Z' });
		expect(sent).toEqual([{ type: 'nativescript:sync-files', files: changed }]);
	});

	it('writes nothing until a device loaded every root, and keeps the last snapshot while a root is missing', async () => {
		const { source, served, code } = graph({ '/@vite/env': '', '/src/main.ts': 'v1' }, ['/@vite/env']);
		const snapshot = writer(source);
		expect(await snapshot.write()).toEqual([]);
		expect(fs.existsSync(dir())).toBe(false);

		served.add('/src/main.ts');
		await snapshot.write();
		const written = fs.readdirSync(dir()).sort();
		sent = [];

		served.delete('/src/main.ts');
		code.set('/src/main.ts', 'v2');
		expect(await snapshot.write()).toEqual([]);
		served.add('/src/main.ts');
		code.delete('/src/main.ts');
		expect(await snapshot.write()).toEqual([]);
		expect(fs.readdirSync(dir()).sort()).toEqual(written);
		expect(read(offlineFileName('/src/main.ts'))).toBe('v1');
		expect(sent).toEqual([]);
	});

	it('keeps the last snapshot while a module it imports fails to load', async () => {
		const { source, code } = graph({ '/@vite/env': '', '/src/main.ts': `import '/src/app.ts';`, '/src/app.ts': 'v1' });
		let broken = false;
		const snapshot = writer({ ...source, load: async (url) => (broken && url === '/src/app.ts' ? undefined : source.load(url)) });
		await snapshot.write();
		const written = fs.readdirSync(dir()).sort();
		sent = [];

		broken = true;
		expect(await snapshot.write()).toEqual([]);
		expect(fs.readdirSync(dir()).sort()).toEqual(written);
		expect(sent).toEqual([]);

		broken = false;
		code.set('/src/app.ts', 'v2');
		await snapshot.write();
		expect(read(offlineFileName('/src/app.ts'))).toBe('v2');
	});

	it('syncs only the changed module and the manifest after an edit, and nothing when nothing changed', async () => {
		const { source, code } = graph({ '/@vite/env': '', '/src/main.ts': `import '/src/app.ts';`, '/src/app.ts': 'v1' });
		const snapshot = writer(source);
		await snapshot.write();
		sent = [];

		expect(await snapshot.write()).toEqual([]);
		expect(sent).toEqual([]);

		code.set('/src/app.ts', 'v2');
		expect(await snapshot.write()).toEqual([rel('/src/app.ts'), MANIFEST]);
		expect(read(offlineFileName('/src/app.ts'))).toBe('v2');
		expect(sent).toEqual([{ type: 'nativescript:sync-files', files: [rel('/src/app.ts'), MANIFEST] }]);
	});

	it('deletes the files of modules the graph no longer reaches, and has the CLI remove them', async () => {
		const { source, code } = graph({ '/@vite/env': '', '/src/main.ts': `import '/src/app.ts';`, '/src/app.ts': '' });
		const snapshot = writer(source);
		await snapshot.write();
		fs.writeFileSync(path.join(dir(), 'stray.mjs'), '');
		sent = [];

		code.set('/src/main.ts', '');
		await snapshot.write();

		expect(fs.existsSync(path.join(dir(), offlineFileName('/src/app.ts')))).toBe(false);
		expect(sent).toEqual([{ type: 'nativescript:sync-files', files: [rel('/src/main.ts'), MANIFEST], removedFiles: [rel('/src/app.ts'), `${OFFLINE_SNAPSHOT_DIR}/stray.mjs`].sort() }]);
	});

	it("deletes a full build's nested chunks left from an earlier session, and has the CLI remove each file", async () => {
		const { source } = graph({ '/@vite/env': '', '/src/main.ts': '' });
		fs.mkdirSync(path.join(dir(), 'chunks'), { recursive: true });
		fs.writeFileSync(path.join(dir(), 'bundle.mjs'), '');
		fs.writeFileSync(path.join(dir(), 'chunks/page-abc.mjs'), '');

		await writer(source).write();

		expect(fs.readdirSync(dir()).sort()).toEqual([offlineFileName('/@vite/env'), offlineFileName('/src/main.ts'), OFFLINE_SNAPSHOT_MANIFEST, OFFLINE_SNAPSHOT_PACKAGE_JSON].sort());
		expect(sent).toEqual([
			{
				type: 'nativescript:sync-files',
				files: [PACKAGE_JSON, rel('/@vite/env'), rel('/src/main.ts'), MANIFEST],
				removedFiles: [`${OFFLINE_SNAPSHOT_DIR}/bundle.mjs`, `${OFFLINE_SNAPSHOT_DIR}/chunks/page-abc.mjs`],
			},
		]);
	});

	it('rewrites a module again once a device loads a lazy target it imports, and adds that target', async () => {
		const { source, served } = graph({ '/@vite/env': '', '/src/main.ts': `import('/src/lazy.ts');`, '/src/lazy.ts': 'lazy' }, ['/@vite/env', '/src/main.ts']);
		const snapshot = writer(source);
		await snapshot.write();
		expect(read(offlineFileName('/src/main.ts'))).toBe(`import('/src/lazy.ts');`);

		served.add('/src/lazy.ts');
		await snapshot.write();
		expect(read(offlineFileName('/src/main.ts'))).toBe(`import('${file('/src/lazy.ts')}');`);
		expect(read(offlineFileName('/src/lazy.ts'))).toBe('lazy');
	});
});

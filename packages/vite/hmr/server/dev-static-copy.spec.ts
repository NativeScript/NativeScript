import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createServer, type Plugin, type PluginOption, type ViteDevServer } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import type { CliBuildMessage } from '../../helpers/ns-cli-plugins.js';
import { createDevOutputWriter } from './dev-output.js';
import { createDevStaticCopy, nsDevStaticCopyPlugin, nsSkipStaticCopyPlugin, runStaticCopies, type DevStaticCopySource } from './dev-static-copy.js';

describe('dev static copies', () => {
	let workspace: string;
	let root: string;
	let shared: string;
	let staged: string;
	let errors: string[];

	const write = (file: string, content: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, content);
	};
	const listed = (dir: string) =>
		fs.existsSync(dir)
			? (fs.readdirSync(dir, { recursive: true, withFileTypes: true }) as fs.Dirent[])
					.filter((entry) => entry.isFile())
					.map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
					.sort()
			: [];
	const sharedTargets = () => [
		{ src: `${shared}/fonts/**/*`, dest: 'fonts', rename: { stripBase: 3 } },
		{ src: `${shared}/images/**/*`, dest: 'assets/images', rename: { stripBase: 3 } },
	];
	const collect = async (plugins: PluginOption[]) => {
		const source: DevStaticCopySource = { plugins: [] };
		await (nsDevStaticCopyPlugin(source).config as (config: { plugins: PluginOption[] }) => Promise<void>)({ plugins });
		return source;
	};
	const copier = (source: DevStaticCopySource) => createDevStaticCopy({ plugins: () => source.plugins, root, mode: 'development', dir: staged, error: (message) => errors.push(message) });

	beforeEach(() => {
		workspace = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-static-copy-')));
		root = path.join(workspace, 'apps/app');
		shared = path.join(workspace, 'libs/shared-assets');
		staged = path.join(root, 'node_modules/.vite/ios/ns-static-copy');
		errors = [];
		write(path.join(root, 'package.json'), '{"name":"app","private":true}');
		write(path.join(shared, 'fonts/icons.ttf'), 'ttf');
		write(path.join(shared, 'images/logo.png'), 'png');
	});

	afterEach(() => {
		fs.rmSync(workspace, { recursive: true, force: true });
	});

	const fileList = (copy: ReturnType<typeof copier>) => [...copy.files().keys()].sort();
	const content = (copy: ReturnType<typeof copier>, rel: string) => fs.readFileSync(copy.files().get(rel)!, 'utf8');

	it("writes a config's viteStaticCopy targets outside the app root into the dev output", async () => {
		const other: Plugin = { name: 'other', apply: 'build', writeBundle: () => write(path.join(staged, 'other.txt'), 'x') };
		const source = await collect([other, [Promise.resolve(viteStaticCopy({ targets: sharedTargets() }))]]);
		expect(source.plugins.map((plugin) => plugin.name)).toEqual(['vite-plugin-static-copy:build']);

		const copy = copier(source);
		await copy.run();
		expect(fileList(copy)).toEqual(['assets/images/logo.png', 'fonts/icons.ttf']);

		const outDir = path.join(root, '.ns-vite-build/ios');
		const sent: CliBuildMessage[] = [];
		createDevOutputWriter({ outDir, files: () => ({ 'bundle.mjs': 'boot' }), copies: () => copy.files(), send: (message) => sent.push(message as CliBuildMessage), state: { initialSent: false } }).sync();
		expect(fs.readFileSync(path.join(outDir, 'fonts/icons.ttf'), 'utf8')).toBe('ttf');
		expect(sent[0].emittedFiles.sort()).toEqual(['assets/images/logo.png', 'bundle.mjs', 'fonts/icons.ttf']);
		expect(errors).toEqual([]);
	});

	it('copies again with the current sources, and keeps the last good copy when one fails', async () => {
		const copy = copier(await collect([viteStaticCopy({ targets: sharedTargets() })]));
		await copy.run();
		write(path.join(shared, 'fonts/icons.ttf'), 'ttf 2');
		fs.rmSync(path.join(shared, 'images/logo.png'));
		write(path.join(shared, 'images/banner.png'), 'banner');
		await copy.run();
		expect(fileList(copy)).toEqual(['assets/images/banner.png', 'fonts/icons.ttf']);
		expect(content(copy, 'fonts/icons.ttf')).toBe('ttf 2');

		fs.rmSync(path.join(shared, 'images'), { recursive: true });
		await copy.run();
		expect(errors).toEqual([expect.stringContaining('No file was found to copy')]);
		expect(fileList(copy)).toEqual(['assets/images/banner.png', 'fonts/icons.ttf']);
	});

	it("keeps the other plugins' copies when one fails", async () => {
		const copy = copier(await collect([viteStaticCopy({ targets: [{ src: `${shared}/missing/*`, dest: 'missing' }] }), viteStaticCopy({ targets: sharedTargets() })]));
		await copy.run();
		expect(errors).toEqual([expect.stringContaining('No file was found to copy')]);
		expect(fileList(copy)).toEqual(['assets/images/logo.png', 'fonts/icons.ttf']);
	});

	it('copies again after a run that failed outside the copy itself', async () => {
		const copy = copier(await collect([viteStaticCopy({ targets: sharedTargets() })]));
		write(staged, 'not a directory');
		await copy.run();
		expect(errors).toHaveLength(1);
		fs.rmSync(staged);
		await copy.run();
		expect(fileList(copy)).toEqual(['assets/images/logo.png', 'fonts/icons.ttf']);
	});

	it('leaves an empty copy without static-copy plugins', async () => {
		const copy = copier(await collect([]));
		await copy.run();
		expect(fileList(copy)).toEqual([]);
	});

	it('drops the copies from a build of the app config that runs nsSkipStaticCopyPlugin', async () => {
		const [, buildHalf] = viteStaticCopy({ targets: sharedTargets() }) as Plugin[];
		const outDir = path.join(root, 'out');
		await runStaticCopies([buildHalf, nsSkipStaticCopyPlugin()], { root, mode: 'development', outDir });
		expect(listed(outDir)).toEqual([]);
	});

	describe('serve half', () => {
		let server: ViteDevServer | undefined;

		afterEach(async () => {
			await server?.close();
			server = undefined;
		});

		it('turns the reload for a changed source into onChange instead of sending it to the device', async () => {
			const plugins = viteStaticCopy({ targets: sharedTargets(), watch: { reloadPageOnChange: true } });
			const source: DevStaticCopySource = { plugins: [], onChange: vi.fn() };
			server = await createServer({ configFile: false, root, logLevel: 'silent', server: { middlewareMode: true }, plugins: [nsDevStaticCopyPlugin(source), plugins] });
			const send = vi.spyOn(server.ws, 'send');
			await new Promise((resolve) => setTimeout(resolve, 300));

			await expect
				.poll(
					() => {
						write(path.join(shared, 'fonts/icons.ttf'), `ttf ${Date.now()}`);
						return vi.mocked(source.onChange!).mock.calls.length;
					},
					{ timeout: 5000, interval: 200 },
				)
				.toBeGreaterThan(0);
			expect(send.mock.calls.filter(([payload]) => (payload as { type?: string })?.type === 'full-reload')).toEqual([]);
		});
	});
});

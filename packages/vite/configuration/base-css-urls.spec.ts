import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, createServer, preprocessCSS, resolveConfig, type Plugin, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ ios: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-css-urls-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'src/assets/small.png': 'PNG',
	// Past Vite's 4 KiB inline limit.
	'src/assets/big.png': 'PNG'.repeat(2048),
	'src/img/rel.png': 'PNG',
	'src/partial.css': '.partial { background-image: url(~/assets/small.png); }\n.partial-rel { background: url("./img/rel.png") no-repeat; }\n',
	'src/aliased.css': '.aliased { color: blue; }\n',
	'src/app.css': "@import './partial.css';\n@import '~/aliased.css';\n.app { background-image: url(~/assets/small.png); }\n.rel { background-image: url('./img/rel.png'); }\n",
	'src/home.component.css': '.ng { background-image: url(~/assets/small.png); }\n',
	'src/comp.css': '.small { background-image: url(~/assets/small.png); }\n.big { background-image: url(~/assets/big.png); }\n',
	'src/util.ts': 'export const util = 1;\n',
	'src/main.ts': "import './comp.css';\nimport { util } from '~/util';\nconsole.log(util);\n",
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

async function loadBaseConfig(mode: string): Promise<UserConfig> {
	vi.resetModules();
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	return baseConfig({ mode, flavor: 'typescript' });
}

function postcssPlugin(config: UserConfig): Plugin {
	const plugin = (config.plugins as any[]).flat().find((candidate) => candidate?.name === 'ns-postcss-config');
	expect(plugin, 'base config must set up the PostCSS config').toBeDefined();
	return plugin;
}

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

describe('CSS url() in served stylesheets', () => {
	let server: Awaited<ReturnType<typeof createServer>>;
	const serve = async (url: string) => (await server.environments.client.transformRequest(url))!.code;

	beforeAll(async () => {
		const config = await loadBaseConfig('development');
		server = await createServer({
			root,
			mode: 'development',
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			cacheDir: path.join(root, 'node_modules/.vite-css-urls'),
			optimizeDeps: { noDiscovery: true, include: [] },
			resolve: config.resolve,
			plugins: [postcssPlugin(config)],
			server: { middlewareMode: true, ws: false, watch: null },
		});
	});

	afterAll(async () => {
		await server?.close();
	});

	it('keeps ~/ and relative url() as written, in imported partials too', async () => {
		const css = await serve('/src/app.css?direct');
		expect(css).toContain('.app { background-image: url(~/assets/small.png); }');
		expect(css).toContain(".rel { background-image: url('./img/rel.png'); }");
		expect(css).toContain('.partial { background-image: url(~/assets/small.png); }');
		expect(css).toContain('.partial-rel { background: url("./img/rel.png") no-repeat; }');
		expect(css).toContain('.aliased { color: blue; }');
		expect(css).not.toContain('/src/');
	});

	it('keeps url() in the CSS module the device imports', async () => {
		const code = await serve('/src/app.css');
		expect(code).toContain('url(~/assets/small.png)');
		expect(code).not.toContain('/src/assets');
	});

	it('keeps url() in Angular component stylesheets', async () => {
		expect(await serve('/src/home.component.css?direct&ngcomp=ng-c1&e=0')).toContain('url(~/assets/small.png)');
	});

	it('still resolves ~/ in script imports', async () => {
		expect(await serve('/src/main.ts')).toContain('"/src/util.ts"');
	});
});

describe('CSS url() in release builds', () => {
	it('emits no asset or data URL for url() in JS-imported CSS', async () => {
		const config = await loadBaseConfig('production');
		const result: any = await build({
			root,
			mode: 'production',
			configFile: false,
			logLevel: 'silent',
			resolve: config.resolve,
			plugins: [postcssPlugin(config)],
			experimental: config.experimental,
			build: { ...config.build, write: false, sourcemap: false, rolldownOptions: { ...config.build!.rolldownOptions, input: path.join(root, 'src/main.ts') } },
		});
		const output: any[] = (Array.isArray(result) ? result[0] : result).output;
		const css = output
			.filter((file) => file.fileName.endsWith('.css'))
			.map((file) => String(file.source))
			.join('\n');
		expect(css).toContain('url(~/assets/small.png)');
		expect(css).toContain('url(~/assets/big.png)');
		expect(css).not.toContain('data:');
		expect(output.filter((file) => file.fileName.endsWith('.png'))).toEqual([]);
	});

	it('leaves preprocessCSS output byte-identical', async () => {
		const config = await loadBaseConfig('production');
		const resolved = await resolveConfig({ root, configFile: false, logLevel: 'silent', resolve: config.resolve, plugins: [postcssPlugin(config)] }, 'build', 'production');
		const source = ['.quoted { background-image: url(\'~/assets/small.png\'), url("./img/rel.png"); }', '.commented { background: /* keep */ url(~/assets/small.png) /* me */ no-repeat; }', '.set { background-image: image-set("~/assets/small.png" 1x, url(~/assets/big.png) 2x); }', '.plain { color: red; }', ''].join('\n');
		const result = await preprocessCSS(source, path.join(root, 'src/app.css'), resolved);
		expect(result.code).toBe(source);
	});
});

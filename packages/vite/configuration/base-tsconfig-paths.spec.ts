import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { build, createServer, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({})),
}));

import { getCliFlags } from '../helpers/cli-flags.js';

const paths = { '@lib/*': ['./lib/*'], '@org/*': ['./libs/*'] };
const sources: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	// Installed under a name the `@org/*` alias also covers, with a platform-specific main.
	'node_modules/@org/shared/package.json': '{"name":"@org/shared","version":"1.0.0","main":"index"}',
	'node_modules/@org/shared/index.ios.js': "export const shared = 'shared-package';\n",
	'node_modules/@org/shared/index.android.js': "export const shared = 'shared-package';\n",
	'libs/shared/index.ts': "export const shared = 'shared-alias';\n",
	'lib/x.ios.ts': "export const x = 'lib-ios';\n",
	'lib/x.android.ts': "export const x = 'lib-android';\n",
	'src/worker.ts': "import { x } from '@lib/x';\npostMessage(x);\n",
	'src/main.ts': "import { x } from '@lib/x';\nimport { shared } from '@org/shared';\nconsole.log(x, shared, new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }));\n",
};

// The aliases live only in the layout's config file; a `tsconfig.json` next to
// `tsconfig.app.json` has none, as in Angular projects that keep them per app.
const layouts = {
	'tsconfig.json': { 'tsconfig.json': { compilerOptions: { paths } } },
	'tsconfig.app.json': { 'tsconfig.app.json': { compilerOptions: { paths } }, 'tsconfig.json': { compilerOptions: {} } },
	'jsconfig.json': { 'jsconfig.json': { compilerOptions: { paths } } },
} as const;

const roots: string[] = [];

function createProject(configs: Record<string, unknown>): string {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-tsconfig-paths-')));
	roots.push(root);
	const files = { ...sources, ...Object.fromEntries(Object.entries(configs).map(([name, json]) => [name, JSON.stringify(json)])) };
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}
	return root;
}

async function loadBaseConfig(root: string, platform: 'ios' | 'android', mode: string): Promise<UserConfig> {
	vi.resetModules();
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	vi.mocked(getCliFlags).mockReturnValue({ [platform]: true } as any);
	const { baseConfig } = await import('./base.js');
	return baseConfig({ mode, flavor: 'typescript' });
}

const resolverPlugins = (config: UserConfig) => (config.plugins as any[]).flat(Infinity).filter((plugin) => ['ns-package-platform-resolver', 'nativescript-package-resolver'].includes(plugin?.name));

afterAll(() => {
	vi.restoreAllMocks();
	for (const root of roots) fs.rmSync(root, { recursive: true, force: true });
});

describe.each(Object.entries(layouts))('tsconfig paths from %s', (file, configs) => {
	const root = createProject(configs);

	it('points Vite at the file and enables its paths resolution', async () => {
		const config = await loadBaseConfig(root, 'ios', 'production');
		expect(config.tsconfig).toBe(path.join(root, file));
		expect(config.resolve?.tsconfigPaths).toBe(true);
	});

	it.each(['ios', 'android'] as const)('resolves aliases to the %s files in the bundle and its worker', async (platform) => {
		const config = await loadBaseConfig(root, platform, 'production');
		const result: any = await build({
			root,
			mode: 'production',
			configFile: false,
			logLevel: 'silent',
			tsconfig: config.tsconfig,
			resolve: config.resolve,
			plugins: resolverPlugins(config),
			worker: { format: 'es', plugins: () => resolverPlugins(config) },
			build: { write: false, minify: false, rolldownOptions: { input: path.join(root, 'src/main.ts') } },
		});
		const output = (Array.isArray(result) ? result[0] : result).output as any[];
		const main = output.find((file) => file.type === 'chunk' && file.isEntry).code;
		const worker = String(output.find((file) => file.fileName.includes('worker')).source);
		const other = platform === 'ios' ? 'android' : 'ios';
		expect(main).toContain(`lib-${platform}`);
		expect(main).not.toContain(`lib-${other}`);
		expect(main).toContain('shared-alias');
		expect(main).not.toContain('shared-package');
		expect(worker).toContain(`lib-${platform}`);
		expect(worker).not.toContain(`lib-${other}`);
	});
});

describe('tsconfig paths in served modules', () => {
	const root = createProject(layouts['tsconfig.app.json']);

	it.each(['ios', 'android'] as const)('points the import at the %s file', async (platform) => {
		const config = await loadBaseConfig(root, platform, 'development');
		const server = await createServer({
			root,
			mode: 'development',
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			cacheDir: path.join(root, 'node_modules/.vite-tsconfig-paths', platform),
			optimizeDeps: { noDiscovery: true, include: [] },
			tsconfig: config.tsconfig,
			resolve: config.resolve,
			plugins: resolverPlugins(config),
			server: { middlewareMode: true, ws: false, watch: null },
		});
		try {
			const served = (await server.environments.client.transformRequest('/src/main.ts'))!.code;
			expect(served).toContain(`/lib/x.${platform}.ts`);
			expect(served).toContain('/libs/shared/index.ts');
		} finally {
			await server.close();
		}
	});
});

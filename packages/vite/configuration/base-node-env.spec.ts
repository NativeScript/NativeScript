import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, createServer, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ ios: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-node-env-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.js"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'node_modules/env-dep/package.json': '{"name":"env-dep","version":"1.0.0","main":"index.js"}',
	'node_modules/env-dep/index.js': "exports.depEnv = process.env.NODE_ENV === 'production' ? 'dep-prod' : 'dep-' + process.env.NODE_ENV;\n",
	'src/main.js': "import { depEnv } from 'env-dep';\nconsole.log(depEnv, process.env.NODE_ENV === 'production' ? 'app-prod' : 'app-' + process.env.NODE_ENV);\n",
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

// Matches `"dep-development"` and the unfolded `"dep-" + "development"`.
const devValue = (who: string) => new RegExp(`"${who}-(?:"\\s*\\+\\s*")?development"`);

describe('process.env.NODE_ENV follows the mode', () => {
	let baseConfig: typeof import('./base.js').baseConfig;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(root);
		({ baseConfig } = await import('./base.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	async function buildCode(mode: string): Promise<string> {
		const { define } = baseConfig({ mode, flavor: 'javascript' }) as UserConfig;
		const result: any = await build({
			root,
			mode,
			configFile: false,
			logLevel: 'silent',
			define,
			build: { write: false, minify: false, rolldownOptions: { input: path.join(root, 'src/main.js') } },
		});
		return (Array.isArray(result) ? result[0] : result).output.map((chunk: any) => chunk.code ?? '').join('\n');
	}

	it('is "production" in a release build and "development" in a --mode development build', async () => {
		const release = await buildCode('production');
		expect(release).toContain('dep-prod');
		expect(release).toContain('app-prod');
		expect(release).not.toContain('process.env');

		const debug = await buildCode('development');
		expect(debug).toMatch(devValue('dep'));
		expect(debug).toMatch(devValue('app'));
		expect(debug).not.toContain('process.env');
	});

	it('is "development" in served modules and pre-bundles, whatever the host NODE_ENV', async () => {
		const config = baseConfig({ mode: 'development', flavor: 'javascript' }) as UserConfig;
		const cacheDir = path.join(root, 'node_modules/.vite-node-env');
		vi.stubEnv('NODE_ENV', 'production');
		const server = await createServer({
			root,
			mode: 'development',
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			cacheDir,
			define: config.define,
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { noDiscovery: true, include: ['env-dep'], rolldownOptions: { transform: config.optimizeDeps!.rolldownOptions!.transform } },
		});
		try {
			const env = server.environments.client;
			await env.depsOptimizer!.init();
			const prebundle = fs.readFileSync(env.depsOptimizer!.metadata.optimized['env-dep'].file, 'utf8');
			expect(prebundle).toMatch(devValue('dep'));
			expect(prebundle).not.toContain('process.env');

			const served = (await env.transformRequest('/src/main.js'))!.code;
			expect(served).toMatch(devValue('app'));
			expect(served).not.toContain('process.env');
		} finally {
			await server.close();
			vi.unstubAllEnvs();
		}
	});
});

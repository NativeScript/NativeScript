import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({})),
}));

import { getCliFlags } from '../helpers/cli-flags.js';

// nativescript-theme-core 1.x hoisted to the workspace root, without generic stylesheets.
const workspace = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-theme-core-')));
const appRoot = path.join(workspace, 'apps/app');
const files: Record<string, string> = {
	'node_modules/nativescript-theme-core/package.json': '{"name":"nativescript-theme-core","version":"1.0.7"}',
	'node_modules/nativescript-theme-core/css/core.light.ios.css': '.theme-ios { color: red; }\n',
	'node_modules/nativescript-theme-core/css/core.light.android.css': '.theme-android { color: green; }\n',
	'apps/app/package.json': '{"name":"app","private":true,"main":"src/main.js"}',
	'apps/app/node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'apps/app/src/app.css': "@import 'nativescript-theme-core/css/core.light.css';\n",
	'apps/app/src/main.js': "import './app.css';\n",
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(workspace, name)), { recursive: true });
	fs.writeFileSync(path.join(workspace, name), content);
}

function listTree(dir: string): string[] {
	return fs.readdirSync(dir, { recursive: true, withFileTypes: true }).map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)) + (entry.isSymbolicLink() ? ' (link)' : ''));
}

describe('nativescript-theme-core generic stylesheets', () => {
	let baseConfig: typeof import('./base.js').baseConfig;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(appRoot);
		({ baseConfig } = await import('./base.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
		fs.rmSync(workspace, { recursive: true, force: true });
	});

	async function buildCss(platform: 'ios' | 'android'): Promise<string> {
		vi.mocked(getCliFlags).mockReturnValue({ [platform]: true } as any);
		const config = baseConfig({ mode: 'production', flavor: 'javascript' }) as UserConfig;
		const result: any = await build({
			root: appRoot,
			mode: 'production',
			configFile: false,
			logLevel: 'silent',
			resolve: config.resolve,
			plugins: (config.plugins as any[]).flat(Infinity).filter((plugin) => ['ns-css-platform', 'ns-postcss-config'].includes(plugin?.name) || plugin?.buildStart),
			build: { write: false, minify: false, rolldownOptions: { input: path.join(appRoot, 'src/main.js') } },
		});
		return (Array.isArray(result) ? result[0] : result).output
			.filter((file: any) => file.fileName.endsWith('.css'))
			.map((file: any) => String(file.source))
			.join('\n');
	}

	it("resolves to the platform's file, writing nothing into node_modules", async () => {
		const before = [listTree(path.join(workspace, 'node_modules')), listTree(path.join(appRoot, 'node_modules'))];

		const ios = await buildCss('ios');
		expect(ios).toContain('.theme-ios');
		expect(ios).not.toContain('.theme-android');

		const android = await buildCss('android');
		expect(android).toContain('.theme-android');
		expect(android).not.toContain('.theme-ios');

		expect([listTree(path.join(workspace, 'node_modules')), listTree(path.join(appRoot, 'node_modules'))]).toEqual(before);
	});
});

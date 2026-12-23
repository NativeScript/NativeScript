import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { build, type Rollup, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ android: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-css-minify-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'src/app.css': '.app { margin: 12 8; font-size: 16; flex: 1 1 100; transform: translate(4, 0); --gap: 12 8; }\n',
	'src/main.ts': "import css from './app.css?inline';\nconst unusedName = css;\nconsole.log(unusedName);\n",
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

async function buildApp(userBuild: UserConfig['build'] = {}): Promise<string> {
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	const { target, minify, cssMinify } = baseConfig({ mode: 'production', flavor: 'typescript' }).build!;
	const output = (await build({
		root,
		configFile: false,
		logLevel: 'silent',
		build: { target, minify, cssMinify, ...userBuild, write: false, rolldownOptions: { input: path.join(root, 'src/main.ts') } },
	})) as Rollup.RollupOutput;

	return output.output[0].code;
}

describe('CSS in release builds', () => {
	it('keeps sizes without a unit', async () => {
		const code = await buildApp();
		expect(code).toContain('margin: 12 8; font-size: 16; flex: 1 1 100; transform: translate(4, 0); --gap: 12 8;');
		expect(code, 'the script is still minified').not.toContain('unusedName');
	});

	it('can be minified by an app that asks for it', async () => {
		expect(await buildApp({ cssMinify: true })).toContain('margin:12px 8px');
	});
});

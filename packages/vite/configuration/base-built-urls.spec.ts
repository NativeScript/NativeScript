import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, type UserConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ ios: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-built-urls-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'node_modules/@nativescript/core/ui/styling/style-scope.js': 'export const applied = [];\nexport function addTaggedAdditionalCSS(css, tag) { applied.push([css, tag]); }\n',
	// Past Vite's 4 KiB inline limit, so it is emitted as a file.
	'src/logo.png': 'PNG'.repeat(2048),
	'src/comp.css': '.comp { color: red; }\n',
	'src/image.worker.ts': 'postMessage(1);\n',
	'src/lazy.css': '.lazy { color: blue; }\n',
	'src/lazy.ts': "import './lazy.css';\nexport const lazy = 'lazy';\n",
	'src/main.ts': ["import 'virtual:ns-bundle-css';", "import './comp.css';", "import logo from './logo.png';", "console.log(logo, new Worker(new URL('./image.worker.ts', import.meta.url), { type: 'module' }));", "import('./lazy').then((m) => console.log(m.lazy));"].join('\n'),
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

describe('release output names and URLs', () => {
	let output: any[];
	let main: string;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(root);
		const { baseConfig } = await import('./base.js');
		const config = baseConfig({ mode: 'production', flavor: 'typescript' }) as UserConfig;
		const result: any = await build({
			root,
			mode: 'production',
			configFile: false,
			logLevel: 'silent',
			resolve: config.resolve,
			css: config.css,
			worker: config.worker,
			experimental: config.experimental,
			plugins: (config.plugins as any[]).flat(Infinity).filter((plugin) => ['main-entry', 'nativescript-dynamic-import-fix'].includes(plugin?.name)),
			build: {
				...config.build,
				write: false,
				minify: false,
				sourcemap: false,
				rolldownOptions: { ...config.build!.rolldownOptions, input: path.join(root, 'src/main.ts') },
			},
		});
		output = (Array.isArray(result) ? result[0] : result).output;
		main = output.find((file) => file.type === 'chunk' && file.isEntry).code;
	});

	afterAll(() => {
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('emits the worker as a root .mjs chunk and points at it relative to the importing chunk', () => {
		const worker = output.find((file) => file.fileName.includes('worker'));
		expect(worker.fileName).toMatch(/^image\.worker-[\w-]+\.mjs$/);
		expect(String(worker.source)).toContain('postMessage(1)');
		expect(main).toContain(`new URL(${JSON.stringify(worker.fileName)}, import.meta.url)`);
		expect(main).not.toContain('~/');
		expect(main).not.toContain('assets/image.worker');
	});

	it('emits JS-imported assets under bundle-assets/', () => {
		const logo = output.find((file) => file.fileName.endsWith('.png'));
		expect(logo.fileName).toMatch(/^bundle-assets\/logo-[\w-]+\.png$/);
		expect(main).toContain(`new URL(${JSON.stringify(logo.fileName)}, import.meta.url)`);
	});

	it('imports lazy chunks relative to the importing chunk', () => {
		const lazy = output.find((file) => file.type === 'chunk' && file.name === 'lazy');
		expect(lazy.fileName).toMatch(/^lazy-[\w-]+\.mjs$/);
		expect(main).toContain(`import(${JSON.stringify('./' + lazy.fileName)})`);
	});

	it('inlines the CSS into the bundle and drops the CSS files', () => {
		expect(output.filter((file) => file.fileName.endsWith('.css'))).toEqual([]);
		expect(main).not.toContain('__NS_BUNDLE_CSS_AST__');
		expect(main).toMatch(/"selectors":\s*\[\s*"\.comp"\s*\]/);
		expect(main).toMatch(/"selectors":\s*\[\s*"\.lazy"\s*\]/);
	});
});

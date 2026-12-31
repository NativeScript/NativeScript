import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { build } from 'vite';

const flags = vi.hoisted(() => ({ current: {} as Record<string, boolean> }));
vi.mock('../helpers/cli-flags.js', async (importOriginal) => ({ ...(await importOriginal<typeof import('../helpers/cli-flags.js')>()), getCliFlags: vi.fn(() => flags.current), resolvePlatform: vi.fn(() => 'ios') }));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-worker-interop-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'src/imports.worker.ts': `import { NSData } from 'ns:native/ios/Foundation';
globalThis.empty = NSData.data();
`,
	'src/global-class.worker.ts': `@NativeClass()
class Task extends NSObject {}
globalThis.task = Task.new();
`,
	'src/interop-class.worker.ts': `import { NativeClass } from 'ns:interop';
import { NSObject } from 'ns:native/ios/Foundation';
@NativeClass({ name: 'WorkerTask' })
class Task extends NSObject {}
globalThis.task = Task.new();
`,
};
for (const name of ['imports', 'global-class', 'interop-class']) {
	files[`src/${name}.ts`] = `globalThis.start = () => new Worker(new URL('./${name}.worker.ts', import.meta.url), { type: 'module' });\n`;
}
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

async function buildWorker(name: string, env: Record<string, boolean> = {}): Promise<string> {
	flags.current = { ios: true, ...env };
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	const { build: buildOptions, worker } = baseConfig({ mode: 'production', flavor: 'typescript' });
	const result: any = await build({
		root,
		configFile: false,
		logLevel: 'silent',
		worker,
		build: { ...buildOptions, minify: false, sourcemap: false, write: false, rolldownOptions: { ...buildOptions!.rolldownOptions, input: path.join(root, `src/${name}.ts`) } },
	});
	const { output } = Array.isArray(result) ? result[0] : result;
	return String(output.find((file: any) => file.fileName.includes('.worker')).source);
}

describe('native interop in worker builds', () => {
	it('reads ns:native named imports off the default export', async () => {
		const code = await buildWorker('imports');
		const local = /import (\w+) from ['"]ns:native\/ios\/Foundation['"]/.exec(code)?.[1];
		expect(local, code).toBeDefined();
		expect(code).toContain(`${local}.NSData.data()`);
	});

	it('compiles the global NativeClass decorator', async () => {
		const code = await buildWorker('global-class');
		expect(code).toContain('__extends(Task, _super);');
		expect(code).not.toContain('NativeClass');
	});

	it('compiles ns:interop and ns:native to the native globals with legacyInterop', async () => {
		const code = await buildWorker('interop-class', { legacyInterop: true });
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).toContain('__extends(Task, _super);');
		expect(code).toContain('WorkerTask');
	});
});

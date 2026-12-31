import fs from 'fs';
import os from 'os';
import path from 'path';
import { build } from 'vite';
import { afterAll, describe, expect, it } from 'vitest';
import NativeScriptPlugin from './resolver.js';

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-resolver-')));
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe('NativeScriptPlugin', () => {
	it('finds a platform file that was added after an earlier build', async () => {
		const write = (file: string, code: string) => fs.writeFileSync(path.join(root, file), code);
		write('entry.js', "export { name } from './view';\n");
		write('view.js', "export const name = 'plain';\n");
		const plugin = NativeScriptPlugin({ platform: 'ios' });
		const bundle = async () => {
			const result: any = await build({ root, configFile: false, logLevel: 'silent', plugins: [plugin], build: { write: false, minify: false, rolldownOptions: { input: path.join(root, 'entry.js'), preserveEntrySignatures: 'strict' } } });
			return result.output[0].code;
		};

		expect(await bundle()).toContain('"plain"');
		write('view.ios.js', "export const name = 'ios';\n");
		expect(await bundle()).toContain('"ios"');
	});
});

import fs from 'fs';
import os from 'os';
import path from 'path';
import { build } from 'vite';
import { afterAll, describe, expect, it } from 'vitest';

import { nativescriptBuiltinModules } from './builtin-modules.js';
import { nativescriptLegacyInterop, nativescriptNativeNamespaceImports } from './native-interop-plugin.js';
import { createNativeClassTransformerPlugin } from './nativeclass-transformer-plugin.js';
import type { NativeInteropPlatform } from './native-interop/index.js';

describe('native interop', () => {
	it('is the same module as @nativescript/webpack’s copy', () => {
		const vite = path.join(__dirname, 'native-interop');
		const webpack = path.join(__dirname, '../../webpack5/src/helpers/native-interop');
		expect(fs.readdirSync(vite).sort()).toEqual(fs.readdirSync(webpack).sort());
		for (const file of fs.readdirSync(webpack)) {
			expect(fs.readFileSync(path.join(vite, file), 'utf8')).toBe(fs.readFileSync(path.join(webpack, file), 'utf8'));
		}
	});

	describe('nativescriptLegacyInterop in a vite build', () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-legacy-interop-'));
		afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

		const bundle = async (code: string, platform: NativeInteropPlatform, plugins = [...nativescriptLegacyInterop({ platform }), ...createNativeClassTransformerPlugin()]): Promise<string> => {
			const entry = path.join(root, `entry-${Math.random().toString(36).slice(2)}.ts`);
			fs.writeFileSync(entry, code);
			const result: any = await build({
				root,
				configFile: false,
				logLevel: 'silent',
				plugins: [...plugins, nativescriptBuiltinModules()],
				build: {
					write: false,
					minify: false,
					rolldownOptions: { input: entry, output: { format: 'es', codeSplitting: false }, treeshake: false },
				},
			});
			return (Array.isArray(result) ? result[0] : result).output.map((file: any) => file.code ?? '').join('\n');
		};

		it('compiles an Android NativeClass and its imports to the global form', async () => {
			const output = await bundle(
				`import { NativeClass, initializer } from 'ns:interop';
import { View } from 'ns:native/android/android.view';
import { Object as JavaObject } from 'ns:native/android/java.lang';

@NativeClass({ name: 'com.example.Listener', android: { interfaces: [View.OnClickListener] } })
export class Listener extends JavaObject {
	onClick(view) {}
}

export const created = new Listener({ [initializer.args]: [] });
`,
				'android',
			);
			expect(output).not.toMatch(/from ['"]ns:/);
			expect(output).toContain('__extends(Listener, _super);');
			expect(output).toMatch(/__nsRestoreJavaClass,\s*JavaProxy\(['"]com\.example\.Listener['"]\),\s*__nsKeepJavaClass,\s*Interfaces\(\[android\.view\.View\.OnClickListener\]\)/);
			expect(output).toContain('function __nsRestoreJavaClass(extended)');
			expect(output).toContain('(java.lang.Object)');
		});

		it.each(['ios', 'visionos', 'tvos'] as const)('compiles an Apple NativeClass with its ObjC statics on %s', async (platform) => {
			const output = await bundle(
				`import { NativeClass, types } from 'ns:interop';
import { NSObject as Base } from 'ns:native/ios/Foundation';

@NativeClass({ ios: { protocols: [UITableViewDelegate], exposedMethods: { tap: { returns: types.void } } } })
export class Delegate extends Base {
	tap() {}
}
`,
				platform,
			);
			expect(output).not.toMatch(/from ['"]ns:/);
			expect(output).toContain('__extends(Delegate, _super);');
			expect(output).toContain('Delegate.ObjCProtocols = [UITableViewDelegate];');
			expect(output).toContain('Delegate.ObjCExposedMethods = { tap: { returns: interop.types.void } };');
			expect(output).toContain('(globalThis.NSObject)');
		});

		it.each([
			['android', 'Interfaces([java.lang.Runnable])', '(java.lang.Object)'],
			['ios', 'Task.ObjCProtocols = [NSCopying];', '})(NSObject)'],
		] as const)('lowers a NativeClass a compiled %s plugin ships', async (platform, statics, base) => {
			const pkg = path.join(root, 'node_modules', `compiled-plugin-${platform}`);
			fs.mkdirSync(pkg, { recursive: true });
			fs.writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({ name: `compiled-plugin-${platform}`, type: 'module', main: 'index.js' }));
			fs.writeFileSync(
				path.join(pkg, 'index.js'),
				`import { NativeClass } from 'ns:interop';
import { Object as JavaObject, Runnable } from 'ns:native/android/java.lang';
import { NSObject } from 'ns:native/ios/Foundation';
let Task = class Task extends (${platform === 'android' ? 'JavaObject' : 'NSObject'}) {
    run() { }
};
Task = __decorate([
    NativeClass({ android: { interfaces: [Runnable] }, ios: { protocols: [NSCopying] } })
], Task);
export { Task };
`,
			);
			const output = await bundle(`export { Task } from 'compiled-plugin-${platform}';`, platform);
			expect(output).not.toMatch(/from ['"]ns:/);
			expect(output).not.toMatch(/NativeClass\(/);
			expect(output).toContain('__extends(Task, _super);');
			expect(output).toContain(statics);
			expect(output).toContain(base);
		});

		it('reads ns:native named imports off the default export without legacy interop', async () => {
			const output = await bundle(
				`import { something, UIView } from 'ns:native/ios/UIKit';
globalThis.make = (flag) => {
	if (flag) something();
	return new UIView();
};
`,
				'ios',
				[nativescriptNativeNamespaceImports()],
			);
			expect(output).toMatch(/import (\w+) from ['"]ns:native\/ios\/UIKit['"]/);
			const local = /import (\w+) from ['"]ns:native\/ios\/UIKit['"]/.exec(output)[1];
			expect(output).toContain(`(0, ${local}.something)()`);
			expect(output).toContain(`new ${local}.UIView()`);
			expect(output).not.toMatch(/import \{/);
		});

		it('fails the build on a use with no global equivalent', async () => {
			await expect(bundle(`export const load = () => import('ns:native/ios/UIKit');`, 'ios')).rejects.toThrow(/no global equivalent/);
		});
	});
});

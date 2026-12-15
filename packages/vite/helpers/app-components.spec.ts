import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { appComponentsPlugin, isApplicationComponent } from './app-components.js';

describe('isApplicationComponent', () => {
	it('recognizes a class extending android.app.Application or MultiDexApplication', () => {
		expect(isApplicationComponent("@NativeClass()\n@JavaProxy('org.example.Application')\nclass Application extends android.app.Application {}")).toBe(true);
		expect(isApplicationComponent('class App extends androidx.multidex.MultiDexApplication {}')).toBe(true);
		expect(isApplicationComponent("const App = android.app.Application.extend('org.example.Application', {});")).toBe(true);
	});

	it('leaves activities alone, even ones that mention the Application type', () => {
		expect(isApplicationComponent('class MainActivity extends androidx.appcompat.app.AppCompatActivity {\n\tapp(): android.app.Application {\n\t\treturn this.getApplication();\n\t}\n}')).toBe(false);
		expect(isApplicationComponent("androidx.appcompat.app.AppCompatActivity.extend('org.example.MainActivity', {});")).toBe(false);
	});
});

describe('appComponentsPlugin', () => {
	afterEach(() => {
		delete process.env.NS_APP_COMPONENTS;
	});

	it("names each component's entry after it, and leaves the other entries to the configured entryFileNames", () => {
		const component = path.join(mkdtempSync(path.join(tmpdir(), 'ns-app-components-')), 'custom-activity.android.ts');
		writeFileSync(component, 'export class CustomActivity {}');
		const plugin = appComponentsPlugin({ platform: 'android', appComponents: [component] });
		const config = (configured?: unknown) => (plugin.config as any).call(plugin, { build: { rolldownOptions: { output: { entryFileNames: configured } } } }, { mode: 'production', command: 'build' });
		const entryFileNames = (configured?: unknown) => config(configured).build.rolldownOptions.output.entryFileNames;

		expect(entryFileNames('bundle.mjs')({ name: 'custom-activity' })).toBe('custom-activity.mjs');
		expect(entryFileNames('bundle.mjs')({ name: 'bundle' })).toBe('bundle.mjs');
		expect(entryFileNames((chunk: { name: string }) => `${chunk.name}-app.mjs`)({ name: 'bundle' })).toBe('bundle-app.mjs');
		expect(entryFileNames()({ name: 'bundle' })).toBe('bundle.mjs');
	});
});

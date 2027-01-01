import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

// The boot code names the app's main entry; cwd may be the workspace root.
vi.mock('./project.js', async (importOriginal) => ({ ...(await importOriginal<typeof import('./project.js')>()), getPackageJson: () => ({ main: 'src/app.ts' }) }));

import { generateDevBootCode, isStrictGlobalRequireEnabled, mainEntryPlugin, mainEntrySideEffectsPlugin } from './main-entry.js';
import { INSPECTOR_STUB } from './inspector-entry.js';
import { nsDev } from '../hmr/shared/runtime/dev-globals.js';
import { registerFrameworkFlavor, type FrameworkBootContext } from '../hmr/framework-flavors.js';

const STRICT_IMPORT = "import '@nativescript/vite/runtime/strict-global-require.js';";

afterEach(() => {
	delete process.env.NS_VITE_STRICT_REQUIRE;
	delete process.env.NS_APP_COMPONENTS;
});

describe('strict global require flag', () => {
	it('is on only when NS_VITE_STRICT_REQUIRE is a truthy spelling', () => {
		expect(isStrictGlobalRequireEnabled({})).toBe(false);
		for (const value of ['1', 'true', 'ON', ' yes ']) expect(isStrictGlobalRequireEnabled({ NS_VITE_STRICT_REQUIRE: value })).toBe(true);
		for (const value of ['', '0', 'false', 'OFF', ' no ', 'maybe']) expect(isStrictGlobalRequireEnabled({ NS_VITE_STRICT_REQUIRE: value })).toBe(false);
	});

	it.each(['ios', 'android', 'visionos', 'tvos'] as const)('makes the shadow the first import of the %s dev boot module only when NS_VITE_STRICT_REQUIRE=1', (platform) => {
		const opts = { platform, verbose: false, flavor: 'typescript' };
		expect(generateDevBootCode(opts)).not.toContain(STRICT_IMPORT);
		process.env.NS_VITE_STRICT_REQUIRE = '0';
		expect(generateDevBootCode(opts)).not.toContain(STRICT_IMPORT);
		process.env.NS_VITE_STRICT_REQUIRE = '1';
		const code = generateDevBootCode(opts);
		expect(code.split('\n').find((line) => line.startsWith('import '))).toBe(STRICT_IMPORT);
	});
});

describe('dev boot module', () => {
	it('exports bootDevSession, which starts the session from the dev server bundle.mjs read, with no origin or placeholder', () => {
		const code = generateDevBootCode({ platform: 'ios', verbose: false, flavor: 'typescript' });
		expect(code).toContain('export function bootDevSession(server) {\n\treturn startBrowserRuntimeSession({ ...server, ...{"sessionPath":"/__ns_dev__/session.mjs","importMapPath":"/__ns_dev__/import-map.mjs"} }, __nsVerboseLog);\n}\n');
		expect(code).not.toMatch(/https?:\/\//);
		expect(code).not.toMatch(/placeholder|token/i);
	});

	it('loads the inspector modules only when the runtime loaded their stub', async () => {
		const plugin = mainEntryPlugin({ platform: 'ios', isDevMode: true, verbose: false, hmrActive: true, flavor: 'typescript' });
		const line = generateDevBootCode({ platform: 'ios', verbose: false, flavor: 'typescript' })
			.split('\n')
			.find((line) => line.includes('inspector'))!;
		const load = vi.fn(async () => ({}));
		const boot = new Function('load', `return (async () => { ${line.replace('import(', 'load(')} })()`);
		await boot(load);
		expect(load).not.toHaveBeenCalled();

		new Function(INSPECTOR_STUB.replace('export {};', ''))();
		try {
			await boot(load);
		} finally {
			delete nsDev().inspector;
		}
		expect(load).toHaveBeenCalledExactlyOnceWith('virtual:ns-dev-inspector');
		expect((await plugin.load(plugin.resolveId('virtual:ns-dev-inspector') as string))!.code).toBe('import "@nativescript/core/inspector_modules";\n');
	});
});

describe('flavor boot imports', () => {
	it("runs a registered flavor's boot imports after core's globals and before bundle-entry-points, in dev and release", async () => {
		const contexts: FrameworkBootContext[] = [];
		registerFrameworkFlavor({
			flavor: 'boot-spec',
			bootImports: (context) => {
				contexts.push(context);
				return context.isDevMode ? "import 'boot-spec-dev';" : "import 'boot-spec-release';";
			},
		});
		const lines = generateDevBootCode({ platform: 'ios', verbose: false, flavor: 'boot-spec' }).split('\n');
		const at = lines.indexOf("import 'boot-spec-dev';");
		expect(at).toBeGreaterThan(lines.findIndex((line) => line.includes('core/globals')));
		expect(at).toBeLessThan(lines.findIndex((line) => line.includes('bundle-entry-points')));

		const plugin = mainEntryPlugin({ platform: 'android', isDevMode: false, verbose: false, hmrActive: false, flavor: 'boot-spec' });
		expect((await plugin.load(plugin.resolveId('virtual:entry-with-polyfills') as string))!.code).toContain("import 'boot-spec-release';");
		expect(contexts).toEqual([
			{ platform: 'ios', isDevMode: true, hmrActive: true },
			{ platform: 'android', isDevMode: false, hmrActive: false },
		]);
	});
});

const ACTIVITY_IMPORT = 'import "@nativescript/core/ui/frame/activity.android";';

describe('Android release entry', () => {
	async function releaseEntry(platform: 'android' | 'ios') {
		const plugin = mainEntryPlugin({ platform, isDevMode: false, verbose: false, hmrActive: false, flavor: 'typescript' });
		const resolved = plugin.resolveId('virtual:entry-with-polyfills') as string;
		return (await plugin.load(resolved))!.code as string;
	}

	it("imports core's activity statically, ahead of the app entry", async () => {
		const lines = (await releaseEntry('android')).split('\n');
		expect(lines).toContain(ACTIVITY_IMPORT);
		expect(lines.indexOf(ACTIVITY_IMPORT)).toBeLessThan(lines.findIndex((line) => line.includes('src/app')));
		expect(lines.join('\n')).not.toMatch(/ns-keep|import\(/);
		expect(await releaseEntry('ios')).not.toContain('activity.android');
	});
});

describe('Android dev boot module', () => {
	it("imports core's activity statically, ahead of the app entry, instead of deferring it", () => {
		const code = generateDevBootCode({ platform: 'android', verbose: false, flavor: 'typescript' });
		const lines = code.split('\n');
		expect(lines).toContain(ACTIVITY_IMPORT);
		expect(lines.indexOf(ACTIVITY_IMPORT)).toBeLessThan(lines.findIndex((line) => line.includes('startBrowserRuntimeSession(')));
		expect(code).not.toContain('__nsDeferAndroidActivityImport');
		expect(generateDevBootCode({ platform: 'ios', verbose: false, flavor: 'typescript' })).not.toContain('activity.android');
	});

	it('imports the served app components before it, leaving a custom Application to its on-disk build', () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-app-components-'));
		const activity = path.join(dir, 'custom-activity.android.ts');
		const application = path.join(dir, 'custom-application.android.ts');
		fs.writeFileSync(activity, "@NativeClass()\n@JavaProxy('org.example.MainActivity')\nclass MainActivity extends androidx.appcompat.app.AppCompatActivity {}\n");
		fs.writeFileSync(application, "@NativeClass()\n@JavaProxy('org.example.Application')\nclass Application extends android.app.Application {}\n");
		process.env.NS_APP_COMPONENTS = `${activity},${application}`;
		try {
			const lines = generateDevBootCode({ platform: 'android', verbose: false, flavor: 'typescript' }).split('\n');
			const activityLine = lines.findIndex((line) => line.startsWith('import ') && line.includes('custom-activity.android.ts'));
			expect(activityLine).toBeGreaterThan(-1);
			expect(activityLine).toBeLessThan(lines.indexOf(ACTIVITY_IMPORT));
			expect(lines.some((line) => line.includes('custom-application'))).toBe(false);
		} finally {
			fs.rmSync(dir, { recursive: true, force: true });
		}
	});
});

describe('entry side effects', () => {
	const entryId = mainEntryPlugin({ platform: 'android', isDevMode: false, verbose: false, hmrActive: false, flavor: 'typescript' }).resolveId('virtual:entry-with-polyfills') as string;
	const activityId = '/app/node_modules/@nativescript/core/ui/frame/activity.android.js';

	function resolveWith(result: Record<string, unknown> | null) {
		const plugin = mainEntrySideEffectsPlugin();
		const context = { resolve: vi.fn(async () => result) };
		return { context, run: (id: string, importer: string | undefined) => plugin.resolveId.call(context, id, importer, {}) };
	}

	it("keeps the entry's imports even when their package marks them side-effect free", async () => {
		const { run } = resolveWith({ id: activityId, moduleSideEffects: false });
		expect(await run('@nativescript/core/ui/frame/activity.android', entryId)).toEqual({ id: activityId, moduleSideEffects: true });
	});

	it('leaves other importers, virtual modules and externals alone', async () => {
		const { context, run } = resolveWith({ id: activityId, moduleSideEffects: false });
		expect(await run('@nativescript/core/ui/frame/activity.android', '/app/src/app.ts')).toBeNull();
		expect(await run('virtual:ns-app-css', entryId)).toBeNull();
		expect(context.resolve).not.toHaveBeenCalled();

		const external = { id: 'ns:util', external: true };
		expect(await resolveWith(external).run('ns:util', entryId)).toBe(external);
	});
});

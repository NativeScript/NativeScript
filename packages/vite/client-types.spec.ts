import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, expectTypeOf, it } from 'vitest';
import type { ModuleNamespace } from 'vite/types/hot.d.ts';
import type { InferCustomEventPayload } from 'vite/types/customEvent.d.ts';
import type { BeforeRerunEventData, RebootEventData, RestartEventData } from './client.js';

describe('@nativescript/vite/client types', () => {
	it('types the NativeScript HMR events for import.meta.hot.on', () => {
		expectTypeOf<InferCustomEventPayload<'nativescript:beforeReboot'>>().toEqualTypeOf<RebootEventData>();
		expectTypeOf<InferCustomEventPayload<'nativescript:afterReboot'>>().toEqualTypeOf<RebootEventData>();
		expectTypeOf<InferCustomEventPayload<'nativescript:beforeRerun'>>().toEqualTypeOf<BeforeRerunEventData>();
		expectTypeOf<InferCustomEventPayload<'nativescript:beforeRestart'>>().toEqualTypeOf<RestartEventData>();
		expectTypeOf<RebootEventData['isRerun']>().toEqualTypeOf<(id: string) => boolean>();
		expectTypeOf<BeforeRerunEventData['modules']>().toEqualTypeOf<ReadonlyMap<string, 'changed' | 'rerun'>>();
	});

	it('keeps the vite/client reference in the emitted declaration, so apps get import.meta.hot from it alone', () => {
		const source = fs.readFileSync(new URL('./client.ts', import.meta.url), 'utf8');
		const { outputText } = ts.transpileDeclaration(source, { fileName: 'client.ts' });
		expect(outputText).toMatch(/^\/\/\/ <reference types="vite\/client" preserve="true" \/>$/m);
	});

	it('types `hot.decline()` and the events for an app that resolves its own copy of vite', () => {
		const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-client-types-')));
		try {
			const vite = path.dirname(createRequire(import.meta.url).resolve('vite/package.json'));
			for (const name of ['package.json', 'client.d.ts', 'types']) fs.cpSync(path.join(vite, name), path.join(root, 'node_modules/vite', name), { recursive: true });
			const app = path.join(root, 'app.ts');
			fs.writeFileSync(app, [`/// <reference path=${JSON.stringify(path.join(import.meta.dirname, 'client.ts'))} />`, '/// <reference types="vite/client" />', 'import.meta.hot?.decline();', "import.meta.hot?.on('nativescript:beforeRerun', (event) => event.timestamp.toFixed());", '// @ts-expect-error', "import.meta.hot?.on('nativescript:beforeRerun', (event) => event.missing);"].join('\n'));

			const program = ts.createProgram([app], { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ESNext, strict: true, noEmit: true, skipLibCheck: true, types: [] });

			expect(program.getSourceFiles().filter((file) => file.fileName.endsWith('/vite/types/hot.d.ts'))).toHaveLength(2);
			expect(ts.getPreEmitDiagnostics(program, program.getSourceFile(app)).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))).toEqual([]);
		} finally {
			fs.rmSync(root, { recursive: true, force: true });
		}
	});

	it('types the self-accept callback and the dispose data bag', () => {
		type Hot = NonNullable<ImportMeta['hot']>;
		expectTypeOf<Hot['accept']>().toBeCallableWith((mod: ModuleNamespace | undefined) => mod?.value);
		expectTypeOf<Hot['dispose']>().toBeCallableWith((data: any) => {
			data.count = (data.count ?? 0) + 1;
		});
	});
});

import ts from 'typescript';
import { SourceMapConsumer, SourceMapGenerator } from 'source-map';

import nativeClassLoader, {
	type NativeClassLoaderOptions,
} from '../../src/loaders/native-class-loader';
import { parseModule } from '../../src/helpers/parse';

const RESOURCE = '/app/delegate.ts';

interface LoaderOutput {
	code: string;
	map?: any;
	warnings: Error[];
	errors: Error[];
}

function runLoader(
	content: string,
	options: Partial<NativeClassLoaderOptions> = {},
	map?: any,
	resourcePath = RESOURCE,
) {
	const warnings: Error[] = [];
	const errors: Error[] = [];
	return new Promise<LoaderOutput>((resolve, reject) => {
		nativeClassLoader.call(
			{
				resourcePath,
				getOptions: () => ({ platform: 'ios', ...options }),
				emitWarning: (error: Error) => warnings.push(error),
				emitError: (error: Error) => errors.push(error),
				callback: (error: Error | null, code?: string, outputMap?: any) =>
					error
						? reject(error)
						: resolve({ code: code ?? '', map: outputMap, warnings, errors }),
			} as any,
			content,
			map,
		);
	});
}

// Compiles like ts-loader: its own map, composed with the incoming one.
async function compileLikeTsLoader({ code, map }: LoaderOutput) {
	const output = ts.transpileModule(code, {
		fileName: RESOURCE,
		compilerOptions: {
			module: ts.ModuleKind.ESNext,
			target: ts.ScriptTarget.ES2020,
			sourceMap: true,
		},
	});
	const tsMap = Object.assign(JSON.parse(output.sourceMapText), {
		sources: [RESOURCE],
		sourcesContent: [code],
	});
	const tsConsumer = await new SourceMapConsumer(tsMap);
	const inputConsumer = await new SourceMapConsumer({ ...map, file: RESOURCE });
	const generator = SourceMapGenerator.fromSourceMap(tsConsumer);
	generator.applySourceMap(inputConsumer);
	tsConsumer.destroy();
	inputConsumer.destroy();
	return { code: output.outputText, map: generator.toJSON() };
}

async function originalLine(
	output: { code: string; map?: any },
	needle: string,
) {
	const lines = output.code.split('\n');
	const line = lines.findIndex((text) => text.includes(needle));
	expect(line).toBeGreaterThanOrEqual(0);
	const consumer = await new SourceMapConsumer(output.map);
	try {
		return consumer.originalPositionFor({
			line: line + 1,
			column: lines[line].indexOf(needle),
		}).line;
	} finally {
		consumer.destroy();
	}
}

function syntaxErrors(code: string) {
	const { diagnostics } = ts.transpileModule(code, {
		fileName: '/check.ts',
		reportDiagnostics: true,
	});
	return diagnostics.map((d) =>
		ts.flattenDiagnosticMessageText(d.messageText, '\n'),
	);
}

const SOURCE = [
	"import { Observable } from '@nativescript/core';",
	'',
	'',
	'@NativeClass()',
	'class Delegate extends NSObject {',
	'\tstatic ObjCProtocols = [];',
	'',
	'\tvalue = 1;',
	'',
	'\trun(): number {',
	'\t\treturn this.value + 1;',
	'\t}',
	'}',
	'',
	'export function afterClass(): number {',
	'\treturn (Delegate.new() as Delegate).run();',
	'}',
	'',
	'export const observable = new Observable();',
].join('\n');

describe('native-class-loader', () => {
	it('downlevels a constructor returning global.__native(this) inside the class', async () => {
		const { code, errors } = await runLoader(`
@NativeClass
export class FooImpl extends NSObject {
	constructor() {
		super();
		return global.__native(this);
	}
}
`);
		expect(errors).toEqual([]);
		expect(code).not.toContain('@NativeClass');
		expect(code).toContain('return global.__native(_this);');
		const program = parseModule(code, '/check.ts');
		expect(program.body.some((s) => s.type === 'ReturnStatement')).toBe(false);
	});

	it('leaves a class decorated with ns:interop NativeClass to the runtime', async () => {
		const input = `import { NativeClass } from 'ns:interop';
@NativeClass()
class Foo extends NSObject {}
`;
		expect((await runLoader(input)).code).toBe(input);
	});

	it('lowers an ns:interop NativeClass with legacyInterop', async () => {
		const { code, errors } = await runLoader(
			`import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'com.example.Foo' })
class Foo extends java.lang.Object {}
`,
			{ platform: 'android', legacyInterop: true },
		);
		expect(errors).toEqual([]);
		expect(code).not.toContain('ns:interop');
		expect(code).toContain(
			"Foo = __decorate([__nsRestoreJavaClass, JavaProxy('com.example.Foo'), __nsKeepJavaClass], Foo);",
		);
	});

	it('keeps a statement without semicolon apart from the downleveled class', async () => {
		const { code } = await runLoader(`const a = 1
@NativeClass
class Foo extends NSObject {}
`);
		expect(syntaxErrors(code)).toEqual([]);
		expect(code).toMatch(/const a = 1\n\s*var Foo = /);
	});

	it('downlevels a native class nested inside another native class', async () => {
		const { code } = await runLoader(`@NativeClass
class Outer extends NSObject {
	make() {
		@NativeClass
		class Inner extends NSObject {
			get value() {
				return 1;
			}
		}
		return Inner;
	}
}
`);
		expect(syntaxErrors(code)).toEqual([]);
		expect(code).toMatch(/var Outer = /);
		expect(code).toMatch(/var Inner = /);
		expect(code).not.toMatch(/^\s*class /m);
		expect(code).toMatch(/"value"[\s\S]*?enumerable: true/);
	});

	it('reports a class it cannot lower and leaves it as is', async () => {
		const input = `@NativeClass
class Foo extends NSObject {
	constructor() {
		if (a) super();
		else super(1);
	}
}
`;
		const { code, errors } = await runLoader(input);
		expect(code).toBe(input);
		expect(errors.map((e) => e.message)).toEqual([
			`${RESOURCE}:3:2: a NativeClass constructor must call super() as a statement directly in its body.`,
			`${RESOURCE}:4:10: super() must be a statement directly in the NativeClass constructor body.`,
			`${RESOURCE}:5:8: super() must be a statement directly in the NativeClass constructor body.`,
		]);
	});

	it('downlevels the compiled form when the module is compiler output', async () => {
		const { code, errors } = await runLoader(
			`import { __decorate } from "tslib";
let Foo = class Foo extends NSObject {
    run() { return 1; }
};
Foo = __decorate([
    NativeClass
], Foo);
export { Foo };
`,
			{ compiled: true },
			undefined,
			'/app/foo.js',
		);
		expect(errors).toEqual([]);
		expect(code).toContain('let Foo = /** @class */ (function (_super) {');
		expect(code).toContain('Foo.prototype.run = function () { return 1; };');
		expect(code).not.toContain('NativeClass');
	});

	it('lowers the global marker applied with standard decorators', async () => {
		const compiled = ts.transpileModule(
			`@NativeClass
export class Foo extends NSObject {
	value = 1;
	run() { return this.value; }
}
`,
			{
				fileName: '/app/foo.ts',
				compilerOptions: {
					target: ts.ScriptTarget.ES2022,
					module: ts.ModuleKind.ESNext,
					experimentalDecorators: false,
				},
			},
		).outputText;
		const { code, errors } = await runLoader(
			compiled,
			{ compiled: true },
			undefined,
			'/app/foo.js',
		);
		expect(errors).toEqual([]);
		expect(code).toContain('/** @class */ (function (_super) {');
		expect(code).toContain('__extends(Foo, _super);');
		expect(code).toContain('_this.value = 1;');
		expect(code).toContain('let _classDecorators = [];');
		expect(syntaxErrors(code)).toEqual([]);
	});

	describe('source maps', () => {
		it('maps code inside and after a downleveled class to its original line', async () => {
			const downleveled = await runLoader(SOURCE);
			const compiled = await compileLikeTsLoader(downleveled);

			expect(downleveled.code).not.toContain('class Delegate');
			expect(await originalLine(compiled, 'this.value + 1')).toBe(11);
			expect(await originalLine(compiled, '_this.value = 1')).toBe(8);
			expect(await originalLine(compiled, 'afterClass')).toBe(15);
			expect(await originalLine(compiled, 'Delegate.new()')).toBe(16);
			expect(await originalLine(compiled, 'new Observable()')).toBe(19);
		});

		it('embeds the original source in the composed map', async () => {
			const compiled = await compileLikeTsLoader(await runLoader(SOURCE));

			expect(compiled.map.sourcesContent).toEqual([SOURCE]);
		});

		it('composes with the incoming map', async () => {
			const shifted = `\n\n${SOURCE}`;
			const generator = new SourceMapGenerator({ file: RESOURCE });
			shifted.split('\n').forEach((_, line) => {
				if (line >= 2) {
					generator.addMapping({
						source: RESOURCE,
						generated: { line: line + 1, column: 0 },
						original: { line: line - 1, column: 0 },
					});
				}
			});
			generator.setSourceContent(RESOURCE, SOURCE);
			const downleveled = await runLoader(
				shifted,
				{},
				JSON.parse(generator.toString()),
			);

			expect(await originalLine(downleveled, 'new Observable()')).toBe(19);
		});
	});
});

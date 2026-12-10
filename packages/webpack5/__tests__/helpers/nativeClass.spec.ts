import ts from 'typescript';

import { downlevelNativeClasses } from '../../src/helpers/native-interop';
import { parseModule } from '../../src/helpers/parse';
import {
	compile,
	evaluate,
	FEATURES,
	FIXTURES,
	reference,
	run,
} from '../../__fixtures__/native-class';

function downlevel(code: string, fileName = '/app/view.ts') {
	const result = downlevelNativeClasses(code, fileName, parseModule);
	expect(result.errors).toEqual([]);
	expect(result.code).toBeDefined();
	return result.code!;
}

describe('downlevelNativeClasses', () => {
	it.each(Object.entries(FIXTURES))(
		'behaves like TypeScript ES5 emit for %s',
		(_, { fileName, source }) => {
			const code = downlevel(source, fileName);
			expect(code).not.toMatch(/\bclass\s+\w*\s*(extends\b[^{]*)?\{/);
			const expected = reference(source, fileName);
			expect(expected.length).toBeGreaterThan(0);
			expect(evaluate(code, fileName)).toEqual(expected);
		},
	);

	it('downlevels a class TypeScript compiled with experimentalDecorators', () => {
		const compiled = compile(
			FEATURES.replace('export { log };', 'export { log, View };'),
			'/app/view.ts',
			ts.ScriptTarget.ES2022,
		);
		const code = downlevel(compiled, '/app/view.js');

		expect(code).not.toContain('NativeClass');
		expect(code).toContain('let View = /** @class */ (function (_super) {');
		expect(run(code)).toEqual(reference(FEATURES, '/app/view.ts'));
	});

	it('keeps the decorate statement of a compiled class and drops only the marker', () => {
		const code = downlevel(
			`import { __decorate } from "tslib";
let Foo = class Foo extends NSObject {
};
Foo = __decorate([
    NativeClass,
    JavaProxy('com.example.Foo')
], Foo);
export { Foo };
`,
			'/app/foo.js',
		);

		expect(code).toMatch(
			/Foo = __decorate\(\[\s*JavaProxy\('com\.example\.Foo'\)\s*\], Foo\);/,
		);
		expect(code).toContain('}(NSObject));');
	});

	it('leaves ns:interop NativeClass and shadowed names alone', () => {
		const interop = `import { NativeClass } from 'ns:interop';
@NativeClass()
class Foo extends NSObject {}
`;
		const shadowed = `function make(NativeClass) {
	@NativeClass
	class Foo extends NSObject {}
	return Foo;
}
`;
		expect(
			downlevelNativeClasses(interop, '/app/a.ts', parseModule).code,
		).toBeUndefined();
		expect(
			downlevelNativeClasses(shadowed, '/app/b.ts', parseModule).code,
		).toBeUndefined();
	});

	it('removes a NativeClass import once every use is lowered', () => {
		const code = downlevel(`import { NativeClass, other } from './decorators';
@NativeClass
class Foo extends NSObject {}
other(Foo);
`);
		expect(code).toMatch(/^import \{ other \} from '\.\/decorators';/);
	});

	it.each([
		[
			'conditional super calls',
			`@NativeClass
class Foo extends NSObject {
	constructor() {
		if (a) super();
	}
}`,
			[
				'/app/view.ts:3:2: a NativeClass constructor must call super() as a statement directly in its body.',
				'/app/view.ts:4:10: super() must be a statement directly in the NativeClass constructor body.',
			],
		],
		[
			'private accessors',
			`@NativeClass
class Foo extends NSObject {
	get #x() { return 1; }
}`,
			[
				'/app/view.ts:3:2: private accessors in a NativeClass are not supported.',
			],
		],
		[
			'auto-accessors',
			`@NativeClass
class Foo extends NSObject {
	accessor x = 1;
}`,
			['/app/view.ts:3:2: auto-accessors are not supported in a NativeClass.'],
		],
		[
			'decorated computed members',
			`@NativeClass
class Foo extends NSObject {
	@Dec() ['x']() {}
}`,
			[
				'/app/view.ts:3:2: decorators on computed members are not supported in a NativeClass.',
			],
		],
		[
			'compound private assignments',
			`@NativeClass
class Foo extends NSObject {
	#x = 1;
	inc() { this.#x += 1; }
}`,
			[
				'/app/view.ts:4:10: only plain assignments to private fields are supported in a NativeClass.',
			],
		],
	])('reports %s and leaves the class as written', (_, source, errors) => {
		const result = downlevelNativeClasses(source, '/app/view.ts', parseModule);
		expect(result.errors).toEqual(errors);
		expect(result.code).toBeUndefined();
	});
});

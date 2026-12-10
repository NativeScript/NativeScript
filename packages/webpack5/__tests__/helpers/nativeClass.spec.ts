import vm from 'node:vm';
import ts from 'typescript';
import * as tslib from 'tslib';

import { downlevelNativeClasses } from '../../src/helpers/native-interop';
import { parseModule } from '../../src/helpers/parse';

const BASE = `
function Base() { this.args = Array.prototype.slice.call(arguments); }
Base.prototype.m = function (x) { return 'base:' + x; };
Base.foo = function () { return 'static base'; };
`;

function run(js: string) {
	const module = { exports: {} as any };
	vm.runInNewContext(`${BASE}\n${js}`, {
		...tslib,
		module,
		exports: module.exports,
		require: (id: string) => (id === 'tslib' ? tslib : undefined),
		NativeClass: (target: unknown) => target,
		WeakMap,
		WeakSet,
		Symbol,
	});
	const log = module.exports.log as unknown[];
	expect(log.length).toBeGreaterThan(0);
	return log;
}

function compile(code: string, fileName: string, target: ts.ScriptTarget) {
	return ts.transpileModule(code, {
		fileName,
		compilerOptions: {
			target,
			module: ts.ModuleKind.CommonJS,
			experimentalDecorators: true,
			useDefineForClassFields: false,
			importHelpers: true,
		},
	}).outputText;
}

function downlevel(code: string, fileName = '/app/view.ts') {
	const result = downlevelNativeClasses(code, fileName, parseModule);
	expect(result.errors).toEqual([]);
	expect(result.code).toBeDefined();
	return result.code!;
}

// What TypeScript's ES5 emit, once the NativeClass transformer dropped the marker, observably does.
function expected(source: string) {
	const unmarked = source.replace(/^\s*@NativeClass\n/gm, '');
	return run(compile(unmarked, '/app/view.ts', ts.ScriptTarget.ES5));
}

function actual(source: string, fileName = '/app/view.ts') {
	const code = downlevel(source, fileName);
	expect(code).not.toMatch(/\bclass\s+\w*\s*(extends\b[^{]*)?\{/);
	return run(compile(code, fileName, ts.ScriptTarget.ES2022));
}

const FEATURES = `
const log: unknown[] = [];
function Dec(tag: string) {
	return (target: any, key?: any) => {
		log.push(['dec', tag, typeof target === 'function' ? target.name : target.constructor.name, key ?? null]);
	};
}
function P(tag: string) {
	return (target: any, key: any, index: number) => {
		log.push(['param', tag, key ?? null, index]);
	};
}

@NativeClass
@Dec('class')
class View extends Base {
	private a: number = 1;
	#p = 2;
	static s = 10;
	static t = View.s + 1;
	onClick = () => this.a + this.#p;
	constructor(@P('q') private readonly q: string, r?: number) {
		super(q, r);
		log.push(['ctor', this.args, this.a, #p in this]);
	}
	m(x: string) {
		return 'view:' + super.m(x) + this.#hidden();
	}
	get g() {
		return this.#p;
	}
	set g(v) {
		this.#p = v;
	}
	static {
		log.push(['static', View.s, View.t]);
	}
	['comp' + 'uted']() {
		return 'c';
	}
	@Dec('method') dm(@P('x') x: string) {
		return () => super.m(x);
	}
	#hidden() {
		return '!';
	}
}

@NativeClass
class Counter extends Base {
	static #count = 0;
	static next() {
		Counter.#count = Counter.#count + 1;
		return Counter.#count;
	}
	static {
		log.push(['counter', this.next(), super.foo()]);
	}
}

const v = new View('q', 2);
log.push(['inst', v.a, v.q, v.onClick(), v.m('x'), v.g, (v as any).computed(), v.dm('y')(), Counter.next(), Counter.next(), v instanceof Base, Object.keys(v)]);
v.g = 5;
log.push(['set', v.g, v.onClick(), View.name]);
export { log };
`;

describe('downlevelNativeClasses', () => {
	it('behaves like TypeScript ES5 emit for fields, accessors, privates, statics and decorators', () => {
		expect(actual(FEATURES)).toEqual(expected(FEATURES));
	});

	it('behaves like TypeScript ES5 emit for nested, constructorless and baseless classes', () => {
		const source = `
const log: unknown[] = [];
@NativeClass
export class Outer extends Base {
	make(...rest: number[]) {
		@NativeClass
		class Inner extends Base {
			value = 1;
			constructor(...xs: number[]) {
				super(...xs);
			}
		}
		return new Inner(...rest);
	}
}
@NativeClass
class Plain extends Base {
	field = 'f';
}
@NativeClass
class NoBase {
	x = 1;
	constructor(public y = 2) {}
}
const inner = new Outer(1).make(1, 2, 3);
log.push([inner.args, inner.value, new Plain(4, 5).args, new Plain().field, new NoBase().x, new NoBase(3).y, Outer.name]);
export { log };
`;
		expect(actual(source)).toEqual(expected(source));
	});

	it('behaves like TypeScript ES5 emit for a default-exported class', () => {
		const source = `
const log: unknown[] = [];
@NativeClass
export default class Named extends Base {
	m() {
		return 'named';
	}
}
log.push([new Named().m(), new Named(1).args]);
export { log };
`;
		expect(actual(source)).toEqual(expected(source));
	});

	it('downlevels a class TypeScript compiled with experimentalDecorators', () => {
		const compiled = compile(
			FEATURES.replace('export { log };', 'export { log, View };'),
			'/app/view.ts',
			ts.ScriptTarget.ES2022,
		);
		const code = downlevel(compiled, '/app/view.js');

		expect(code).not.toContain('NativeClass');
		expect(code).toContain('let View = /** @class */ (function (_super) {');
		expect(run(code)).toEqual(expected(FEATURES));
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

import vm from 'node:vm';
import ts from 'typescript';
import * as tslib from 'tslib';

// Shared by @nativescript/webpack's and @nativescript/vite's NativeClass specs, which
// downlevel them with their own parser and compare against TypeScript's ES5 emit.

const BASE = `
function Base() { this.args = Array.prototype.slice.call(arguments); }
Base.prototype.m = function (x) { return 'base:' + x; };
Base.foo = function () { return 'static base'; };
`;

/**
 * Runs a CommonJS module against `Base` and tslib's helpers as globals, the way
 * @nativescript/core installs them.
 * @returns The `log` the module exports.
 */
export function run(js: string): unknown[] {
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
	return module.exports.log;
}

export function compile(
	code: string,
	fileName: string,
	target: ts.ScriptTarget,
) {
	return ts.transpileModule(code, {
		fileName,
		compilerOptions: {
			target,
			module: ts.ModuleKind.CommonJS,
			experimentalDecorators: true,
			useDefineForClassFields: false,
			importHelpers: true,
			allowJs: true,
		},
	}).outputText;
}

/**
 * What TypeScript's ES5 emit, once the NativeClass transformer dropped the
 * marker, observably does with `source`.
 */
export function reference(source: string, fileName: string): unknown[] {
	const unmarked = source.replace(/^\s*@NativeClass\n/gm, '');
	return run(compile(unmarked, fileName, ts.ScriptTarget.ES5));
}

/** Runs downleveled code once the compiler has stripped its types. */
export function evaluate(code: string, fileName: string): unknown[] {
	return run(compile(code, fileName, ts.ScriptTarget.ES2022));
}

export const FEATURES = `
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

export const FIXTURES: Record<string, { fileName: string; source: string }> = {
	'fields, accessors, privates, statics and decorators': {
		fileName: '/app/view.ts',
		source: FEATURES,
	},
	'nested, constructorless and baseless classes': {
		fileName: '/app/nested.ts',
		source: `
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
`,
	},
	'super in parameter defaults': {
		fileName: '/app/defaults.ts',
		source: `
const log: unknown[] = [];
@NativeClass
class View extends Base {
	w = 2;
	m(x: any = this.w, f = () => super.m('d')) {
		return [x, f()] as any;
	}
	static make(v = super.foo()) {
		return v;
	}
}
log.push([(new View() as any).m(), View.make()]);
export { log };
`,
	},
	'static members decorated before instance members': {
		fileName: '/app/decorated.ts',
		source: `
const log: unknown[] = [];
function Dec(tag: string) {
	return (target: any, key?: any) => {
		log.push([tag, key]);
	};
}
@NativeClass
class View extends Base {
	@Dec('static') static s = 1;
	@Dec('static method') static sm() {}
	@Dec('field') p = 1;
	@Dec('method') dm() {}
}
log.push(new View().p);
export { log };
`,
	},
	'a default-exported class': {
		fileName: '/app/default.ts',
		source: `
const log: unknown[] = [];
@NativeClass
export default class Named extends Base {
	m() {
		return 'named';
	}
}
log.push([new Named().m(), new Named(1).args]);
export { log };
`,
	},
	'decorators in JavaScript': {
		fileName: '/app/task.js',
		source: `
const log = [];
function Dec(tag) {
	return (target, key) => {
		log.push(['dec', tag, typeof target === 'function' ? target.name : target.constructor.name, key ?? null]);
	};
}

@NativeClass
@Dec('class')
class Task extends Base {
	value = 1;
	#secret = 2;
	constructor(a) {
		super(a);
		log.push(['ctor', this.args, this.value]);
	}
	@Dec('method')
	run() {
		return super.m(this.#secret);
	}
	static make() {
		return new Task(9);
	}
}
log.push([Task.make().run(), new Task(1).value, Object.keys(new Task())]);
export { log };
`,
	},
};

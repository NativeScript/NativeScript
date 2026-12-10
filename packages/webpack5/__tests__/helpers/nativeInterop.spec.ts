import ts from 'typescript';
import {
	applySourceEdits,
	bindsInteropNativeClass,
	lowerCompiledNativeClasses,
	lowerNativeClasses,
	NativeInteropPlatform,
	rewriteNativeModules,
	rewriteNativeNamespaceImports,
} from '../../src/helpers/native-interop';
import { parseModule } from '../../src/helpers/parse';

const ARGS = 'Symbol.for("nativescript.interop.initializer.args")';

function lower(code: string, platform: NativeInteropPlatform) {
	const result = lowerNativeClasses(code, '/app/foo.ts', platform, parseModule);
	return { ...result, code: applySourceEdits(code, result.edits) };
}

// Compiled the way plugin workspaces compile, then lowered and rewritten as the bundlers do.
function compileAndLower(
	source: string,
	platform: NativeInteropPlatform,
	compilerOptions: ts.CompilerOptions = {},
) {
	const compiled = ts.transpileModule(source, {
		fileName: 'plugin.ts',
		compilerOptions: {
			target: ts.ScriptTarget.ES2020,
			module: ts.ModuleKind.ESNext,
			experimentalDecorators: true,
			emitDecoratorMetadata: true,
			importHelpers: true,
			...compilerOptions,
		},
	}).outputText;
	const classes = lowerCompiledNativeClasses(
		compiled,
		'/node_modules/plugin/index.js',
		platform,
		parseModule,
	);
	const lowered = applySourceEdits(compiled, classes.edits);
	const modules = rewrite(lowered, platform);
	return {
		compiled,
		lowered,
		code: modules.code,
		warnings: [...classes.warnings, ...modules.warnings],
		errors: [...classes.errors, ...modules.errors],
	};
}

function rewrite(
	code: string,
	platform: NativeInteropPlatform,
	fileName = '/app/foo.js',
) {
	const result = rewriteNativeModules(code, fileName, platform, parseModule);
	return { ...result, code: applySourceEdits(code, result.edits) };
}

describe('bindsInteropNativeClass', () => {
	it.each([
		["import { NativeClass } from 'ns:interop';", true],
		[
			'import { initializer, NativeClass as NativeClass } from "ns:interop";',
			true,
		],
		["import { NativeClass as NC } from 'ns:interop';", false],
		["import { NC as NativeClass } from 'ns:interop';", true],
		["import type { NativeClass } from 'ns:interop';", false],
		["import { NativeClass } from '@nativescript/core';", false],
		["import * as interop from 'ns:interop';", false],
	])('%s -> %s', (code, expected) => {
		expect(bindsInteropNativeClass(code)).toBe(expected);
	});
});

describe('lowerNativeClasses', () => {
	it('leaves modules without an ns:interop NativeClass alone', () => {
		const code = `@NativeClass()\nclass Foo extends NSObject {}`;
		expect(lower(code, 'ios').edits).toEqual([]);
	});

	it('lowers Android options to @JavaProxy and @Interfaces after @NativeClass', () => {
		const { code, warnings } = lower(
			`import { NativeClass } from 'ns:interop';

@NativeClass({
	name: 'com.example.Task',
	android: {
		interfaces: [
			java.lang.Runnable,
			android.view.View.OnClickListener,
		],
	},
	ios: { protocols: [UITableViewDelegate] },
})
export class Task extends java.lang.Object {
	run() {}
}
`,
			'android',
		);
		expect(warnings).toEqual([]);
		expect(code).not.toContain("from 'ns:interop'");
		expect(code).toContain(
			`@NativeClass
@__nsRestoreJavaClass
@JavaProxy('com.example.Task')
@__nsKeepJavaClass
@Interfaces([
			java.lang.Runnable,
			android.view.View.OnClickListener,
		])
export class Task extends java.lang.Object {`,
		);
		expect(code).not.toContain('ObjCProtocols');
	});

	it('moves Apple options to the ObjC statics and the class name', () => {
		const { code } = lower(
			`import { NativeClass, types } from 'ns:interop';
@NativeClass({ name: 'MyTarget', ios: { protocols: [UITableViewDelegate], exposedMethods: { tapped: { returns: types.void } } } })
class Target extends NSObject {
	tapped() {}
}
`,
			'ios',
		);
		expect(code).toContain("import { types } from 'ns:interop';");
		expect(code).toContain('static ObjCProtocols = [UITableViewDelegate];');
		expect(code).toContain(
			'static ObjCExposedMethods = { tapped: { returns: types.void } };',
		);
		expect(code).toContain("static ObjCClassName = 'MyTarget';");
		expect(code).toMatch(/@NativeClass\nclass Target/);
	});

	it('passes [initializer.args] to the Android constructor as its arguments', () => {
		const { code } = lower(
			`import { NativeClass, initializer } from 'ns:interop';
@NativeClass()
class Badge extends android.widget.TextView {
	constructor(options) {
		if (options[initializer.native]) super(options);
		else super(options.context);
	}
}
`,
			'android',
		);
		expect(code).toContain(
			`if (options[initializer.native]) super(...((options && options[${ARGS}]) || []));`,
		);
		expect(code).toContain('else super(options.context);');
	});

	it('passes [initializer.args] to the Apple initializer as its tokens', () => {
		const { code } = lower(
			`import { NativeClass, initializer } from 'ns:interop';
@NativeClass
class View extends UIView {
	constructor(options) {
		super({ ...options, [initializer.args]: { frame: options.frame } });
	}
}
`,
			'ios',
		);
		expect(code).toContain(
			`super(...(function (o) { return o && o[${ARGS}] && Object.keys(o[${ARGS}]).length ? [o[${ARGS}]] : []; })({ ...options, [initializer.args]: { frame: options.frame } }));`,
		);
	});

	it('adds a constructor that forwards the options to a class without one', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass
class Foo extends NSObject {
	method() {}
}
`,
			'ios',
		);
		expect(code).toContain(
			`constructor(options) { super(...(options && options[${ARGS}] && Object.keys(options[${ARGS}]).length ? [options[${ARGS}]] : [])); }`,
		);
	});

	it('keeps the decorator where it was among the others', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
@Other()
@NativeClass({ name: 'a.b.C' })
class C extends java.lang.Object {}
`,
			'android',
		);
		expect(code).toMatch(
			/@Other\(\)\n@NativeClass\n@__nsRestoreJavaClass\n@JavaProxy\('a\.b\.C'\)\n@__nsKeepJavaClass\nclass C/,
		);
	});

	it('lowers the plain-call form to a class declaration', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
export const Called = NativeClass({ name: 'a.b.Called' })(class extends java.lang.Object {});
const Plain = NativeClass(class Inner extends java.lang.Object {});
`,
			'android',
		);
		expect(code).toMatch(
			/@NativeClass\n@__nsRestoreJavaClass\n@JavaProxy\('a\.b\.Called'\)\n@__nsKeepJavaClass\nexport class Called extends java\.lang\.Object \{/,
		);
		expect(code).toMatch(
			/@NativeClass\nclass Plain extends java\.lang\.Object/,
		);
		expect(code).not.toContain('NativeClass(');
	});

	it('recognizes NativeClass through a namespace import and keeps the import', () => {
		const { code } = lower(
			`import * as interop from 'ns:interop';
@interop.NativeClass()
class Foo extends NSObject {}
`,
			'ios',
		);
		expect(code).toContain("import * as interop from 'ns:interop';");
		expect(code).toMatch(/@NativeClass\nclass Foo/);
	});

	it('keeps the NativeClass import while a use is left unlowered', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass
class Foo extends NSObject {}
const decorate = NativeClass;
`,
			'ios',
		);
		expect(code).toContain("import { NativeClass } from 'ns:interop';");
	});

	it('keeps the JS class of a named Android class around JavaProxy', () => {
		const { code, warnings } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'a.b.C' })
class C extends java.lang.Object {
	value = 1;
}
@NativeClass({ name: 'a.b.D' })
class D extends java.lang.Object {}
`,
			'android',
		);
		expect(warnings).toEqual([]);
		expect(code).toContain(
			`@NativeClass\n@__nsRestoreJavaClass\n@JavaProxy('a.b.C')\n@__nsKeepJavaClass\nclass C`,
		);
		expect(code.match(/^function __nsKeepJavaClass\(/gm)).toHaveLength(1);
		expect(code.match(/^function __nsRestoreJavaClass\(/gm)).toHaveLength(1);
		expect(code).not.toMatch(/\.extend\(/);
	});

	it('hands back the JS class of a named Android class, constructing through the named one', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'a.b.C' })
export class C extends java.lang.Object {
	value = 1;
	get() { return this.value; }
}
`,
			'android',
		);
		const commonjs = ts.transpileModule(code, {
			compilerOptions: {
				target: ts.ScriptTarget.ES5,
				module: ts.ModuleKind.CommonJS,
				experimentalDecorators: true,
			},
		}).outputText;
		function Extended() {}
		(Extended as any).class = 'class a.b.C';
		const names: string[] = [];
		const JavaProxy = (name: string) => (target: unknown) => {
			names.push(name);
			return Extended;
		};
		const exports: Record<string, any> = {};
		new Function('exports', 'java', 'JavaProxy', 'NativeClass', commonjs)(
			exports,
			{ lang: { Object: function () {} } },
			JavaProxy,
			(target: unknown) => target,
		);
		expect(names).toEqual(['a.b.C']);
		expect(exports.C).not.toBe(Extended);
		expect(exports.C.__extended).toBe(Extended);
		expect(exports.C.class).toBe('class a.b.C');
		expect(new exports.C().get()).toBe(1);
	});

	it('adds the JavaProxy helpers only for named Android classes', () => {
		const source = `import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'MyC' })
class C extends NSObject {}
`;
		expect(lower(source, 'ios').code).not.toContain('__nsKeepJavaClass');
		expect(
			lower(
				source
					.replace("{ name: 'MyC' }", '')
					.replace('NSObject', 'java.lang.Object'),
				'android',
			).code,
		).not.toContain('__nsKeepJavaClass');
	});

	it('warns about options it cannot read statically', () => {
		const { warnings } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass(options)
class C extends java.lang.Object {}
`,
			'android',
		);
		expect(warnings).toEqual([
			expect.stringContaining('must be an object literal'),
		]);
	});
});

describe('rewriteNativeModules', () => {
	it('rewrites Android namespace members to global chains', () => {
		const { code, errors } = rewrite(
			`import { View, Button as B } from 'ns:native/android/android.view';
import * as lang from 'ns:native/android/java.lang';
class Foo extends B {}
const listener = View.OnClickListener;
const all = [lang.Runnable, { View }];
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code).not.toContain('ns:native');
		expect(code).toContain('class Foo extends android.view.Button {}');
		expect(code).toContain(
			'const listener = android.view.View.OnClickListener;',
		);
		expect(code).toContain(
			'const all = [java.lang.Runnable, { View: android.view.View }];',
		);
	});

	it('leaves same-named Apple globals as they are', () => {
		const { code } = rewrite(
			`import { UIView, NSObject as Base } from 'ns:native/ios/UIKit';
const a = UIView;
const b = Base;
`,
			'ios',
		);
		expect(code).toContain('const a = UIView;');
		expect(code).toContain('const b = globalThis.NSObject;');
	});

	it('resolves ns:native/ios namespaces on tvOS', () => {
		const { code } = rewrite(
			`import { UIView, NSObject as Base } from 'ns:native/ios/UIKit';
const a = UIView;
const b = Base;
`,
			'tvos',
		);
		expect(code).toContain('const a = UIView;');
		expect(code).toContain('const b = globalThis.NSObject;');
	});

	it('reads other platforms’ namespaces as empty', () => {
		const { code } = rewrite(
			`import { View } from 'ns:native/android/android.view';
const a = View;
`,
			'ios',
		);
		expect(code).toContain('const a = (void 0);');
	});

	it('does not rewrite shadowed names, property names or types', () => {
		const { code } = rewrite(
			`import { View } from 'ns:native/android/android.view';
function f(View) { return View; }
const o = { View: 1 }, p = o.View;
let v: View;
{ const View = 2; use(View); }
`,
			'android',
			'/app/foo.ts',
		);
		expect(code).toContain('function f(View) { return View; }');
		expect(code).toContain('const o = { View: 1 }, p = o.View;');
		expect(code).toContain('let v: View;');
		expect(code).toContain('{ const View = 2; use(View); }');
	});

	it('declares a binding the module exports', () => {
		const { code } = rewrite(
			`import { View } from 'ns:native/android/android.view';
export { View };
`,
			'android',
		);
		expect(code).toContain('const View = android.view.View;');
		expect(code).toContain('export { View };');
	});

	it('turns re-exports into exported constants', () => {
		const { code } = rewrite(
			`export { View as AndroidView } from 'ns:native/android/android.view';`,
			'android',
		);
		expect(code).toBe('export const AndroidView = android.view.View;');
	});

	it('inlines namespace, resolve and tryResolve with literal specifiers', () => {
		const { code, errors } = rewrite(
			`import { namespace, resolve, tryResolve } from 'ns:native';
const ns = namespace('ns:native/android/android.view');
const listener = resolve('ns:native/android/android.view/View.OnClickListener');
const maybe = tryResolve('ns:native/android/androidx.core/Missing');
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code).toContain('const ns = android.view;');
		expect(code).toContain(
			'const listener = android.view.View.OnClickListener;',
		);
		expect(code).toContain(
			'const maybe = (function () { try { return androidx.core.Missing; } catch (e) { return void 0; } })();',
		);
	});

	it('maps ns:interop to the interop global and initializer to registry symbols', () => {
		const { code } = rewrite(
			`import { initializer, Pointer, sizeof } from 'ns:interop';
import { adopt } from 'ns:interop/ios';
const p = new Pointer(0);
const args = options[initializer.args];
adopt(p, sizeof(p));
`,
			'ios',
		);
		expect(code).toContain(
			'const initializer = Object.freeze({ args: Symbol.for("nativescript.interop.initializer.args"), native: Symbol.for("nativescript.interop.initializer.native") });',
		);
		expect(code).toContain('const p = new interop.Pointer(0);');
		expect(code).toContain('interop.adopt(p, interop.sizeof(p));');
	});

	it('maps ns:interop/android to the casting globals', () => {
		const { code } = rewrite(
			`import { long, newJavaArray, newArray } from 'ns:interop/android';
long(1); newJavaArray('int', 2); newArray('int', 2);
`,
			'android',
		);
		expect(code).toContain(
			"globalThis.long(1); Array.create('int', 2); Array.create('int', 2);",
		);
	});

	it('reports an ns:interop/android export it cannot map', () => {
		expect(
			rewrite(
				"import { unknownHelper } from 'ns:interop/android';\nunknownHelper();",
				'android',
			).errors,
		).toEqual([
			expect.stringContaining(
				'ns:interop/android has no export "unknownHelper"',
			),
		]);
	});

	it.each([
		[
			"const m = require('ns:native/ios/UIKit');",
			'"ns:native/ios/UIKit" has no global equivalent',
		],
		["import('ns:interop');", '"ns:interop" has no global equivalent'],
		[
			"import { NativeClass } from 'ns:interop';\nNativeClass(Foo);",
			'no NativeClass function',
		],
		[
			"import { resolve } from 'ns:native';\nresolve(name);",
			'needs a string literal',
		],
		["export * from 'ns:native/ios/UIKit';", 'has no global equivalent'],
	])('reports %s', (code, message) => {
		expect(rewrite(code, 'ios').errors).toEqual([
			expect.stringContaining(message),
		]);
	});
});

describe('lowerCompiledNativeClasses', () => {
	it('lowers an experimentalDecorators class to the global ES5 form on Android', () => {
		const { code, errors } = compileAndLower(
			`import { NativeClass, initializer } from 'ns:interop';
import { View } from 'ns:native/android/android.view';
import { Object as JavaObject, Runnable } from 'ns:native/android/java.lang';

@NativeClass({ android: { interfaces: [Runnable, View.OnClickListener] } })
export class Task extends JavaObject {
	count = 0;
	constructor(options: any) {
		super(options);
	}
	run() {}
	async later() { await null; }
}

@NativeClass
class Plain extends android.widget.TextView {
	static made = new Plain({ [initializer.args]: [] });
	onDraw() { return Plain.made; }
}
export { Plain };
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).toContain('let Task = /** @class */ (function (_super) {');
		expect(code).toContain(
			`var _this = _super.apply(this, ((options && options[${ARGS}]) || [])) || this;`,
		);
		expect(code).toContain('_this.count = 0;');
		expect(code).toContain(
			'Interfaces([java.lang.Runnable, android.view.View.OnClickListener])',
		);
		expect(code).toContain('}(java.lang.Object));');
		expect(code).toContain(
			'Task.prototype.later = async function () { await null; };',
		);
		expect(code).toContain('__metadata("design:paramtypes", [Object])');
		expect(code).toContain(
			'let Plain = Plain_1 = /** @class */ (function (_super) {',
		);
		expect(code).toContain('}(android.widget.TextView));');
		expect(code).toContain('Plain.made = new Plain_1(');
		expect(code).not.toMatch(/__decorate\(\[\s*NativeClass/);
	});

	it.each([
		['the tslib import', { importHelpers: true }],
		['inline helpers', { importHelpers: false }],
		['global helpers', { noEmitHelpers: true }],
	])('finds __decorate with %s', (_, options) => {
		const { code, errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
@NativeClass
export class Plain extends android.widget.TextView {}
`,
			'android',
			options,
		);
		expect(errors).toEqual([]);
		expect(code).toContain('__extends(Plain, _super);');
	});

	it('lowers the NativeClass(...)(class ...) call', () => {
		const { code, errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
export const Called = NativeClass({ name: 'com.example.Called' })(class Called extends java.lang.Object {
	run() {}
});
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code).toContain(
			'export const Called = /** @class */ (function (_super) {',
		);
		expect(code).toContain("JavaProxy('com.example.Called')");
	});

	it('adds the JavaProxy helpers once, at module level', () => {
		const { code, errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'com.example.A' })
export class A extends java.lang.Object {}
@NativeClass({ name: 'com.example.B' })
export class B extends java.lang.Object {}
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code.match(/^function __nsKeepJavaClass\(/gm)).toHaveLength(1);
		expect(code.match(/^function __nsRestoreJavaClass\(/gm)).toHaveLength(1);
		expect(code).toMatch(
			/__decorate\(\[\s*__nsRestoreJavaClass,\s*JavaProxy\('com\.example\.B'\),\s*__nsKeepJavaClass/,
		);
	});

	it('names an Apple class and sets its ObjC statics', () => {
		const { code, errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
import { UIView } from 'ns:native/ios/UIKit';

@NativeClass({ name: 'MyView', ios: { protocols: [UITableViewDataSource] } })
export class MyView extends UIView {
	#secret = 1;
	get secret() { return this.#secret; }
}
`,
			'ios',
			{ target: ts.ScriptTarget.ES2022 },
		);
		expect(errors).toEqual([]);
		expect(code).toContain('MyView.ObjCProtocols = [UITableViewDataSource];');
		expect(code).toContain("MyView.ObjCClassName = 'MyView';");
		expect(code).toContain('__classPrivateFieldGet(this, _MyView_secret, "f")');
		expect(code).toContain('}(UIView));');
	});

	it('keeps the other ns:interop imports', () => {
		const { lowered, code } = compileAndLower(
			`import { NativeClass, initializer } from 'ns:interop';
@NativeClass
export class Plain extends android.widget.TextView {}
export const args = initializer.args;
`,
			'android',
		);
		expect(lowered).toContain("import { initializer } from 'ns:interop';");
		expect(code).toContain('const initializer = Object.freeze(');
	});

	it.each([
		['ES2020', ts.ScriptTarget.ES2020],
		['ES2022', ts.ScriptTarget.ES2022],
	])('lowers standard decorators compiled for %s', (_, target) => {
		const { code, errors, warnings } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
import { Object as JavaObject, Runnable } from 'ns:native/android/java.lang';
function log(target: any, context: any) {}

@log
@NativeClass({ name: 'com.example.Task', android: { interfaces: [Runnable] } })
export class Task extends JavaObject {
	static made = 1;
	@log run() { return Task.made; }
}

@NativeClass
export class Plain extends android.widget.TextView {
	constructor(options: any) { super(options); }
}
`,
			'android',
			{ experimentalDecorators: false, target },
		);
		expect(errors).toEqual([]);
		expect(warnings).toEqual([]);
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).toContain('let _classDecorators = [log];');
		expect(code).toContain('let _classDecorators = [];');
		expect(code).toMatch(
			/var Task = (_classThis = )?\(_classThis = \/\*\* @class \*\/ \(function \(_super\) \{/,
		);
		expect(code).toContain(
			"Task = __decorate([__nsRestoreJavaClass, JavaProxy('com.example.Task'), __nsKeepJavaClass, Interfaces([java.lang.Runnable])], Task);",
		);
		expect(code).toContain('}(java.lang.Object)));');
		expect(code).toContain('}(android.widget.TextView)));');
		expect(code).toContain(
			`var _this = _super.apply(this, ((options && options[${ARGS}]) || [])) || this;`,
		);
		expect(code).toContain(
			'Task.prototype.run = function () { return _classThis.made; };',
		);
		expect(code).toContain('_classThis.made = 1;');
		expect(code).toMatch(/__esDecorate\(_classThis, null, _run_decorators/);
		expect(code).not.toContain('__setFunctionName(');
		expect(code).not.toContain('= (void 0)');
	});

	it('names an Apple class compiled with standard decorators', () => {
		const { code, errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
import { UIView } from 'ns:native/ios/UIKit';
@NativeClass({ name: 'MyView', ios: { protocols: [UITableViewDataSource] } })
export class MyView extends UIView {
	static shared = new MyView();
}
`,
			'ios',
			{ experimentalDecorators: false, target: ts.ScriptTarget.ES2022 },
		);
		expect(errors).toEqual([]);
		expect(code).toContain('MyView.ObjCProtocols = [UITableViewDataSource];');
		expect(code).toContain("MyView.ObjCClassName = 'MyView';");
		expect(code).toContain('_classThis.shared = new _classThis();');
		expect(code).toContain('}(UIView)));');
	});

	it('reports a CommonJS module', () => {
		const { errors } = compileAndLower(
			`import { NativeClass } from 'ns:interop';
@NativeClass
export class Plain extends android.widget.TextView {}
`,
			'android',
			{ module: ts.ModuleKind.CommonJS },
		);
		expect(errors).toEqual([
			expect.stringContaining('"ns:interop" has no global equivalent'),
		]);
	});

	it.each([
		[
			'an ES5 plugin with the global NativeClass',
			`var Plain = /** @class */ (function (_super) {
    __extends(Plain, _super);
    function Plain() { return _super !== null && _super.apply(this, arguments) || this; }
    Plain = __decorate([NativeClass], Plain);
    return Plain;
}(android.widget.TextView));
export { Plain };
`,
		],
		[
			'the global NativeClass next to an ns:interop import',
			`import { initializer } from 'ns:interop';
let Plain = class Plain extends android.widget.TextView {};
Plain = __decorate([NativeClass], Plain);
export { Plain, initializer };
`,
		],
	])('leaves %s alone', (_, code) => {
		expect(
			lowerCompiledNativeClasses(
				code,
				'/node_modules/p/index.js',
				'android',
				parseModule,
			),
		).toEqual({ edits: [], warnings: [], errors: [] });
	});
});

describe('rewriteNativeNamespaceImports', () => {
	function namespaces(code: string) {
		const result = rewriteNativeNamespaceImports(
			code,
			'/app/foo.js',
			parseModule,
		);
		return { ...result, code: applySourceEdits(code, result.edits) };
	}

	it('reads named imports off the default export where they are used', () => {
		const { code, errors } =
			namespaces(`import { something, UIView as View, "odd-name" as odd } from 'ns:native/ios/UIKit';
if (false) {
  something();
}
const o = { View, odd };
function f(something) { return something; }
class X extends View {}
console.log(\`\${something}\`);
`);
		expect(errors).toEqual([]);
		expect(code).toBe(`import __ns_UIKit from 'ns:native/ios/UIKit';
if (false) {
  (0, __ns_UIKit.something)();
}
const o = { View: __ns_UIKit.UIView, odd: __ns_UIKit["odd-name"] };
function f(something) { return something; }
class X extends __ns_UIKit.UIView {}
console.log(\`\${__ns_UIKit.something}\`);
`);
	});

	it('reuses the default or namespace import of a specifier', () => {
		const { code } =
			namespaces(`import * as Foundation from 'ns:native/ios/Foundation';
import UIKit, { UIView } from 'ns:native/ios/UIKit';
import { NSObject } from 'ns:native/ios/Foundation';
new NSObject(Foundation.NSString, UIView, UIKit);
`);
		expect(code).toBe(`import Foundation from 'ns:native/ios/Foundation';
import UIKit from 'ns:native/ios/UIKit';

new Foundation.NSObject(Foundation.NSString, UIKit.UIView, UIKit);
`);
	});

	it('picks a local name the module does not use', () => {
		const { code } =
			namespaces(`import { View } from 'ns:native/android/android.view';
const __ns_android_view = 1;
View;
`);
		expect(code).toContain(
			"import __ns_android_view_1 from 'ns:native/android/android.view';",
		);
		expect(code).toContain('__ns_android_view_1.View;');
	});

	it('exports members as constants', () => {
		const { code, errors } =
			namespaces(`import { NSObject } from 'ns:native/ios/Foundation';
export { NSObject };
export { CGRectMake, default as CG } from 'ns:native/ios/CoreGraphics';
export * as QC from 'ns:native/ios/QuartzCore';
`);
		expect(errors).toEqual([]);
		expect(code).toContain(
			"import __ns_Foundation from 'ns:native/ios/Foundation'; const NSObject = __ns_Foundation.NSObject;",
		);
		expect(code).toContain(
			"import __ns_CoreGraphics from 'ns:native/ios/CoreGraphics'; export const CGRectMake = __ns_CoreGraphics.CGRectMake; export { default as CG } from 'ns:native/ios/CoreGraphics';",
		);
		expect(code).toContain(
			"import __ns_QuartzCore from 'ns:native/ios/QuartzCore'; export const QC = __ns_QuartzCore;",
		);
	});

	it('reports export * of a namespace', () => {
		expect(namespaces("export * from 'ns:native/ios/UIKit';").errors).toEqual([
			expect.stringContaining('only has a default export'),
		]);
	});

	it.each([
		"import UIKit from 'ns:native/ios/UIKit';\nUIKit.UIView;",
		"import { resolve } from 'ns:native';\nresolve('ns:native/ios/UIKit/UIView');",
		"import { initializer } from 'ns:interop';\ninitializer;",
		"import 'ns:native/ios/UIKit';",
		"const UIKit = import('ns:native/ios/UIKit');",
	])('leaves %s alone', (code) => {
		expect(namespaces(code).edits).toEqual([]);
	});
});

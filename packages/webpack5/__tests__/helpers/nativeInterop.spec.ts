import ts from 'typescript';
import {
	applySourceEdits,
	bindsInteropNativeClass,
	lowerNativeClasses,
	NativeInteropPlatform,
	rewriteNativeModules,
} from '../../src/helpers/nativeInterop';

const ARGS = 'Symbol.for("nativescript.interop.initializer.args")';

function lower(code: string, platform: NativeInteropPlatform) {
	const result = lowerNativeClasses(ts, code, '/app/foo.ts', platform);
	return { ...result, code: applySourceEdits(code, result.edits) };
}

function rewrite(code: string, platform: NativeInteropPlatform) {
	const result = rewriteNativeModules(ts, code, '/app/foo.js', platform);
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
@JavaProxy('com.example.Task')
@Interfaces([java.lang.Runnable, android.view.View.OnClickListener])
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
		expect(code).toContain(
			`Object.defineProperty(Target, "name", { value: 'MyTarget' });`,
		);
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
			`constructor(options) { super(...(options && options[${ARGS}] && Object.keys(options[${ARGS}]).length ? [options[${ARGS}]] : [])); return this; }`,
		);
	});

	it('puts @NativeClass ahead of the other decorators', () => {
		const { code } = lower(
			`import { NativeClass } from 'ns:interop';
@Other()
@NativeClass({ name: 'a.b.C' })
class C extends java.lang.Object {}
`,
			'android',
		);
		expect(code).toMatch(
			/@NativeClass\n@JavaProxy\('a\.b\.C'\)\n@Other\(\)\nclass C/,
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
			/@NativeClass\n@JavaProxy\('a\.b\.Called'\)\nexport class Called extends java\.lang\.Object \{/,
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

	it('warns that a named Android class never runs its constructor', () => {
		const { warnings } = lower(
			`import { NativeClass } from 'ns:interop';
@NativeClass({ name: 'a.b.C' })
class C extends java.lang.Object {
	value = 1;
}
`,
			'android',
		);
		expect(warnings).toEqual([
			expect.stringContaining(
				'never run the constructor or field initializers',
			),
		]);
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

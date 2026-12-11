import ts from 'typescript';
import nativeInteropLoader from '../../src/loaders/native-interop-loader';
import stripLoader from '../../src/loaders/native-class-strip-loader';
import downlevelLoader from '../../src/loaders/native-class-downlevel-loader';
import nativeClassTransformer from '../../src/transformers/NativeClass';

function runLoader(
	loader: (this: any, content: string, map?: any) => void,
	content: string,
	options: object = {},
): Promise<{ code: string; warnings: Error[]; errors: Error[] }> {
	const warnings: Error[] = [];
	const errors: Error[] = [];
	return new Promise((resolve, reject) => {
		const context = {
			resourcePath: '/app/src/views.ts',
			getOptions: () => options,
			emitWarning: (error: Error) => warnings.push(error),
			emitError: (error: Error) => errors.push(error),
			callback(error: Error | null, code?: string) {
				if (error) reject(error);
				else resolve({ code: code ?? '', warnings, errors });
			},
			async() {
				return this.callback.bind(this);
			},
		};
		loader.call(context, content);
	});
}

async function build(source: string, platform: 'ios' | 'android') {
	const classes = await runLoader(nativeInteropLoader, source, {
		platform,
		phase: 'classes',
	});
	const stripped = await runLoader(stripLoader, classes.code);
	const downleveled = await runLoader(downlevelLoader, stripped.code);
	const compiled = ts.transpileModule(downleveled.code, {
		fileName: '/app/src/views.ts',
		compilerOptions: {
			module: ts.ModuleKind.ESNext,
			target: ts.ScriptTarget.ES2017,
			experimentalDecorators: true,
			useDefineForClassFields: false,
		},
		transformers: {
			before: [nativeClassTransformer as ts.TransformerFactory<ts.SourceFile>],
		},
	}).outputText;
	const modules = await runLoader(nativeInteropLoader, compiled, {
		platform,
		phase: 'modules',
	});
	return {
		code: modules.code,
		warnings: [...classes.warnings, ...modules.warnings],
		errors: [...classes.errors, ...modules.errors],
	};
}

describe('native-interop-loader', () => {
	it('compiles an Android class to the form the static binding generator reads', async () => {
		const { code, errors } = await build(
			`import { NativeClass, initializer, type Args } from 'ns:interop';
import { View } from 'ns:native/android/android.view';
import { Object as JavaObject, Runnable } from 'ns:native/android/java.lang';

@NativeClass({ android: { interfaces: [Runnable, View.OnClickListener] } })
export class Task extends JavaObject {
	owner?: string;
	count = 0;
	constructor(options: Args<{ owner: string }>) {
		super(options);
		if (!options[initializer.native]) this.owner = options.owner;
	}
	run() {}
	onClick(view: View) {}
}

new Task({ owner: 'me', [initializer.args]: [] });
`,
			'android',
		);
		expect(errors).toEqual([]);
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).not.toContain('class Task');
		expect(code).toContain('__extends(Task, _super);');
		expect(code).toContain(
			'var _this = _super.apply(this, ((options && options[Symbol.for("nativescript.interop.initializer.args")]) || [])) || this;',
		);
		expect(code).toContain('_this.count = 0;');
		expect(code).toMatch(
			/Task = __decorate\(\[\s*Interfaces\(\[java\.lang\.Runnable, android\.view\.View\.OnClickListener\]\)\s*\], Task\);/,
		);
		expect(code).toContain('}(java.lang.Object));');
		expect(code).toContain(
			'const initializer = Object.freeze({ args: Symbol.for("nativescript.interop.initializer.args")',
		);
	});

	it('compiles a named Android class to @JavaProxy with a literal name', async () => {
		const { code, warnings } = await build(
			`import { NativeClass } from 'ns:interop';

@NativeClass({ name: 'com.example.MainActivity' })
export class MainActivity extends androidx.appcompat.app.AppCompatActivity {
	onCreate(state) {}
}
`,
			'android',
		);
		expect(warnings).toEqual([]);
		expect(code).toMatch(
			/MainActivity = __decorate\(\[\s*__nsRestoreJavaClass,\s*JavaProxy\('com\.example\.MainActivity'\),\s*__nsKeepJavaClass\s*\], MainActivity\);/,
		);
		expect(code).toContain('}(androidx.appcompat.app.AppCompatActivity));');
		expect(code).toContain('function __nsRestoreJavaClass(extended) {');
	});

	it('compiles an Apple class with protocols, exposed methods and a name', async () => {
		const { code, errors } = await build(
			`import { NativeClass, types } from 'ns:interop';
import { NSObject, UITableViewDataSource } from 'ns:native/ios/UIKit';

@NativeClass({
	name: 'MyDataSource',
	ios: {
		protocols: [UITableViewDataSource],
		exposedMethods: { refresh: { returns: types.void, params: [types.int32] } },
	},
})
export class DataSource extends NSObject {
	items = [];
	refresh(count: number) {}
}
`,
			'ios',
		);
		expect(errors).toEqual([]);
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).toContain('__extends(DataSource, _super);');
		expect(code).toContain(
			'var _this = _super.apply(this, (options && options[Symbol.for("nativescript.interop.initializer.args")] && Object.keys(options[Symbol.for("nativescript.interop.initializer.args")]).length ? [options[Symbol.for("nativescript.interop.initializer.args")]] : [])) || this;',
		);
		expect(code).toContain('_this.items = [];');
		expect(code).toContain(
			'DataSource.ObjCProtocols = [UITableViewDataSource];',
		);
		expect(code).toContain(
			'DataSource.ObjCExposedMethods = { refresh: { returns: interop.types.void, params: [interop.types.int32] } };',
		);
		expect(code).toContain("DataSource.ObjCClassName = 'MyDataSource';");
		expect(code).toContain('}(NSObject));');
	});

	it('leaves an ns:interop NativeClass to the runtime without the legacy loader', async () => {
		const source = `import { NativeClass } from 'ns:interop';

@NativeClass()
export class Foo extends NSObject {}
`;
		const stripped = await runLoader(stripLoader, source);
		const downleveled = await runLoader(downlevelLoader, stripped.code);
		const compiled = ts.transpileModule(downleveled.code, {
			compilerOptions: {
				module: ts.ModuleKind.ESNext,
				target: ts.ScriptTarget.ES2017,
				experimentalDecorators: true,
			},
			transformers: {
				before: [
					nativeClassTransformer as ts.TransformerFactory<ts.SourceFile>,
				],
			},
		}).outputText;
		expect(compiled).toContain("import { NativeClass } from 'ns:interop';");
		expect(compiled).toContain('let Foo = class Foo extends NSObject {');
		expect(compiled).toContain('NativeClass()');
	});

	it('lowers a compiled plugin class in the modules phase', async () => {
		const plugin = `import { __decorate } from "tslib";
import { NativeClass } from 'ns:interop';
import { Object as JavaObject, Runnable } from 'ns:native/android/java.lang';
let Task = class Task extends JavaObject {
    run() { }
};
Task = __decorate([
    NativeClass({ android: { interfaces: [Runnable] } })
], Task);
export { Task };
`;
		const { code, errors } = await runLoader(nativeInteropLoader, plugin, {
			platform: 'android',
			phase: 'modules',
		});
		expect(errors).toEqual([]);
		expect(code).not.toMatch(/from ['"]ns:/);
		expect(code).toContain('let Task = /** @class */ (function (_super) {');
		expect(code).toContain('Interfaces([java.lang.Runnable])');
		expect(code).toContain('}(java.lang.Object));');
	});

	it('reads ns:native named imports off the default export in the namespaces phase', async () => {
		const { code, errors } = await runLoader(
			nativeInteropLoader,
			"import { UIView } from 'ns:native/ios/UIKit';\nif (false) new UIView();\n",
			{ platform: 'ios', phase: 'namespaces' },
		);
		expect(errors).toEqual([]);
		expect(code).toBe(
			"import __ns_UIKit from 'ns:native/ios/UIKit';\nif (false) new __ns_UIKit.UIView();\n",
		);
	});
});

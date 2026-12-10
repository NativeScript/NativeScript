import { type Node, type Parse, isClass, isFunction, isValueReference, lineIndent, linkParents, locator, nameEnd, scopeNames, shadowChecker, stringValue, unwrap, walk } from './estree.js';
import { downlevelNativeClasses } from './native-class.js';

// Shared verbatim by @nativescript/webpack and @nativescript/vite; a vite spec compares the copies.

/**
 * The platform a build targets; Apple platforms share the iOS globals.
 */
export type NativeInteropPlatform = 'ios' | 'visionos' | 'tvos' | 'macos' | 'android';

/**
 * A replacement of `code.slice(start, end)` with `text`; an insertion when start equals end.
 */
export interface SourceEdit {
	start: number;
	end: number;
	text: string;
}

/**
 * Edits to apply to a module, plus problems found in it.
 */
export interface NativeInteropResult {
	edits: SourceEdit[];
	warnings: string[];
	errors: string[];
}

const ARGS_SYMBOL = 'Symbol.for("nativescript.interop.initializer.args")';
const NATIVE_SYMBOL = 'Symbol.for("nativescript.interop.initializer.native")';
const INITIALIZER = `Object.freeze({ args: ${ARGS_SYMBOL}, native: ${NATIVE_SYMBOL} })`;
const INTEROP_GLOBAL = '(typeof interop !== "undefined" ? interop : null)';
const ANDROID_INTEROP = ['long', 'byte', 'short', 'char', 'float', 'double'];
const NATIVE_API = new Set(['namespace', 'resolve', 'tryResolve']);
const BUILTIN_SPECIFIER = /^ns:(interop|native)(\/|$)/;
const INTEROP_IMPORT = /import\s+(?!type\b)([^;]*?)\s+from\s*(['"])ns:interop\2/g;

export function canonicalPlatform(platform: string): string {
	return platform === 'visionos' || platform === 'tvos' || platform === 'macos' ? 'ios' : platform;
}

/**
 * True when the module binds `NativeClass` to the `ns:interop` export, which
 * the runtime implements itself, rather than to the global marker.
 * @param code Module source.
 * @returns Whether a named import of `ns:interop` declares a local `NativeClass`.
 */
export function bindsInteropNativeClass(code: string): boolean {
	if (!code.includes('ns:interop')) return false;
	for (const [, clause] of code.matchAll(INTEROP_IMPORT)) {
		const named = /\{([^}]*)\}/.exec(clause);
		if (!named) continue;
		for (const element of named[1].split(',')) {
			const parts = element
				.trim()
				.replace(/^type\s+/, '')
				.split(/\s+as\s+/);
			if (parts[parts.length - 1].trim() === 'NativeClass') return true;
		}
	}
	return false;
}

function emptyResult(): NativeInteropResult {
	return { edits: [], warnings: [], errors: [] };
}

function propertyName(property: Node): string | undefined {
	if (property.computed) return stringValue(property.key);
	if (property.key.type === 'Identifier') return property.key.name;
	return stringValue(property.key);
}

function moduleName(node: Node): string {
	return node.type === 'Identifier' ? node.name : node.value;
}

function importBindings(program: Node, specifier: string, imported: string) {
	const locals = new Map<string, Node>();
	const namespaces = new Set<string>();
	for (const statement of program.body) {
		if (statement.type !== 'ImportDeclaration' || statement.importKind === 'type' || statement.source.value !== specifier) continue;
		for (const binding of statement.specifiers) {
			if (binding.type === 'ImportNamespaceSpecifier') namespaces.add(binding.local.name);
			else if (binding.type === 'ImportSpecifier' && binding.importKind !== 'type' && moduleName(binding.imported) === imported) locals.set(binding.local.name, statement);
		}
	}
	return { locals, namespaces };
}

// Rewrites a declaration's named imports to keep only `keep`, or drops the declaration.
function pruneImport(code: string, declaration: Node, keep: (local: string) => boolean): SourceEdit {
	const named = declaration.specifiers.filter((s: Node) => s.type === 'ImportSpecifier');
	const kept = named.filter((s: Node) => keep(s.local.name));
	const hasDefault = declaration.specifiers.some((s: Node) => s.type === 'ImportDefaultSpecifier');
	if (!kept.length && !hasDefault) return { start: declaration.start, end: declaration.end, text: '' };
	const open = code.lastIndexOf('{', named[0].start);
	const close = code.indexOf('}', named[named.length - 1].end);
	return { start: open, end: close + 1, text: `{ ${kept.map((s: Node) => code.slice(s.start, s.end)).join(', ')} }` };
}

interface NativeClassOptions {
	name?: Node;
	protocols?: Node;
	exposedMethods?: Node;
	interfaces?: Node;
}

// The runtime's JavaProxy returns the extended native class in place of the JS class, so `new` would skip the
// JS constructor. KEEP runs just before it and RESTORE just after, handing back the JS class with the named class
// stored where `__extends` looks for one, so `_super.apply` constructs it. `class` is forwarded because the
// runtime's accessor, read through the JS class, resolves the parent's type (napi) or throws (9.x). The static
// binding generator only reads the global `JavaProxy` callee and skips decorators that aren't calls, so these
// stay plain identifiers.
const KEEP_JAVA_CLASS = '__nsKeepJavaClass';
const RESTORE_JAVA_CLASS = '__nsRestoreJavaClass';
const JAVA_CLASS_HELPERS = `function ${KEEP_JAVA_CLASS}(target) { ${KEEP_JAVA_CLASS}.target = target; }\nfunction ${RESTORE_JAVA_CLASS}(extended) { var target = ${KEEP_JAVA_CLASS}.target; ${KEEP_JAVA_CLASS}.target = undefined; target.__extended = extended; Object.defineProperty(target, 'class', { configurable: true, get: function () { return extended.class; } }); return target; }`;

function javaClassHelpersEdit(code: string): SourceEdit[] {
	return code.includes(`function ${KEEP_JAVA_CLASS}(`) ? [] : [{ start: code.length, end: code.length, text: `\n${JAVA_CLASS_HELPERS}\n` }];
}

/**
 * Lowers classes marked with `ns:interop`'s `NativeClass` to the global
 * `@NativeClass` form runtimes without `ns:interop` understand: the platform
 * options become `@JavaProxy`/`@Interfaces` (Android) or the `ObjCProtocols`/
 * `ObjCExposedMethods` statics (Apple), and `super(options)` passes
 * `options[initializer.args]` to the native constructor.
 * @param code Module source, before it is compiled.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @param parse Parser producing an ESTree program.
 * @returns The edits, plus warnings for options the old runtimes cannot honor.
 */
export function lowerNativeClasses(code: string, fileName: string, platform: NativeInteropPlatform, parse: Parse): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:interop') || !code.includes('NativeClass')) return result;
	const program = linkParents(parse(code, fileName));
	const at = locator(code, fileName);
	const android = canonicalPlatform(platform) === 'android';
	const text = (node: Node) => code.slice(node.start, node.end);

	const { locals, namespaces } = importBindings(program, 'ns:interop', 'NativeClass');
	if (!locals.size && !namespaces.size) return result;

	const isNativeClass = (expression: Node) => (expression.type === 'Identifier' && locals.has(expression.name)) || (expression.type === 'MemberExpression' && !expression.computed && expression.object.type === 'Identifier' && namespaces.has(expression.object.name) && expression.property.name === 'NativeClass');
	const matchDecorator = (expression: Node): { options?: Node } | undefined => {
		if (isNativeClass(expression)) return {};
		if (expression.type === 'CallExpression' && isNativeClass(expression.callee)) return { options: expression.arguments[0] };
		return undefined;
	};
	const matchCall = (expression: Node | undefined): { cls: Node; options?: Node } | undefined => {
		if (!expression || expression.type !== 'CallExpression' || expression.arguments.length !== 1 || expression.arguments[0].type !== 'ClassExpression') return undefined;
		const cls = expression.arguments[0];
		if (isNativeClass(expression.callee)) return { cls };
		if (expression.callee.type === 'CallExpression' && isNativeClass(expression.callee.callee)) return { cls, options: expression.callee.arguments[0] };
		return undefined;
	};

	const readOptions = (expression: Node | undefined, decorator: Node): NativeClassOptions => {
		const options: NativeClassOptions = {};
		if (!expression) return options;
		if (expression.type !== 'ObjectExpression') {
			result.warnings.push(`${at(decorator.start)}: NativeClass options must be an object literal to be lowered for runtimes without ns:interop; they are ignored.`);
			return options;
		}
		const read = (literal: Node, visit: (key: string, value: Node) => void) => {
			for (const property of literal.properties) {
				const key = property.type === 'Property' && property.kind === 'init' && !property.method ? propertyName(property) : undefined;
				if (key !== undefined) visit(key, property.value);
				else result.warnings.push(`${at(property.start)}: unsupported NativeClass option syntax; it is ignored.`);
			}
		};
		read(expression, (key, value) => {
			if (key === 'name') {
				options.name = value;
			} else if (key === 'ios' || key === 'android') {
				if ((key === 'android') !== android) return;
				if (value.type !== 'ObjectExpression') {
					result.warnings.push(`${at(value.start)}: NativeClass "${key}" options must be an object literal; they are ignored.`);
					return;
				}
				read(value, (platformKey, platformValue) => {
					if (platformKey === 'interfaces' && android) options.interfaces = platformValue;
					else if (platformKey === 'protocols' && !android) options.protocols = platformValue;
					else if (platformKey === 'exposedMethods' && !android) options.exposedMethods = platformValue;
				});
			}
		});
		return options;
	};

	const spreadArgs = (argument: string, simple: boolean): string => {
		// iOS: an empty token object must select `init`, which only zero arguments do.
		const select = (o: string) => (android ? `(${o} && ${o}[${ARGS_SYMBOL}]) || []` : `${o} && ${o}[${ARGS_SYMBOL}] && Object.keys(${o}[${ARGS_SYMBOL}]).length ? [${o}[${ARGS_SYMBOL}]] : []`);
		return simple ? `...(${select(argument)})` : `...(function (o) { return ${select('o')}; })(${argument})`;
	};

	const rewriteSuperCalls = (ctor: Node) => {
		const first = ctor.value.params[0];
		const optionsName = first?.type === 'Identifier' ? first.name : undefined;
		walk(ctor.value.body, (node) => {
			if ((isFunction(node) && node.type !== 'ArrowFunctionExpression') || isClass(node)) return false;
			if (node.type === 'CallExpression' && node.callee.type === 'Super' && node.arguments.length === 1) {
				const argument = node.arguments[0];
				const isOptions = argument.type === 'Identifier' ? argument.name === optionsName : argument.type === 'ObjectExpression';
				if (isOptions) result.edits.push({ start: argument.start, end: argument.end, text: spreadArgs(text(argument), argument.type === 'Identifier') });
			}
		});
	};

	let loweredIdentifierUses = 0;
	let usesJavaProxy = false;
	const lower = (cls: Node, options: NativeClassOptions, marker: SourceEdit) => {
		const indent = lineIndent(code, marker.start);
		const decorators = ['@NativeClass'];
		if (android && options.name) {
			if (stringValue(options.name) === undefined) {
				result.warnings.push(`${at(options.name.start)}: the static binding generator only reads a string literal NativeClass name.`);
			}
			decorators.push(`@${RESTORE_JAVA_CLASS}`, `@JavaProxy(${text(options.name)})`, `@${KEEP_JAVA_CLASS}`);
			usesJavaProxy = true;
		}
		if (options.interfaces) {
			if (options.interfaces.type !== 'ArrayExpression') {
				result.warnings.push(`${at(options.interfaces.start)}: the static binding generator only reads an array literal of interfaces.`);
			}
			decorators.push(`@Interfaces(${text(options.interfaces)})`);
		}
		result.edits.push({ ...marker, text: decorators.join(`\n${indent}`) + (marker.text === undefined ? '' : `\n${indent}${marker.text}`) });

		const ctor = cls.body.body.find((member: Node) => member.type === 'MethodDefinition' && member.kind === 'constructor' && member.value.type === 'FunctionExpression');
		if (ctor) {
			rewriteSuperCalls(ctor);
		} else if (cls.superClass) {
			const open = cls.body.start + 1;
			result.edits.push({ start: open, end: open, text: `\n${indent}\tconstructor(options) { super(${spreadArgs('options', true)}); }` + (cls.body.body.length ? '' : `\n${indent}`) });
		}

		const statics: string[] = [];
		if (!android && options.name) statics.push(`static ObjCClassName = ${text(options.name)};`);
		if (options.protocols) statics.push(`static ObjCProtocols = ${text(options.protocols)};`);
		if (options.exposedMethods) statics.push(`static ObjCExposedMethods = ${text(options.exposedMethods)};`);
		if (statics.length) {
			result.edits.push({ start: cls.end - 1, end: cls.end - 1, text: statics.map((member) => `\n${indent}\t${member}`).join('') + `\n${indent}` });
		}
	};

	const calleeOf = (expression: Node) => (expression.type === 'CallExpression' ? expression.callee : expression);
	walk(program, (node) => {
		if (node.type === 'ClassDeclaration') {
			const decorator = node.decorators?.find((d: Node) => matchDecorator(d.expression));
			if (decorator) {
				let next = decorator.end;
				while (/\s/.test(code[next] ?? '')) next++;
				lower(node, readOptions(matchDecorator(decorator.expression).options, decorator), { start: decorator.start, end: next, text: '' });
				if (calleeOf(decorator.expression).type === 'Identifier') loweredIdentifierUses++;
			}
		} else if (node.type === 'VariableDeclaration' && node.declarations.length === 1) {
			const declarator = node.declarations[0];
			const match = declarator.id.type === 'Identifier' && declarator.init ? matchCall(unwrap(declarator.init)) : undefined;
			if (match) {
				const name = declarator.id.name;
				const statement = node.parent.type === 'ExportNamedDeclaration' ? node.parent : node;
				const exported = statement !== node ? 'export ' : '';
				const classKeyword = match.cls.start;
				lower(match.cls, readOptions(match.options, declarator), { start: statement.start, end: classKeyword, text: exported });
				if (match.cls.id) {
					result.edits.push({ start: match.cls.id.start, end: nameEnd(match.cls.id), text: name });
				} else {
					result.edits.push({ start: classKeyword + 'class'.length, end: classKeyword + 'class'.length, text: ` ${name}` });
				}
				result.edits.push({ start: match.cls.end, end: statement.end, text: '' });
				if (calleeOf(unwrap(declarator.init).callee).type === 'Identifier') loweredIdentifierUses++;
			}
		}
	});

	let references = 0;
	walk(program, (node) => {
		if (node.type === 'Identifier' && locals.has(node.name) && isValueReference(node)) references++;
	});
	if (locals.size && references === loweredIdentifierUses) {
		for (const declaration of new Set(locals.values())) result.edits.push(pruneImport(code, declaration, (local) => !locals.has(local)));
	}
	if (usesJavaProxy) result.edits.push(...javaClassHelpersEdit(code));
	return result;
}

/**
 * Lowers compiled JavaScript classes marked with `ns:interop`'s `NativeClass`,
 * as published plugins and Angular output contain them, to ES5 classes in the
 * global form: `let X = class X ... ; X = __decorate([NativeClass(...)], X)`
 * (`experimentalDecorators`), `__esDecorate` (standard decorators),
 * `@NativeClass` decorator syntax, and the `NativeClass(...)(class ...)` call.
 * Run it before `rewriteNativeModules`. With `marker: 'global'`, it lowers the
 * classes standard decorators mark with the global `NativeClass` instead;
 * `downlevelNativeClasses` handles that marker's other forms.
 * @param code Compiled module source.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @param parse Parser producing an ESTree program.
 * @param options Which `NativeClass` marks the classes.
 * @returns The edits, plus warnings for options the old runtimes cannot honor.
 */
export function lowerCompiledNativeClasses(code: string, fileName: string, platform: NativeInteropPlatform, parse: Parse, options: { marker?: 'interop' | 'global' } = {}): NativeInteropResult {
	const result = emptyResult();
	const global = options.marker === 'global';
	if (!code.includes(global ? '__esDecorate' : 'ns:interop') || !code.includes('NativeClass')) return result;
	const program = linkParents(parse(code, fileName));
	const at = locator(code, fileName);
	const text = (node: Node) => code.slice(node.start, node.end);

	const { locals, namespaces } = importBindings(program, 'ns:interop', 'NativeClass');
	if (global ? locals.has('NativeClass') : !locals.size && !namespaces.size) return result;

	const isNativeClass = global ? (expression: Node) => expression.type === 'Identifier' && expression.name === 'NativeClass' : (expression: Node) => (expression.type === 'Identifier' && locals.has(expression.name)) || (expression.type === 'MemberExpression' && !expression.computed && expression.object.type === 'Identifier' && namespaces.has(expression.object.name) && expression.property.name === 'NativeClass');
	const matchDecorator = (expression: Node): { options?: Node } | undefined => {
		if (isNativeClass(expression)) return {};
		if (expression.type === 'CallExpression' && isNativeClass(expression.callee)) return { options: expression.arguments[0] };
		return undefined;
	};
	let lowered = 0;
	const consume = (expression: Node) => {
		const callee = expression.type === 'CallExpression' ? expression.callee : expression;
		if (callee.type === 'Identifier') lowered++;
	};

	// Rebuilds the class as source in the ns:interop form, then lowers it through lowerNativeClasses and the
	// global form's downlevel.
	let usesJavaProxy = false;
	const toES5 = (cls: Node, options: Node | undefined, name: string, base?: string, bodyEdits: SourceEdit[] = []): string | undefined => {
		if (!cls.superClass && !global) {
			result.errors.push(`${at(cls.start)}: a NativeClass must extend a native class.`);
			return undefined;
		}
		const ctor = cls.body.body.find((member: Node) => member.type === 'MethodDefinition' && member.kind === 'constructor' && member.value.type === 'FunctionExpression');
		const first = ctor?.value.body.body[0];
		const call = first?.type === 'ExpressionStatement' && first.expression.type === 'CallExpression' && first.expression.callee.type === 'Super' ? first.expression : undefined;
		const spread = call?.arguments.length === 1 && call.arguments[0].type === 'SpreadElement' && call.arguments[0].argument.type === 'Identifier' && call.arguments[0].argument.name === 'arguments' ? call.arguments[0] : undefined;
		const bodyStart = cls.body.start + 1;
		const bodyEnd = cls.body.end - 1;
		if (spread && !ctor.value.params.length && !global) {
			// Compilers emit `super(...arguments)` for an implicit constructor that has field or decorator initializers.
			const options = /\boptions\b/.test(code.slice(bodyStart, bodyEnd)) ? '__options' : 'options';
			const params = code.indexOf('(', ctor.value.start) + 1;
			bodyEdits = [...bodyEdits, { start: params, end: params, text: options }, { start: spread.start, end: spread.end, text: options }];
		}
		const body = applySourceEdits(code.slice(bodyStart, bodyEnd), bodyEdits.map((edit) => ({ ...edit, start: edit.start - bodyStart, end: edit.end - bodyStart })));
		const heritage = base ?? (cls.superClass ? text(cls.superClass) : undefined);
		const source = `${global ? '' : "import { NativeClass } from 'ns:interop';\n"}@NativeClass(${options ? text(options) : ''})\nclass ${name}${heritage ? ` extends ${heritage}` : ''} {${body}}\n`;
		const inner = global ? emptyResult() : lowerNativeClasses(source, 'native-class.ts', platform, parse);
		const helper = inner.edits.findIndex((edit) => edit.text.includes(JAVA_CLASS_HELPERS));
		if (helper >= 0) {
			inner.edits.splice(helper, 1);
			usesJavaProxy = true;
		}
		const location = at(cls.start);
		const relocate = (message: string) => message.replace(/^native-class\.ts:\d+:\d+/, location);
		result.warnings.push(...inner.warnings.map(relocate));
		const globalForm = applySourceEdits(source, inner.edits);
		const downleveled = downlevelNativeClasses(globalForm, 'native-class.ts', parse);
		result.warnings.push(...downleveled.warnings.map(relocate));
		if (downleveled.errors.length || downleveled.code === undefined) {
			result.errors.push(...(downleveled.errors.length ? downleveled.errors.map(relocate) : [`${location}: the NativeClass could not be lowered.`]));
			return undefined;
		}
		// A declarator's range, unlike its initializer's, covers the parentheses around the initializer.
		const declarator = parse(downleveled.code, 'native-class.js').body.find((statement: Node) => statement.type === 'VariableDeclaration').declarations[0];
		return downleveled.code.slice(downleveled.code.indexOf('=', declarator.id.end) + 1, declarator.end).trim();
	};

	const declarationEdit = (cls: Node, expression: string): SourceEdit => {
		const name = cls.id.name;
		const parent = cls.parent;
		const exported = parent.type === 'ExportNamedDeclaration';
		const asDefault = parent.type === 'ExportDefaultDeclaration';
		const declaration = `${exported ? 'export ' : ''}let ${name} = ${expression};${asDefault ? ` export default ${name};` : ''}`;
		return exported || asDefault ? { start: parent.start, end: parent.end, text: declaration } : { start: cls.start, end: cls.end, text: declaration };
	};

	const helperName = (callee: Node) => {
		callee = unwrap(callee);
		if (callee.type === 'SequenceExpression') callee = callee.expressions[callee.expressions.length - 1];
		return callee.type === 'Identifier' ? callee.name : callee.type === 'MemberExpression' && !callee.computed ? callee.property.name : undefined;
	};
	const decorateCall = (expression: Node): Node | undefined => {
		while (expression.type === 'AssignmentExpression' && expression.operator === '=') expression = expression.right;
		if (expression.type !== 'CallExpression' || expression.arguments.length !== 2 || expression.arguments[0].type !== 'ArrayExpression' || expression.arguments[1].type !== 'Identifier') return undefined;
		return helperName(expression.callee) === '__decorate' ? expression : undefined;
	};
	const classInitializer = (declarator: Node): Node | undefined => {
		let init = declarator.init && unwrap(declarator.init);
		while (init && init.type === 'AssignmentExpression' && init.operator === '=') init = unwrap(init.right);
		return init?.type === 'ClassExpression' ? init : undefined;
	};
	const classOf = (statement: Node, name: string): Node | undefined => {
		if (statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportDefaultDeclaration') statement = statement.declaration ?? statement;
		if (statement.type === 'ClassDeclaration') return statement.id?.name === name ? statement : undefined;
		if (statement.type !== 'VariableDeclaration') return undefined;
		const declarator = statement.declarations.find((d: Node) => d.id.type === 'Identifier' && d.id.name === name);
		return declarator && classInitializer(declarator);
	};

	const removeElement = (elements: Node[], element: Node): SourceEdit => {
		if (elements.length === 1) return { start: element.start, end: element.end, text: '' };
		const index = elements.indexOf(element);
		return index === 0 ? { start: element.start, end: elements[1].start, text: '' } : { start: elements[index - 1].end, end: element.end, text: '' };
	};
	const findCall = (root: Node, name: string, accept: (call: Node) => boolean): Node | undefined => {
		let found: Node | undefined;
		walk(root, (node) => {
			if (found) return false;
			if (node.type === 'CallExpression' && helperName(node.callee) === name && accept(node)) {
				found = node;
				return false;
			}
		});
		return found;
	};
	const statementOf = (node: Node) => {
		while (node && node.type !== 'VariableDeclaration') node = node.parent;
		return node;
	};

	// TypeScript's standard-decorator output: a block holding `let _classDecorators = [...]`, the anonymous class
	// (`var X = [_classThis =] class extends _classSuper`), and `__esDecorate(..., { value: _classThis }, _classDecorators, ...)`.
	const lowerStandard = (statements: Node[], declarator: Node, element: Node) => {
		const block = declarator.parent.parent;
		const decoratorsName = declarator.id.name;
		const decorate = findCall(block, '__esDecorate', (call) => call.arguments.length > 2 && call.arguments[2].type === 'Identifier' && call.arguments[2].name === decoratorsName);
		const descriptor = decorate?.arguments[1];
		const value = descriptor?.type === 'AssignmentExpression' && descriptor.right.type === 'ObjectExpression' ? descriptor.right.properties.find((p: Node) => p.type === 'Property' && propertyName(p) === 'value') : undefined;
		const classThis = value?.value.type === 'Identifier' ? value.value.name : undefined;
		let name: string | undefined;
		let cls: Node | undefined;
		for (const statement of statements) {
			if (statement.type !== 'VariableDeclaration') continue;
			for (const d of statement.declarations) {
				const initializer = classInitializer(d);
				if (initializer && d.id.type === 'Identifier') {
					name = d.id.name;
					cls = initializer;
				}
			}
		}
		if (!classThis || !cls) return;
		const heritage = cls.superClass;
		let base: string | undefined;
		if (heritage?.type === 'Identifier') {
			for (const statement of statements) {
				if (statement.type !== 'VariableDeclaration') continue;
				const superDeclaration = statement.declarations.find((d: Node) => d.id.type === 'Identifier' && d.id.name === heritage.name);
				if (superDeclaration?.init) base = text(superDeclaration.init);
			}
		}
		// The class is anonymous, so its own name in the body means the decorated class, which `classThis` holds.
		const bodyEdits: SourceEdit[] = [];
		walk(cls.body, (node) => {
			if (node.type === 'Identifier' && node.name === name && isValueReference(node)) {
				let shadowed = false;
				for (let current = node.parent; current && current !== cls; current = current.parent) {
					if (scopeNames(current)?.has(name)) shadowed = true;
				}
				if (!shadowed) bodyEdits.push({ start: node.start, end: node.end, text: classThis });
			}
		});

		// ES2022+ output decorates in `static {}` blocks; ES5 classes can't keep `this` there, so the static
		// elements run after the class instead, in order, as TypeScript emits them for older targets.
		const hasPrivate = (root: Node) => {
			let found = false;
			walk(root, (node) => {
				if (node.type === 'PrivateIdentifier') found = true;
				return !found;
			});
			return found;
		};
		const statics = cls.body.body.filter((member: Node) => (member.type === 'StaticBlock' || (member.type === 'PropertyDefinition' && member.static)) && !hasPrivate(member));
		const after: string[] = [];
		for (const member of statics) {
			const edits = bodyEdits.filter((edit) => edit.start >= member.start && edit.end <= member.end);
			const replaceThis = (root: Node) =>
				walk(root, (node) => {
					if (node.type === 'ThisExpression') edits.push({ start: node.start, end: node.end, text: classThis });
					if ((isFunction(node) && node.type !== 'ArrowFunctionExpression') || isClass(node)) return false;
				});
			const slice = (node: Node) =>
				applySourceEdits(
					code.slice(node.start, node.end),
					edits.filter((edit) => edit.start >= node.start && edit.end <= node.end).map((edit) => ({ ...edit, start: edit.start - node.start, end: edit.end - node.start })),
				);
			if (member.type === 'StaticBlock') {
				for (const statement of member.body) replaceThis(statement);
				const brace = code.indexOf('{', member.start + 'static'.length);
				after.push(`(() => ${applySourceEdits(code.slice(brace, member.end), edits.filter((edit) => edit.start >= brace && edit.end <= member.end).map((edit) => ({ ...edit, start: edit.start - brace, end: edit.end - brace })))})();`);
			} else {
				if (member.value) replaceThis(member.value);
				const key = member.computed ? `[${slice(member.key)}]` : member.key.type === 'Identifier' ? `.${member.key.name}` : `[${slice(member.key)}]`;
				after.push(`${classThis}${key} = ${member.value ? slice(member.value) : 'void 0'};`);
			}
			for (let i = bodyEdits.length - 1; i >= 0; i--) if (bodyEdits[i].start >= member.start && bodyEdits[i].end <= member.end) bodyEdits.splice(i, 1);
			bodyEdits.push({ start: member.start, end: member.end, text: '' });
		}
		const expression = toES5(cls, matchDecorator(element).options, name, base, bodyEdits);
		if (expression === undefined) return;
		handled.add(cls);
		consume(element);
		result.edits.push(removeElement(declarator.init.elements, element));
		// The ES5 class (after JavaProxy) must be what the remaining decorators and `return X = _classThis` see.
		result.edits.push({ start: cls.start, end: cls.end, text: `(${classThis} = ${expression})` });
		const statement = statementOf(cls);
		if (after.length && statement) result.edits.push({ start: statement.end, end: statement.end, text: `\n${after.join('\n')}` });
		const setName = findCall(block, '__setFunctionName', (call) => call.arguments[0]?.type === 'Identifier' && call.arguments[0].name === classThis);
		if (setName?.parent.type === 'ExpressionStatement') result.edits.push({ start: setName.parent.start, end: setName.parent.end, text: '' });
	};

	const handled = new Set<Node>();
	const visitStatements = (statements: Node[]) => {
		for (const statement of statements) {
			if (statement.type !== 'VariableDeclaration') continue;
			for (const declarator of statement.declarations) {
				const elements = declarator.init?.type === 'ArrayExpression' && declarator.id.type === 'Identifier' ? declarator.init.elements : undefined;
				const element = elements?.find((e: Node | null) => e && matchDecorator(e));
				if (element) lowerStandard(statements, declarator, element);
			}
		}
		if (global) return;
		statements.forEach((statement, index) => {
			const call = statement.type === 'ExpressionStatement' ? decorateCall(statement.expression) : undefined;
			const elements: Node[] | undefined = call?.arguments[0].elements;
			const element = elements?.find((e) => e && matchDecorator(e));
			if (!call || !element) return;
			const name = call.arguments[1].name;
			const cls = statements
				.slice(0, index)
				.reverse()
				.map((s) => classOf(s, name))
				.find(Boolean);
			if (!cls) return;
			const expression = toES5(cls, matchDecorator(element).options, name);
			if (expression === undefined) return;
			handled.add(cls);
			consume(element);
			result.edits.push(cls.type === 'ClassDeclaration' ? declarationEdit(cls, expression) : { start: cls.start, end: cls.end, text: expression });
			result.edits.push(elements.length === 1 ? { start: statement.start, end: statement.end, text: '' } : removeElement(elements, element));
		});
	};

	walk(program, (node) => {
		if (handled.has(node)) return false;
		if (node.type === 'Program' || node.type === 'BlockStatement' || node.type === 'StaticBlock' || node.type === 'TSModuleBlock') visitStatements(node.body);
		if (global) return;
		if (node.type === 'ClassDeclaration' && !handled.has(node)) {
			const decorators: Node[] = node.decorators ?? [];
			const decorator = decorators.find((d) => matchDecorator(d.expression));
			if (decorator) {
				if (decorators.length > 1 || !node.id) {
					result.errors.push(`${at(decorator.start)}: a compiled @NativeClass class must be named and have no other decorators to be lowered for runtimes without ns:interop.`);
				} else {
					const expression = toES5(node, matchDecorator(decorator.expression).options, node.id.name);
					if (expression !== undefined) {
						consume(decorator.expression);
						const edit = declarationEdit(node, expression);
						result.edits.push({ ...edit, start: Math.min(edit.start, decorator.start) });
					}
				}
				return false;
			}
		}
		if (node.type === 'CallExpression' && node.arguments.length === 1 && node.arguments[0].type === 'ClassExpression') {
			const cls = node.arguments[0];
			const options = isNativeClass(node.callee) ? { options: undefined } : node.callee.type === 'CallExpression' && isNativeClass(node.callee.callee) ? { options: node.callee.arguments[0] } : undefined;
			if (options) {
				const binding = node.parent.type === 'VariableDeclarator' && node.parent.id.type === 'Identifier' ? node.parent.id.name : undefined;
				const expression = toES5(cls, options.options, cls.id?.name ?? binding ?? 'NativeClassImpl');
				if (expression !== undefined) {
					consume(node.callee);
					result.edits.push({ start: node.start, end: node.end, text: expression });
				}
				return false;
			}
		}
	});

	let references = 0;
	walk(program, (node) => {
		if (node.type === 'Identifier' && locals.has(node.name) && isValueReference(node)) references++;
	});
	if (lowered && references === lowered) {
		for (const declaration of new Set(locals.values())) result.edits.push(pruneImport(code, declaration, (local) => !locals.has(local)));
	}
	if (usesJavaProxy) result.edits.push(...javaClassHelpersEdit(code));
	return result;
}

type Binding = { kind: 'expression'; text: string; bare?: boolean } | { kind: 'api'; name: string } | { kind: 'unsupported'; message: string };

interface ModuleTarget {
	namespace: string;
	member(name: string): string | undefined;
	// Members already resolve to globals of the same name.
	bare?: boolean;
}

function nativeTarget(parts: string[], platform: NativeInteropPlatform): ModuleTarget | undefined {
	const [specifierPlatform, namespace] = parts;
	if (!specifierPlatform || !namespace) return undefined;
	if (specifierPlatform === 'shared' || canonicalPlatform(specifierPlatform) !== canonicalPlatform(platform)) {
		return { namespace: '{}', member: () => 'void 0' };
	}
	if (canonicalPlatform(platform) === 'android') {
		if (!/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(namespace)) return undefined;
		return { namespace, member: (name) => `${namespace}.${name}` };
	}
	return { namespace: 'globalThis', member: (name) => `globalThis.${name}`, bare: true };
}

function interopTarget(specifier: string, platform: NativeInteropPlatform): ModuleTarget | undefined {
	const canonical = canonicalPlatform(platform);
	if (specifier === 'ns:interop') {
		return { namespace: `Object.assign(Object.create(${INTEROP_GLOBAL}), { initializer: ${INITIALIZER} })`, member: (name) => (name === 'initializer' ? INITIALIZER : `interop.${name}`) };
	}
	const subpath = canonicalPlatform(specifier.slice('ns:interop/'.length));
	if (subpath !== canonical) return { namespace: '{}', member: () => 'void 0' };
	if (canonical === 'android') {
		// `newArray` is the 9.1 runtime's name for the contract's `newJavaArray`.
		const member = (name: string) => (name === 'newJavaArray' || name === 'newArray' ? 'Array.create' : ANDROID_INTEROP.includes(name) ? `globalThis.${name}` : undefined);
		return { namespace: `{ ${[...ANDROID_INTEROP, 'newJavaArray', 'newArray'].map((name) => `${name}: ${member(name)}`).join(', ')} }`, member };
	}
	return { namespace: 'interop', member: (name) => `interop.${name}` };
}

function resolveSpecifier(specifier: string, platform: NativeInteropPlatform): string | undefined {
	const parts = specifier.slice('ns:native/'.length).split('/');
	const target = nativeTarget(parts, platform);
	if (!target) return undefined;
	if (parts.length === 2) return target.namespace;
	if (parts.length === 3 && parts[2]) return target.member(parts[2]);
	return undefined;
}

function wrap(expression: string): string {
	return /^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(expression) ? expression : `(${expression})`;
}

function isShorthandValue(node: Node): boolean {
	return node.parent?.type === 'Property' && node.parent.shorthand && node.parent.value === node;
}

// `export { a, b as c }` and `export default a` name local bindings; the declarations those exports read can't be
// rewritten at their uses.
function exportedLocals(program: Node): string[] {
	const out: string[] = [];
	for (const statement of program.body) {
		if (statement.type === 'ExportNamedDeclaration' && !statement.source && !statement.declaration && statement.exportKind !== 'type') {
			for (const specifier of statement.specifiers) if (specifier.exportKind !== 'type') out.push(moduleName(specifier.local));
		} else if ((statement.type === 'ExportDefaultDeclaration' && statement.declaration.type === 'Identifier') || (statement.type === 'TSExportAssignment' && statement.expression.type === 'Identifier')) {
			out.push((statement.declaration ?? statement.expression).name);
		}
	}
	return out;
}

/**
 * Rewrites imports of `ns:native` and `ns:interop` modules to the globals
 * runtimes without those builtins expose: `ns:native/<platform>/<namespace>`
 * members and string-literal `namespace`/`resolve`/`tryResolve` calls become
 * the global objects, `ns:interop` exports read the `interop` global and
 * `initializer` becomes a pair of registry symbols. Any other use of those
 * modules is reported as an error.
 * @param code Module source; JavaScript or TypeScript.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @param parse Parser producing an ESTree program.
 * @returns The edits, plus errors for uses with no global equivalent.
 */
export function rewriteNativeModules(code: string, fileName: string, platform: NativeInteropPlatform, parse: Parse): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:interop') && !code.includes('ns:native')) return result;
	const program = linkParents(parse(code, fileName));
	const at = locator(code, fileName);
	const bindings = new Map<string, Binding>();
	const declarations = new Map<string, string>();
	const handled = new Set<Node>();
	const importEdits: SourceEdit[] = [];
	const error = (node: Node, message: string) => result.errors.push(`${at(node.start)}: ${message}`);

	const moduleTarget = (specifier: string): ModuleTarget | 'api' | undefined => {
		if (specifier === 'ns:native') return 'api';
		if (specifier.startsWith('ns:interop')) return interopTarget(specifier, platform);
		const parts = specifier.slice('ns:native/'.length).split('/');
		return parts.length === 2 ? nativeTarget(parts, platform) : undefined;
	};
	const bindingFor = (specifier: string, target: ModuleTarget | 'api', imported: string): Binding => {
		if (target === 'api') {
			return NATIVE_API.has(imported) ? { kind: 'api', name: imported } : { kind: 'unsupported', message: `ns:native has no export "${imported}".` };
		}
		if (specifier === 'ns:interop' && imported === 'NativeClass') {
			return { kind: 'unsupported', message: 'runtimes without ns:interop have no NativeClass function; only a class decorated with it or wrapped in a NativeClass(...)(class ...) call can be lowered.' };
		}
		const text = target.member(imported);
		return text === undefined ? { kind: 'unsupported', message: `${specifier} has no export "${imported}".` } : { kind: 'expression', text, bare: target.bare };
	};

	for (const statement of program.body) {
		if (statement.type === 'ImportDeclaration' && BUILTIN_SPECIFIER.test(statement.source.value)) {
			const specifier: string = statement.source.value;
			handled.add(statement);
			if (statement.importKind !== 'type' && statement.specifiers.length) {
				const target = moduleTarget(specifier);
				if (!target) {
					error(statement.source, `"${specifier}" has no global equivalent.`);
					continue;
				}
				for (const binding of statement.specifiers) {
					if (binding.type === 'ImportDefaultSpecifier' || binding.type === 'ImportNamespaceSpecifier') {
						if (target === 'api') {
							bindings.set(binding.local.name, { kind: 'unsupported', message: 'use named imports of ns:native.' });
						} else if (specifier.startsWith('ns:interop')) {
							declarations.set(binding.local.name, target.namespace);
						} else {
							bindings.set(binding.local.name, { kind: 'expression', text: target.namespace });
						}
						continue;
					}
					if (binding.importKind === 'type') continue;
					const imported = moduleName(binding.imported);
					const local = binding.local.name;
					const value = bindingFor(specifier, target, imported);
					if (value.kind === 'expression' && specifier === 'ns:interop' && imported === 'initializer') {
						declarations.set(local, value.text);
					} else if (value.kind === 'expression' && value.bare && local === imported) {
						bindings.set(local, { ...value, text: imported });
					} else {
						bindings.set(local, value);
					}
				}
			}
			importEdits.push({ start: statement.start, end: statement.end, text: '' });
		} else if ((statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportAllDeclaration') && statement.source && BUILTIN_SPECIFIER.test(statement.source.value)) {
			const specifier: string = statement.source.value;
			handled.add(statement);
			const target = moduleTarget(specifier);
			if (statement.exportKind === 'type') {
				result.edits.push({ start: statement.start, end: statement.end, text: '' });
				continue;
			}
			if (!target || target === 'api' || (statement.type === 'ExportAllDeclaration' && !statement.exported)) {
				error(statement, `re-exporting "${specifier}" has no global equivalent.`);
				continue;
			}
			const exports: string[] = [];
			if (statement.type === 'ExportAllDeclaration') {
				exports.push(`export const ${moduleName(statement.exported)} = ${target.namespace};`);
			} else {
				for (const element of statement.specifiers) {
					if (element.exportKind === 'type') continue;
					const exportedName = moduleName(element.exported);
					const binding = bindingFor(specifier, target, moduleName(element.local));
					if (binding.kind !== 'expression' || exportedName === 'default') {
						error(element, binding.kind === 'unsupported' ? binding.message : `re-exporting "${exportedName}" from "${specifier}" has no global equivalent.`);
						continue;
					}
					exports.push(`export const ${exportedName} = ${binding.text};`);
				}
			}
			result.edits.push({ start: statement.start, end: statement.end, text: exports.join(' ') });
		}
	}

	for (const name of exportedLocals(program)) {
		const binding = bindings.get(name);
		if (binding?.kind === 'expression') {
			declarations.set(name, binding.text);
			bindings.delete(name);
		}
	}
	if (declarations.size && importEdits.length) {
		importEdits[0].text = [...declarations].map(([name, value]) => `const ${name} = ${value};`).join(' ');
	}
	result.edits.push(...importEdits);

	const isShadowed = shadowChecker();
	walk(program, (node) => {
		if (handled.has(node)) return false;
		if (node.type === 'CallExpression') {
			const callee = node.callee;
			const binding = callee.type === 'Identifier' && !isShadowed(callee, callee.name) ? bindings.get(callee.name) : undefined;
			if (binding?.kind === 'api') {
				const specifier = node.arguments.length === 1 ? stringValue(node.arguments[0]) : undefined;
				const resolved = specifier?.startsWith('ns:native/') ? resolveSpecifier(specifier, platform) : undefined;
				if (resolved === undefined) {
					error(node, `ns:native's ${binding.name}() needs a string literal "ns:native/<platform>/<namespace>[/<name>]" argument on runtimes without ns:native.`);
				} else {
					const isSymbol = specifier.slice('ns:native/'.length).split('/').length === 3;
					if (binding.name === 'namespace' && isSymbol) {
						error(node, 'namespace() takes a namespace specifier, not a symbol.');
					}
					const value = binding.name === 'tryResolve' ? `(function () { try { return ${resolved}; } catch (e) { return void 0; } })()` : wrap(resolved);
					result.edits.push({ start: node.start, end: node.end, text: value });
				}
				return false;
			}
			const target = stringValue(node.arguments[0]);
			if (target && BUILTIN_SPECIFIER.test(target) && callee.type === 'Identifier' && callee.name === 'require') {
				error(node, `"${target}" has no global equivalent; import it statically.`);
			}
		}
		if (node.type === 'ImportExpression') {
			const target = stringValue(node.source);
			if (target && BUILTIN_SPECIFIER.test(target)) error(node, `"${target}" has no global equivalent; import it statically.`);
		}
		if (node.type === 'TSExternalModuleReference' && BUILTIN_SPECIFIER.test(stringValue(node.expression) ?? '')) {
			error(node, `"${stringValue(node.expression)}" has no global equivalent; import it statically.`);
		}
		if (node.type === 'Identifier') {
			const binding = bindings.get(node.name);
			if (binding && isValueReference(node) && !isShadowed(node, node.name)) {
				const end = nameEnd(node);
				if (binding.kind === 'unsupported' || binding.kind === 'api') {
					error(node, binding.kind === 'api' ? `ns:native's ${binding.name}() can only be called directly.` : binding.message);
				} else if (isShorthandValue(node)) {
					result.edits.push({ start: node.start, end, text: `${node.name}: ${wrap(binding.text)}` });
				} else if (binding.text !== node.name) {
					result.edits.push({ start: node.start, end, text: wrap(binding.text) });
				}
			}
			return false;
		}
	});
	return result;
}

const NATIVE_NAMESPACE_SPECIFIER = /^ns:native\/[^/]+\/([^/]+)$/;

/**
 * Rewrites named and namespace imports of `ns:native/<platform>/<namespace>`,
 * whose modules only have a default export, to that default export: each
 * reference reads the member off it where it is evaluated, so an unreached
 * reference never resolves. Re-exports and exported bindings become
 * `export const` declarations, which resolve when the module evaluates.
 * @param code Compiled module source.
 * @param fileName Module path, for parsing and messages.
 * @param parse Parser producing an ESTree program.
 * @returns The edits, plus errors for `export *` of a namespace.
 */
export function rewriteNativeNamespaceImports(code: string, fileName: string, parse: Parse): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:native/')) return result;
	const program = linkParents(parse(code, fileName));
	const at = locator(code, fileName);
	const bindings = new Map<string, string>();
	const handled = new Set<Node>();
	const locals = new Map<string, string>();
	const used = new Set<string>();
	const member = (local: string, name: string) => (/^[A-Za-z_$][\w$]*$/.test(name) ? `${local}.${name}` : `${local}[${JSON.stringify(name)}]`);
	const localFor = (specifier: string, preferred?: string) => {
		const existing = locals.get(specifier);
		if (existing) return { local: existing, declare: false };
		let local = preferred;
		if (!local) {
			const base = `__ns_${NATIVE_NAMESPACE_SPECIFIER.exec(specifier)[1].replace(/[^\w$]/g, '_')}`;
			local = base;
			for (let i = 1; code.includes(local) || used.has(local); i++) local = `${base}_${i}`;
		}
		used.add(local);
		locals.set(specifier, local);
		return { local, declare: true };
	};
	const importOf = (source: Node, local: string) => `import ${local} from ${code.slice(source.start, source.end)};`;

	const declarations: string[] = [];
	const importEdits: SourceEdit[] = [];
	for (const statement of program.body) {
		if (statement.type === 'ImportDeclaration' && NATIVE_NAMESPACE_SPECIFIER.test(statement.source.value)) {
			if (statement.importKind === 'type') continue;
			const named = statement.specifiers.filter((s: Node) => s.type === 'ImportSpecifier' && s.importKind !== 'type');
			const namespaceImport = statement.specifiers.find((s: Node) => s.type === 'ImportNamespaceSpecifier')?.local.name;
			const defaultImport = statement.specifiers.find((s: Node) => s.type === 'ImportDefaultSpecifier')?.local.name;
			if (!named.length && !namespaceImport) continue;
			handled.add(statement);
			const specifier: string = statement.source.value;
			const { local, declare } = localFor(specifier, defaultImport ?? namespaceImport);
			if (defaultImport && namespaceImport) bindings.set(namespaceImport, defaultImport);
			for (const element of named) bindings.set(element.local.name, member(local, moduleName(element.imported)));
			importEdits.push({ start: statement.start, end: statement.end, text: declare ? importOf(statement.source, local) : '' });
		} else if ((statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportAllDeclaration') && statement.exportKind !== 'type' && statement.source && NATIVE_NAMESPACE_SPECIFIER.test(statement.source.value)) {
			const specifier: string = statement.source.value;
			if (statement.type === 'ExportAllDeclaration' && !statement.exported) {
				result.errors.push(`${at(statement.start)}: "export * from '${specifier}'" cannot be compiled; the module only has a default export. Re-export its members by name.`);
				continue;
			}
			handled.add(statement);
			const { local, declare } = localFor(specifier);
			const parts = declare ? [importOf(statement.source, local)] : [];
			const kept: string[] = [];
			if (statement.type === 'ExportAllDeclaration') {
				parts.push(`export const ${moduleName(statement.exported)} = ${local};`);
			} else {
				for (const element of statement.specifiers) {
					if (element.exportKind === 'type') continue;
					const imported = moduleName(element.local);
					const exportedName = moduleName(element.exported);
					if (imported === 'default' || exportedName === 'default') kept.push(code.slice(element.start, element.end));
					else parts.push(`export const ${exportedName} = ${member(local, imported)};`);
				}
			}
			if (kept.length) parts.push(`export { ${kept.join(', ')} } from ${code.slice(statement.source.start, statement.source.end)};`);
			result.edits.push({ start: statement.start, end: statement.end, text: parts.join(' ') });
		}
	}
	if (!bindings.size && !result.edits.length) return result;

	for (const name of exportedLocals(program)) {
		const value = bindings.get(name);
		if (value === undefined) continue;
		declarations.push(`const ${name} = ${value};`);
		bindings.delete(name);
	}
	if (declarations.length) {
		const last = importEdits[importEdits.length - 1];
		last.text = [last.text, ...declarations].filter(Boolean).join(' ');
	}
	result.edits.push(...importEdits);

	const isShadowed = shadowChecker();
	walk(program, (node) => {
		if (handled.has(node)) return false;
		if (node.type !== 'Identifier') return;
		const value = bindings.get(node.name);
		if (value !== undefined && isValueReference(node) && !isShadowed(node, node.name)) {
			const parent = node.parent;
			// A call through a named import has no receiver; `(0, ns.x)()` keeps it that way.
			const isCallee = (parent.type === 'CallExpression' && parent.callee === node) || (parent.type === 'TaggedTemplateExpression' && parent.tag === node);
			const replacement = isShorthandValue(node) ? `${node.name}: ${value}` : isCallee ? `(0, ${value})` : value;
			result.edits.push({ start: node.start, end: nameEnd(node), text: replacement });
		}
		return false;
	});
	return result;
}

/**
 * Applies non-overlapping edits to a string.
 * @param code Source text.
 * @param edits Edits whose offsets refer to `code`.
 * @returns The edited text.
 */
export function applySourceEdits(code: string, edits: readonly SourceEdit[]): string {
	let output = code;
	for (const edit of [...edits].sort((a, b) => b.start - a.start || b.end - a.end)) {
		output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
	}
	return output;
}

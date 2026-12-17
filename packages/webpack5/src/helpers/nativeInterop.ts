import type * as TS from 'typescript';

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

function canonicalPlatform(platform: string): string {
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

function parse(ts: typeof TS, code: string, fileName: string): TS.SourceFile {
	const kind = /\.[jt]sx$/.test(fileName) ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
	return ts.createSourceFile(fileName, code, ts.ScriptTarget.Latest, true, kind);
}

function location(sf: TS.SourceFile, node: TS.Node): string {
	const { line, character } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
	return `${sf.fileName}:${line + 1}:${character + 1}`;
}

function getDecorators(ts: typeof TS, node: TS.Node): readonly TS.Decorator[] {
	if (typeof ts.canHaveDecorators === 'function') {
		return (ts.canHaveDecorators(node) && ts.getDecorators(node)) || [];
	}
	return (node as any).decorators ?? [];
}

function propertyName(ts: typeof TS, name: TS.PropertyName): string | undefined {
	if (ts.isIdentifier(name) || ts.isStringLiteral(name)) return name.text;
	return undefined;
}

function lineIndent(code: string, pos: number): string {
	const lineStart = code.lastIndexOf('\n', pos - 1) + 1;
	return /^[ \t]*/.exec(code.slice(lineStart))[0];
}

interface NativeClassOptions {
	name?: TS.Expression;
	protocols?: TS.Expression;
	exposedMethods?: TS.Expression;
	interfaces?: TS.Expression;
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
 * @param ts The TypeScript compiler API.
 * @param code Module source, before TypeScript compiles it.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @returns The edits, plus warnings for options the old runtimes cannot honor.
 */
export function lowerNativeClasses(ts: typeof TS, code: string, fileName: string, platform: NativeInteropPlatform): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:interop') || !code.includes('NativeClass')) return result;
	const sf = parse(ts, code, fileName);
	const android = canonicalPlatform(platform) === 'android';
	const text = (node: TS.Node) => code.slice(node.getStart(sf), node.end);

	const locals = new Map<string, { declaration: TS.ImportDeclaration; specifier: TS.ImportSpecifier }>();
	const namespaces = new Set<string>();
	for (const statement of sf.statements) {
		if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier) || statement.moduleSpecifier.text !== 'ns:interop') continue;
		const clause = statement.importClause;
		if (!clause || clause.isTypeOnly || !clause.namedBindings) continue;
		if (ts.isNamespaceImport(clause.namedBindings)) {
			namespaces.add(clause.namedBindings.name.text);
			continue;
		}
		for (const specifier of clause.namedBindings.elements) {
			if (!specifier.isTypeOnly && (specifier.propertyName ?? specifier.name).text === 'NativeClass') {
				locals.set(specifier.name.text, { declaration: statement, specifier });
			}
		}
	}
	if (!locals.size && !namespaces.size) return result;

	const isNativeClass = (expression: TS.Expression) => (ts.isIdentifier(expression) && locals.has(expression.text)) || (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.expression) && namespaces.has(expression.expression.text) && expression.name.text === 'NativeClass');
	const matchDecorator = (expression: TS.Expression): { options?: TS.Expression } | undefined => {
		if (isNativeClass(expression)) return {};
		if (ts.isCallExpression(expression) && isNativeClass(expression.expression)) return { options: expression.arguments[0] };
		return undefined;
	};
	const matchCall = (expression: TS.Expression | undefined): { cls: TS.ClassExpression; options?: TS.Expression } | undefined => {
		if (!expression || !ts.isCallExpression(expression) || expression.arguments.length !== 1 || !ts.isClassExpression(expression.arguments[0])) return undefined;
		const cls = expression.arguments[0];
		if (isNativeClass(expression.expression)) return { cls };
		if (ts.isCallExpression(expression.expression) && isNativeClass(expression.expression.expression)) return { cls, options: expression.expression.arguments[0] };
		return undefined;
	};

	const readOptions = (expression: TS.Expression | undefined, at: TS.Node): NativeClassOptions => {
		const options: NativeClassOptions = {};
		if (!expression) return options;
		if (!ts.isObjectLiteralExpression(expression)) {
			result.warnings.push(`${location(sf, at)}: NativeClass options must be an object literal to be lowered for runtimes without ns:interop; they are ignored.`);
			return options;
		}
		const read = (literal: TS.ObjectLiteralExpression, visit: (key: string, value: TS.Expression) => void) => {
			for (const property of literal.properties) {
				if (ts.isPropertyAssignment(property) && propertyName(ts, property.name)) {
					visit(propertyName(ts, property.name), property.initializer);
				} else if (ts.isShorthandPropertyAssignment(property)) {
					visit(property.name.text, property.name);
				} else {
					result.warnings.push(`${location(sf, property)}: unsupported NativeClass option syntax; it is ignored.`);
				}
			}
		};
		read(expression, (key, value) => {
			if (key === 'name') {
				options.name = value;
			} else if (key === 'ios' || key === 'android') {
				if ((key === 'android') !== android) return;
				if (!ts.isObjectLiteralExpression(value)) {
					result.warnings.push(`${location(sf, value)}: NativeClass "${key}" options must be an object literal; they are ignored.`);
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

	const rewriteSuperCalls = (ctor: TS.ConstructorDeclaration) => {
		const first = ctor.parameters[0];
		const optionsName = first && ts.isIdentifier(first.name) ? first.name.text : undefined;
		const visit = (node: TS.Node) => {
			if (ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node) || ts.isClassLike(node) || ts.isMethodDeclaration(node)) return;
			if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.SuperKeyword && node.arguments.length === 1) {
				const argument = node.arguments[0];
				const isOptions = ts.isIdentifier(argument) ? argument.text === optionsName : ts.isObjectLiteralExpression(argument);
				if (isOptions) {
					result.edits.push({ start: argument.getStart(sf), end: argument.end, text: spreadArgs(text(argument), ts.isIdentifier(argument)) });
				}
			}
			ts.forEachChild(node, visit);
		};
		ts.forEachChild(ctor.body, visit);
	};

	// The downlevel passes only accept single-line decorators after @NativeClass.
	const singleLine = (node: TS.Expression) => {
		if (ts.isArrayLiteralExpression(node)) return `[${node.elements.map((element) => text(element).replace(/\s+/g, ' ')).join(', ')}]`;
		return text(node).replace(/\s+/g, ' ');
	};

	let loweredIdentifierUses = 0;
	let usesJavaProxy = false;
	const lower = (cls: TS.ClassLikeDeclaration, options: NativeClassOptions, marker: SourceEdit) => {
		const indent = lineIndent(code, marker.start);
		const decorators = ['@NativeClass'];
		if (android && options.name) {
			if (!ts.isStringLiteral(options.name)) {
				result.warnings.push(`${location(sf, options.name)}: the static binding generator only reads a string literal NativeClass name.`);
			}
			decorators.push(`@${RESTORE_JAVA_CLASS}`, `@JavaProxy(${singleLine(options.name)})`, `@${KEEP_JAVA_CLASS}`);
			usesJavaProxy = true;
		}
		if (options.interfaces) {
			if (!ts.isArrayLiteralExpression(options.interfaces)) {
				result.warnings.push(`${location(sf, options.interfaces)}: the static binding generator only reads an array literal of interfaces.`);
			}
			decorators.push(`@Interfaces(${singleLine(options.interfaces)})`);
		}
		result.edits.push({ ...marker, text: decorators.join(`\n${indent}`) + `\n${indent}` + marker.text });

		const ctor = cls.members.find((member): member is TS.ConstructorDeclaration => ts.isConstructorDeclaration(member) && !!member.body);
		if (ctor) {
			rewriteSuperCalls(ctor);
		} else {
			// `return this` yields `var _this = _super.apply(...)`; Android SBGs before 9.1.2 and napi Android locate no other super call shape.
			result.edits.push({ start: cls.members.pos, end: cls.members.pos, text: `\n${indent}\tconstructor(options) { super(${spreadArgs('options', true)}); return this; }` + (cls.members.length ? '' : `\n${indent}`) });
		}

		const statics: string[] = [];
		if (!android && options.name) statics.push(`static ObjCClassName = ${text(options.name)};`);
		if (options.protocols) statics.push(`static ObjCProtocols = ${text(options.protocols)};`);
		if (options.exposedMethods) statics.push(`static ObjCExposedMethods = ${text(options.exposedMethods)};`);
		if (statics.length) {
			result.edits.push({ start: cls.end - 1, end: cls.end - 1, text: statics.map((member) => `\n${indent}\t${member}`).join('') + `\n${indent}` });
		}
	};

	const visit = (node: TS.Node) => {
		if (ts.isClassDeclaration(node)) {
			const decorator = getDecorators(ts, node).find((d) => matchDecorator(d.expression));
			if (decorator) {
				const match = matchDecorator(decorator.expression);
				let next = decorator.end;
				while (/\s/.test(code[next] ?? '')) next++;
				// The downlevel passes find @NativeClass only ahead of every other decorator.
				const classStart = node.getStart(sf);
				const decoratorStart = decorator.getStart(sf);
				if (decoratorStart === classStart) {
					lower(node, readOptions(match.options, decorator), { start: classStart, end: next, text: '' });
				} else {
					result.edits.push({ start: decoratorStart, end: next, text: '' });
					lower(node, readOptions(match.options, decorator), { start: classStart, end: classStart, text: '' });
				}
				if (!ts.isPropertyAccessExpression(ts.isCallExpression(decorator.expression) ? decorator.expression.expression : decorator.expression)) loweredIdentifierUses++;
			}
		} else if (ts.isVariableStatement(node) && node.declarationList.declarations.length === 1) {
			const declaration = node.declarationList.declarations[0];
			const match = ts.isIdentifier(declaration.name) ? matchCall(declaration.initializer) : undefined;
			if (match) {
				const name = (declaration.name as TS.Identifier).text;
				const exported = node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) ? 'export ' : '';
				const classKeyword = match.cls.getStart(sf);
				lower(match.cls, readOptions(match.options, declaration), { start: node.getStart(sf), end: classKeyword, text: exported });
				if (match.cls.name) {
					result.edits.push({ start: match.cls.name.getStart(sf), end: match.cls.name.end, text: name });
				} else {
					result.edits.push({ start: classKeyword + 'class'.length, end: classKeyword + 'class'.length, text: ` ${name}` });
				}
				result.edits.push({ start: match.cls.end, end: node.end, text: '' });
				const callee = (declaration.initializer as TS.CallExpression).expression;
				if (!ts.isPropertyAccessExpression(ts.isCallExpression(callee) ? callee.expression : callee)) loweredIdentifierUses++;
				return ts.forEachChild(match.cls, visit);
			}
		}
		ts.forEachChild(node, visit);
	};
	visit(sf);

	let references = 0;
	const count = (node: TS.Node) => {
		if (ts.isIdentifier(node) && locals.has(node.text) && isValueReference(ts, node)) references++;
		ts.forEachChild(node, count);
	};
	count(sf);
	if (locals.size && references === loweredIdentifierUses) {
		for (const { declaration } of new Set(locals.values())) {
			const named = declaration.importClause.namedBindings as TS.NamedImports;
			const kept = named.elements.filter((element) => !locals.has(element.name.text));
			if (kept.length || declaration.importClause.name) {
				result.edits.push({ start: named.getStart(sf), end: named.end, text: `{ ${kept.map(text).join(', ')} }` });
			} else {
				result.edits.push({ start: declaration.getStart(sf), end: declaration.end, text: '' });
			}
		}
	}
	if (usesJavaProxy) result.edits.push(...javaClassHelpersEdit(code));
	return result;
}

const ES5_OPTIONS = { experimentalDecorators: true, noEmitHelpers: true, importHelpers: false, useDefineForClassFields: false };

/**
 * Lowers compiled JavaScript classes marked with `ns:interop`'s `NativeClass`,
 * as published plugins and Angular output contain them, to ES5 classes in the
 * global form: `let X = class X ... ; X = __decorate([NativeClass(...)], X)`
 * (`experimentalDecorators`), `@NativeClass` decorator syntax, and the
 * `NativeClass(...)(class ...)` call. Run it before `rewriteNativeModules`.
 * @param ts The TypeScript compiler API.
 * @param code Compiled module source.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @returns The edits, plus warnings for options the old runtimes cannot honor.
 */
export function lowerCompiledNativeClasses(ts: typeof TS, code: string, fileName: string, platform: NativeInteropPlatform): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:interop') || !code.includes('NativeClass')) return result;
	const sf = parse(ts, code, fileName);
	const text = (node: TS.Node) => code.slice(node.getStart(sf), node.end);

	const locals = new Map<string, TS.ImportDeclaration>();
	const namespaces = new Set<string>();
	for (const statement of sf.statements) {
		if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier) || statement.moduleSpecifier.text !== 'ns:interop') continue;
		const bindings = statement.importClause?.namedBindings;
		if (!bindings || statement.importClause.isTypeOnly) continue;
		if (ts.isNamespaceImport(bindings)) namespaces.add(bindings.name.text);
		else for (const specifier of bindings.elements) if (!specifier.isTypeOnly && (specifier.propertyName ?? specifier.name).text === 'NativeClass') locals.set(specifier.name.text, statement);
	}
	if (!locals.size && !namespaces.size) return result;

	const isNativeClass = (expression: TS.Expression) => (ts.isIdentifier(expression) && locals.has(expression.text)) || (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.expression) && namespaces.has(expression.expression.text) && expression.name.text === 'NativeClass');
	const matchDecorator = (expression: TS.Expression): { options?: TS.Expression } | undefined => {
		if (isNativeClass(expression)) return {};
		if (ts.isCallExpression(expression) && isNativeClass(expression.expression)) return { options: expression.arguments[0] };
		return undefined;
	};
	let lowered = 0;
	const consume = (expression: TS.Expression) => {
		const callee = ts.isCallExpression(expression) ? expression.expression : expression;
		if (ts.isIdentifier(callee)) lowered++;
	};

	// Recompiles the class as TypeScript source through lowerNativeClasses and the ES5 downlevel the global form uses.
	let usesJavaProxy = false;
	const toES5 = (cls: TS.ClassLikeDeclaration, options: TS.Expression | undefined, name: string, base?: string, bodyEdits: SourceEdit[] = []): string | undefined => {
		const heritage = cls.heritageClauses?.find((clause) => clause.token === ts.SyntaxKind.ExtendsKeyword);
		if (!heritage) {
			result.errors.push(`${location(sf, cls)}: a NativeClass must extend a native class.`);
			return undefined;
		}
		const ctor = cls.members.find((member): member is TS.ConstructorDeclaration => ts.isConstructorDeclaration(member) && !!member.body);
		const first = ctor?.body.statements[0];
		const call = first && ts.isExpressionStatement(first) && ts.isCallExpression(first.expression) && first.expression.expression.kind === ts.SyntaxKind.SuperKeyword ? first.expression : undefined;
		const spread = call?.arguments.length === 1 && ts.isSpreadElement(call.arguments[0]) && ts.isIdentifier(call.arguments[0].expression) && call.arguments[0].expression.text === 'arguments' ? call.arguments[0] : undefined;
		if (spread && !ctor.parameters.length) {
			// Compilers emit `super(...arguments)` for an implicit constructor that has field or decorator initializers.
			const options = /\boptions\b/.test(code.slice(cls.members.pos, cls.members.end)) ? '__options' : 'options';
			bodyEdits = [...bodyEdits, { start: ctor.parameters.pos, end: ctor.parameters.end, text: options }, { start: spread.getStart(sf), end: spread.end, text: options }];
		}
		const body = applySourceEdits(code.slice(cls.members.pos, cls.members.end), bodyEdits.map((edit) => ({ ...edit, start: edit.start - cls.members.pos, end: edit.end - cls.members.pos })));
		const source = `import { NativeClass } from 'ns:interop';\n@NativeClass(${options ? text(options) : ''})\nclass ${name} ${base ? `extends ${base}` : text(heritage)} {${body}}\n`;
		const inner = lowerNativeClasses(ts, source, 'native-class.ts', platform);
		const helper = inner.edits.findIndex((edit) => edit.text.includes(JAVA_CLASS_HELPERS));
		if (helper >= 0) {
			inner.edits.splice(helper, 1);
			usesJavaProxy = true;
		}
		const at = location(sf, cls);
		result.warnings.push(...inner.warnings.map((warning) => warning.replace(/^native-class\.ts:\d+:\d+/, at)));
		const globalForm = applySourceEdits(source, inner.edits);
		const classSource = globalForm.slice(globalForm.indexOf('@NativeClass')).replace(/^@NativeClass\s*/, '');
		const output = ts
			.transpileModule(classSource, { fileName: 'native-class.ts', compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES5, ...ES5_OPTIONS } })
			.outputText.replace(/^\s*(['"])use strict\1;?\s*/, '')
			.replace(/^export \{\};?\s*$/m, '')
			.replace(/enumerable:\s*false/g, 'enumerable: true')
			.trim();
		const statements = parse(ts, output, 'native-class.js').statements;
		const only = statements.length === 1 && ts.isVariableStatement(statements[0]) ? statements[0].declarationList.declarations[0] : undefined;
		if (only?.initializer) return output.slice(only.initializer.pos, only.initializer.end).trim();
		return `(function () {\n${output}\nreturn ${name};\n})()`;
	};

	const declarationEdit = (cls: TS.ClassDeclaration, expression: string): SourceEdit => {
		const name = cls.name.text;
		const modifiers = cls.modifiers?.map((m) => m.kind) ?? [];
		const exported = modifiers.includes(ts.SyntaxKind.ExportKeyword);
		const asDefault = modifiers.includes(ts.SyntaxKind.DefaultKeyword);
		const declaration = `${exported && !asDefault ? 'export ' : ''}let ${name} = ${expression};${asDefault ? ` export default ${name};` : ''}`;
		return { start: cls.getStart(sf), end: cls.end, text: declaration };
	};

	const decorateCall = (expression: TS.Expression): TS.CallExpression | undefined => {
		while (ts.isBinaryExpression(expression) && expression.operatorToken.kind === ts.SyntaxKind.EqualsToken) expression = expression.right;
		if (!ts.isCallExpression(expression) || expression.arguments.length !== 2 || !ts.isArrayLiteralExpression(expression.arguments[0]) || !ts.isIdentifier(expression.arguments[1])) return undefined;
		return helperName(expression.expression) === '__decorate' ? expression : undefined;
	};
	const classOf = (statement: TS.Statement, name: string): TS.ClassLikeDeclaration | undefined => {
		if (ts.isClassDeclaration(statement)) return statement.name?.text === name ? statement : undefined;
		if (!ts.isVariableStatement(statement)) return undefined;
		const declaration = statement.declarationList.declarations.find((d) => ts.isIdentifier(d.name) && d.name.text === name);
		let initializer = declaration?.initializer;
		while (initializer && ts.isBinaryExpression(initializer) && initializer.operatorToken.kind === ts.SyntaxKind.EqualsToken) initializer = initializer.right;
		return initializer && ts.isClassExpression(initializer) ? initializer : undefined;
	};

	const removeElement = (elements: TS.NodeArray<TS.Expression>, element: TS.Expression): SourceEdit => {
		if (elements.length === 1) return { start: element.getStart(sf), end: element.end, text: '' };
		const at = elements.indexOf(element);
		return at === 0 ? { start: element.getStart(sf), end: elements[1].getStart(sf), text: '' } : { start: elements[at - 1].end, end: element.end, text: '' };
	};
	const helperName = (callee: TS.Expression) => {
		if (ts.isParenthesizedExpression(callee) && ts.isBinaryExpression(callee.expression) && callee.expression.operatorToken.kind === ts.SyntaxKind.CommaToken) callee = callee.expression.right;
		return ts.isIdentifier(callee) ? callee.text : ts.isPropertyAccessExpression(callee) ? callee.name.text : undefined;
	};
	const findCall = (root: TS.Node, name: string, accept: (call: TS.CallExpression) => boolean): TS.CallExpression | undefined => {
		let found: TS.CallExpression | undefined;
		const search = (node: TS.Node) => {
			if (found) return;
			if (ts.isCallExpression(node) && helperName(node.expression) === name && accept(node)) found = node;
			else ts.forEachChild(node, search);
		};
		search(root);
		return found;
	};

	// TypeScript's standard-decorator output: a block holding `let _classDecorators = [...]`, the anonymous class
	// (`var X = [_classThis =] class extends _classSuper`), and `__esDecorate(..., { value: _classThis }, _classDecorators, ...)`.
	const lowerStandard = (statements: readonly TS.Statement[], declaration: TS.VariableDeclaration, element: TS.Expression) => {
		const block = declaration.parent.parent.parent;
		const decoratorsName = (declaration.name as TS.Identifier).text;
		const decorate = findCall(block, '__esDecorate', (call) => call.arguments.length > 2 && ts.isIdentifier(call.arguments[2]) && call.arguments[2].text === decoratorsName);
		const descriptor = decorate?.arguments[1];
		const value = descriptor && ts.isBinaryExpression(descriptor) && ts.isObjectLiteralExpression(descriptor.right) ? descriptor.right.properties.find((p) => p.name && ts.isIdentifier(p.name) && p.name.text === 'value') : undefined;
		const classThis = value && ts.isPropertyAssignment(value) && ts.isIdentifier(value.initializer) ? value.initializer.text : undefined;
		let name: string | undefined;
		let cls: TS.ClassExpression | undefined;
		for (const statement of statements) {
			if (!ts.isVariableStatement(statement)) continue;
			for (const d of statement.declarationList.declarations) {
				let initializer = d.initializer;
				while (initializer && ts.isBinaryExpression(initializer) && initializer.operatorToken.kind === ts.SyntaxKind.EqualsToken) initializer = initializer.right;
				if (initializer && ts.isClassExpression(initializer) && ts.isIdentifier(d.name)) {
					name = d.name.text;
					cls = initializer;
				}
			}
		}
		if (!classThis || !cls) return;
		const heritage = cls.heritageClauses?.find((clause) => clause.token === ts.SyntaxKind.ExtendsKeyword)?.types[0]?.expression;
		let base: string | undefined;
		if (heritage && ts.isIdentifier(heritage)) {
			for (const statement of statements) {
				if (!ts.isVariableStatement(statement)) continue;
				const superDeclaration = statement.declarationList.declarations.find((d) => ts.isIdentifier(d.name) && d.name.text === heritage.text);
				if (superDeclaration?.initializer) base = text(superDeclaration.initializer);
			}
		}
		// The class is anonymous, so its own name in the body means the decorated class, which `classThis` holds.
		const bodyEdits: SourceEdit[] = [];
		const rename = (node: TS.Node) => {
			if (ts.isIdentifier(node) && node.text === name && isValueReference(ts, node)) {
				let shadowed = false;
				for (let current = node.parent; current && current !== cls; current = current.parent) {
					if (scopeNames(ts, current)?.has(name)) shadowed = true;
				}
				if (!shadowed) bodyEdits.push({ start: node.getStart(sf), end: node.end, text: classThis });
			}
			ts.forEachChild(node, rename);
		};
		cls.members.forEach(rename);

		// ES2022+ output decorates in `static {}` blocks; ES5 classes can't keep `this` there, so the static
		// elements run after the class instead, in order, as TypeScript emits them for older targets.
		const hasPrivate = (node: TS.Node): boolean => ts.isPrivateIdentifier(node) || !!ts.forEachChild(node, hasPrivate);
		const statics = cls.members.filter((member) => (ts.isClassStaticBlockDeclaration(member) || (ts.isPropertyDeclaration(member) && member.modifiers?.some((m) => m.kind === ts.SyntaxKind.StaticKeyword))) && !hasPrivate(member));
		const after: string[] = [];
		for (const member of statics) {
			const edits = bodyEdits.filter((edit) => edit.start >= member.getStart(sf) && edit.end <= member.end);
			const replaceThis = (node: TS.Node) => {
				if (node.kind === ts.SyntaxKind.ThisKeyword) edits.push({ start: node.getStart(sf), end: node.end, text: classThis });
				else if (!ts.isFunctionDeclaration(node) && !ts.isFunctionExpression(node) && !ts.isClassLike(node) && !ts.isMethodDeclaration(node) && !ts.isAccessor(node)) ts.forEachChild(node, replaceThis);
			};
			const slice = (node: TS.Node) => applySourceEdits(code.slice(node.getStart(sf), node.end), edits.filter((edit) => edit.start >= node.getStart(sf) && edit.end <= node.end).map((edit) => ({ ...edit, start: edit.start - node.getStart(sf), end: edit.end - node.getStart(sf) })));
			if (ts.isClassStaticBlockDeclaration(member)) {
				ts.forEachChild(member.body, replaceThis);
				after.push(`(() => ${slice(member.body)})();`);
			} else if (ts.isPropertyDeclaration(member)) {
				if (member.initializer) replaceThis(member.initializer);
				const key = ts.isIdentifier(member.name) ? `.${member.name.text}` : ts.isComputedPropertyName(member.name) ? `[${slice(member.name.expression)}]` : `[${slice(member.name)}]`;
				after.push(`${classThis}${key} = ${member.initializer ? slice(member.initializer) : 'void 0'};`);
			}
			for (let i = bodyEdits.length - 1; i >= 0; i--) if (bodyEdits[i].start >= member.getStart(sf) && bodyEdits[i].end <= member.end) bodyEdits.splice(i, 1);
			bodyEdits.push({ start: member.getStart(sf), end: member.end, text: '' });
		}
		const expression = toES5(cls, matchDecorator(element).options, name, base, bodyEdits);
		if (expression === undefined) return;
		handled.add(cls);
		consume(element);
		result.edits.push(removeElement((declaration.initializer as TS.ArrayLiteralExpression).elements, element));
		// The ES5 class (after JavaProxy) must be what the remaining decorators and `return X = _classThis` see.
		result.edits.push({ start: cls.getStart(sf), end: cls.end, text: `(${classThis} = ${expression})` });
		const statement = ts.findAncestor(cls, ts.isVariableStatement);
		if (after.length && statement) result.edits.push({ start: statement.end, end: statement.end, text: `\n${after.join('\n')}` });
		const setName = findCall(block, '__setFunctionName', (call) => ts.isIdentifier(call.arguments[0]) && call.arguments[0].text === classThis);
		if (setName && ts.isExpressionStatement(setName.parent)) result.edits.push({ start: setName.parent.getStart(sf), end: setName.parent.end, text: '' });
	};

	const handled = new Set<TS.Node>();
	const visitStatements = (statements: readonly TS.Statement[]) => {
		for (const statement of statements) {
			if (!ts.isVariableStatement(statement)) continue;
			for (const declaration of statement.declarationList.declarations) {
				const elements = declaration.initializer && ts.isArrayLiteralExpression(declaration.initializer) && ts.isIdentifier(declaration.name) ? declaration.initializer.elements : undefined;
				const element = elements?.find((e) => matchDecorator(e));
				if (element) lowerStandard(statements, declaration, element);
			}
		}
		statements.forEach((statement, index) => {
			const call = ts.isExpressionStatement(statement) ? decorateCall(statement.expression) : undefined;
			const elements = call ? (call.arguments[0] as TS.ArrayLiteralExpression).elements : undefined;
			const element = elements?.find((e) => matchDecorator(e));
			if (!call || !element) return;
			const name = (call.arguments[1] as TS.Identifier).text;
			const cls = statements.slice(0, index).reverse().map((s) => classOf(s, name)).find(Boolean);
			if (!cls) return;
			const expression = toES5(cls, matchDecorator(element).options, name);
			if (expression === undefined) return;
			handled.add(cls);
			consume(element);
			result.edits.push(ts.isClassDeclaration(cls) ? declarationEdit(cls, expression) : { start: cls.getStart(sf), end: cls.end, text: expression });
			result.edits.push(elements.length === 1 ? { start: statement.getStart(sf), end: statement.end, text: '' } : removeElement(elements, element));
		});
	};

	const visit = (node: TS.Node) => {
		if (handled.has(node)) return;
		if (ts.isSourceFile(node) || ts.isBlock(node) || ts.isModuleBlock(node)) visitStatements(node.statements);
		if (ts.isClassDeclaration(node) && !handled.has(node)) {
			const decorators = getDecorators(ts, node);
			const decorator = decorators.find((d) => matchDecorator(d.expression));
			if (decorator) {
				if (decorators.length > 1 || !node.name) {
					result.errors.push(`${location(sf, decorator)}: a compiled @NativeClass class must be named and have no other decorators to be lowered for runtimes without ns:interop.`);
				} else {
					const expression = toES5(node, matchDecorator(decorator.expression).options, node.name.text);
					if (expression !== undefined) {
						consume(decorator.expression);
						result.edits.push(declarationEdit(node, expression));
					}
				}
				return;
			}
		}
		if (ts.isCallExpression(node) && node.arguments.length === 1 && ts.isClassExpression(node.arguments[0])) {
			const cls = node.arguments[0];
			const options = isNativeClass(node.expression) ? { options: undefined } : ts.isCallExpression(node.expression) && isNativeClass(node.expression.expression) ? { options: node.expression.arguments[0] } : undefined;
			if (options) {
				const binding = ts.isVariableDeclaration(node.parent) && ts.isIdentifier(node.parent.name) ? node.parent.name.text : undefined;
				const expression = toES5(cls, options.options, cls.name?.text ?? binding ?? 'NativeClassImpl');
				if (expression !== undefined) {
					consume(node.expression);
					result.edits.push({ start: node.getStart(sf), end: node.end, text: expression });
				}
				return;
			}
		}
		ts.forEachChild(node, visit);
	};
	visit(sf);

	let references = 0;
	const count = (node: TS.Node) => {
		if (ts.isIdentifier(node) && locals.has(node.text) && isValueReference(ts, node)) references++;
		ts.forEachChild(node, count);
	};
	count(sf);
	if (lowered && references === lowered) {
		for (const declaration of new Set(locals.values())) {
			const clause = declaration.importClause;
			const named = clause.namedBindings as TS.NamedImports;
			const kept = named.elements.filter((element) => !locals.has(element.name.text));
			if (kept.length || clause.name) result.edits.push({ start: named.getStart(sf), end: named.end, text: `{ ${kept.map(text).join(', ')} }` });
			else result.edits.push({ start: declaration.getStart(sf), end: declaration.end, text: '' });
		}
	}
	if (usesJavaProxy) result.edits.push(...javaClassHelpersEdit(code));
	return result;
}

type Binding ={ kind: 'expression'; text: string; bare?: boolean } | { kind: 'api'; name: string } | { kind: 'unsupported'; message: string };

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

function bindingNames(ts: typeof TS, name: TS.BindingName, out: Set<string>) {
	if (ts.isIdentifier(name)) {
		out.add(name.text);
	} else {
		for (const element of name.elements) {
			if (!ts.isOmittedExpression(element)) bindingNames(ts, element.name, out);
		}
	}
}

function collectVarNames(ts: typeof TS, node: TS.Node, out: Set<string>) {
	if (ts.isFunctionLike(node) || ts.isClassLike(node)) return;
	if (ts.isVariableDeclarationList(node) && !(node.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const))) {
		for (const declaration of node.declarations) bindingNames(ts, declaration.name, out);
	}
	ts.forEachChild(node, (child) => collectVarNames(ts, child, out));
}

function lexicalNames(ts: typeof TS, statements: readonly TS.Statement[], out: Set<string>) {
	for (const statement of statements) {
		if (ts.isVariableStatement(statement) && statement.declarationList.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const)) {
			for (const declaration of statement.declarationList.declarations) bindingNames(ts, declaration.name, out);
		} else if ((ts.isClassDeclaration(statement) || ts.isFunctionDeclaration(statement)) && statement.name) {
			out.add(statement.name.text);
		}
	}
}

function scopeNames(ts: typeof TS, scope: TS.Node): Set<string> | undefined {
	const out = new Set<string>();
	if (ts.isFunctionLike(scope)) {
		for (const parameter of scope.parameters) bindingNames(ts, parameter.name, out);
		if ((ts.isFunctionExpression(scope) || ts.isClassExpression(scope)) && scope.name) out.add(scope.name.text);
		const body = (scope as TS.FunctionLikeDeclaration).body;
		if (body && ts.isBlock(body)) {
			for (const statement of body.statements) collectVarNames(ts, statement, out);
			lexicalNames(ts, body.statements, out);
		}
		return out;
	}
	if (ts.isClassExpression(scope) && scope.name) {
		out.add(scope.name.text);
		return out;
	}
	if (ts.isBlock(scope) || ts.isModuleBlock(scope)) {
		lexicalNames(ts, scope.statements, out);
		return out;
	}
	if (ts.isCaseBlock(scope)) {
		for (const clause of scope.clauses) lexicalNames(ts, clause.statements, out);
		return out;
	}
	if ((ts.isForStatement(scope) || ts.isForInStatement(scope) || ts.isForOfStatement(scope)) && scope.initializer && ts.isVariableDeclarationList(scope.initializer)) {
		for (const declaration of scope.initializer.declarations) bindingNames(ts, declaration.name, out);
		return out;
	}
	if (ts.isCatchClause(scope) && scope.variableDeclaration) {
		bindingNames(ts, scope.variableDeclaration.name, out);
		return out;
	}
	return undefined;
}

function shadowChecker(ts: typeof TS): (node: TS.Node, name: string) => boolean {
	const scopes = new Map<TS.Node, Set<string> | undefined>();
	return (node, name) => {
		for (let current = node.parent; current && !ts.isSourceFile(current); current = current.parent) {
			if (!scopes.has(current)) scopes.set(current, scopeNames(ts, current));
			if (scopes.get(current)?.has(name)) return true;
		}
		return false;
	};
}

function isValueReference(ts: typeof TS, node: TS.Identifier): boolean {
	const parent = node.parent;
	if (ts.isPropertyAccessExpression(parent) && parent.name === node) return false;
	if ((ts.isPropertyAssignment(parent) || ts.isPropertyDeclaration(parent) || ts.isMethodDeclaration(parent) || ts.isGetAccessor(parent) || ts.isSetAccessor(parent) || ts.isPropertySignature(parent) || ts.isMethodSignature(parent) || ts.isEnumMember(parent)) && parent.name === node) return false;
	if (ts.isBindingElement(parent) || ts.isVariableDeclaration(parent) || ts.isParameter(parent)) return parent.initializer === node;
	if ((ts.isFunctionDeclaration(parent) || ts.isFunctionExpression(parent) || ts.isClassLike(parent) || ts.isInterfaceDeclaration(parent) || ts.isTypeAliasDeclaration(parent) || ts.isEnumDeclaration(parent) || ts.isModuleDeclaration(parent) || ts.isTypeParameterDeclaration(parent)) && parent.name === node) return false;
	if (ts.isLabeledStatement(parent) || ts.isBreakStatement(parent) || ts.isContinueStatement(parent) || ts.isMetaProperty(parent) || ts.isQualifiedName(parent)) return false;
	if (ts.isImportSpecifier(parent) || ts.isExportSpecifier(parent) || ts.isNamespaceImport(parent) || ts.isImportClause(parent) || ts.isImportEqualsDeclaration(parent) || ts.isJsxAttribute(parent)) return false;
	for (let current: TS.Node = parent; current && !ts.isSourceFile(current); current = current.parent) {
		if (ts.isExpressionWithTypeArguments(current) && ts.isHeritageClause(current.parent)) {
			return current.parent.token === ts.SyntaxKind.ExtendsKeyword && ts.isClassLike(current.parent.parent);
		}
		if (ts.isTypeNode(current)) return false;
	}
	return true;
}

/**
 * Rewrites imports of `ns:native` and `ns:interop` modules to the globals
 * runtimes without those builtins expose: `ns:native/<platform>/<namespace>`
 * members and string-literal `namespace`/`resolve`/`tryResolve` calls become
 * the global objects, `ns:interop` exports read the `interop` global and
 * `initializer` becomes a pair of registry symbols. Any other use of those
 * modules is reported as an error.
 * @param ts The TypeScript compiler API.
 * @param code Module source; JavaScript or TypeScript.
 * @param fileName Module path, for parsing and messages.
 * @param platform Build platform.
 * @returns The edits, plus errors for uses with no global equivalent.
 */
export function rewriteNativeModules(ts: typeof TS, code: string, fileName: string, platform: NativeInteropPlatform): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:interop') && !code.includes('ns:native')) return result;
	const sf = parse(ts, code, fileName);
	const bindings = new Map<string, Binding>();
	const declarations = new Map<string, string>();
	const handled = new Set<TS.Node>();
	const importEdits: SourceEdit[] = [];
	const error =(node: TS.Node, message: string) => result.errors.push(`${location(sf, node)}: ${message}`);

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

	for (const statement of sf.statements) {
		if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier) && BUILTIN_SPECIFIER.test(statement.moduleSpecifier.text)) {
			const specifier = statement.moduleSpecifier.text;
			handled.add(statement);
			const clause = statement.importClause;
			if (clause && !clause.isTypeOnly) {
				const target = moduleTarget(specifier);
				if (!target) {
					error(statement.moduleSpecifier, `"${specifier}" has no global equivalent.`);
					continue;
				}
				const namespaceLocal = clause.name ?? (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings) ? clause.namedBindings.name : undefined);
				if (namespaceLocal) {
					if (target === 'api') {
						bindings.set(namespaceLocal.text, { kind: 'unsupported', message: 'use named imports of ns:native.' });
					} else if (specifier.startsWith('ns:interop')) {
						declarations.set(namespaceLocal.text, target.namespace);
					} else {
						bindings.set(namespaceLocal.text, { kind: 'expression', text: target.namespace });
					}
				}
				if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
					for (const element of clause.namedBindings.elements) {
						if (element.isTypeOnly) continue;
						const imported = (element.propertyName ?? element.name).text;
						const binding = bindingFor(specifier, target, imported);
						if (binding.kind === 'expression' && specifier === 'ns:interop' && imported === 'initializer') {
							declarations.set(element.name.text, binding.text);
						} else if (binding.kind === 'expression' && binding.bare && element.name.text === imported) {
							bindings.set(element.name.text, { ...binding, text: imported });
						} else {
							bindings.set(element.name.text, binding);
						}
					}
				}
			}
			importEdits.push({ start: statement.getStart(sf), end: statement.end, text: '' });
		} else if (ts.isExportDeclaration(statement) && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier) && BUILTIN_SPECIFIER.test(statement.moduleSpecifier.text)) {
			const specifier = statement.moduleSpecifier.text;
			handled.add(statement);
			const target = moduleTarget(specifier);
			if (statement.isTypeOnly) {
				result.edits.push({ start: statement.getStart(sf), end: statement.end, text: '' });
				continue;
			}
			if (!target || target === 'api' || !statement.exportClause) {
				error(statement, `re-exporting "${specifier}" has no global equivalent.`);
				continue;
			}
			const exports: string[] = [];
			if (ts.isNamespaceExport(statement.exportClause)) {
				exports.push(`export const ${statement.exportClause.name.text} = ${target.namespace};`);
			} else {
				for (const element of statement.exportClause.elements) {
					if (element.isTypeOnly) continue;
					const binding = bindingFor(specifier, target, (element.propertyName ?? element.name).text);
					if (binding.kind !== 'expression' || element.name.text === 'default') {
						error(element, binding.kind === 'unsupported' ? binding.message : `re-exporting "${element.name.text}" from "${specifier}" has no global equivalent.`);
						continue;
					}
					exports.push(`export const ${element.name.text} = ${binding.text};`);
				}
			}
			result.edits.push({ start: statement.getStart(sf), end: statement.end, text: exports.join(' ') });
		}
	}

	const exported = new Set<string>();
	for (const statement of sf.statements) {
		if (ts.isExportDeclaration(statement) && !statement.moduleSpecifier && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
			for (const element of statement.exportClause.elements) exported.add((element.propertyName ?? element.name).text);
		} else if (ts.isExportAssignment(statement) && ts.isIdentifier(statement.expression)) {
			exported.add(statement.expression.text);
		}
	}
	for (const name of exported) {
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

	const isShadowed = shadowChecker(ts);
	const literal = (node: TS.Expression | undefined) => (node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined);

	const visit = (node: TS.Node) => {
		if (handled.has(node)) return;
		if (ts.isCallExpression(node)) {
			const callee = node.expression;
			const binding = ts.isIdentifier(callee) && !isShadowed(callee, callee.text) ? bindings.get(callee.text) : undefined;
			if (binding?.kind === 'api') {
				const specifier = node.arguments.length === 1 ? literal(node.arguments[0]) : undefined;
				const resolved = specifier?.startsWith('ns:native/') ? resolveSpecifier(specifier, platform) : undefined;
				if (resolved === undefined) {
					error(node, `ns:native's ${binding.name}() needs a string literal "ns:native/<platform>/<namespace>[/<name>]" argument on runtimes without ns:native.`);
				} else {
					const isSymbol = specifier.slice('ns:native/'.length).split('/').length === 3;
					if (binding.name === 'namespace' && isSymbol) {
						error(node, 'namespace() takes a namespace specifier, not a symbol.');
					}
					const value = binding.name === 'tryResolve' ? `(function () { try { return ${resolved}; } catch (e) { return void 0; } })()` : wrap(resolved);
					result.edits.push({ start: node.getStart(sf), end: node.end, text: value });
				}
				return;
			}
			const target = literal(node.arguments[0]);
			if (target && BUILTIN_SPECIFIER.test(target) && (callee.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(callee) && callee.text === 'require'))) {
				error(node, `"${target}" has no global equivalent; import it statically.`);
			}
		}
		if (ts.isExternalModuleReference(node) && literal(node.expression) && BUILTIN_SPECIFIER.test(literal(node.expression))) {
			error(node, `"${literal(node.expression)}" has no global equivalent; import it statically.`);
		}
		if (ts.isIdentifier(node)) {
			const binding = bindings.get(node.text);
			if (binding && isValueReference(ts, node) && !isShadowed(node, node.text)) {
				if (binding.kind === 'unsupported' || binding.kind === 'api') {
					error(node, binding.kind === 'api' ? `ns:native's ${binding.name}() can only be called directly.` : binding.message);
				} else if (ts.isShorthandPropertyAssignment(node.parent)) {
					result.edits.push({ start: node.getStart(sf), end: node.end, text: `${node.text}: ${wrap(binding.text)}` });
				} else if (binding.text !== node.text) {
					result.edits.push({ start: node.getStart(sf), end: node.end, text: wrap(binding.text) });
				}
			}
			return;
		}
		ts.forEachChild(node, visit);
	};
	visit(sf);
	return result;
}

const NATIVE_NAMESPACE_SPECIFIER = /^ns:native\/[^/]+\/([^/]+)$/;

/**
 * Rewrites named and namespace imports of `ns:native/<platform>/<namespace>`,
 * whose modules only have a default export, to that default export: each
 * reference reads the member off it where it is evaluated, so an unreached
 * reference never resolves. Re-exports and exported bindings become
 * `export const` declarations, which resolve when the module evaluates.
 * @param ts The TypeScript compiler API.
 * @param code Compiled module source.
 * @param fileName Module path, for parsing and messages.
 * @returns The edits, plus errors for `export *` of a namespace.
 */
export function rewriteNativeNamespaceImports(ts: typeof TS, code: string, fileName: string): NativeInteropResult {
	const result = emptyResult();
	if (!code.includes('ns:native/')) return result;
	const sf = parse(ts, code, fileName);
	const bindings = new Map<string, string>();
	const handled = new Set<TS.Node>();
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
	const importOf = (specifier: TS.StringLiteral, local: string) => `import ${local} from ${code.slice(specifier.getStart(sf), specifier.end)};`;

	const declarations: string[] = [];
	const importEdits: SourceEdit[] = [];
	for (const statement of sf.statements) {
		if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier) && NATIVE_NAMESPACE_SPECIFIER.test(statement.moduleSpecifier.text)) {
			const clause = statement.importClause;
			const bound = clause && !clause.isTypeOnly ? clause.namedBindings : undefined;
			const named = bound && ts.isNamedImports(bound) ? bound.elements.filter((element) => !element.isTypeOnly) : [];
			const namespaceImport = bound && ts.isNamespaceImport(bound) ? bound.name.text : undefined;
			if (!named.length && !namespaceImport) continue;
			handled.add(statement);
			const specifier = statement.moduleSpecifier.text;
			const { local, declare } = localFor(specifier, clause.name?.text ?? namespaceImport);
			if (clause.name && namespaceImport) bindings.set(namespaceImport, clause.name.text);
			for (const element of named) bindings.set(element.name.text, member(local, (element.propertyName ?? element.name).text));
			importEdits.push({ start: statement.getStart(sf), end: statement.end, text: declare ? importOf(statement.moduleSpecifier, local) : '' });
		} else if (ts.isExportDeclaration(statement) && !statement.isTypeOnly && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier) && NATIVE_NAMESPACE_SPECIFIER.test(statement.moduleSpecifier.text)) {
			const specifier = statement.moduleSpecifier.text;
			if (!statement.exportClause) {
				result.errors.push(`${location(sf, statement)}: "export * from '${specifier}'" cannot be compiled; the module only has a default export. Re-export its members by name.`);
				continue;
			}
			handled.add(statement);
			const { local, declare } = localFor(specifier);
			const parts = declare ? [importOf(statement.moduleSpecifier, local)] : [];
			const kept: string[] = [];
			if (ts.isNamespaceExport(statement.exportClause)) {
				parts.push(`export const ${statement.exportClause.name.text} = ${local};`);
			} else {
				for (const element of statement.exportClause.elements) {
					if (element.isTypeOnly) continue;
					const imported = (element.propertyName ?? element.name).text;
					if (imported === 'default' || element.name.text === 'default') kept.push(code.slice(element.getStart(sf), element.end));
					else parts.push(`export const ${element.name.text} = ${member(local, imported)};`);
				}
			}
			if (kept.length) parts.push(`export { ${kept.join(', ')} } from ${code.slice(statement.moduleSpecifier.getStart(sf), statement.moduleSpecifier.end)};`);
			result.edits.push({ start: statement.getStart(sf), end: statement.end, text: parts.join(' ') });
		}
	}
	if (!bindings.size && !result.edits.length) return result;

	for (const statement of sf.statements) {
		const names = ts.isExportDeclaration(statement) && !statement.moduleSpecifier && statement.exportClause && ts.isNamedExports(statement.exportClause) ? statement.exportClause.elements.map((element) => (element.propertyName ?? element.name).text) : ts.isExportAssignment(statement) && ts.isIdentifier(statement.expression) ? [statement.expression.text] : [];
		for (const name of names) {
			const value = bindings.get(name);
			if (value === undefined) continue;
			declarations.push(`const ${name} = ${value};`);
			bindings.delete(name);
		}
	}
	if (declarations.length) {
		const last = importEdits[importEdits.length - 1];
		last.text = [last.text, ...declarations].filter(Boolean).join(' ');
	}
	result.edits.push(...importEdits);

	const isShadowed = shadowChecker(ts);
	const visit = (node: TS.Node) => {
		if (handled.has(node)) return;
		if (ts.isIdentifier(node)) {
			const value = bindings.get(node.text);
			if (value !== undefined && isValueReference(ts, node) && !isShadowed(node, node.text)) {
				const parent = node.parent;
				// A call through a named import has no receiver; `(0, ns.x)()` keeps it that way.
				const isCallee = (ts.isCallExpression(parent) || ts.isTaggedTemplateExpression(parent)) && (ts.isCallExpression(parent) ? parent.expression : parent.tag) === node;
				const replacement = ts.isShorthandPropertyAssignment(parent) ? `${node.text}: ${value}` : isCallee ? `(0, ${value})` : value;
				result.edits.push({ start: node.getStart(sf), end: node.end, text: replacement });
			}
			return;
		}
		ts.forEachChild(node, visit);
	};
	visit(sf);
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

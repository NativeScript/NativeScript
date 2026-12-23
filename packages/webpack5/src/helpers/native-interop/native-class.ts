import MagicString from 'magic-string';
import { type Node, type Parse, isClass, isFunction, lineIndent, linkParents, locator, shadowChecker, isValueReference, unwrap, walk } from './estree.js';

// Shared verbatim by @nativescript/webpack and @nativescript/vite; a vite spec compares the copies.

/**
 * The downleveled module, plus problems found in it.
 */
export interface NativeClassResult {
	/** The rewritten module, or undefined when nothing changed. */
	code?: string;
	map?: ReturnType<MagicString['generateMap']>;
	warnings: string[];
	errors: string[];
}

interface Range {
	start: number;
	end: number;
	/** Replaces the range's text; marks a range that only carries generated text. */
	text?: string;
}

type Piece = string | Range;

interface Plan {
	/** Rewrites inside kept ranges: overwrites and removals, then insertions. */
	edits: (() => void)[];
	inserts: (() => void)[];
	/** Generated text and moved source, assembled in order at `anchor`. */
	assemblies: { anchor: number; pieces: Piece[] }[];
	/** Source the class occupied, outside every kept range, is removed. */
	span: Range;
}

interface PrivateName {
	kind: 'field' | 'method';
	isStatic: boolean;
	variable: string;
}

const HELPER_CALLEE = '__decorate';

/**
 * Lowers classes decorated with the global `@NativeClass` marker (in TypeScript or JavaScript source), and compiled
 * classes a `__decorate([NativeClass], X)` statement marks, to the ES5 shape the runtimes and the Android static
 * binding generator read: `var X = (function (_super) { __extends(X, _super); function X() {...} ... return X; }(B))`.
 * Method bodies are kept as written, so the module still needs the project's compiler afterwards.
 * @param code Module source.
 * @param fileName Module path, for parsing and messages.
 * @param parse Parser producing an ESTree program.
 * @returns The rewritten module and its source map, plus problems found.
 */
export function downlevelNativeClasses(code: string, fileName: string, parse: Parse): NativeClassResult {
	const result: NativeClassResult = { warnings: [], errors: [] };
	if (!code.includes('NativeClass')) return result;
	const program = linkParents(parse(code, fileName));
	const at = locator(code, fileName);
	const isShadowed = shadowChecker();

	// `ns:interop`'s NativeClass is implemented by the runtime itself.
	const interopLocals = new Set<string>();
	for (const statement of program.body) {
		if (statement.type !== 'ImportDeclaration' || statement.importKind === 'type' || statement.source.value !== 'ns:interop') continue;
		for (const specifier of statement.specifiers) if (specifier.type === 'ImportSpecifier' && specifier.importKind !== 'type') interopLocals.add(specifier.local.name);
	}
	const isMarker = (expression: Node): boolean => {
		const callee = expression.type === 'CallExpression' ? expression.callee : expression;
		return callee.type === 'Identifier' && callee.name === 'NativeClass' && !interopLocals.has('NativeClass') && !isShadowed(callee, 'NativeClass');
	};

	const s = new MagicString(code);
	const consumed = new Set<Node>();
	const plans: { cls: Node; plan: () => Plan | undefined; finish?: () => void }[] = [];

	walk(program, (node) => {
		if (isClass(node) && !node.declare && node.decorators?.some((decorator: Node) => isMarker(decorator.expression))) {
			const marker = node.decorators.find((decorator: Node) => isMarker(decorator.expression));
			consumed.add(marker.expression.type === 'CallExpression' ? marker.expression.callee : marker.expression);
			plans.push({ cls: node, plan: () => planClass(node, { source: true }) });
		} else if (node.type === 'ExpressionStatement') {
			const compiled = matchDecorateStatement(node);
			if (compiled) plans.push({ cls: compiled.cls, plan: () => planClass(compiled.cls, { source: false, name: compiled.name }), finish: compiled.finish });
		}
	});
	if (!plans.length) return result;

	function helperName(callee: Node): string | undefined {
		callee = unwrap(callee);
		if (callee.type === 'SequenceExpression') callee = callee.expressions[callee.expressions.length - 1];
		if (callee.type === 'Identifier') return callee.name;
		if (callee.type === 'MemberExpression' && !callee.computed) return callee.property.name;
		return undefined;
	}

	// `X = [X_1 =] __decorate([..., NativeClass, ...], X)` following the compiled class `X`.
	function matchDecorateStatement(statement: Node): { cls: Node; name: string; finish: () => void } | undefined {
		let expression = statement.expression;
		while (expression.type === 'AssignmentExpression' && expression.operator === '=') expression = expression.right;
		if (expression.type !== 'CallExpression' || helperName(expression.callee) !== HELPER_CALLEE || expression.arguments.length !== 2) return undefined;
		const [decorators, target] = expression.arguments;
		if (decorators.type !== 'ArrayExpression' || target.type !== 'Identifier') return undefined;
		const element = decorators.elements.find((e: Node | null) => e && isMarker(e));
		if (!element) return undefined;
		const siblings: Node[] = statement.parent.body ?? statement.parent.consequent ?? [];
		const cls = siblings
			.slice(0, siblings.indexOf(statement))
			.reverse()
			.map((sibling) => compiledClass(sibling, target.name))
			.find(Boolean);
		if (!cls) return undefined;
		consumed.add(element.type === 'CallExpression' ? element.callee : element);
		const elements = decorators.elements as Node[];
		// The static binding generator reads `JavaProxy` and `Interfaces` only from a bare `__decorate` call.
		const finish = () => {
			if (elements.length === 1) {
				s.remove(statement.start, statement.end);
				return;
			}
			const index = elements.indexOf(element);
			s.remove(index === 0 ? element.start : elements[index - 1].end, index === 0 ? elements[1].start : element.end);
			if (expression.callee.type !== 'Identifier') s.overwrite(expression.callee.start, expression.callee.end, HELPER_CALLEE);
		};
		return { cls, name: target.name, finish };
	}

	function compiledClass(statement: Node, name: string): Node | undefined {
		if (statement.type === 'ExportNamedDeclaration' && statement.declaration) statement = statement.declaration;
		if (statement.type === 'ClassDeclaration') return statement.id?.name === name ? statement : undefined;
		if (statement.type !== 'VariableDeclaration') return undefined;
		for (const declarator of statement.declarations) {
			if (declarator.id.type !== 'Identifier' || declarator.id.name !== name || !declarator.init) continue;
			let init = unwrap(declarator.init);
			while (init.type === 'AssignmentExpression' && init.operator === '=') init = unwrap(init.right);
			if (init.type === 'ClassExpression') return init;
		}
		return undefined;
	}

	function planClass(cls: Node, options: { source: boolean; name?: string }): Plan | undefined {
		const errors: string[] = [];
		const fail = (node: Node, message: string) => errors.push(`${at(node.start)}: ${message}`);
		const classText = code.slice(cls.start, cls.end);
		const taken = (name: string) => new RegExp(`(^|[^\\w$])${name.replace(/\$/g, '\\$')}($|[^\\w$])`).test(classText);
		const unique = (base: string) => {
			let name = base;
			for (let i = 1; taken(name); i++) name = `${base}_${i}`;
			return name;
		};

		const parent = cls.parent;
		const declarator = parent.type === 'VariableDeclarator' ? parent : undefined;
		const name: string = cls.id?.name ?? options.name ?? (declarator?.id.type === 'Identifier' ? declarator.id.name : undefined) ?? unique('_default');
		const superClass = cls.superClass;
		const superName = superClass ? unique('_super') : undefined;
		const thisName = unique('_this');

		// Text around the IIFE and the source it replaces.
		const decorators: Node[] = cls.decorators ?? [];
		let spanStart = Math.min(cls.start, ...decorators.map((d) => d.start));
		let header = '';
		let trailer = '';
		if (cls.type === 'ClassDeclaration') {
			if (parent.type === 'ExportNamedDeclaration') {
				spanStart = Math.min(spanStart, parent.start);
				header = `export var ${name} = `;
			} else if (parent.type === 'ExportDefaultDeclaration') {
				spanStart = Math.min(spanStart, parent.start);
				header = `var ${name} = `;
				trailer = `;\nexport default ${name}`;
			} else {
				header = `var ${name} = `;
			}
			trailer += ';';
		}
		const indent = lineIndent(code, spanStart);
		const in1 = `${indent}    `;
		const in2 = `${in1}    `;

		const plan: Plan = { edits: [], inserts: [], assemblies: [], span: { start: spanStart, end: cls.end } };
		const overwrite = (start: number, end: number, text: string) => plan.edits.push(() => (text ? s.overwrite(start, end, text) : s.remove(start, end)));
		const prefix = (position: number, text: string) => plan.inserts.push(() => s.appendRight(position, text));
		const suffix = (position: number, text: string) => plan.inserts.push(() => s.prependLeft(position, text));
		const after = (position: number, text: string) => plan.inserts.push(() => s.appendLeft(position, text));
		const textOf = (node: Node) => code.slice(node.start, node.end);
		const skipSpace = (position: number) => {
			while (/\s/.test(code[position] ?? '')) position++;
			return position;
		};
		const openParen = (call: Node) => code.indexOf('(', (call.typeArguments ?? call.callee).end);
		// Node ranges exclude the parentheses around them.
		const withParens = (node: Node): Range => {
			let start = node.start;
			let end = node.end;
			for (;;) {
				let before = start - 1;
				while (/\s/.test(code[before] ?? '')) before--;
				let next = end;
				while (/\s/.test(code[next] ?? '')) next++;
				if (code[before] !== '(' || code[next] !== ')') return { start, end };
				start = before;
				end = next + 1;
			}
		};
		const tokenAfter = (position: number, token: string) => code.indexOf(token, position);

		const members: Node[] = cls.body.body;
		const privates = new Map<string, PrivateName>();
		const privateVariables: string[] = [];
		const privateInits: string[] = [];
		let instancesName: string | undefined;
		for (const member of members) {
			if (member.key?.type !== 'PrivateIdentifier') continue;
			const isMethod = member.type === 'MethodDefinition';
			if (isMethod && member.kind !== 'method') {
				fail(member, 'private accessors in a NativeClass are not supported.');
				continue;
			}
			const variable = unique(`_${name}_${member.key.name}`);
			privates.set(member.key.name, { kind: isMethod ? 'method' : 'field', isStatic: !!member.static, variable });
			privateVariables.push(variable);
			if (!isMethod && !member.static) privateInits.push(`${variable} = new WeakMap();`);
			if (isMethod && !member.static && !instancesName) {
				instancesName = unique(`_${name}_instances`);
				privateVariables.unshift(instancesName);
				privateInits.unshift(`${instancesName} = new WeakSet();`);
			}
		}

		const keyOf = (member: Node): { access: string; literal?: string } => {
			const key = member.key;
			if (member.computed) return { access: `[${textOf(key)}]` };
			if (key.type === 'Identifier') return { access: `.${key.name}`, literal: JSON.stringify(key.name) };
			const literal = JSON.stringify(String(key.value));
			return { access: `[${literal}]`, literal };
		};

		// `this` and `super` in code that leaves the class body: `this` becomes `thisText` and `super` the parent.
		const rewriteContext = (root: Node, context: { thisText?: string; receiver: string; isStatic: boolean }) => {
			const base = context.isStatic ? superName : `${superName}.prototype`;
			walk(root, (node) => {
				if ((isFunction(node) && node.type !== 'ArrowFunctionExpression') || isClass(node)) return false;
				if (node.type === 'ThisExpression' && context.thisText) overwrite(node.start, node.end, context.thisText);
				if (node.type === 'Super') {
					const member = node.parent;
					if (member.type === 'CallExpression') {
						if (member.callee === node && !(member.parent.type === 'ExpressionStatement' && superStatement === member.parent)) {
							fail(member, 'super() must be a statement directly in the NativeClass constructor body.');
						}
						return;
					}
					if (!superName) {
						fail(node, 'super is only available in a NativeClass that extends a class.');
						return;
					}
					const call = member.parent;
					if (member.optional || (call.type === 'CallExpression' && call.callee === member && call.optional)) {
						fail(member, 'optional calls on super are not supported in a NativeClass.');
					} else if ((call.type === 'AssignmentExpression' && call.left === member) || call.type === 'UpdateExpression') {
						fail(member, 'assigning to a super property is not supported in a NativeClass.');
					} else if (call.type === 'CallExpression' && call.callee === member) {
						overwrite(node.start, node.end, base);
						if (call.typeArguments) overwrite(call.typeArguments.start, call.typeArguments.end, '');
						after(member.end, '.call');
						after(openParen(call) + 1, call.arguments.length ? `${context.receiver}, ` : context.receiver);
					} else {
						overwrite(node.start, node.end, base);
					}
				}
			});
		};

		// `super` in a method's parameter defaults and body.
		const rewriteMethod = (fn: Node, isStatic: boolean) => {
			for (const root of [...fn.params, fn.body]) rewriteContext(root, { receiver: 'this', isStatic });
		};

		// Private names everywhere in the class, except nested classes that declare the same name.
		const rewritePrivates = () => {
			if (!privates.size) return;
			const access = (info: PrivateName) => {
				if (info.kind === 'field') return info.isStatic ? { state: name, kind: 'f', f: `, ${info.variable}` } : { state: info.variable, kind: 'f', f: '' };
				return { state: info.isStatic ? name : instancesName, kind: 'm', f: `, ${info.variable}` };
			};
			walk(cls.body, (node) => {
				if (isClass(node) && node.body.body.some((m: Node) => m.key?.type === 'PrivateIdentifier' && privates.has(m.key.name))) return false;
				if (node.type === 'BinaryExpression' && node.operator === 'in' && node.left.type === 'PrivateIdentifier') {
					const info = privates.get(node.left.name);
					if (!info) return;
					overwrite(node.left.start, tokenAfter(node.left.end, 'in') + 2, `__classPrivateFieldIn(${info.isStatic ? name : info.kind === 'field' ? info.variable : instancesName},`);
					suffix(node.end, ')');
					return;
				}
				if (node.type !== 'MemberExpression' || node.property.type !== 'PrivateIdentifier') return;
				const info = privates.get(node.property.name);
				if (!info) return;
				const { state, kind, f } = access(info);
				const parent = node.parent;
				const dot = code.lastIndexOf('.', node.property.start);
				if (node.optional) {
					fail(node, 'optional chaining to a private member is not supported in a NativeClass.');
				} else if (parent.type === 'AssignmentExpression' && parent.left === node) {
					if (parent.operator !== '=' || info.kind !== 'field') {
						fail(parent, 'only plain assignments to private fields are supported in a NativeClass.');
						return;
					}
					prefix(node.start, '__classPrivateFieldSet(');
					overwrite(dot, tokenAfter(node.end, '=') + 1, `, ${state},`);
					suffix(parent.end, `, "${kind}"${f})`);
				} else if (parent.type === 'UpdateExpression' || (parent.type === 'Property' && parent.parent.type === 'ObjectPattern') || parent.type === 'ArrayPattern' || parent.type === 'RestElement' || parent.type === 'AssignmentPattern' || (parent.type === 'ForOfStatement' && parent.left === node) || (parent.type === 'ForInStatement' && parent.left === node)) {
					fail(parent, 'only plain assignments to private fields are supported in a NativeClass.');
				} else {
					prefix(node.start, '__classPrivateFieldGet(');
					overwrite(dot, node.end, `, ${state}, "${kind}"${f})`);
				}
			});
		};

		// The function body of a method: parameter decorators move to `__decorate`.
		const parameterDecorators = (fn: Node): string[] => {
			const out: string[] = [];
			fn.params.forEach((parameter: Node, index: number) => {
				for (const decorator of parameter.decorators ?? []) {
					out.push(`__param(${index}, ${textOf(decorator.expression)})`);
					overwrite(decorator.start, skipSpace(decorator.end), '');
				}
			});
			return out;
		};

		const ctor = members.find((m) => m.type === 'MethodDefinition' && m.kind === 'constructor' && m.value.type === 'FunctionExpression');
		const ctorStatements: Node[] = ctor?.value.body.body ?? [];
		const superStatement = ctorStatements.find((statement) => statement.type === 'ExpressionStatement' && statement.expression.type === 'CallExpression' && statement.expression.callee.type === 'Super');

		const pieces: Piece[] = [];
		const keywordStart = code.indexOf('class', Math.max(cls.start, ...decorators.map((d) => d.end)));
		const opener = superName ? `/** @class */ (function (${superName}) {\n${in1}__extends(${name}, ${superName});\n${in1}` : `/** @class */ (function () {\n${in1}`;
		pieces.push({ start: keywordStart, end: keywordStart + 'class'.length, text: `${header}${opener}function ${name}` });

		// Statements that run in the constructor right after super(): private brands, parameter properties, fields.
		const initializers: Piece[] = [];
		if (instancesName) initializers.push(`\n${in2}${instancesName}.add(${thisName});`);
		const classDecorators: string[] = [];
		if (ctor) {
			const fn = ctor.value;
			for (const parameter of fn.params) {
				if (parameter.type !== 'TSParameterProperty') continue;
				const last = parameter.decorators?.[parameter.decorators.length - 1];
				overwrite(last ? skipSpace(last.end) : parameter.start, parameter.parameter.start, '');
				const binding = parameter.parameter.type === 'AssignmentPattern' ? parameter.parameter.left : parameter.parameter;
				initializers.push(`\n${in2}${thisName}.${binding.name} = ${binding.name};`);
			}
			classDecorators.push(...parameterDecorators(fn));
		}
		for (const member of members) {
			if (member.type !== 'PropertyDefinition' || member.static || member.declare) continue;
			const info = member.key.type === 'PrivateIdentifier' ? privates.get(member.key.name) : undefined;
			if (!member.value) {
				if (info) initializers.push(`\n${in2}${info.variable}.set(${thisName}, void 0);`);
				continue;
			}
			rewriteContext(member.value, { thisText: thisName, receiver: thisName, isStatic: false });
			initializers.push(info ? `\n${in2}${info.variable}.set(${thisName}, ` : `\n${in2}${thisName}${keyOf(member).access} = `, withParens(member.value), info ? ');' : ';');
		}

		if (ctor) {
			const fn = ctor.value;
			const body = fn.body;
			if (superName && !superStatement) {
				fail(ctor, 'a NativeClass constructor must call super() as a statement directly in its body.');
			}
			rewriteContext(body, { thisText: thisName, receiver: thisName, isStatic: false });
			walk(body, (node) => {
				if (node !== body && isFunction(node)) return false;
				if (node.type === 'ReturnStatement' && !node.argument) overwrite(node.start, node.end, `return ${thisName};`);
			});
			let anchor: number;
			if (superStatement) {
				const call = superStatement.expression;
				const args: Node[] = call.arguments;
				const paren = openParen(call);
				const spreads = args.filter((a) => a.type === 'SpreadElement');
				const head = `var ${thisName} = ${superName}`;
				if (args.length === 1 && spreads.length === 1) {
					overwrite(call.start, args[0].start + '...'.length, `${head}.apply(this, `);
				} else if (spreads.length) {
					overwrite(call.start, paren + 1, `${head}.apply(this, [`);
					overwrite(call.end - 1, call.end, '])');
				} else {
					overwrite(call.start, paren + 1, `${head}.call(this${args.length ? ', ' : ''}`);
				}
				after(call.end, code[superStatement.end - 1] === ';' ? ' || this' : ' || this;');
				anchor = superStatement.end;
			} else {
				anchor = body.start + 1;
				after(anchor, `\n${in2}var ${thisName} = this;`);
			}
			plan.assemblies.push({ anchor, pieces: initializers });
			if (ctorStatements[ctorStatements.length - 1]?.type !== 'ReturnStatement') {
				const close = body.end - 1;
				const lineStart = code.lastIndexOf('\n', close - 1) + 1;
				const ownLine = lineStart > body.start && /^[ \t]*$/.test(code.slice(lineStart, close));
				plan.inserts.push(() => s.appendRight(ownLine ? lineStart : close, ownLine ? `${in2}return ${thisName};\n` : ` return ${thisName}; `));
			}
			pieces.push({ start: fn.start, end: fn.end });
		} else {
			const superCall = superName ? `${superName}.apply(this, arguments) || this` : 'this';
			const needsThis = initializers.length > 0 || !!superName;
			pieces.push(`() {`);
			if (needsThis) pieces.push(`\n${in2}var ${thisName} = ${superCall};`, ...initializers, `\n${in2}return ${thisName};\n${in1}`);
			pieces.push('}');
		}

		if (privateVariables.length) pieces.push(`\n${in1}var ${privateVariables.join(', ')};`, ...privateInits.map((init) => `\n${in1}${init}`));

		// Methods and accessors, in order.
		const memberDecorators = new Map<Node, string>();
		const decorate = (member: Node, extra: string[]) => {
			const texts = [...(member.decorators ?? []).map((d: Node) => textOf(d.expression)), ...extra];
			if (!texts.length) return;
			const key = keyOf(member);
			if (key.literal === undefined) {
				fail(member, 'decorators on computed members are not supported in a NativeClass.');
				return;
			}
			const target = member.static ? name : `${name}.prototype`;
			const descriptor = member.type === 'MethodDefinition' ? 'null' : 'void 0';
			memberDecorators.set(member, `\n${in1}__decorate([${texts.join(', ')}], ${target}, ${key.literal}, ${descriptor});`);
		};
		const emitted = new Set<Node>();
		for (const member of members) {
			if (member.type === 'AccessorProperty' || member.type === 'TSAbstractAccessorProperty') {
				if (member.type === 'AccessorProperty') fail(member, 'auto-accessors are not supported in a NativeClass.');
				continue;
			}
			if (member.type !== 'MethodDefinition' || member.kind === 'constructor' || member.value.type !== 'FunctionExpression' || emitted.has(member)) continue;
			const fn = member.value;
			const paramDecorators = parameterDecorators(fn);
			rewriteMethod(fn, !!member.static);
			const target = member.static ? name : `${name}.prototype`;
			if (member.kind === 'method') {
				const keyword = `${fn.async ? 'async ' : ''}function${fn.generator ? '*' : ''} `;
				const info = member.key.type === 'PrivateIdentifier' ? privates.get(member.key.name) : undefined;
				pieces.push(info ? `\n${in1}${info.variable} = ${keyword}` : `\n${in1}${target}${keyOf(member).access} = ${keyword}`, { start: fn.start, end: fn.end }, ';');
				decorate(member, paramDecorators);
				continue;
			}
			const key = keyOf(member);
			const pair = member.computed ? undefined : members.find((other) => other !== member && other.type === 'MethodDefinition' && (other.kind === 'get' || other.kind === 'set') && other.kind !== member.kind && !other.computed && !!other.static === !!member.static && keyOf(other).literal === key.literal);
			const accessors = [member, pair].filter(Boolean);
			pieces.push(`\n${in1}Object.defineProperty(${target}, ${key.literal ?? textOf(member.key)}, {`);
			for (const accessor of accessors) {
				emitted.add(accessor);
				if (accessor !== member) rewriteMethod(accessor.value, !!accessor.static);
				pieces.push(`\n${in2}${accessor.kind}: function `, { start: accessor.value.start, end: accessor.value.end }, ',');
			}
			pieces.push(`\n${in2}enumerable: true,\n${in2}configurable: true\n${in1}});`);
			decorate(accessors.find((a) => a.decorators?.length) ?? member, paramDecorators);
		}

		// Static fields and blocks run after every method is defined, in order.
		for (const member of members) {
			if (member.type === 'StaticBlock') {
				rewriteContext(member, { receiver: 'this', isStatic: true });
				const brace = code.indexOf('{', member.start + 'static'.length);
				pieces.push(`\n${in1}(function () `, { start: brace, end: member.end }, `).call(${name});`);
				continue;
			}
			if (member.type !== 'PropertyDefinition' || member.declare) continue;
			decorate(member, []);
			if (!member.static) continue;
			const info = member.key.type === 'PrivateIdentifier' ? privates.get(member.key.name) : undefined;
			if (!member.value) {
				if (info) pieces.push(`\n${in1}${info.variable} = { value: void 0 };`);
				continue;
			}
			rewriteContext(member.value, { thisText: name, receiver: name, isStatic: true });
			pieces.push(info ? `\n${in1}${info.variable} = { value: ` : `\n${in1}${name}${keyOf(member).access} = `, withParens(member.value), info ? ' };' : ';');
		}
		rewritePrivates();

		const decoratorTexts = decorators.filter((d) => !isMarker(d.expression)).map((d) => textOf(d.expression));
		decoratorTexts.push(...classDecorators);
		// TypeScript applies instance member decorators before static ones.
		const decorated = [...members.filter((member) => !member.static), ...members.filter((member) => member.static)];
		pieces.push(...decorated.map((member) => memberDecorators.get(member)).filter(Boolean));
		if (decoratorTexts.length) pieces.push(`\n${in1}${name} = __decorate([${decoratorTexts.join(', ')}], ${name});`);
		const base = !superClass ? '' : superClass.type === 'SequenceExpression' ? `(${textOf(superClass)})` : textOf(superClass);
		pieces.push({ start: cls.end - 1, end: cls.end, text: `\n${in1}return ${name};\n${indent}}(${base}))${trailer}` });

		if (errors.length) {
			result.errors.push(...errors);
			return undefined;
		}
		// Everything moves to just after the `class` keyword, which carries the opening text; no moved range can contain it.
		plan.assemblies.push({ anchor: keywordStart + 'class'.length, pieces });
		return plan;
	}

	function apply(plan: Plan) {
		for (const edit of plan.edits) edit();
		for (const insert of plan.inserts) insert();
		const kept = plan.assemblies.flatMap((assembly) => assembly.pieces.filter((piece): piece is Range => typeof piece !== 'string')).sort((a, b) => a.start - b.start);
		let cursor = plan.span.start;
		for (const range of kept) {
			if (range.start > cursor) s.remove(cursor, range.start);
			cursor = Math.max(cursor, range.end);
		}
		if (cursor < plan.span.end) s.remove(cursor, plan.span.end);
		for (const { anchor, pieces } of plan.assemblies) {
			let pending = '';
			for (const piece of pieces) {
				if (typeof piece === 'string') {
					pending += piece;
					continue;
				}
				if (piece.text !== undefined) s.overwrite(piece.start, piece.end, pending + piece.text);
				else if (pending) s.prependRight(piece.start, pending);
				pending = '';
				if (piece.end !== anchor) s.move(piece.start, piece.end, anchor);
			}
			if (pending) s.appendRight(anchor, pending);
		}
	}

	// Inner classes first: an outer class moves its members, inner classes included, as a whole.
	plans.sort((a, b) => b.cls.start - a.cls.start);
	let changed = false;
	for (const { plan, finish } of plans) {
		const planned = plan();
		if (!planned) continue;
		apply(planned);
		finish?.();
		changed = true;
	}
	if (!changed) return result;

	// A tslib `__extends` import would shadow the runtime's global one, which registers native subclasses.
	for (const statement of program.body) {
		if (statement.type !== 'ImportDeclaration' || !/(^|[/\\])tslib([/\\]|$)/.test(statement.source.value)) continue;
		removeSpecifiers(statement, (local) => local === '__extends');
	}
	// The global marker's import, when it has one, goes once every use is lowered.
	let references = 0;
	walk(program, (node) => {
		if (node.type === 'Identifier' && node.name === 'NativeClass' && !consumed.has(node) && isValueReference(node)) references++;
	});
	if (!references) {
		for (const statement of program.body) {
			if (statement.type === 'ImportDeclaration' && statement.source.value !== 'ns:interop') removeSpecifiers(statement, (local) => local === 'NativeClass');
		}
	}

	function removeSpecifiers(statement: Node, drop: (local: string) => boolean) {
		const specifiers: Node[] = statement.specifiers;
		const named = specifiers.filter((specifier) => specifier.type === 'ImportSpecifier');
		const removed = named.filter((specifier) => drop(specifier.local.name));
		if (!removed.length) return;
		if (removed.length === specifiers.length) {
			s.remove(statement.start, statement.end);
			return;
		}
		const kept = named.filter((specifier) => !removed.includes(specifier));
		const open = code.lastIndexOf('{', named[0].start);
		const close = code.indexOf('}', named[named.length - 1].end);
		if (kept.length) s.overwrite(open, close + 1, `{ ${kept.map((specifier) => code.slice(specifier.start, specifier.end)).join(', ')} }`);
		else s.remove(code.lastIndexOf(',', open), close + 1);
	}

	result.code = s.toString();
	result.map = s.generateMap({ hires: true, source: fileName, includeContent: true });
	return result;
}

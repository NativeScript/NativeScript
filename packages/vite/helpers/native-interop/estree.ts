// Shared verbatim by @nativescript/webpack and @nativescript/vite; a vite spec compares the copies.

/**
 * An ESTree node, including the TypeScript extensions oxc emits. Offsets are UTF-16 string indices.
 */
export interface Node {
	type: string;
	start: number;
	end: number;
	parent?: Node;
	[key: string]: any;
}

/**
 * Parses a module, TypeScript or JavaScript (picked from the file name), to an ESTree `Program` with
 * oxc's TypeScript extensions; throws on syntax errors.
 */
export type Parse = (code: string, fileName: string) => Node;

/**
 * The oxc language for a module path; JavaScript is parsed with JSX, which also allows decorators.
 */
export function langOf(fileName: string): 'js' | 'jsx' | 'ts' | 'tsx' {
	const file = fileName.split('?')[0];
	if (/\.tsx$/.test(file)) return 'tsx';
	if (/\.[mc]?ts$/.test(file)) return 'ts';
	if (/\.[mc]?jsx?$/.test(file)) return 'jsx';
	return 'ts';
}

const SKIPPED_KEYS = new Set(['parent', 'type', 'start', 'end', 'range', 'loc']);
const TYPE_KEYS = new Set(['typeAnnotation', 'typeParameters', 'typeArguments', 'returnType', 'superTypeArguments', 'implements']);
// TypeScript nodes whose children can be values.
const VALUE_TS_NODES = new Set(['TSAsExpression', 'TSSatisfiesExpression', 'TSNonNullExpression', 'TSTypeAssertion', 'TSInstantiationExpression', 'TSParameterProperty', 'TSEnumDeclaration', 'TSEnumBody', 'TSEnumMember', 'TSModuleDeclaration', 'TSModuleBlock', 'TSExportAssignment', 'TSImportEqualsDeclaration', 'TSExternalModuleReference']);

export function isNode(value: unknown): value is Node {
	return !!value && typeof value === 'object' && typeof (value as Node).type === 'string';
}

/**
 * The direct child nodes of `node`, in source order.
 */
export function childNodes(node: Node): Node[] {
	const out: Node[] = [];
	for (const key in node) {
		if (SKIPPED_KEYS.has(key)) continue;
		const value = node[key];
		if (Array.isArray(value)) {
			for (const item of value) if (isNode(item)) out.push(item);
		} else if (isNode(value)) {
			out.push(value);
		}
	}
	return out.sort((a, b) => a.start - b.start);
}

/**
 * Sets `parent` on every node under `root`.
 */
export function linkParents(root: Node): Node {
	const visit = (node: Node) => {
		for (const child of childNodes(node)) {
			child.parent = node;
			visit(child);
		}
	};
	visit(root);
	return root;
}

/**
 * Visits `root` and its descendants depth-first; returning false from `enter` skips a node's children.
 */
export function walk(root: Node, enter: (node: Node) => boolean | void): void {
	const visit = (node: Node) => {
		if (enter(node) === false) return;
		for (const child of childNodes(node)) visit(child);
	};
	visit(root);
}

/**
 * The key under which `parent` holds `child`.
 */
export function keyOf(parent: Node, child: Node): string | undefined {
	for (const key in parent) {
		if (SKIPPED_KEYS.has(key)) continue;
		const value = parent[key];
		if (value === child || (Array.isArray(value) && value.includes(child))) return key;
	}
	return undefined;
}

export function isFunction(node: Node): boolean {
	return node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression' || node.type === 'TSDeclareFunction' || node.type === 'TSEmptyBodyFunctionExpression';
}

export function isClass(node: Node): boolean {
	return node.type === 'ClassDeclaration' || node.type === 'ClassExpression';
}

/**
 * The end of an identifier's name; oxc spans a binding identifier's type annotation too.
 */
export function nameEnd(node: Node): number {
	return node.type === 'Identifier' ? node.start + node.name.length : node.end;
}

/**
 * True when `node` sits in a type, which compiles away.
 */
export function isInType(node: Node): boolean {
	for (let child = node, parent = node.parent; parent; child = parent, parent = parent.parent) {
		if (TYPE_KEYS.has(keyOf(parent, child))) return true;
		if (parent.type.startsWith('TS') && !VALUE_TS_NODES.has(parent.type)) return true;
		if (parent.type === 'TSEnumMember' && parent.id === child) return true;
		if (parent.type === 'TSModuleDeclaration' && parent.id === child) return true;
		if (parent.type === 'TSImportEqualsDeclaration' && parent.id === child) return true;
	}
	return false;
}

/**
 * True when the identifier reads or writes a variable, as opposed to naming a property, label, declaration or type.
 */
export function isValueReference(node: Node): boolean {
	const parent = node.parent;
	if (!parent) return true;
	switch (parent.type) {
		case 'MemberExpression':
			return parent.object === node || parent.computed;
		case 'Property':
			if (parent.computed && parent.key === node) return true;
			return parent.value === node && parent.parent?.type !== 'ObjectPattern';
		case 'PropertyDefinition':
		case 'MethodDefinition':
		case 'AccessorProperty':
		case 'TSAbstractPropertyDefinition':
		case 'TSAbstractMethodDefinition':
		case 'TSAbstractAccessorProperty':
			return parent.key !== node || parent.computed;
		case 'VariableDeclarator':
			return parent.init === node;
		case 'AssignmentPattern':
			return parent.right === node;
		case 'FunctionDeclaration':
		case 'FunctionExpression':
		case 'ArrowFunctionExpression':
		case 'TSDeclareFunction':
		case 'TSEmptyBodyFunctionExpression':
			return parent.body === node;
		case 'ClassDeclaration':
		case 'ClassExpression':
			return parent.superClass === node;
		case 'LabeledStatement':
		case 'BreakStatement':
		case 'ContinueStatement':
		case 'MetaProperty':
		case 'ImportSpecifier':
		case 'ImportDefaultSpecifier':
		case 'ImportNamespaceSpecifier':
		case 'ExportSpecifier':
		case 'ExportAllDeclaration':
		case 'CatchClause':
		case 'RestElement':
		case 'ArrayPattern':
		case 'TSParameterProperty':
			return false;
	}
	return !isInType(node);
}

/**
 * Adds the names a binding pattern declares to `out`.
 */
export function bindingNames(pattern: Node | null | undefined, out: Set<string>): Set<string> {
	if (!pattern) return out;
	switch (pattern.type) {
		case 'Identifier':
			out.add(pattern.name);
			break;
		case 'ObjectPattern':
			for (const property of pattern.properties) bindingNames(property.type === 'RestElement' ? property.argument : property.value, out);
			break;
		case 'ArrayPattern':
			for (const element of pattern.elements) bindingNames(element, out);
			break;
		case 'AssignmentPattern':
			bindingNames(pattern.left, out);
			break;
		case 'RestElement':
			bindingNames(pattern.argument, out);
			break;
		case 'TSParameterProperty':
			bindingNames(pattern.parameter, out);
			break;
	}
	return out;
}

function collectVarNames(node: Node, out: Set<string>) {
	if (isFunction(node) || isClass(node)) return;
	if (node.type === 'VariableDeclaration' && node.kind === 'var') {
		for (const declaration of node.declarations) bindingNames(declaration.id, out);
	}
	for (const child of childNodes(node)) collectVarNames(child, out);
}

function lexicalNames(statements: readonly Node[], out: Set<string>) {
	for (let statement of statements) {
		if ((statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportDefaultDeclaration') && statement.declaration) statement = statement.declaration;
		if (statement.type === 'VariableDeclaration' && statement.kind !== 'var') {
			for (const declaration of statement.declarations) bindingNames(declaration.id, out);
		} else if ((statement.type === 'ClassDeclaration' || statement.type === 'FunctionDeclaration') && statement.id) {
			out.add(statement.id.name);
		}
	}
}

/**
 * The names `scope` declares for its own body, or undefined when the node opens no scope. The module scope is not
 * included.
 */
export function scopeNames(scope: Node): Set<string> | undefined {
	const out = new Set<string>();
	if (scope.type === 'FunctionDeclaration' || scope.type === 'FunctionExpression' || scope.type === 'ArrowFunctionExpression') {
		for (const parameter of scope.params) bindingNames(parameter, out);
		if (scope.type === 'FunctionExpression' && scope.id) out.add(scope.id.name);
		if (scope.body?.type === 'BlockStatement') {
			for (const statement of scope.body.body) collectVarNames(statement, out);
			lexicalNames(scope.body.body, out);
		}
		return out;
	}
	if (scope.type === 'ClassExpression' && scope.id) {
		out.add(scope.id.name);
		return out;
	}
	if (scope.type === 'BlockStatement' || scope.type === 'StaticBlock' || scope.type === 'TSModuleBlock') {
		lexicalNames(scope.body, out);
		if (scope.type === 'StaticBlock') for (const statement of scope.body) collectVarNames(statement, out);
		return out;
	}
	if (scope.type === 'SwitchStatement') {
		for (const clause of scope.cases) lexicalNames(clause.consequent, out);
		return out;
	}
	if (scope.type === 'ForStatement' || scope.type === 'ForInStatement' || scope.type === 'ForOfStatement') {
		const declarations = scope.type === 'ForStatement' ? scope.init : scope.left;
		if (declarations?.type === 'VariableDeclaration') for (const declaration of declarations.declarations) bindingNames(declaration.id, out);
		return out;
	}
	if (scope.type === 'CatchClause') {
		bindingNames(scope.param, out);
		return out;
	}
	return undefined;
}

/**
 * Returns a check for whether `name`, read at `node`, resolves to a declaration below the module scope.
 */
export function shadowChecker(): (node: Node, name: string) => boolean {
	const scopes = new Map<Node, Set<string> | undefined>();
	return (node, name) => {
		for (let current = node.parent; current && current.type !== 'Program'; current = current.parent) {
			if (!scopes.has(current)) scopes.set(current, scopeNames(current));
			if (scopes.get(current)?.has(name)) return true;
		}
		return false;
	};
}

/**
 * Formats `file:line:column` for the offset.
 */
export function locator(code: string, fileName: string): (offset: number) => string {
	let lineStarts: number[] | undefined;
	return (offset) => {
		if (!lineStarts) {
			lineStarts = [0];
			for (let i = 0; i < code.length; i++) if (code.charCodeAt(i) === 10) lineStarts.push(i + 1);
		}
		let low = 0;
		let high = lineStarts.length - 1;
		while (low < high) {
			const mid = (low + high + 1) >> 1;
			if (lineStarts[mid] <= offset) low = mid;
			else high = mid - 1;
		}
		return `${fileName}:${low + 1}:${offset - lineStarts[low] + 1}`;
	};
}

/**
 * The whitespace that starts the line holding `offset`.
 */
export function lineIndent(code: string, offset: number): string {
	const lineStart = code.lastIndexOf('\n', offset - 1) + 1;
	return /^[ \t]*/.exec(code.slice(lineStart))[0];
}

/**
 * The string a literal or template without substitutions holds.
 */
export function stringValue(node: Node | null | undefined): string | undefined {
	if (!node) return undefined;
	if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
	if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked;
	return undefined;
}

/**
 * Removes parentheses and TypeScript-only wrappers around an expression.
 */
export function unwrap(node: Node): Node {
	while (node && (node.type === 'ParenthesizedExpression' || node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression' || node.type === 'TSNonNullExpression' || node.type === 'TSTypeAssertion')) node = node.expression;
	return node;
}

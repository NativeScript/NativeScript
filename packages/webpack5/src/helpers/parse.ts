import type * as Oxc from 'oxc-parser';

import { langOf, type Node } from './native-interop/index.js';

let oxc: typeof Oxc | undefined;

/**
 * Parses a module to an ESTree program, the way Vite's `parseAst` does.
 * @param code Module source.
 * @param fileName Module path; its extension picks TypeScript, JavaScript and JSX.
 * @returns The program.
 */
export function parseModule(code: string, fileName: string): Node {
	// Loaded on first use: oxc-parser is an ES module, which `require` only loads on Node 20.19+ and 22.12+.
	oxc ??= require('oxc-parser');
	const { program, errors } = oxc.parseSync(fileName, code, {
		lang: langOf(fileName),
		sourceType: 'module',
		preserveParens: false,
	});
	if (errors.length) {
		throw new SyntaxError(`${fileName}: ${errors[0].message}`);
	}
	return program as unknown as Node;
}

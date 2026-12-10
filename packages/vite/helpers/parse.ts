import { parseAst } from 'vite';

import { langOf, type Node } from './native-interop/index.js';

/**
 * Parses a module to an ESTree program.
 * @param code Module source.
 * @param fileName Module path; its extension picks TypeScript, JavaScript and JSX.
 * @returns The program.
 */
export function parseModule(code: string, fileName: string): Node {
	return parseAst(code, { lang: langOf(fileName), sourceType: 'module' }, fileName) as unknown as Node;
}

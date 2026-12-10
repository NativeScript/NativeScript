import { describe, expect, it } from 'vitest';

import { evaluate, FIXTURES, reference } from '../../webpack5/__tests__/helpers/native-class-fixtures.js';
import { downlevelNativeClasses } from './native-interop/index.js';
import { parseModule } from './parse.js';

describe('downlevelNativeClasses on parseAst', () => {
	it.each(Object.entries(FIXTURES))('behaves like TypeScript ES5 emit for %s', (_, { fileName, source }) => {
		const result = downlevelNativeClasses(source, fileName, parseModule);
		expect(result.errors).toEqual([]);
		expect(result.code).toBeDefined();
		const expected = reference(source, fileName);
		expect(expected.length).toBeGreaterThan(0);
		expect(evaluate(result.code!, fileName)).toEqual(expected);
	});
});

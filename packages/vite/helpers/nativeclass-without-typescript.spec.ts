import { describe, expect, it, vi } from 'vitest';

vi.mock('./typescript.js', async (importOriginal) => {
	const actual = await importOriginal<typeof import('./typescript.js')>();
	return { ...actual, loadTypeScript: () => null };
});

import { transformNativeClasses } from './nativeclass-transformer-plugin.js';

const context = {
	warn(message: string) {
		throw new Error(`unexpected warning: ${message}`);
	},
	error(message: string): never {
		throw new Error(message);
	},
};

describe('NativeClass downlevel without typescript installed', () => {
	it('downlevels a decorated source', () => {
		const result = transformNativeClasses.call(context, `@NativeClass()\nexport class TimerTargetImpl extends NSObject {\n\ttick(): void {}\n}\n`, '/app/timer.ts');
		expect(result?.code).toContain('__extends(TimerTargetImpl, _super);');
	});

	it('downlevels a compiled plugin class', () => {
		const result = transformNativeClasses.call(context, `let Impl = class Impl extends NSObject {};\nImpl = __decorate([NativeClass()], Impl);\nexport { Impl };\n`, '/node_modules/plugin/index.js');
		expect(result?.code).toContain('let Impl = /** @class */ (function (_super) {');
		expect(result?.code).not.toContain('NativeClass');
	});
});

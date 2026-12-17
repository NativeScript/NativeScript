import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { resolveMainFieldPlatformVariant } from './resolve-main-field-platform.js';

// Characterization tests for the shared main-field platform-variant resolution
// used by both `enforce:'pre'` package resolvers. Builds a temp package dir per
// scenario and asserts which file the resolver picks.

let pkg: string;
function file(rel: string) {
	const abs = path.join(pkg, rel);
	mkdirSync(path.dirname(abs), { recursive: true });
	writeFileSync(abs, '// ' + rel);
	return abs;
}
const norm = (p: string) => p.replace(/\\/g, '/');

describe('resolveMainFieldPlatformVariant', () => {
	beforeAll(() => {
		pkg = mkdtempSync(path.join(tmpdir(), 'ns-mainfield-'));
	});
	afterAll(() => {
		rmSync(pkg, { recursive: true, force: true });
	});

	it("extensionless main: returns null, for Vite's resolver to try resolve.extensions", () => {
		const dir = path.join(pkg, 'p1');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'index.js'), '// generic');
		writeFileSync(path.join(dir, 'index.ios.js'), '// ios');
		expect(resolveMainFieldPlatformVariant(dir, 'index', 'ios')).toBeNull();
		expect(resolveMainFieldPlatformVariant(dir, './index', 'ios')).toBeNull();
	});

	it('main with extension that is missing: resolves <base>.<platform><ext>', () => {
		const dir = path.join(pkg, 'p4');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'entry.android.js'), '// android');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'android') || '')).toBe(norm(path.join(dir, 'entry.android.js')));
	});

	it('main with extension that is missing on Xbox: prefers <base>.xbox<ext>, then <base>.windows<ext>', () => {
		const dir = path.join(pkg, 'p-xbox');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'entry.windows.js'), '// windows');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'xbox') || '')).toBe(norm(path.join(dir, 'entry.windows.js')));
		writeFileSync(path.join(dir, 'entry.xbox.js'), '// xbox');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'xbox') || '')).toBe(norm(path.join(dir, 'entry.xbox.js')));
	});

	it('main with extension that is missing on visionOS: resolves .visionos, then .ios', () => {
		const dir = path.join(pkg, 'p7');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'entry.ios.js'), '// ios');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'visionos') || '')).toBe(norm(path.join(dir, 'entry.ios.js')));
		writeFileSync(path.join(dir, 'entry.visionos.js'), '// visionos');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'visionos') || '')).toBe(norm(path.join(dir, 'entry.visionos.js')));
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'ios') || '')).toBe(norm(path.join(dir, 'entry.ios.js')));
	});

	it('main with extension that is missing on tvOS: resolves .tvos, then .ios', () => {
		const dir = path.join(pkg, 'p8');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'entry.ios.js'), '// ios');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'tvos') || '')).toBe(norm(path.join(dir, 'entry.ios.js')));
		writeFileSync(path.join(dir, 'entry.tvos.js'), '// tvos');
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'tvos') || '')).toBe(norm(path.join(dir, 'entry.tvos.js')));
		expect(norm(resolveMainFieldPlatformVariant(dir, 'entry.js', 'ios') || '')).toBe(norm(path.join(dir, 'entry.ios.js')));
	});

	it('main with extension that exists: returns null (generic wins — current behavior)', () => {
		const dir = path.join(pkg, 'p5');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'index.js'), '// generic');
		writeFileSync(path.join(dir, 'index.ios.js'), '// ios sibling (currently shadowed)');
		expect(resolveMainFieldPlatformVariant(dir, 'index.js', 'ios')).toBeNull();
	});

	it('returns a normalizeModuleId-canonical (forward-slash) id', () => {
		const dir = path.join(pkg, 'p6');
		mkdirSync(dir, { recursive: true });
		writeFileSync(path.join(dir, 'index.ios.js'), '// ios');
		const out = resolveMainFieldPlatformVariant(dir, 'index.js', 'ios') || '';
		expect(out).not.toBe('');
		expect(out.includes('\\')).toBe(false);
	});

	it('empty/falsy main returns null', () => {
		expect(resolveMainFieldPlatformVariant(pkg, '', 'ios')).toBeNull();
		expect(resolveMainFieldPlatformVariant(pkg, undefined, 'ios')).toBeNull();
	});
});

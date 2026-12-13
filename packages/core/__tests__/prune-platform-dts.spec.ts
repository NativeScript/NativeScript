import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const SCRIPT_PATH = path.resolve(__dirname, '../../../tools/scripts/prune-core-platform-dts.mjs');
const tempDirs: string[] = [];

function makeTempDir() {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-core-prune-dts-'));
	tempDirs.push(dir);
	return dir;
}

function writeFiles(root: string, files: Record<string, string>) {
	for (const [rel, content] of Object.entries(files)) {
		const full = path.join(root, rel);
		fs.mkdirSync(path.dirname(full), { recursive: true });
		fs.writeFileSync(full, content);
	}
}

function runPrune(distDir: string) {
	execFileSync(process.execPath, [SCRIPT_PATH, distDir], { stdio: 'pipe' });
}

afterEach(() => {
	while (tempDirs.length > 0) {
		fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
	}
});

describe('prune-core-platform-dts', () => {
	it('removes generated platform .d.ts files that shadow unsuffixed public declarations while keeping JS and platform-only declarations', () => {
		const distDir = makeTempDir();
		writeFiles(distDir, {
			'ui/image/index.d.ts': 'export class Image {}\n',
			'ui/image/index.android.d.ts': 'export declare class Image { [key: symbol]: string }\n',
			'ui/image/index.ios.d.ts': 'export declare class Image { [key: symbol]: number }\n',
			'ui/image/index.visionos.d.ts': 'export declare class Image { [key: symbol]: boolean }\n',
			'ui/image/index.android.js': 'export class Image {}\n',
			'ui/image/index.ios.js': 'export class Image {}\n',
			'ui/frame/activity.android.d.ts': 'export declare function setActivityCallbacks(): void;\n',
			'ui/frame/transition-definitions.android.d.ts': 'export interface TransitionDefinition {}\n',
		});

		runPrune(distDir);

		expect(fs.existsSync(path.join(distDir, 'ui/image/index.d.ts'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/image/index.android.d.ts'))).toBe(false);
		expect(fs.existsSync(path.join(distDir, 'ui/image/index.ios.d.ts'))).toBe(false);
		expect(fs.existsSync(path.join(distDir, 'ui/image/index.visionos.d.ts'))).toBe(false);
		expect(fs.existsSync(path.join(distDir, 'ui/image/index.android.js'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/image/index.ios.js'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/frame/activity.android.d.ts'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/frame/transition-definitions.android.d.ts'))).toBe(true);
	});

	it('preserves shadowed platform .d.ts files explicitly imported by a kept declaration', () => {
		const distDir = makeTempDir();
		writeFiles(distDir, {
			'ui/frame/frame-helper-for-android.d.ts': "import type { ExpandedEntry } from './fragment.transitions.android';\nexport declare const entry: ExpandedEntry;\n",
			'ui/frame/fragment.transitions.d.ts': 'export function _clearEntry(): void;\n',
			'ui/frame/fragment.transitions.android.d.ts': "import type { Extra } from './extra.android';\nexport interface ExpandedEntry { extra?: Extra }\n",
			'ui/frame/extra.d.ts': 'export interface Extra {}\n',
			'ui/frame/extra.android.d.ts': 'export interface Extra { native: true }\n',
			'ui/frame/unused.d.ts': 'export const unused: true;\n',
			'ui/frame/unused.android.d.ts': 'export const unused: false;\n',
		});

		runPrune(distDir);

		expect(fs.existsSync(path.join(distDir, 'ui/frame/fragment.transitions.android.d.ts'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/frame/extra.android.d.ts'))).toBe(true);
		expect(fs.existsSync(path.join(distDir, 'ui/frame/unused.android.d.ts'))).toBe(false);
	});
});

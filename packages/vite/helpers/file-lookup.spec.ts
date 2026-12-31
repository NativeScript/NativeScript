import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { createFileLookup, isFile } from './file-lookup.js';

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-file-lookup-')));
const at = (file: string) => path.join(root, file);

fs.mkdirSync(at('dir/nested.js'), { recursive: true });
fs.writeFileSync(at('dir/view.ios.js'), '');
fs.symlinkSync(at('dir/view.ios.js'), at('dir/link.js'));
fs.symlinkSync(at('dir/nested.js'), at('dir/link-to-dir.js'));
fs.symlinkSync(at('dir/gone.js'), at('dir/broken.js'));

afterAll(() => fs.rmSync(root, { recursive: true, force: true }));
afterEach(() => vi.restoreAllMocks());

describe('createFileLookup', () => {
	it.each(['dir/view.ios.js', 'dir/View.iOS.js', 'dir/view.js', 'dir/nested.js', 'dir/link.js', 'dir/link-to-dir.js', 'dir/broken.js', 'dir/view.ios.js/index.js', 'missing/view.js'])('answers for %s as the file system does', (file) => {
		expect(createFileLookup()(at(file))).toBe(isFile(at(file)));
	});

	it('reads a directory once', () => {
		const readdir = vi.spyOn(fs, 'readdirSync');
		const stat = vi.spyOn(fs, 'statSync');
		const lookup = createFileLookup();
		expect(['view.visionos.js', 'view.ios.js', 'view.js', 'other.ts'].map((name) => lookup(at(`dir/${name}`)))).toEqual([false, true, false, false]);
		expect(readdir).toHaveBeenCalledTimes(1);
		expect(stat).not.toHaveBeenCalled();
	});
});

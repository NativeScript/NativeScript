import fs from 'fs';
import os from 'os';
import path from 'path';
import { restoreFrameworkLinks } from './framework-links.mjs';

describe('restoreFrameworkLinks', () => {
	let dir: string;
	let framework: string;

	const write = (file: string, text: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, text);
	};

	beforeEach(() => {
		dir = fs.mkdtempSync(path.join(os.tmpdir(), 'framework-links-'));
		framework = path.join(dir, 'Lib.xcframework/ios-arm64_x86_64-maccatalyst/Lib.framework');
		// As npm unpacks it: folders behind links are copies, files behind links are missing.
		for (const version of ['A', 'Current']) {
			write(path.join(framework, 'Versions', version, 'Lib'), 'binary');
			write(path.join(framework, 'Versions', version, 'Headers/Lib.h'), 'header');
		}
		write(path.join(framework, 'Versions/A/_CodeSignature/CodeResources'), '');
		write(path.join(framework, 'Headers/Lib.h'), 'header');
	});

	afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

	it('links the current version and everything in it', () => {
		restoreFrameworkLinks(dir);
		expect(fs.readlinkSync(path.join(framework, 'Versions/Current'))).toBe('A');
		expect(fs.readlinkSync(path.join(framework, 'Lib'))).toBe('Versions/Current/Lib');
		expect(fs.readlinkSync(path.join(framework, 'Headers'))).toBe('Versions/Current/Headers');
		expect(fs.readFileSync(path.join(framework, 'Lib'), 'utf8')).toBe('binary');
		expect(fs.existsSync(path.join(framework, '_CodeSignature'))).toBe(false);
	});

	it('leaves existing links alone', () => {
		restoreFrameworkLinks(dir);
		const before = fs.lstatSync(path.join(framework, 'Lib')).ino;
		restoreFrameworkLinks(dir);
		expect(fs.lstatSync(path.join(framework, 'Lib')).ino).toBe(before);
	});

	it('does not touch other slices', () => {
		const device = path.join(dir, 'Lib.xcframework/ios-arm64/Lib.framework');
		write(path.join(device, 'Lib'), 'binary');
		restoreFrameworkLinks(dir);
		expect(fs.readdirSync(device)).toEqual(['Lib']);
	});

	it('ignores a missing folder', () => {
		expect(() => restoreFrameworkLinks(path.join(dir, 'none'))).not.toThrow();
	});
});

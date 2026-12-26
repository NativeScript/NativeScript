import fs from 'fs';
import path from 'path';

/**
 * npm leaves symbolic links out of packages, but Mac Catalyst frameworks can't be linked or signed without them.
 * Puts them back in every Catalyst slice under `iosDir`; links that are already there are left alone.
 */
export function restoreFrameworkLinks(iosDir) {
	for (const xcframework of childrenEndingWith(iosDir, '.xcframework')) {
		for (const slice of childrenEndingWith(xcframework, '-maccatalyst')) {
			for (const framework of childrenEndingWith(slice, '.framework')) {
				const versions = path.join(framework, 'Versions');
				if (!fs.existsSync(path.join(versions, 'A'))) continue;

				link('A', path.join(versions, 'Current'));
				for (const name of fs.readdirSync(path.join(versions, 'A'))) {
					if (name !== '_CodeSignature') link(`Versions/Current/${name}`, path.join(framework, name));
				}
			}
		}
	}
}

function childrenEndingWith(dir, suffix) {
	if (!fs.existsSync(dir)) return [];
	return fs
		.readdirSync(dir)
		.filter((name) => name.endsWith(suffix))
		.map((name) => path.join(dir, name));
}

function link(target, file) {
	if (fs.lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink()) return;
	fs.rmSync(file, { recursive: true, force: true });
	fs.symlinkSync(target, file);
}

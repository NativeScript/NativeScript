import fs from 'fs';
import path from 'path';

export type FileLookup = (file: string) => boolean;

export function isFile(file: string): boolean {
	try {
		return fs.statSync(file).isFile();
	} catch {
		return false;
	}
}

// How a case-insensitive file system compares names.
const foldName = (name: string) => name.normalize().toLowerCase();

/**
 * Like `isFile`, but reads each directory once and answers from its listing.
 * It does not see files added to a directory it already read, so use one only
 * for a single build.
 */
export function createFileLookup(): FileLookup {
	const listings = new Map<string, { files: Set<string>; folded: Set<string> }>();

	const list = (dir: string) => {
		let listing = listings.get(dir);
		if (!listing) {
			listing = { files: new Set(), folded: new Set() };
			listings.set(dir, listing);
			try {
				for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
					if (entry.isFile()) listing.files.add(entry.name);
					listing.folded.add(foldName(entry.name));
				}
			} catch {
				// Not a directory: nothing is in it.
			}
		}
		return listing;
	};

	return (file) => {
		const { files, folded } = list(path.dirname(file));
		const name = path.basename(file);
		// A symlink, or another spelling of a listed name, is for the file system to decide.
		return files.has(name) || (folded.has(foldName(name)) && isFile(file));
	};
}

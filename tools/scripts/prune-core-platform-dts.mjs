import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PLATFORM_DTS_RE = /\.(?:android|ios|visionos|native)\.d\.ts$/;
const RELATIVE_SPECIFIER_RE = /(?:from\s+|import\s*\(\s*|\/\/\/\s*<reference\s+path=)['"](\.[^'"]+)['"]/g;

function collectDtsFiles(dir, result = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			collectDtsFiles(fullPath, result);
		} else if (entry.name.endsWith('.d.ts')) {
			result.push(fullPath);
		}
	}
	return result;
}

function resolveReferencedDts(containingFile, specifier, knownFiles) {
	const cleaned = specifier.replace(/\.(?:d\.ts|[cm]?js)$/, '');
	const base = path.resolve(path.dirname(containingFile), cleaned);
	for (const candidate of [`${base}.d.ts`, path.join(base, 'index.d.ts')]) {
		if (knownFiles.has(candidate)) {
			return candidate;
		}
	}
	return undefined;
}

/**
 * Prunes generated platform `.d.ts` files shadowed by unsuffixed public declarations.
 * @param distDir Built `@nativescript/core` output directory.
 * @returns Lists of removed and explicitly referenced platform declaration paths.
 */
export function pruneCorePlatformDeclarations(distDir) {
	const root = path.resolve(distDir);
	const allDts = new Set(collectDtsFiles(root));

	const shadowedCandidates = new Set();
	for (const file of allDts) {
		if (!PLATFORM_DTS_RE.test(file)) {
			continue;
		}
		const sibling = file.replace(PLATFORM_DTS_RE, '.d.ts');
		if (allDts.has(sibling)) {
			shadowedCandidates.add(file);
		}
	}

	// Preserve shadowed platform declarations explicitly imported by kept declarations.
	const kept = new Set();
	const queue = [...allDts].filter((file) => !shadowedCandidates.has(file));

	while (queue.length > 0) {
		const current = queue.pop();
		const content = fs.readFileSync(current, 'utf8');
		RELATIVE_SPECIFIER_RE.lastIndex = 0;
		let match;
		while ((match = RELATIVE_SPECIFIER_RE.exec(content)) !== null) {
			const target = resolveReferencedDts(current, match[1], allDts);
			if (target && shadowedCandidates.has(target) && !kept.has(target)) {
				kept.add(target);
				queue.push(target);
			}
		}
	}

	const toRelative = (file) => path.relative(root, file).replace(/\\/g, '/');
	const removed = [];
	for (const file of shadowedCandidates) {
		if (kept.has(file)) {
			continue;
		}
		fs.unlinkSync(file);
		removed.push(toRelative(file));
	}

	removed.sort();
	const keptList = [...kept].map(toRelative).sort();
	return { removed, kept: keptList };
}

const isEntryPoint = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
	const targetDir = process.argv[2] ?? 'dist/packages/core';
	pruneCorePlatformDeclarations(targetDir);
}

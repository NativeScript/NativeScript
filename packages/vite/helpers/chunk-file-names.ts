export function chunkFileNames(chunk: { name?: string }): string {
	// Place worker files at root level, not in assets/
	if (chunk.name && chunk.name.includes('worker')) {
		return '[name]-[hash].js';
	}
	return '[name]-[hash].mjs';
}

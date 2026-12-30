/**
 * Utility to get the folders Node searches for this package's own dependencies,
 * nearest first. They can be spread over several of these folders, depending on
 * the package manager and on what it hoisted.
 */
export function getOwnModulePaths(): string[] {
	return module.paths;
}

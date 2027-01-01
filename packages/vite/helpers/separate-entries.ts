import type { Rolldown } from 'vite';

/** Whether the output options put the whole build in one file, which leaves no room for another entry. */
export const turnsCodeSplittingOff = (output: Record<string, any>): boolean => output.codeSplitting === false || !!output.inlineDynamicImports;

/** Merging moves shared code into an entry, which the other entries then load. */
export function keepSharedCodeOutOfEntries(options: Rolldown.InputOptions): Rolldown.InputOptions | null {
	const { chunkOptimization } = options.experimental ?? {};
	if (chunkOptimization === false) return null;
	return { ...options, experimental: { ...options.experimental, chunkOptimization: { ...(typeof chunkOptimization === 'object' ? chunkOptimization : {}), mergeCommonChunks: false } } };
}

/** Shared chunks would otherwise run before the app's polyfills. */
export const runEachEntryInImportOrder = (options: Rolldown.OutputOptions): Rolldown.OutputOptions => ({ ...options, strictExecutionOrder: true });

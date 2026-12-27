import type { ConfigEnv, Plugin, UserConfig } from 'vite';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import type * as TS from 'typescript';
import { getCliFlags, resolvePlatform } from './cli-flags.js';
import { getProjectRootPath, getProjectTSConfigPath } from './project.js';
import type { Platform } from './platform-types.js';
import { loadTypeScript, type TypeScript } from './typescript.js';

const require = createRequire(import.meta.url);

export type PlatformType = Platform;
export type TypeCheckFlavor = 'typescript' | 'javascript';

/** A command line checker that takes `tsc`'s arguments and prints its diagnostics, such as `vue-tsc`. */
export interface TscTypeChecker {
	/** The package that provides it, as reported when it is not installed. */
	name: string;
	/** Absolute path of its Node script, or undefined when it is not installed. */
	resolveBin(): string | undefined;
}

export type TypeCheckMode = 'off' | 'warn' | 'error';

export type TypeCheckSetting =
	| boolean
	| TypeCheckMode
	| {
			enabled?: boolean;
			failOnError?: boolean;
			logDiagnostics?: boolean;
			mode?: TypeCheckMode;
	  };

export interface TypeCheckControlOptions {
	typeCheck?: TypeCheckSetting;
}

type ResolvedTypeCheckOptions = {
	platform?: PlatformType;
	verbose?: boolean;
	enabled: boolean;
	failOnError?: boolean;
	logDiagnostics: boolean;
};

function getPlatformModuleSuffixes(platform: PlatformType | undefined): string[] {
	if (platform === 'android') {
		return ['.android', '.native', ''];
	}

	if (platform === 'ios') {
		return ['.ios', '.native', ''];
	}

	if (platform === 'visionos') {
		return ['.visionos', '.ios', '.native', ''];
	}

	if (platform === 'tvos') {
		return ['.tvos', '.ios', '.native', ''];
	}

	return ['.native', ''];
}

const PLATFORM_QUALIFIERS = new Set(['.android', '.ios', '.visionos', '.tvos']);

// The build target owns the platform qualifiers; a project chain can only add tiers after them.
function getModuleSuffixes(platform: PlatformType | undefined, projectSuffixes?: readonly string[]): string[] {
	const platformSuffixes = getPlatformModuleSuffixes(platform).filter((suffix) => suffix !== '');
	const extra = (projectSuffixes ?? []).filter((suffix) => suffix !== '' && !PLATFORM_QUALIFIERS.has(suffix) && !platformSuffixes.includes(suffix));
	return [...new Set([...platformSuffixes, ...extra]), ''];
}

function getFormatHost(ts: TypeScript): TS.FormatDiagnosticsHost {
	return {
		getCanonicalFileName: (fileName) => fileName,
		getCurrentDirectory: () => process.cwd(),
		getNewLine: () => ts.sys.newLine,
	};
}

function getTsrxTscBinPath(): string | undefined {
	try {
		const projectRequire = createRequire(path.join(getProjectRootPath(), 'package.json'));
		const pkgPath = projectRequire.resolve('@tsrx/typescript-plugin/package.json');
		const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as { bin?: string | Record<string, string> };
		const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.['tsrx-tsc'];
		return bin ? path.resolve(path.dirname(pkgPath), bin) : undefined;
	} catch {
		return undefined;
	}
}

function isTsrxFile(fileName: string): boolean {
	return fileName.toLowerCase().endsWith('.tsrx');
}

function hasTsrxImports(ts: TypeScript, fileNames: readonly string[]): boolean {
	return fileNames.some((fileName) => {
		if (isTsrxFile(fileName)) {
			return true;
		}

		const source = ts.sys.readFile(fileName);
		return source ? ts.preProcessFile(source).importedFiles.some((file) => isTsrxFile(file.fileName)) : false;
	});
}

function hasUnresolvedTsrxImport(ts: TypeScript, diagnostics: readonly TS.Diagnostic[]): boolean {
	return diagnostics.some((diagnostic) => diagnostic.code === 2307 && /\.tsrx['"]/.test(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')));
}

function getTsrxPlatform(platform: PlatformType | undefined): 'ios' | 'android' | undefined {
	switch (platform) {
		case 'android':
			return 'android';
		case 'ios':
		case 'visionos':
		case 'tvos':
			return 'ios';
		default:
			return undefined;
	}
}

function createTsrxCheckConfig(tsConfigPath: string, parsedConfig: TS.ParsedCommandLine, rootNames: readonly string[], platform: PlatformType | undefined): object {
	const references = parsedConfig.projectReferences?.map(({ path: referencePath, prepend, circular }) => ({ path: referencePath, prepend, circular }));
	const tsrxPlatform = getTsrxPlatform(platform);

	return {
		extends: path.resolve(tsConfigPath),
		files: rootNames,
		include: [],
		...(references?.length ? { references } : {}),
		// The nearest tsconfig layer wins over the project's tsrx.platform.
		...(tsrxPlatform ? { tsrx: { platform: tsrxPlatform } } : {}),
		compilerOptions: {
			noEmit: true,
			incremental: false,
			moduleSuffixes: parsedConfig.options.moduleSuffixes,
		},
	};
}

function runTsrxTypeCheck(binPath: string, opts: { platform?: PlatformType; verbose?: boolean; logDiagnostics?: boolean }, tsConfigPath: string, parsedConfig: TS.ParsedCommandLine, rootNames: readonly string[], failure: TypeCheckFailure): void {
	// TypeScript resolves typeRoots and `types` entries from the config's directory.
	const scratchRoot = path.join(getProjectRootPath(), 'node_modules', '.ns-vite');
	fs.mkdirSync(scratchRoot, { recursive: true });
	const tempDir = fs.mkdtempSync(path.join(scratchRoot, 'tsrx-check-'));
	try {
		const configPath = path.join(tempDir, 'tsconfig.json');
		fs.writeFileSync(configPath, JSON.stringify(createTsrxCheckConfig(tsConfigPath, parsedConfig, rootNames, opts.platform)));
		runTscBinary('tsrx-tsc', [binPath, '--pretty', '-p', configPath], opts, failure);
	} finally {
		fs.rmSync(tempDir, { recursive: true, force: true });
	}
}

function runTscBinary(tool: string, args: string[], opts: { verbose?: boolean; logDiagnostics?: boolean }, failure: TypeCheckFailure): void {
	const result = spawnSync(process.execPath, args, {
		cwd: process.cwd(),
		env: { ...process.env, FORCE_COLOR: '1' },
		encoding: 'utf8',
	});

	if (result.error) {
		throw result.error;
	}

	if (result.status === 0) {
		if (opts.verbose) {
			console.log(`[ns-vite] ${tool} check passed.`);
		}
		return;
	}

	const output = `${result.stdout || ''}${result.stderr || ''}`.trim();
	if (output && opts.logDiagnostics !== false) {
		(failure.failOnError ? console.error : console.warn)(output);
	}

	if (!failure.failOnError) {
		console.warn(`[ns-vite] ${tool} reported type errors; continuing build because ${failure.continueReason}.`);
		return;
	}

	throw new Error(`[ns-vite] ${tool} reported type errors.`);
}

function coerceBoolean(value: unknown): boolean | undefined {
	if (typeof value === 'boolean') {
		return value;
	}

	if (typeof value === 'string') {
		switch (value.trim().toLowerCase()) {
			case '1':
			case 'true':
			case 'yes':
			case 'on':
				return true;
			case '0':
			case 'false':
			case 'no':
			case 'off':
				return false;
		}
	}

	return undefined;
}

function coerceTypeCheckMode(value: unknown): TypeCheckMode | undefined {
	if (typeof value !== 'string') {
		return undefined;
	}

	switch (value.trim().toLowerCase()) {
		case 'off':
		case 'false':
		case 'disabled':
			return 'off';
		case 'warn':
		case 'warning':
		case 'log':
			return 'warn';
		case 'error':
		case 'strict':
		case 'true':
			return 'error';
		default:
			return undefined;
	}
}

function applyTypeCheckMode(base: ResolvedTypeCheckOptions, mode: TypeCheckMode): ResolvedTypeCheckOptions {
	switch (mode) {
		case 'off':
			return { ...base, enabled: false, failOnError: false };
		case 'warn':
			return { ...base, enabled: true, failOnError: false, logDiagnostics: true };
		case 'error':
		default:
			return { ...base, enabled: true, failOnError: true, logDiagnostics: true };
	}
}

type TypeCheckFailure = { failOnError: boolean; continueReason: string };

function resolveTypeCheckFailure(opts: { failOnError?: boolean }, parsedConfig: TS.ParsedCommandLine): TypeCheckFailure {
	const continueReason = 'tsconfig does not require failing on type errors';
	if (typeof opts.failOnError === 'boolean') {
		return { failOnError: opts.failOnError, continueReason };
	}

	return { failOnError: parsedConfig.options.noEmitOnError === true, continueReason };
}

// Under HMR the only build is the dev server's in-process Android `Application` chunk.
function appliesToBuild(_config: UserConfig, env: ConfigEnv): boolean {
	return env.command === 'build' && !(env.mode === 'development' && !!getCliFlags().hmr);
}

function normalizeTypeCheckSetting(base: ResolvedTypeCheckOptions, setting?: TypeCheckSetting): ResolvedTypeCheckOptions {
	if (typeof setting === 'undefined') {
		return base;
	}

	if (typeof setting === 'boolean') {
		return applyTypeCheckMode(base, setting ? 'error' : 'off');
	}

	if (typeof setting === 'string') {
		const mode = coerceTypeCheckMode(setting);
		return mode ? applyTypeCheckMode(base, mode) : base;
	}

	let next = { ...base };
	if (setting.mode) {
		next = applyTypeCheckMode(next, setting.mode);
	}

	if (typeof setting.enabled === 'boolean') {
		next.enabled = setting.enabled;
	}

	if (typeof setting.failOnError === 'boolean') {
		next.failOnError = setting.failOnError;
	}

	if (typeof setting.logDiagnostics === 'boolean') {
		next.logDiagnostics = setting.logDiagnostics;
	}

	if (!next.enabled) {
		next.failOnError = false;
	}

	return next;
}

// An absent or unrecognized value comes back undefined, so it never overrides anything.
function readTypeCheckOverrides(flags: Record<string, string | boolean> = getCliFlags()): { cliMode?: TypeCheckMode; envMode?: TypeCheckMode } {
	return {
		cliMode: coerceTypeCheckMode(flags.typecheck ?? flags['type-check'] ?? flags.typeCheck),
		envMode: coerceTypeCheckMode(process.env.NS_VITE_TYPECHECK),
	};
}

function getTypeCheckOptions(setting?: TypeCheckSetting): ResolvedTypeCheckOptions {
	const flags = getCliFlags();
	const platform: PlatformType | undefined = resolvePlatform(flags);
	const verbose = process.env.DEBUG === '1' || process.env.DEBUG === 'true';
	const { cliMode, envMode } = readTypeCheckOverrides(flags);

	let resolved: ResolvedTypeCheckOptions = {
		platform,
		verbose,
		enabled: true,
		logDiagnostics: true,
	};

	resolved = normalizeTypeCheckSetting(resolved, setting);
	if (envMode) {
		resolved = applyTypeCheckMode(resolved, envMode);
	}
	if (cliMode) {
		resolved = applyTypeCheckMode(resolved, cliMode);
	}

	const envLogDiagnostics = coerceBoolean(process.env.NS_VITE_TYPECHECK_LOG);
	if (typeof envLogDiagnostics === 'boolean') {
		resolved.logDiagnostics = envLogDiagnostics;
	}

	return resolved;
}

function typeCheckModeOfSetting(setting: TypeCheckSetting | undefined): TypeCheckMode | undefined {
	if (typeof setting === 'undefined') {
		return undefined;
	}
	const resolved = normalizeTypeCheckSetting({ enabled: true, failOnError: true, logDiagnostics: true }, setting);
	if (!resolved.enabled) {
		return 'off';
	}
	return resolved.failOnError === false ? 'warn' : 'error';
}

/**
 * Resolves the type-check switch for a framework flavor's own checker, with
 * the vocabulary and precedence @nativescript/vite's checks use.
 *
 * Precedence: the CLI flag (`--env.typecheck`, `--env.type-check` or
 * `--env.typeCheck`), then `NS_VITE_TYPECHECK`, then `option`, then `'error'`.
 * A flag or env value is read case-insensitively: `off`/`false`/`disabled`
 * mean `'off'`, `warn`/`warning`/`log` mean `'warn'`, `error`/`strict`/`true`
 * mean `'error'`. Any other value, a bare `--env.typecheck` included, is ignored
 * and the next source decides.
 *
 * `option` takes the `typeCheck` config option: `true`/`false`, a mode string
 * as above, or the object form, whose `enabled: false` means `'off'` and
 * `failOnError: false` means `'warn'`.
 *
 * The `'error'` default differs from `getTypeCheckPlugins`, whose check fails by
 * default only when the tsconfig sets `noEmitOnError`.
 *
 * @returns `'error'` checks and fails the build on a type error, `'warn'` checks
 * and reports without failing, `'off'` skips the check.
 */
export function resolveTypeCheckMode(option?: TypeCheckSetting): TypeCheckMode {
	const { cliMode, envMode } = readTypeCheckOverrides();
	return cliMode ?? envMode ?? typeCheckModeOfSetting(option) ?? 'error';
}

function collectDiagnostics(ts: TypeScript, program: TS.Program | TS.BuilderProgram, parsedConfig: TS.ParsedCommandLine): readonly TS.Diagnostic[] {
	return ts.sortAndDeduplicateDiagnostics([...parsedConfig.errors, ...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics(), ...program.getSyntacticDiagnostics(), ...program.getSemanticDiagnostics()]);
}

interface CachedSourceFile {
	mtime: number | undefined;
	impliedNodeFormat: TS.ResolutionMode;
	sourceFile: TS.SourceFile;
}

/** Parsed sources and semantic results kept by one plugin instance across `vite build --watch` rebuilds. */
interface TypeCheckCache {
	optionsKey?: string;
	sourceFiles: Map<string, CachedSourceFile>;
	builder?: TS.SemanticDiagnosticsBuilderProgram;
}

function createTypeCheckCache(): TypeCheckCache {
	return { sourceFiles: new Map() };
}

/**
 * A fresh host per check so its fileExists/readFile memoization never hides an
 * added or deleted file; only parsed SourceFiles carry over, keyed on mtime.
 * The incremental host stamps each SourceFile with a content hash, which the
 * builder compares to decide which files to re-check.
 */
function createCachingCompilerHost(ts: TypeScript, options: TS.CompilerOptions, cache: TypeCheckCache): TS.CompilerHost {
	const host = ts.createIncrementalCompilerHost(options);
	const getSourceFile = host.getSourceFile;
	host.getSourceFile = (fileName, languageVersionOrOptions, onError, shouldCreateNewSourceFile) => {
		const mtime = ts.sys.getModifiedTime?.(fileName)?.getTime();
		const impliedNodeFormat = typeof languageVersionOrOptions === 'object' ? languageVersionOrOptions.impliedNodeFormat : undefined;
		const cached = cache.sourceFiles.get(fileName);
		if (cached && !shouldCreateNewSourceFile && cached.mtime === mtime && cached.impliedNodeFormat === impliedNodeFormat) {
			return cached.sourceFile;
		}
		const sourceFile = getSourceFile.call(host, fileName, languageVersionOrOptions, onError, shouldCreateNewSourceFile);
		if (sourceFile) {
			cache.sourceFiles.set(fileName, { mtime, impliedNodeFormat, sourceFile });
		} else {
			cache.sourceFiles.delete(fileName);
		}
		return sourceFile;
	};
	return host;
}

function createTypeCheckProgram(ts: TypeScript, parsedConfig: TS.ParsedCommandLine, rootNames: readonly string[], cache: TypeCheckCache): TS.SemanticDiagnosticsBuilderProgram {
	// Parsing depends on the compiler options (target, module detection), so cached SourceFiles only outlive a check under identical options.
	const optionsKey = JSON.stringify(parsedConfig.options);
	if (cache.optionsKey !== optionsKey) {
		cache.optionsKey = optionsKey;
		cache.sourceFiles.clear();
		cache.builder = undefined;
	}
	const host = createCachingCompilerHost(ts, parsedConfig.options, cache);
	cache.builder = ts.createSemanticDiagnosticsBuilderProgram(rootNames, parsedConfig.options, host, cache.builder, undefined, parsedConfig.projectReferences);
	return cache.builder;
}

function isProjectDiagnostic(diagnostic: TS.Diagnostic, projectRoot: string): boolean {
	if (!diagnostic.file) {
		return true;
	}

	const filePath = path.resolve(diagnostic.file.fileName);
	const relativePath = path.relative(projectRoot, filePath);
	return relativePath === '' || (!relativePath.startsWith('..') && !path.isAbsolute(relativePath));
}

function isPlatformRelevantDiagnostic(diagnostic: TS.Diagnostic, platform: PlatformType | undefined): boolean {
	if (!diagnostic.file) {
		return true;
	}

	return !shouldSkipFileForPlatform(diagnostic.file.fileName, platform);
}

function warnTypeCheckSkipped(packageName = 'typescript'): void {
	console.warn(`[ns-vite] Skipping type check: the '${packageName}' package is not installed.`);
}

function getParsedConfig(ts: TypeScript, tsConfigPath: string, platform: PlatformType | undefined): TS.ParsedCommandLine {
	const parsedConfig = ts.getParsedCommandLineOfConfigFile(
		tsConfigPath,
		{
			noEmit: true,
			incremental: false,
		},
		{
			...ts.sys,
			onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
				throw new Error(ts.formatDiagnosticsWithColorAndContext([diagnostic], getFormatHost(ts)));
			},
		},
	);

	if (!parsedConfig) {
		throw new Error('[ns-vite] Failed to read TypeScript configuration.');
	}

	parsedConfig.options.moduleSuffixes = getModuleSuffixes(platform, parsedConfig.options.moduleSuffixes);

	return parsedConfig;
}

function shouldSkipFileForPlatform(fileName: string, platform: PlatformType | undefined): boolean {
	const normalized = fileName.replace(/\\/g, '/');
	const isAndroidTagged = /\.android\./.test(normalized);
	const isIosTagged = /\.(ios|visionos|tvos)\./.test(normalized);

	if (platform === 'android') {
		return isIosTagged;
	}

	if (platform === 'ios') {
		return isAndroidTagged || /\.(visionos|tvos)\./.test(normalized);
	}

	if (platform === 'visionos') {
		return isAndroidTagged || /\.tvos\./.test(normalized);
	}

	if (platform === 'tvos') {
		return isAndroidTagged || /\.visionos\./.test(normalized);
	}

	return false;
}

// A check that fails in buildStart fails the build before any module loads,
// leaving `build --watch` nothing to watch; registering the checked files lets
// the fix trigger the next build.
function watchCheckedFiles(ctx: { addWatchFile(id: string): void; meta?: { watchMode?: boolean } } | undefined, tsConfigPath: string, fileNames: readonly string[]): void {
	if (!ctx?.meta?.watchMode) return;
	for (const file of [tsConfigPath, ...fileNames]) ctx.addWatchFile(file);
}

export function typescriptCheckPlugin(opts: { platform?: PlatformType; verbose?: boolean; failOnError?: boolean; logDiagnostics?: boolean }): Plugin {
	const cache = createTypeCheckCache();
	return {
		name: 'ns-typescript-check',
		apply: appliesToBuild,
		async buildStart() {
			const tsConfigPath = getProjectTSConfigPath();
			if (!tsConfigPath) {
				return;
			}
			const ts = loadTypeScript();
			if (!ts) {
				warnTypeCheckSkipped();
				return;
			}

			const projectRoot = path.resolve(process.cwd());
			const parsedConfig = getParsedConfig(ts, tsConfigPath, opts.platform);
			const failure = resolveTypeCheckFailure(opts, parsedConfig);
			const rootNames = parsedConfig.fileNames.filter((fileName) => !shouldSkipFileForPlatform(fileName, opts.platform));
			watchCheckedFiles(this, tsConfigPath, rootNames);
			const tsrxTscBinPath = getTsrxTscBinPath();
			if (tsrxTscBinPath && hasTsrxImports(ts, rootNames)) {
				runTsrxTypeCheck(tsrxTscBinPath, opts, tsConfigPath, parsedConfig, rootNames, failure);
				return;
			}

			const program = createTypeCheckProgram(ts, parsedConfig, rootNames, cache);
			const diagnostics = collectDiagnostics(ts, program, parsedConfig).filter((diagnostic) => isProjectDiagnostic(diagnostic, projectRoot) && isPlatformRelevantDiagnostic(diagnostic, opts.platform));

			if (!diagnostics.length) {
				if (opts.verbose) {
					console.log(`[ns-vite] TypeScript check passed (${rootNames.length} files).`);
				}
				return;
			}

			if (opts.logDiagnostics !== false) {
				if (hasUnresolvedTsrxImport(ts, diagnostics)) {
					console.warn('[ns-vite] Unresolved .tsrx imports: install @tsrx/typescript-plugin so the type check can run through tsrx-tsc.');
				}
				const output = ts.formatDiagnosticsWithColorAndContext(diagnostics, getFormatHost(ts));
				(failure.failOnError ? console.error : console.warn)(output);
			}
			const errorCount = diagnostics.length;
			if (!failure.failOnError) {
				console.warn(`[ns-vite] TypeScript found ${errorCount} error${errorCount === 1 ? '' : 's'}; continuing build because ${failure.continueReason}.`);
				return;
			}

			throw new Error(`[ns-vite] TypeScript found ${errorCount} error${errorCount === 1 ? '' : 's'}.`);
		},
	};
}

function tscTypeCheckPlugin(checker: TscTypeChecker, opts: { platform?: PlatformType; verbose?: boolean; failOnError?: boolean; logDiagnostics?: boolean }): Plugin {
	return {
		name: `ns-${checker.name}-check`,
		apply: appliesToBuild,
		buildStart() {
			const tsConfigPath = getProjectTSConfigPath();
			if (!tsConfigPath) {
				return;
			}
			const ts = loadTypeScript();
			if (!ts) {
				warnTypeCheckSkipped();
				return;
			}

			const parsedConfig = getParsedConfig(ts, tsConfigPath, opts.platform);
			const failure = resolveTypeCheckFailure(opts, parsedConfig);
			watchCheckedFiles(this, tsConfigPath, parsedConfig.fileNames);

			const binPath = checker.resolveBin();
			if (!binPath) {
				warnTypeCheckSkipped(checker.name);
				return;
			}
			const moduleSuffixes = getModuleSuffixes(opts.platform, parsedConfig.options.moduleSuffixes).join(',');
			runTscBinary(checker.name, [binPath, '--noEmit', '--pretty', '-p', tsConfigPath, '--moduleSuffixes', moduleSuffixes], opts, failure);
		},
	};
}

export function getTypeCheckPlugins(flavor: TypeCheckFlavor, setting?: TypeCheckSetting): Plugin[] {
	const options = getTypeCheckOptions(setting);
	if (!options.enabled) {
		return [];
	}

	switch (flavor) {
		case 'typescript':
			return [typescriptCheckPlugin(options)];
		case 'javascript':
		default:
			return [];
	}
}

/**
 * The build-time type check of a flavor whose sources only a `tsc` wrapper
 * can check (Vue: `vue-tsc`), with the switches, module suffixes and failure
 * rules of {@link getTypeCheckPlugins}.
 */
export function getTscTypeCheckPlugins(checker: TscTypeChecker, setting?: TypeCheckSetting): Plugin[] {
	const options = getTypeCheckOptions(setting);
	return options.enabled ? [tscTypeCheckPlugin(checker, options)] : [];
}

// Type-checks the platform typings typings-gen-android.sh writes:
//
//   node check-android.mjs <types-android src/lib>
//
// Every set (android/android-platform-<name>.d.ts) must check without errors, declarations
// included, together with the usage files: the global spelling always, and the ns:native imports
// for a set written as modules (one with an android-platform-<name>.globals.d.ts).
// legacy-declarations.d.ts stands in for the package's hand-kept android-declarations.d.ts,
// which is not checked.
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), 'android');
const android = path.join(path.resolve(process.argv[2] ?? ''), 'android');

const sets = fs
	.readdirSync(android)
	.map((file) => /^android-platform-(.+?)\.d\.ts$/.exec(file)?.[1])
	.filter((name) => name && !name.endsWith('.globals'));
if (sets.length === 0) {
	console.log(`no platform typings in ${android}`);
	process.exit(1);
}

let failed = false;
for (const name of sets) {
	const platform = path.join(android, `android-platform-${name}.d.ts`);
	const globals = path.join(android, `android-platform-${name}.globals.d.ts`);
	const modules = fs.existsSync(globals);
	const legacy = path.join(fixtures, 'legacy-declarations.d.ts');
	const rootNames = [legacy, platform, path.join(fixtures, 'platform-usage.ts')];
	if (modules) {
		rootNames.push(path.join(android, 'ns-native-declarations.d.ts'), globals, path.join(fixtures, 'platform-module-usage.ts'));
	}
	const program = ts.createProgram({
		rootNames,
		options: {
			noEmit: true,
			strict: true,
			skipLibCheck: false,
			noResolve: true,
			types: [],
			lib: ['lib.es2020.d.ts'],
			module: ts.ModuleKind.ESNext,
			moduleResolution: ts.ModuleResolutionKind.Bundler,
		},
	});
	const diagnostics = [
		...program.getOptionsDiagnostics(),
		...program.getGlobalDiagnostics(),
		...rootNames
			.filter((file) => file !== legacy)
			.flatMap((file) => {
				const source = program.getSourceFile(file);
				return [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)];
			}),
	];
	for (const d of diagnostics.slice(0, 20)) {
		const where = d.file ? `${path.basename(d.file.fileName)}(${d.file.getLineAndCharacterOfPosition(d.start ?? 0).line + 1})` : '';
		console.log(`${where}: TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
	}
	console.log(`android-${name} (${modules ? 'modules' : 'global'}): ${diagnostics.length} error(s)`);
	failed ||= diagnostics.length > 0;
}
process.exit(failed ? 1 : 0);

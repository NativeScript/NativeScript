// Type-checks the iOS typings typings-gen.sh writes:
//
//   node check-ios.mjs <types-ios src/lib> <@nativescript/runtime-types directory>
//
// The modules ios/ios.d.ts references are checked together with the runtime's ns:* typings and
// the usage files: the global spelling always, and the ns:native imports when the typings are
// modules (ios/ns-native exists). Errors in the usage files fail the check. Errors inside
// declaration files are listed by code but do not: consumers build with skipLibCheck, and the
// generator's output has known ones. interop-global.d.ts stands in for the global `interop`
// namespace the package's hand-kept interop.d.ts declares. The modules are also checked with
// matter.d.ts, which stands in for the Matter typings an app adds to the package's.
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), 'ios');
const lib = path.join(path.resolve(process.argv[2] ?? ''), 'ios');
const runtimeTypes = path.resolve(process.argv[3] ?? '');

const dts = (dir) =>
	fs
		.readdirSync(dir)
		.filter((f) => f.endsWith('.d.ts'))
		.map((f) => path.join(dir, f));
const where = (d) => (d.file ? `${path.basename(d.file.fileName)}(${d.file.getLineAndCharacterOfPosition(d.start ?? 0).line + 1})` : '');
const message = (d) => ts.flattenDiagnosticMessageText(d.messageText, ' ');

const nativeDir = path.join(lib, 'ns-native');
const modules = fs.existsSync(nativeDir);
const referenced = [...fs.readFileSync(path.join(lib, 'ios.d.ts'), 'utf8').matchAll(/<reference path="([^"]+)"/g)].map((m) => m[1]).filter((ref) => ref !== 'runtime.d.ts');
const missing = referenced.filter((ref) => !fs.existsSync(path.join(lib, ref)));
for (const ref of missing) console.log(`ios.d.ts references missing ${ref}`);

// noResolve: every file of the program is a root, the runtime's ns:* typings included.
const rootNames = [...dts(runtimeTypes), ...dts(path.join(runtimeTypes, 'ios')), ...referenced.map((ref) => path.join(lib, ref)), path.join(fixtures, 'usage-global.ts'), path.join(fixtures, 'interop-global.d.ts')];
if (modules) {
	rootNames.push(...dts(nativeDir), path.join(fixtures, 'usage-modules.ts'));
}
const options = {
	noEmit: true,
	strict: true,
	skipLibCheck: false,
	noResolve: true,
	types: [],
	lib: ['lib.es2022.d.ts'],
	module: ts.ModuleKind.ESNext,
	moduleResolution: ts.ModuleResolutionKind.Bundler,
};
const program = ts.createProgram({ rootNames, options });
const diagnostics = [...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics(), ...program.getSyntacticDiagnostics(), ...program.getSemanticDiagnostics()];
if (modules) {
	const matterFiles = [path.join(fixtures, 'matter.d.ts'), path.join(fixtures, 'usage-matter.ts')];
	const withMatter = ts.createProgram({ rootNames: [...rootNames, ...matterFiles], options, oldProgram: program });
	for (const file of matterFiles) diagnostics.push(...withMatter.getSemanticDiagnostics(withMatter.getSourceFile(file)));
}
const inDeclarations = diagnostics.filter((d) => d.file?.isDeclarationFile);
const fatal = diagnostics.filter((d) => !d.file?.isDeclarationFile);
for (const d of fatal.slice(0, 30)) console.log(`${where(d)}: TS${d.code}: ${message(d)}`);

const lines = [`### iOS (${modules ? 'modules' : 'global'}): ${referenced.length} modules, ${fatal.length} usage error(s), ${inDeclarations.length} declaration error(s)`];
for (const [code, list] of [...Map.groupBy(inDeclarations, (d) => d.code)].sort((a, b) => b[1].length - a[1].length)) {
	lines.push(`- TS${code} x${list.length}, e.g. ${where(list[0])}: ${message(list[0])}`);
}
console.log(lines.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n\n');
process.exit(referenced.length === 0 || missing.length > 0 || fatal.length > 0 ? 1 : 0);

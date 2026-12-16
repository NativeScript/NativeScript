/**
 * Decides which apps/automated CI work a set of changed files needs.
 *
 * Usage: node ci-affected-tests.js <ios|android> < changed-files.txt
 *
 * Prints `unit=<bool>` and `e2e=<bool>` lines for $GITHUB_OUTPUT:
 *   unit - the @nativescript/core unit tests have to run
 *   e2e  - the apps/automated suite has to run on <platform>
 *
 * A file matching none of the rules below is assumed to need both, so a new
 * path is tested until it is classified here.
 */
const readline = require('readline');

const platform = process.argv[2];
if (platform !== 'ios' && platform !== 'android') {
	console.error('Usage: node ci-affected-tests.js <ios|android>');
	process.exit(1);
}

const otherPlatform = platform === 'ios' ? 'android' : 'ios';

// Never affect a build or a test run.
const IGNORED = [/\.md$/i, /(^|\/)LICENSE$/, /^\.(agent|claude|husky|vscode)\//, /^\.github\/(?!workflows\/)/, /^\.(editorconfig|gitignore|prettierignore|prettierrc\.json|npsrc)$/, /^(AGENTS\.md|eslint\.config\.mjs|migrations\.json|osv-scanner\.toml|tsconfig\.eslint\.json)$/, /^apps\/(?!automated\/)/, /^packages\/(devtools|types|types-android|types-ios|vite)\//, /^tools\/(graphics|notes|vite-server-env-spike)\//, /^\.github\/workflows\/(?!apps_automated_)/];

// Only the unit tests read these.
const UNIT_ONLY = [/^packages\/core\/.*\.spec\.ts$/, /^packages\/core\/__tests__\//, /^packages\/core\/(vite\.config\.ts|vitest\.setup\.ts|tsconfig\.spec\.json)$/, /^vitest\.config\.ts$/, /^tools\/testing\//];

// Covered by the webpack5 jest suite, not by apps/automated.
const WEBPACK_TESTS_ONLY = [/^packages\/webpack5\/__tests__\//, /^packages\/webpack5\/scripts\/jest/, /^packages\/webpack5\/jest\.config\.js$/, /^packages\/webpack5\/.*\.spec\.ts$/, /^jest\.(config\.ts|preset\.js)$/];

// Native or platform-qualified sources that only one platform builds.
const platformOnly = (target) => [new RegExp(`\\.${target}\\.[a-z]+$`), new RegExp(`^packages/core/platforms/${target}/`), new RegExp(`^packages/(ui-mobile-base|winter-tc)/${target}/`), new RegExp(`^packages/(ui-mobile-base|winter-tc)/build\\.${target}\\.sh$`), new RegExp(`^\\.github/workflows/apps_automated_${target}\\.yml$`)];
const APPLE_ONLY = [/\.(visionos|tvos)\.[a-z]+$/];
// Core unit tests run in Node on the Linux (Android) workflow and resolve .ios.ts.
const IOS_CORE_SOURCE = /^packages\/core\/.*\.ios\.[a-z]+$/;

const matches = (rules, file) => rules.some((rule) => rule.test(file));

const otherPlatformRules = platformOnly(otherPlatform).concat(platform === 'android' ? APPLE_ONLY : []);

let unit = false;
let e2e = false;

const lines = readline.createInterface({ input: process.stdin });
lines.on('line', (line) => {
	const file = line.trim();
	if (!file || matches(IGNORED, file) || matches(WEBPACK_TESTS_ONLY, file)) {
		return;
	}
	if (matches(UNIT_ONLY, file)) {
		unit = true;
		return;
	}
	if (platform === 'android' && IOS_CORE_SOURCE.test(file)) {
		unit = true;
		return;
	}
	if (matches(otherPlatformRules, file)) {
		return;
	}
	unit = true;
	e2e = true;
});
lines.on('close', () => {
	console.log(`unit=${unit}`);
	console.log(`e2e=${e2e}`);
});

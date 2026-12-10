module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',
	moduleNameMapper: {
		'^@nativescript/webpack$': '<rootDir>/src',
		'^oxc-parser$': '<rootDir>/scripts/oxc-parser.cjs',
		'^(\\.{1,2}/.*)\\.js$': '$1',
	},
	setupFiles: [
		'<rootDir>/scripts/jest.setup.ts'
	],
	setupFilesAfterEnv: [
		'<rootDir>/scripts/jest.mockWarn.ts',
		'<rootDir>/scripts/jest.copyRules.ts'
	],
	globals: {
		__TEST__: true,
	},
	resolver: '<rootDir>/scripts/resolver.js',
};

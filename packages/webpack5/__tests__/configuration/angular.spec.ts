import Config from 'webpack-chain';

import { default as angular } from '../../src/configuration/angular';
import * as dependenciesHelpers from '../../src/helpers/dependencies';
import { init } from '../../src';

jest.mock(
	'@ngtools/webpack',
	() => {
		// in tests we mock both plugins so they both show up in the snapshot
		// allowing us to verify the passed configuration is correct.
		class AngularCompilerPlugin {}

		class AngularWebpackPlugin {}

		return {
			AngularCompilerPlugin,
			AngularWebpackPlugin,
		};
	},
	{ virtual: true },
);

describe('angular configuration', () => {
	const platforms = ['ios', 'android'];
	const originalGetDependencyVersion = dependenciesHelpers.getDependencyVersion;
	let fsExistsSyncSpy: jest.SpiedFunction<any>;
	let getDependencyVersionSpy: jest.SpiedFunction<any>;
	let polyfillsPath: string | boolean = false;

	beforeAll(() => {
		const fs = require('fs');
		const original = fs.existsSync;
		fsExistsSyncSpy = jest.spyOn(fs, 'existsSync');
		getDependencyVersionSpy = jest.spyOn(
			dependenciesHelpers,
			'getDependencyVersion',
		);

		fsExistsSyncSpy.mockImplementation((path) => {
			if (path === '__jest__/tsconfig.json') {
				return true;
			}

			if (polyfillsPath && path === polyfillsPath) {
				return true;
			}

			return original.call(fs, path);
		});

		getDependencyVersionSpy.mockImplementation((name: string) => {
			if (name === '@angular-devkit/build-angular') {
				return '21.0.0';
			}

			return originalGetDependencyVersion(name);
		});
	});

	afterAll(() => {
		fsExistsSyncSpy.mockRestore();
		getDependencyVersionSpy.mockRestore();
	});

	for (const platform of platforms) {
		it(`for ${platform}`, () => {
			init({
				[platform]: true,
			});
			expect(angular(new Config()).toString()).toMatchSnapshot();
		});

		it(`loads polyfills.${platform}.ts into the bundle entry if it exists `, () => {
			polyfillsPath = `__jest__/src/polyfills.${platform}.ts`;

			init({
				[platform]: true,
			});
			expect(angular(new Config()).entry('bundle').values()).toMatchSnapshot();

			polyfillsPath = false;
		});
	}

	it(`loads polyfills.ts into the bundle entry if it exists `, () => {
		polyfillsPath = `__jest__/src/polyfills.ts`;

		init({
			ios: true,
		});
		expect(angular(new Config()).entry('bundle').values()).toMatchSnapshot();

		polyfillsPath = false;
	});

	it('downlevels native classes in the compiler output', () => {
		init({ android: true });
		const rule = angular(new Config()).module.rule('native-class-compiled');

		expect(rule.get('enforce')).toBe('post');
		expect(rule.use('native-class-loader').get('options')).toEqual({
			platform: 'android',
			compiled: true,
		});
	});

	it('leaves native classes to the runtime with --env.nativeESClasses', () => {
		init({ ios: true, nativeESClasses: true });
		const config = angular(new Config());

		expect(config.module.rules.has('native-class')).toBe(false);
		expect(config.module.rules.has('native-class-compiled')).toBe(false);
	});

	describe('@angular-devkit/build-angular backwards compatible', () => {
		it('sets scriptTarget for version <15', () => {
			getDependencyVersionSpy.withImplementation(
				(name: string) =>
					name === '@angular-devkit/build-angular'
						? '14.0.0'
						: originalGetDependencyVersion(name),
				() => {
					const config = angular(new Config());
					expect(
						config.module
							.rule('angular-webpack-loader')
							.use('webpack-loader')
							.get('options'),
					).toMatchSnapshot();
				},
			);
		});
	});
});

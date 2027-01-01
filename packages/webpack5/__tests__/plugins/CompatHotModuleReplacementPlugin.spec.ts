import fs from 'fs';
import os from 'os';
import path from 'path';

import { CompatHotModuleReplacementPlugin } from '../../src/plugins/CompatHotModuleReplacementPlugin';

describe('CompatHotModuleReplacementPlugin', () => {
	let dir: string;

	beforeEach(() => {
		dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-compat-hmr-'));
		fs.writeFileSync(
			path.join(dir, 'index.js'),
			`if (module.hot) module.hot.accept();`,
		);
	});

	afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

	it('works with a webpack other than the one this package imports', async () => {
		// webpack loads its exports on first use, so this has to come before the reset
		const { HotModuleReplacementPlugin } = require('webpack');
		jest.resetModules();
		const webpack: typeof import('webpack') = require('webpack');
		expect(webpack.HotModuleReplacementPlugin).not.toBe(
			HotModuleReplacementPlugin,
		);

		const stats = await new Promise<import('webpack').Stats>(
			(resolve, reject) =>
				webpack(
					{
						mode: 'development',
						devtool: false,
						target: 'node',
						context: dir,
						entry: './index.js',
						plugins: [new CompatHotModuleReplacementPlugin()],
						output: { path: path.join(dir, 'dist'), filename: 'bundle.js' },
					},
					(err, stats) => (err ? reject(err) : resolve(stats)),
				),
		);

		expect(stats.toString('errors-only')).toBe('');
		expect(fs.readFileSync(path.join(dir, 'dist/bundle.js'), 'utf8')).toContain(
			'module.hot.accept()',
		);
	});
});

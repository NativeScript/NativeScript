const { getOwnModulePaths } = jest.requireActual(
	'../../src/helpers/modulePaths',
);
const { resolve } = jest.requireActual('path');

describe('getOwnModulePaths', () => {
	it('lists the nested node_modules before the hoisted ones', () => {
		const packageRoot = resolve(__dirname, '../..');
		const paths = getOwnModulePaths();

		const nested = paths.indexOf(resolve(packageRoot, 'node_modules'));
		const hoisted = paths.indexOf(resolve(packageRoot, '../../node_modules'));

		expect(nested).toBeGreaterThanOrEqual(0);
		expect(hoisted).toBeGreaterThan(nested);
	});
});

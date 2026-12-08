import { beforeEach, describe, expect, it, vi } from 'vitest';

const deps = vi.hoisted(() => ({ list: [] as string[] }));
vi.mock('./utils.js', () => ({ getAllDependencies: () => deps.list }));
vi.mock('./project.js', () => ({ getProjectRootPath: () => '/nonexistent-project', findMonorepoWorkspaceRoot: () => null }));

import { determineProjectFlavor } from './flavor.js';

describe('determineProjectFlavor', () => {
	beforeEach(() => {
		deps.list = [];
	});

	it('detects React apps by the @nativescript-community/react renderer', () => {
		deps.list = ['@nativescript/core', '@nativescript-community/react', 'react', 'dominative', 'undom-ng', 'typescript'];
		expect(determineProjectFlavor()).toBe('react');
	});

	it('does not treat react-nativescript apps as the React flavor', () => {
		deps.list = ['@nativescript/core', 'react-nativescript', 'react', 'typescript'];
		expect(determineProjectFlavor()).toBe('typescript');
	});
});

import path from 'path';
import { __dirname } from './project.js';

export const aliasCssTree = [
	{
		find: 'module',
		replacement: path.resolve(__dirname, '../polyfills/module.js'),
	},
];

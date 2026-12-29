import { load } from 'ns:arkts';

/** Some of the system's modules have a default export, others are it. */
export function systemModule(name: string): any {
	const module = load(name);
	return module.default ?? module;
}

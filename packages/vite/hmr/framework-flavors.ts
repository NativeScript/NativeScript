import type { FrameworkServerStrategy } from './server/framework-strategy.js';
import { getBuiltInServerStrategy } from './server/framework-strategy.js';

/**
 * A framework flavor contributed from outside this package. HMR itself comes
 * from the framework's own Vite plugin; a flavor only adds what the
 * NativeScript dev server must know about it.
 */
export interface FrameworkFlavorDefinition {
	/**
	 * The flavor name. It is what the config helper declares through
	 * `baseConfig({ flavor })`. Must not collide with a built-in name.
	 */
	flavor: string;
	/** Device loader configuration for this flavor (import-map entries). */
	server?: FrameworkServerStrategy;
	/**
	 * Code the boot module runs after core's globals load and before core's
	 * `bundle-entry-points` and the app entry, in every build. Dev pre-bundles
	 * the packages its static imports name.
	 */
	bootImports?(context: FrameworkBootContext): string;
	/**
	 * Packages the dev server serves as they are instead of pre-bundling them:
	 * one whose files the flavor's own Vite plugin must compile, or a flavor
	 * package whose device modules must stay one instance across the app entry
	 * and the modules its plugins resolve to by file.
	 */
	servedPackages?(context: FrameworkDependencyContext): string[];
	/** Returns true for a warning the flavor's own tooling emits that the terminal should not show. */
	suppressLog?(message: string): boolean;
}

export interface FrameworkBootContext {
	platform: string;
	/** A development build (`ns run`, `ns debug`), with or without HMR. */
	isDevMode: boolean;
	hmrActive: boolean;
}

export interface FrameworkDependencyContext {
	projectRoot: string;
	platform: string;
	/** Every package the app's package.json declares, in any dependency section. */
	dependencies: string[];
}

const BUILT_IN_FLAVORS = new Set(['typescript', 'javascript']);
const flavors = new Map<string, FrameworkFlavorDefinition>();

/**
 * Register a flavor. Call it before `baseConfig({ flavor })` runs — from the
 * top of the framework's config helper is the natural place. Registering the
 * same flavor again replaces the previous definition.
 */
export function registerFrameworkFlavor(definition: FrameworkFlavorDefinition): void {
	const flavor = String(definition?.flavor || '').trim();
	if (!flavor) throw new TypeError('[@nativescript/vite] registerFrameworkFlavor: `flavor` is required.');
	if (BUILT_IN_FLAVORS.has(flavor)) {
		throw new Error(`[@nativescript/vite] registerFrameworkFlavor: "${flavor}" is a built-in flavor and cannot be replaced.`);
	}
	if (definition.server !== undefined) {
		if (!definition.server || typeof definition.server !== 'object') {
			throw new TypeError(`[@nativescript/vite] registerFrameworkFlavor("${flavor}"): \`server\` must be a FrameworkServerStrategy.`);
		}
		if (definition.server.flavor !== flavor) {
			throw new Error(`[@nativescript/vite] registerFrameworkFlavor("${flavor}"): the server strategy declares flavor "${definition.server.flavor}".`);
		}
	}
	flavors.set(flavor, { ...definition, flavor });
}

export function getFrameworkFlavor(flavor: string): FrameworkFlavorDefinition | undefined {
	return flavors.get(flavor);
}

/** The server strategy of a built-in or registered flavor. */
export function getFrameworkServerStrategy(flavor: string): FrameworkServerStrategy | undefined {
	return getBuiltInServerStrategy(flavor) ?? flavors.get(flavor)?.server;
}

/** Every registered flavor's definition. */
export function getFrameworkFlavors(): FrameworkFlavorDefinition[] {
	return Array.from(flavors.values());
}

export function isBuiltInFlavor(flavor: string): boolean {
	return BUILT_IN_FLAVORS.has(flavor);
}

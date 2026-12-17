import { handle, on, provide } from './index';
import type { InspectorClient, InspectorDisposable } from './index';

function methodNames(instance: object): string[] {
	const names = new Set<string>();
	for (let level = instance; level && level !== Object.prototype; level = Object.getPrototypeOf(level)) {
		for (const name of Object.getOwnPropertyNames(level)) {
			if (name === 'constructor') {
				continue;
			}
			const descriptor = Object.getOwnPropertyDescriptor(level, name);
			if (typeof descriptor?.value === 'function') {
				names.add(name);
			}
		}
	}

	return [...names];
}

/**
 * Serves an object's methods as a domain's commands, the way `__registerDomainDispatcher` did:
 * `getDocument(params, client, next)` answers `DOM.getDocument`. `enable()` runs when the first client
 * enables the domain and `disable()` when the last one disables it or leaves.
 */
export function serveDomainObject(domain: string, instance: object): InspectorDisposable {
	const target = instance as Record<string, (...args: unknown[]) => unknown>;
	const registrations: InspectorDisposable[] = [provide(domain)];
	for (const name of methodNames(instance)) {
		if (name !== 'enable' && name !== 'disable') {
			registrations.push(handle(`${domain}.${name}`, (params, client, next) => target[name](params, client, next)));
		}
	}

	const enabledBy = new Set<InspectorClient>();
	const call = (name: 'enable' | 'disable') => {
		try {
			target[name]?.();
		} catch (error) {
			// Domain objects written for the old dispatcher may throw when enabled twice.
			if (!/may be enabled at a time/.test(String(error?.message ?? error))) {
				console.error(`[inspector] ${domain}.${name}:`, error);
			}
		}
	};
	const leave = (client: InspectorClient) => {
		if (enabledBy.delete(client) && enabledBy.size === 0) {
			call('disable');
		}
	};
	registrations.push(
		on('enable', domain, (client) => {
			enabledBy.add(client);
			if (enabledBy.size === 1) {
				call('enable');
			}
		}),
		on('disable', domain, leave),
		on('close', leave),
	);

	return {
		dispose() {
			registrations.forEach((registration) => registration.dispose());
			if (enabledBy.size > 0) {
				enabledBy.clear();
				call('disable');
			}
		},
	};
}

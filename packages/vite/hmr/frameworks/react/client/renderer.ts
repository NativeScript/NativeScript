import { render as renderTree } from '@nativescript-community/react';
import { trackHmrMount } from '../../dominative/client/reboot.js';

// Under HMR, app imports of `@nativescript-community/react` resolve here.
export * from '@nativescript-community/react';

export function render(element: unknown, container: unknown): () => void {
	return trackHmrMount(renderTree(element, container));
}

// The package's own startReactApp mounts through its module-local render,
// which can't be tracked from here. DOMiNATIVE registers `document` globally.
export function startReactApp(options: { Application: { run(entry: { create: () => unknown }): void }; document?: { body: unknown }; root: unknown }): void {
	const { Application, document: doc = (globalThis as any).document, root } = options;
	let dispose: (() => void) | undefined;
	Application.run({
		create: () => {
			try {
				dispose?.();
			} catch (error) {
				console.log('[ns-react] dispose error', error);
			}
			dispose = render(root, doc.body);
			return doc;
		},
	});
}

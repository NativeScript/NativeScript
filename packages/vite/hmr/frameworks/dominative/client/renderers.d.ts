// The renderers are the app's dependencies, not this package's; only what the HMR wrappers read.
declare module '@nativescript-community/solid-js' {
	export function render(code: () => unknown, element: unknown): () => void;
}
declare module '@nativescript-community/react' {
	export function render(element: unknown, container: unknown): () => void;
}

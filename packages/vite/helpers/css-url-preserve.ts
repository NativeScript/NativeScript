const URL_FUNCTION_TEST_RE = /(?<![\w-])(?:url|image-set)\(/i;
const URL_FUNCTION_RE = /(?<![\w-])(url|image-set)\(/gi;

/**
 * PostCSS plugin that keeps every `url()` and `image-set()` as written, for core to resolve on device.
 * @returns The plugin; it must run after any plugin that edits declaration values.
 */
export function preserveCssUrls() {
	return {
		postcssPlugin: 'ns-preserve-css-urls',
		OnceExit(root: any) {
			root.walkDecls((decl: any) => {
				if (!URL_FUNCTION_TEST_RE.test(decl.value)) return;
				const raw = decl.raws.value?.value === decl.value ? decl.raws.value.raw : decl.value;
				// Vite rewrites by `value`; PostCSS prints the matching `raws.value.raw`.
				const masked = decl.value.replace(URL_FUNCTION_RE, '$1-preserved(');
				decl.value = masked;
				decl.raws.value = { value: masked, raw };
			});
		},
	};
}
preserveCssUrls.postcss = true as const;

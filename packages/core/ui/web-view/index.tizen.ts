export * from './web-view-common';

import { WebViewBase } from './web-view-common';

// TODO: show a NUI control; until then it's an empty view
export class WebView extends WebViewBase {
	_loadUrl(_src: string): void {}

	_loadData(_src: string): void {}

	stopLoading(): void {}

	get canGoBack(): boolean {
		return false;
	}

	get canGoForward(): boolean {
		return false;
	}

	goBack(): void {}

	goForward(): void {}

	reload(): void {}
}

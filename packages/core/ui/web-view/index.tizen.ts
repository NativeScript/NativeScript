export * from './web-view-common';

import { WebViewBase } from './web-view-common';

/** NUI's own web view, so a page also gets the remote's keys while it's focused. */
export class WebView extends WebViewBase {
	createNativeView() {
		const view = new Tizen.NUI.BaseComponents.WebView();
		const owner = new WeakRef(this);
		view.add_PageLoadFinished((_sender: any, args: any) => owner.deref()?._onLoadFinished(args.PageUrl));
		view.add_PageLoadError((_sender: any, args: any) => owner.deref()?._onLoadFinished(args.PageLoadError?.Url, args.PageLoadError?.Description || 'The page did not load'));
		return view;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		if (key !== 'XF86Back' || !this.canGoBack) {
			return false;
		}
		if (pressed) {
			this.goBack();
		}
		return true;
	}

	public _loadUrl(src: string): void {
		this._onLoadStarted(src, undefined);
		this.nativeView.LoadUrl(src);
	}

	public _loadData(src: string): void {
		this.nativeView.LoadHtmlString(src);
	}

	public stopLoading(): void {
		this.nativeView?.StopLoading();
	}

	get canGoBack(): boolean {
		return !!this.nativeView?.CanGoBack();
	}

	get canGoForward(): boolean {
		return !!this.nativeView?.CanGoForward();
	}

	public goBack(): void {
		this.nativeView?.GoBack();
	}

	public goForward(): void {
		this.nativeView?.GoForward();
	}

	public reload(): void {
		this.nativeView?.Reload();
	}
}

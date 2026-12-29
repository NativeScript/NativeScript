export * from './web-view-common';

import { host, load, withHandle } from 'ns:arkts';
import { WebViewBase, disableZoomProperty } from './web-view-common';
import { knownFolders } from '../../file-system';
import { layout } from '../../utils';

/** From the app template's WebNode.ets, as ArkUI has web content only in ArkTS. */
interface WebNode {
	/** ArkUI's FrameNode */
	node: any;
	/** webview.WebviewController */
	controller: any;
	setZoom(enabled: boolean): void;
	dispose(): void;
}

export class WebView extends WebViewBase {
	private _web: WebNode | null = null;
	private _attached = false;
	private _pending: (() => void) | null = null;
	private _error: string | undefined;

	createNativeView() {
		const owner = new WeakRef(this);
		this._web = load('ets/nativescript/WebNode').createWebNode(host.uiContext, {
			attached: () => owner.deref()?._onAttached(),
			started: (url: string) => owner.deref()?._onStarted(url),
			finished: (url: string) => owner.deref()?._onFinished(url),
			failed: (error: string) => owner.deref()?._onFailed(error),
		});
		const handle = new interop.Reference((interop.types as any).pointer, null);
		withHandle(this._web.node, (env, value) => OH_ArkUI_GetNodeHandleFromNapiValue(env as any, value as any, handle as any));
		return handle.value;
	}

	disposeNativeView(): void {
		super.disposeNativeView();
		this._web?.dispose();
		this._web = null;
		this._attached = false;
		this._pending = null;
	}

	private _onAttached(): void {
		this._attached = true;
		const pending = this._pending;
		this._pending = null;
		pending?.();
	}

	private _onStarted(url: string): void {
		this._error = undefined;
		this._onLoadStarted(url, undefined);
	}

	private _onFinished(url: string): void {
		this._onLoadFinished(url, this._error);
	}

	private _onFailed(error: string): void {
		this._error = error;
	}

	/** The controller can't be used before it's attached; only the last load matters. */
	private _whenAttached(action: () => void): void {
		if (this._attached) {
			action();
		} else {
			this._pending = action;
		}
	}

	public _loadUrl(src: string) {
		this._whenAttached(() => this._web.controller.loadUrl(src));
	}

	public _loadData(src: string) {
		const base = `file://${knownFolders.currentApp().path}/`;
		this._whenAttached(() => this._web.controller.loadData(src, 'text/html', 'UTF-8', base, ''));
	}

	public stopLoading() {
		this._pending = null;
		if (this._attached) {
			this._web.controller.stop();
		}
	}

	get canGoBack(): boolean {
		return this._attached && this._web.controller.accessBackward();
	}

	get canGoForward(): boolean {
		return this._attached && this._web.controller.accessForward();
	}

	public goBack() {
		if (this._attached) {
			this._web.controller.backward();
		}
	}

	public goForward() {
		if (this._attached) {
			this._web.controller.forward();
		}
	}

	public reload() {
		if (this._attached) {
			this._web.controller.refresh();
		}
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		this.setMeasuredDimension(Math.max(layout.getMeasureSpecSize(widthMeasureSpec), this.effectiveMinWidth), Math.max(layout.getMeasureSpecSize(heightMeasureSpec), this.effectiveMinHeight));
	}

	[disableZoomProperty.setNative](value: boolean) {
		this._web?.setZoom(!value);
	}
}

export * from './web-view-common';

import { WebViewNavigationType } from './web-view-interfaces';
import { WebViewBase } from './web-view-common';
import { knownFolders } from '../../file-system';
import { openUrl } from '../../utils';
import { connect } from '../../utils/gtk.linux';

const SIGUSR2 = '12';
const NOT_INSTALLED = 'Embedded web content needs WebKitGTK 6.0';

const NAVIGATION_TYPES: Record<number, WebViewNavigationType> = {
	[WebKitNavigationType.LINK_CLICKED]: 'linkClicked',
	[WebKitNavigationType.FORM_SUBMITTED]: 'formSubmitted',
	[WebKitNavigationType.BACK_FORWARD]: 'backForward',
	[WebKitNavigationType.RELOAD]: 'reload',
	[WebKitNavigationType.FORM_RESUBMITTED]: 'formResubmitted',
};

function newWebKitView(): any {
	g_setenv('JSC_SIGNAL_FOR_GC', SIGUSR2, 0);
	const web = webkit_web_view_new();
	g_unsetenv('JSC_SIGNAL_FOR_GC');
	return web;
}

export class WebView extends WebViewBase {
	private _web: any = null;
	private _label: any = null;
	private _url: string | null = null;
	private _failed = false;
	private _disconnects: (() => void)[] = [];

	createNativeView() {
		return typeof webkit_web_view_new === 'function' ? this._createWebView() : this._createLink();
	}

	private _createWebView() {
		const web = newWebKitView();
		webkit_settings_set_allow_file_access_from_file_urls(webkit_web_view_get_settings(web), 1);
		gtk_widget_set_hexpand(web, 1);
		gtk_widget_set_vexpand(web, 1);
		const owner = new WeakRef(this);
		this._disconnects = [connect(web, 'decide-policy', (_web, decision, type) => owner.deref()?._decide(decision, type), { types: ['pointer', 'int'], returnsBool: true }), connect(web, 'load-changed', (_web, event) => owner.deref()?._changed(event), { types: ['int'] }), connect(web, 'load-failed', (_web, _event, url, error) => owner.deref()?._fail(url, error), { types: ['int', 'pointer', 'pointer'], returnsBool: true })];
		this._web = web;
		return web;
	}

	private _createLink() {
		const box: any = gtk_box_new(GtkOrientation.VERTICAL, 12);
		gtk_widget_set_valign(box, GtkAlign.CENTER);
		gtk_widget_set_halign(box, GtkAlign.CENTER);
		this._label = gtk_label_new('');
		gtk_label_set_wrap(this._label, 1);
		gtk_label_set_selectable(this._label, 1);
		const button: any = gtk_button_new_with_label('Open in browser');
		const owner = new WeakRef(this);
		this._disconnects = [
			connect(button, 'clicked', () => {
				const url = owner.deref()?._url;
				if (url) openUrl(url);
			}),
		];
		gtk_box_append(box, this._label);
		gtk_box_append(box, button);
		return box;
	}

	get linux(): any {
		return this.nativeViewProtected;
	}

	disposeNativeView(): void {
		this._disconnects.forEach((disconnect) => disconnect());
		this._disconnects = [];
		if (this._web) {
			webkit_web_view_stop_loading(this._web);
			this._web = null;
		}
		this._label = null;
		super.disposeNativeView();
	}

	private _decide(decision: any, type: WebKitPolicyDecisionType): boolean {
		if (type === WebKitPolicyDecisionType.RESPONSE) {
			return false;
		}
		const action = webkit_navigation_policy_decision_get_navigation_action(decision);
		const request = webkit_navigation_action_get_request(action);
		if (type === WebKitPolicyDecisionType.NEW_WINDOW_ACTION) {
			webkit_policy_decision_ignore(decision);
			webkit_web_view_load_request(this._web, request);
			return true;
		}
		this._onLoadStarted(webkit_uri_request_get_uri(request), NAVIGATION_TYPES[webkit_navigation_action_get_navigation_type(action)] ?? 'other');
		return false;
	}

	private _changed(event: WebKitLoadEvent): void {
		if (event === WebKitLoadEvent.STARTED) {
			this._failed = false;
		} else if (event === WebKitLoadEvent.FINISHED && !this._failed) {
			this._onLoadFinished(webkit_web_view_get_uri(this._web) ?? this.src);
		}
	}

	private _fail(url: any, error: any): boolean {
		this._failed = true;
		const gerror: any = new interop.Reference(_GError, error).value;
		this._onLoadFinished(interop.stringFromCString(url), interop.stringFromCString(gerror.message));
		return true;
	}

	public _loadUrl(src: string) {
		if (this._web) {
			webkit_web_view_load_uri(this._web, src);
			return;
		}
		this._url = src;
		this._onLoadStarted(src, undefined);
		gtk_label_set_text(this._label, src);
		this._onLoadFinished(src, NOT_INSTALLED);
	}

	public _loadData(src: string) {
		if (this._web) {
			webkit_web_view_load_html(this._web, src, `file://${knownFolders.currentApp().path}/`);
			return;
		}
		this._url = null;
		gtk_label_set_text(this._label, 'HTML content needs WebKitGTK 6.0 to be installed.');
		this._onLoadFinished(undefined, NOT_INSTALLED);
	}

	public stopLoading() {
		if (this._web) {
			webkit_web_view_stop_loading(this._web);
		}
	}

	get canGoBack(): boolean {
		return !!this._web && !!webkit_web_view_can_go_back(this._web);
	}

	get canGoForward(): boolean {
		return !!this._web && !!webkit_web_view_can_go_forward(this._web);
	}

	public goBack() {
		if (this._web) {
			webkit_web_view_go_back(this._web);
		}
	}

	public goForward() {
		if (this._web) {
			webkit_web_view_go_forward(this._web);
		}
	}

	public reload() {
		if (this._web) {
			webkit_web_view_reload(this._web);
		} else if (this._url) {
			this._loadUrl(this._url);
		}
	}
}

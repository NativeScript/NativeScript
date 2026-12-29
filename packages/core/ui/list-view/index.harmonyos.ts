export * from './list-view-common';

import type { ItemEventData } from '.';
import { ListViewBase, separatorColorProperty, itemTemplatesProperty, sectionedProperty, stickyHeaderProperty, stickyHeaderTemplateProperty, stickyHeaderHeightProperty } from './list-view-common';
import { View, type KeyedTemplate } from '../core/view';
import { StackLayout } from '../layouts/stack-layout';
import { ProxyViewContainer } from '../proxy-view-container';
import { Length } from '../styling/length-shared';
import type { ChangedData } from '../../data/observable-array';
import { Color } from '../../color';
import { layout } from '../../utils';
import { createNode, createWidget, destroyWidget, Int, onNodeEvent, setValues, type Widget } from '../../utils/arkui.harmonyos';
import { inWindowScope } from '../../application/window-helper.harmonyos';

const MAX_FREE_ROWS = 24;
const CACHED_ROWS = 2;
const SEPARATOR_COLOR = 0x33808080;

/** A ListItem, or a section's header, and the view in it. */
interface Row {
	widget: Widget;
	view: View;
	template: string;
	index: number;
	pending: boolean;
}

const addressOf = (node: any): number => (node instanceof interop.Pointer ? node : interop.handleof(node)).toNumber();

/** Gives ArkUI the rows of the list, or of one of its sections, as they scroll into view. */
class Rows {
	private readonly _adapter: any = OH_ArkUI_NodeAdapter_Create();
	private readonly _shown = new Map<number, Row>();
	private readonly _receiver: (event: any) => void;

	constructor(
		readonly list: ListView,
		readonly section: number,
	) {
		this._receiver = (event) => this._onEvent(event);
		OH_ArkUI_NodeAdapter_RegisterEventReceiver(this._adapter, null, this._receiver as any);
	}

	attach(widget: Widget, attribute: ArkUI_NodeAttributeType, count: number): void {
		OH_ArkUI_NodeAdapter_SetTotalNodeCount(this._adapter, count);
		ns_widget_set_object(widget, attribute, this._adapter);
	}

	get shown(): Iterable<Row> {
		return this._shown.values();
	}

	private _onEvent(event: any): void {
		switch (OH_ArkUI_NodeAdapterEvent_GetType(event)) {
			case ArkUI_NodeAdapterEventType.ON_ADD_NODE_TO_ADAPTER: {
				const row = this.list._bindRow(this.section, OH_ArkUI_NodeAdapterEvent_GetItemIndex(event));
				const node = ns_widget_node(row.widget);
				this._shown.set(addressOf(node), row);
				OH_ArkUI_NodeAdapterEvent_SetItem(event, node as any);
				break;
			}
			case ArkUI_NodeAdapterEventType.ON_REMOVE_NODE_FROM_ADAPTER: {
				const address = addressOf(OH_ArkUI_NodeAdapterEvent_GetRemovedNode(event));
				const row = this._shown.get(address);
				if (row) {
					this._shown.delete(address);
					this.list._releaseRow(row);
				}
				break;
			}
		}
	}

	reload(count: number): void {
		OH_ArkUI_NodeAdapter_SetTotalNodeCount(this._adapter, count);
		OH_ArkUI_NodeAdapter_ReloadAllItems(this._adapter);
	}

	splice(index: number, removed: number, added: number, count: number): void {
		OH_ArkUI_NodeAdapter_SetTotalNodeCount(this._adapter, count);
		const replaced = Math.min(removed, added);
		if (replaced) {
			OH_ArkUI_NodeAdapter_ReloadItem(this._adapter, index, replaced);
		}
		if (removed > replaced) {
			OH_ArkUI_NodeAdapter_RemoveItem(this._adapter, index + replaced, removed - replaced);
		}
		if (added > replaced) {
			OH_ArkUI_NodeAdapter_InsertItem(this._adapter, index + replaced, added - replaced);
		}
		for (const row of this._shown.values()) {
			if (row.index >= index + removed) {
				row.index += added - removed;
			}
		}
	}

	dispose(): void {
		OH_ArkUI_NodeAdapter_UnregisterEventReceiver(this._adapter);
		OH_ArkUI_NodeAdapter_Dispose(this._adapter);
		for (const row of this._shown.values()) {
			this.list._destroyRow(row);
		}
		this._shown.clear();
	}
}

interface Section {
	widget: Widget;
	header: Row;
	rows: Rows;
}

export class ListView extends ListViewBase {
	private _rows: Rows | null = null;
	private _sections: Section[] = [];
	private _free: Row[] = [];
	private _width = 0;
	private _loadMoreAt = -1;

	createNativeView() {
		return createNode(ArkUI_NodeType.LIST);
	}

	initNativeView(): void {
		super.initNativeView();
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.LIST_CACHED_COUNT, CACHED_ROWS);
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.SCROLL_EDGE_EFFECT, ArkUI_EdgeEffect.SPRING);
		this._syncSeparator(this._widget, ArkUI_NodeAttributeType.LIST_DIVIDER);
		this._createRows();
	}

	disposeNativeView(): void {
		this._destroyRows();
		super.disposeNativeView();
	}

	private _itemCount(section = 0): number {
		const items: any = this.sectioned ? this._getItemsInSection(section) : this.items;
		return items?.length ?? 0;
	}

	private _createRows(): void {
		this._loadMoreAt = -1;
		if (!this.sectioned) {
			this._rows = new Rows(this, 0);
			this._rows.attach(this._widget, ArkUI_NodeAttributeType.LIST_NODE_ADAPTER, this._itemCount());
			return;
		}
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.LIST_STICKY, this.stickyHeader ? ArkUI_StickyStyle.HEADER : ArkUI_StickyStyle.NONE);
		for (let section = 0; section < this._getSectionCount(); section++) {
			const count = this._itemCount(section);
			if (!count) {
				continue;
			}
			const widget = createWidget(createNode(ArkUI_NodeType.LIST_ITEM_GROUP), NSLayoutKind.NONE);
			this._syncSeparator(widget, ArkUI_NodeAttributeType.LIST_ITEM_GROUP_SET_DIVIDER);
			const header = this._createHeader(section);
			ns_widget_set_object(widget, ArkUI_NodeAttributeType.LIST_ITEM_GROUP_SET_HEADER, ns_widget_node(header.widget));
			const rows = new Rows(this, section);
			rows.attach(widget, ArkUI_NodeAttributeType.LIST_ITEM_GROUP_NODE_ADAPTER, count);
			ns_widget_insert(this._widget, widget, -1);
			this._sections.push({ widget, header, rows });
		}
	}

	private _destroyRows(): void {
		if (this._rows) {
			ns_widget_reset(this._widget, ArkUI_NodeAttributeType.LIST_NODE_ADAPTER);
			this._rows.dispose();
			this._rows = null;
		}
		for (const { widget, header, rows } of this._sections.splice(0)) {
			ns_widget_remove(this._widget, widget);
			rows.dispose();
			this._destroyRow(header);
			destroyWidget(widget);
		}
		this._free.splice(0).forEach((row) => this._destroyRow(row));
	}

	private *_shownRows(): Iterable<Row> {
		if (this._rows) {
			yield* this._rows.shown;
		}
		for (const { header, rows } of this._sections) {
			yield header;
			yield* rows.shown;
		}
	}

	get _childrenCount(): number {
		return [...this._shownRows()].length;
	}

	public eachChildView(callback: (child: View) => boolean): void {
		for (const { view } of [...this._shownRows(), ...this._free]) {
			callback(view);
		}
	}

	private _hostView(view: View): View {
		if (view instanceof ProxyViewContainer) {
			const stack = new StackLayout();
			stack.addChild(view);
			return stack;
		}
		return view;
	}

	private _createRow(widget: Widget, view: View, template: string, index: number): Row {
		const row: Row = { widget, view, template, index, pending: false };
		ns_widget_set_float(widget, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
		this._addView(view);
		ns_widget_insert(widget, view._widget, 0);
		view._setLayoutPass(() => {
			if (!row.pending) {
				row.pending = true;
				queueMicrotask(() => row.pending && inWindowScope(() => this._layoutRow(row)));
			}
		});
		return row;
	}

	_destroyRow({ view, widget }: Row): void {
		view._setLayoutPass(null);
		if (view.parent === this) {
			this._removeView(view);
		}
		destroyWidget(widget);
	}

	private _createHeader(section: number): Row {
		const view = this._hostView(this._resolveStickyHeaderView(section));
		view.bindingContext = this._getSectionData(section) ?? { title: `Section ${section}`, section };
		const row = this._createRow(createWidget(createNode(ArkUI_NodeType.STACK), NSLayoutKind.NONE), view, null, -1);
		this._layoutRow(row);
		return row;
	}

	_bindRow(section: number, index: number): Row {
		const template: KeyedTemplate = this.sectioned ? this._getItemTemplateInSection(section, index) : this._getItemTemplate(index);
		const free = this._free.findIndex((row) => row.template === template.key);
		let row = free === -1 ? null : this._free.splice(free, 1)[0];

		const args = <ItemEventData>{ eventName: ListViewBase.itemLoadingEvent, object: this, index, view: row?.view ?? template.createView(), ios: undefined, android: undefined };
		if (this.sectioned) {
			args.section = section;
		}
		this.notify(args);
		const view = this._hostView(args.view || this._getDefaultItemContent(index));
		if (row && row.view !== view) {
			this._destroyRow(row);
			row = null;
		}
		if (this.sectioned) {
			this._prepareItemInSection(view, section, index);
		} else {
			this._prepareItem(view, index);
		}
		if (row) {
			row.index = index;
		} else {
			const widget = createWidget(createNode(ArkUI_NodeType.LIST_ITEM), NSLayoutKind.NONE);
			const created = (row = this._createRow(widget, view, template.key, index));
			onNodeEvent(widget, ArkUI_NodeEventType.ON_CLICK, () => this._onTap(created, section));
		}
		this._layoutRow(row);
		if (!this.sectioned && index === this._itemCount() - 1 && this._loadMoreAt !== index) {
			this._loadMoreAt = index;
			// the handler may change the items, which can't be while ArkUI asks for one
			queueMicrotask(() => this.notify({ eventName: ListViewBase.loadMoreItemsEvent, object: this }));
		}
		return row;
	}

	_releaseRow(row: Row): void {
		if (this._free.length < MAX_FREE_ROWS) {
			this._free.push(row);
		} else {
			this._destroyRow(row);
		}
	}

	private _layoutRow(row: Row): void {
		row.pending = false;
		const { view, widget } = row;
		if (!this._width || !view._widget) {
			return;
		}
		const fixed = row.index === -1 ? Length.toDevicePixels(this.stickyHeaderHeight, 0) : this._effectiveRowHeight;
		const size = View.measureChild(null, view, layout.makeMeasureSpec(this._width, layout.EXACTLY), layout.makeMeasureSpec(Math.max(0, fixed), fixed > 0 ? layout.EXACTLY : layout.UNSPECIFIED));
		const height = fixed > 0 ? fixed : size.measuredHeight;
		ns_widget_set_float(widget, ArkUI_NodeAttributeType.HEIGHT, height);
		ns_widget_layout_child(view._widget, 0, 0, this._width, height);
	}

	private _layoutRows(): void {
		for (const row of [...this._shownRows(), ...this._free]) {
			this._layoutRow(row);
		}
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		this.setMeasuredDimension(width, layout.getMeasureSpecMode(heightMeasureSpec) === layout.UNSPECIFIED ? Math.max(height, this.effectiveMinHeight) : height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		super.onLayout(left, top, right, bottom);
		const width = right - left - this.effectivePaddingLeft - this.effectivePaddingRight - this.effectiveBorderLeftWidth - this.effectiveBorderRightWidth;
		if (width !== this._width) {
			this._width = width;
			this._layoutRows();
		}
	}

	public refresh() {
		if (!this._widget) {
			return;
		}
		if (!this._rows || this.sectioned) {
			this._destroyRows();
			this._createRows();
			return;
		}
		this._loadMoreAt = -1;
		for (const { view } of this._shownRows()) {
			// or bindings to plain objects wouldn't be evaluated again
			view.bindingContext = null;
		}
		this._rows.reload(this._itemCount());
	}

	public _onItemsChanged(args: ChangedData<any>) {
		if (this._rows && !this.sectioned && args.index >= 0 && args.removed) {
			this._rows.splice(args.index, args.removed.length, args.addedCount, this._itemCount());
		} else {
			this.refresh();
		}
	}

	private _scrollTo(index: number, animated: boolean): void {
		if (this._widget && index >= 0) {
			setValues(this._widget, ArkUI_NodeAttributeType.LIST_SCROLL_TO_INDEX, [new Int(index), new Int(animated ? 1 : 0), new Int(ArkUI_ScrollAlignment.START)]);
		}
	}

	public scrollToIndex(index: number) {
		this._scrollTo(index, false);
	}

	public scrollToIndexAnimated(index: number) {
		this._scrollTo(index, true);
	}

	public isItemAtIndexVisible(index: number): boolean {
		for (const row of this._shownRows()) {
			if (row.index === index) {
				const y = row.view.getLocationRelativeTo(this)?.y;
				return y !== undefined && y < this.getActualSize().height && y + row.view.getActualSize().height > 0;
			}
		}
		return false;
	}

	private _onTap({ index, view }: Row, section: number): void {
		const args = <ItemEventData>{ eventName: ListViewBase.itemTapEvent, object: this, index, view, ios: undefined, android: undefined };
		if (this.sectioned) {
			args.section = section;
		}
		this.notify(args);
	}

	public _onRowHeightPropertyChanged() {
		this._layoutRows();
	}

	private _syncSeparator(widget: Widget, attribute: ArkUI_NodeAttributeType): void {
		const color = this.separatorColor instanceof Color ? this.separatorColor.harmonyos : SEPARATOR_COLOR;
		setValues(widget, attribute, [new Int(color), 1, 0, 0]);
	}

	[separatorColorProperty.setNative](_value: Color) {
		this._syncSeparator(this._widget, ArkUI_NodeAttributeType.LIST_DIVIDER);
		for (const { widget } of this._sections) {
			this._syncSeparator(widget, ArkUI_NodeAttributeType.LIST_ITEM_GROUP_SET_DIVIDER);
		}
	}

	[itemTemplatesProperty.setNative](value: KeyedTemplate[]) {
		this._itemTemplatesInternal = [this._defaultTemplate, ...(value ?? [])];
		this.refresh();
	}

	[sectionedProperty.setNative](_value: boolean) {
		this.refresh();
	}

	[stickyHeaderProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.LIST_STICKY, value ? ArkUI_StickyStyle.HEADER : ArkUI_StickyStyle.NONE);
	}

	[stickyHeaderTemplateProperty.setNative](_value: any) {
		if (this.sectioned) {
			this.refresh();
		}
	}

	[stickyHeaderHeightProperty.setNative](_value: any) {
		this._layoutRows();
	}
}

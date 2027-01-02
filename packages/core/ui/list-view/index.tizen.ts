export * from './list-view-common';

import { ItemEventData } from '.';
import { ListViewBase, itemTemplatesProperty, separatorColorProperty } from './list-view-common';
import { KeyedTemplate, View } from '../core/view';
import { ProxyViewContainer } from '../proxy-view-container';
import { StackLayout } from '../layouts/stack-layout';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, NUINode, Op, Property } from '../../utils/nui.tizen';

const ESTIMATED_HEIGHT = 48;
const DURATION = 160;
// rows made before they are seen, for when the remote is held down
const AHEAD = 2;
const NO_LIMIT = 1e9;
const DEFAULT_SEPARATOR = 0xff2a3144;

interface Row {
	view: View;
	template: string;
	separator: NUINode;
}

/**
 * A list for the remote: each row takes the focus, Up and Down go from one to the next, and OK is a
 * tap on it. Only the rows that are seen exist, and the ones that leave are used again.
 */
export class ListView extends ListViewBase {
	private _content: NUINode | null = null;
	private _rows = new Map<number, Row>();
	private _spare: Row[] = [];
	// where each row starts, as far as it's known
	private _heights: number[] = [];
	private _offset = 0;
	private _width = 0;
	private _height = 0;
	private _count = 0;
	private _loadMoreAt = -1;

	createNativeView() {
		const view = createView();
		view.call(Op.Clip, true);
		this._content = view.part(createView());
		return view;
	}

	initNativeView(): void {
		super.initNativeView();
		this.refresh();
	}

	disposeNativeView(): void {
		this._clearRows();
		this._content = null;
		super.disposeNativeView();
	}

	get _childrenCount(): number {
		return this._rows.size;
	}

	public eachChildView(callback: (child: View) => boolean): void {
		for (const index of [...this._rows.keys()].sort((a, b) => a - b)) {
			if (!callback(this._rows.get(index).view)) {
				break;
			}
		}
	}

	public _addViewToNativeVisualTree(child: View): boolean {
		if (!this._content || !child.nativeViewProtected) {
			return false;
		}
		this._content.add(child.nativeViewProtected);
		return true;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (child.nativeViewProtected) {
			this._content?.remove(child.nativeViewProtected);
		}
		super._removeViewFromNativeVisualTree(child);
	}

	public refresh() {
		if (!this._content) {
			return;
		}
		const focused = [...this._rows].find(([, { view }]) => (view as any).cssPseudoClasses?.has('focus'))?.[0];
		this._count = (this.items as any)?.length ?? 0;
		this._heights = [];
		this._loadMoreAt = -1;
		for (const index of [...this._rows.keys()]) {
			this._recycle(index);
		}
		this._showRows();
		if (focused !== undefined && this._count) {
			this._focusRow(Math.min(focused, this._count - 1));
		}
	}

	private _rowHeight(index: number): number {
		return this._heights[index] ?? (this._effectiveRowHeight > 0 ? layout.toDevicePixels(this._effectiveRowHeight) : this._averageHeight);
	}

	private _averageHeight = layout.toDevicePixels(ESTIMATED_HEIGHT);

	private _top(index: number): number {
		let top = 0;
		for (let i = 0; i < index; i++) {
			top += this._rowHeight(i);
		}
		return top;
	}

	_contentOffset(): { x: number; y: number } {
		return { x: 0, y: this._offset };
	}

	/** Makes the rows that are seen, and recycles the others. */
	private _showRows(): void {
		if (!this._content || !this._width || !this._height) {
			return;
		}
		let index = 0;
		let top = 0;
		while (index < this._count && top + this._rowHeight(index) <= this._offset) {
			top += this._rowHeight(index++);
		}
		for (let i = 0; i < AHEAD && index > 0; i++) {
			top -= this._rowHeight(--index);
		}
		const first = index;
		let after = 0;
		const seen: number[] = [];
		while (index < this._count && after <= AHEAD) {
			if (top >= this._offset + this._height) {
				after++;
			}
			seen.push(index);
			if (!this._rows.has(index)) {
				this._recycleOutside(first, index);
			}
			this._showRow(index, top);
			top += this._rowHeight(index++);
		}
		for (const old of [...this._rows.keys()]) {
			if (!seen.includes(old)) {
				this._recycle(old);
			}
		}
		if (this._count && index >= this._count && top <= this._offset + this._height + 1 && this._loadMoreAt !== this._count) {
			this._loadMoreAt = this._count;
			this.notify({ eventName: ListViewBase.loadMoreItemsEvent, object: this });
		}
	}

	/** Frees rows for the one being made, so scrolling makes no new views. */
	private _recycleOutside(first: number, index: number): void {
		for (const old of [...this._rows.keys()]) {
			if (old < first || old > index + 2 * AHEAD + this._height / Math.max(1, this._averageHeight)) {
				this._recycle(old);
			}
		}
	}

	private _showRow(index: number, top: number): void {
		const row = this._rows.get(index) ?? this._makeRow(index);
		const { view, separator } = row;
		const rowHeight = this._effectiveRowHeight > 0 ? layout.toDevicePixels(this._effectiveRowHeight) : 0;
		const { measuredHeight } = View.measureChild(this, view, layout.makeMeasureSpec(this._width, layout.EXACTLY), rowHeight ? layout.makeMeasureSpec(rowHeight, layout.EXACTLY) : layout.makeMeasureSpec(0, layout.UNSPECIFIED));
		const line = Math.max(1, Math.round(layout.getDisplayDensity() / 2));
		const height = rowHeight || Math.max(1, measuredHeight) + line;
		this._heights[index] = height;
		if (index === 0) {
			this._averageHeight = height;
		}
		View.layoutChild(this, view, 0, top, this._width, top + height - line);
		separator.call(Op.Frame, 0, top + height - line, this._width, line);
	}

	private _makeRow(index: number): Row {
		const template: KeyedTemplate = this._getItemTemplate(index);
		const at = this._spare.findIndex((row) => row.template === template.key);
		const spare = at >= 0 ? this._spare.splice(at, 1)[0] : null;
		const args = <ItemEventData>{ eventName: ListViewBase.itemLoadingEvent, object: this, index, view: spare?.view ?? template.createView(), ios: undefined, android: undefined };
		this.notify(args);
		let view = args.view || this._getDefaultItemContent(index);
		if (view instanceof ProxyViewContainer) {
			const stack = new StackLayout();
			stack.addChild(view);
			view = stack;
		}
		if (spare && spare.view !== view) {
			this._dropRow(spare);
		}
		const reused = spare?.view === view;
		const row: Row = reused ? spare : { view, template: template.key, separator: this._content.part(createView()) };
		this._rows.set(index, row);
		this._prepareItem(view, index);
		(view as any)._listViewItemIndex = index;
		row.separator.call(Op.Background, this._separator);
		if (reused) {
			view.nativeViewProtected?.call(Op.Visible, true);
			row.separator.call(Op.Visible, true);
		} else {
			this._addView(view);
			if (!hasFocusable(view)) {
				(view as any)._setFocusable();
				// a tap handler of the row itself comes first
				if (!Object.prototype.hasOwnProperty.call(view, '_onOkKey')) {
					const owner = new WeakRef(this);
					(view as any)._onOkKey = (down: boolean) => !down && owner.deref()?._tapRow(view);
				}
			}
		}
		return row;
	}

	_tapRow(view: View): void {
		this.notify(<ItemEventData>{ eventName: ListViewBase.itemTapEvent, object: this, index: (view as any)._listViewItemIndex, view, ios: undefined, android: undefined });
	}

	private _recycle(index: number): void {
		const row = this._rows.get(index);
		if (row) {
			this._rows.delete(index);
			this._spare.push(row);
			row.view.nativeViewProtected?.call(Op.Visible, false);
			row.separator.call(Op.Visible, false);
		}
	}

	private _dropRow(row: Row): void {
		this._content?.removePart(row.separator);
		if (row.view.parent === this) {
			this._removeView(row.view);
		}
	}

	private _clearRows(): void {
		[...this._rows.values(), ...this._spare].forEach((row) => this._dropRow(row));
		this._rows.clear();
		this._spare = [];
	}

	private _scrollTo(offset: number, duration: number): void {
		const end = this._top(this._count) - this._height;
		this._offset = Math.max(0, Math.min(offset, end));
		this._showRows();
		this._content.call(Op.Animate, Property.PositionY, -this._offset, duration, false);
	}

	private _reveal(index: number, duration: number): void {
		const top = this._top(index);
		const height = this._rowHeight(index);
		// the next row shows too, when there is one
		const margin = height / 2;
		if (top - margin < this._offset) {
			this._scrollTo(top - margin, duration);
		} else if (top + height + margin > this._offset + this._height) {
			this._scrollTo(top + height + margin - this._height, duration);
		}
	}

	private _focusRow(index: number): boolean {
		this._reveal(index, DURATION);
		const view = this._rows.get(index)?.view;
		return !!view && focusInside(view);
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		const direction = key === 'Down' ? 1 : key === 'Up' ? -1 : 0;
		if (!direction) {
			return false;
		}
		const current = [...this._rows].find(([, { view }]) => hasFocus(view))?.[0];
		const next = current + direction;
		if (current === undefined || next < 0 || next >= this._count) {
			return false;
		}
		return !pressed || this._focusRow(next);
	}

	/** The focus came in from outside. */
	_revealDescendant(view: View): void {
		for (let v = view as any; v; v = v.parent) {
			if (v.parent === this) {
				this._reveal(v._listViewItemIndex, DURATION);
				return;
			}
		}
	}

	public scrollToIndex(index: number) {
		if (this._content && index >= 0 && index < this._count) {
			this._scrollTo(this._top(index), 0);
		}
	}

	public scrollToIndexAnimated(index: number) {
		if (this._content && index >= 0 && index < this._count) {
			this._scrollTo(this._top(index), DURATION);
		}
	}

	public isItemAtIndexVisible(index: number): boolean {
		const top = this._top(index);
		return this._rows.has(index) && top < this._offset + this._height && top + this._rowHeight(index) > this._offset;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		// with no limit on its height it's as tall as all of its rows
		const limited = layout.getMeasureSpecMode(heightMeasureSpec) !== layout.UNSPECIFIED;
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		if (!limited) {
			this._width = width;
			this._height = NO_LIMIT;
			this._showRows();
		}
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, width, limited ? layout.getMeasureSpecSize(heightMeasureSpec) : this._top(this._count));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		if (this._width !== right - left) {
			this._heights = [];
		}
		this._width = right - left;
		this._height = bottom - top;
		this._scrollTo(this._offset, 0);
	}

	public _onRowHeightPropertyChanged() {
		this.refresh();
	}

	private get _separator(): number {
		return this.separatorColor instanceof Color ? argb(this.separatorColor) : DEFAULT_SEPARATOR;
	}

	[separatorColorProperty.setNative](_value: Color) {
		this._rows.forEach(({ separator }) => separator.call(Op.Background, this._separator));
	}

	[itemTemplatesProperty.setNative](value: KeyedTemplate[]) {
		this._itemTemplatesInternal = [this._defaultTemplate, ...(value ?? [])];
		this._clearRows();
		this.refresh();
	}
}

function some(view: any, test: (view: any) => boolean): boolean {
	if (test(view)) {
		return true;
	}
	let found = false;
	// not every eachChildView stops when it's told to
	view.eachChildView((child: any) => !(found ||= some(child, test)));
	return found;
}

function hasFocusable(view: View): boolean {
	return some(view, (v) => v._isFocusable());
}

function hasFocus(view: View): boolean {
	return some(view, (v) => v.cssPseudoClasses?.has('focus'));
}

function focusInside(view: View): boolean {
	return some(view, (v) => v._isFocusable() && v.isEnabled && v.focus());
}

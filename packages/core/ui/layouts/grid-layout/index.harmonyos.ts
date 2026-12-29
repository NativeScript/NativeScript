import { GridLayoutBase, ItemSpec, rowProperty, columnProperty, rowSpanProperty, columnSpanProperty } from './grid-layout-common';
import { View } from '../../core/view';
import { layout } from '../../../utils';

export * from './grid-layout-common';

View.prototype[rowProperty.setNative] = function (this: View, value: number) {
	ns_widget_set_param(this._widget, NSParam.ROW, value);
};
View.prototype[columnProperty.setNative] = function (this: View, value: number) {
	ns_widget_set_param(this._widget, NSParam.COLUMN, value);
};
View.prototype[rowSpanProperty.setNative] = function (this: View, value: number) {
	ns_widget_set_param(this._widget, NSParam.ROW_SPAN, value);
};
View.prototype[columnSpanProperty.setNative] = function (this: View, value: number) {
	ns_widget_set_param(this._widget, NSParam.COLUMN_SPAN, value);
};

Object.defineProperty(ItemSpec.prototype, 'actualLength', {
	get(this: ItemSpec): number {
		const grid = this.owner as GridLayout;
		if (!grid?._widget) {
			return 0;
		}
		const row = grid.getRows().indexOf(this);
		return layout.round(layout.toDeviceIndependentPixels(row >= 0 ? ns_grid_row_height(grid._widget, row) : ns_grid_column_width(grid._widget, grid.getColumns().indexOf(this))));
	},
	configurable: true,
});

function setTracks(grid: GridLayout, specs: ItemSpec[], set: typeof ns_grid_set_rows): void {
	const values = new Float64Array(specs.length);
	const types = new Int32Array(specs.length);
	specs.forEach((spec, i) => {
		values[i] = spec.isAbsolute ? layout.toDevicePixels(spec.value) : spec.value;
		types[i] = spec.isAbsolute ? NSTrackType.PIXEL : spec.isAuto ? NSTrackType.AUTO : NSTrackType.STAR;
	});
	set(grid._widget, values, types, specs.length);
}

export class GridLayout extends GridLayoutBase {
	public initNativeView(): void {
		super.initNativeView();
		this._syncTracks();
	}

	private _syncTracks(): void {
		if (this._widget) {
			if (this.rowsInternal.length || this._hasTracks) {
				setTracks(this, this.rowsInternal, ns_grid_set_rows);
			}
			if (this.columnsInternal.length || this._hasTracks) {
				setTracks(this, this.columnsInternal, ns_grid_set_columns);
			}
			this._hasTracks = true;
		}
	}

	private _hasTracks = false;

	protected invalidate(): void {
		this._syncTracks();
	}

	public onRowChanged() {}
	public onRowSpanChanged() {}
	public onColumnChanged() {}
	public onColumnSpanChanged() {}
}

GridLayout.prototype._layoutKind = NSLayoutKind.GRID;

import { Xaml } from '../../winui';
export * from './grid-layout-common';

import { GridLayoutBase, ItemSpec as ItemSpecBase, rowProperty, columnProperty, rowSpanProperty, columnSpanProperty, GridUnitType } from './grid-layout-common';
import { View } from '../../core/view';
import { layout } from '../../../utils';

(View.prototype as any)[rowProperty.setNative] = function (value: number) {
    const native = this.nativeViewProtected as Xaml.FrameworkElement;
    if (native) {
        Xaml.Controls.Grid.SetRow(native, value);
    }
};

(View.prototype as any)[columnProperty.setNative] = function (value: number) {
    const native = this.nativeViewProtected as Xaml.FrameworkElement;
    if (native) {
        Xaml.Controls.Grid.SetColumn(native, value);
    }
};

(View.prototype as any)[rowSpanProperty.setNative] = function (value: number) {
    const native = this.nativeViewProtected as Xaml.FrameworkElement;
    if (native) {
        Xaml.Controls.Grid.SetRowSpan(native, value);
    }
};

(View.prototype as any)[columnSpanProperty.setNative] = function (value: number) {
    const native = this.nativeViewProtected as Xaml.FrameworkElement;
    if (native) {
        Xaml.Controls.Grid.SetColumnSpan(native, value);
    }
};

export class GridLayout extends GridLayoutBase {
    nativeViewProtected: Xaml.Controls.Grid;
    private _windows: Xaml.Controls.Grid;

    constructor() {
        super();
        // WinRT deferred to createNativeView(): keeps constructor pure-JS.
    }

    public createNativeView() {
        this._windows = new Xaml.Controls.Grid();
        return this._windows;
    }

    public initNativeView(): void {
        super.initNativeView && super.initNativeView();
        this._updateRowAndColumnDefinitions();
    }

    public resetNativeView(): void {
        if (this._windows) {
            this._windows.RowDefinitions.Clear();
            this._windows.ColumnDefinitions.Clear();
        }
        super.resetNativeView && super.resetNativeView();
    }

    // GridLength is a plain value struct {Value: f64, GridUnitType: i32} in WinRT ABI.
    // Pass as a plain JS object via the bridge's append_struct_object_bytes path. Same
    // technique as Windows.UI.Color / Thickness. Skips the GridLengthHelper static WinRT
    // call that was previously required (constructing GridLength via `new` silently fails).
    // WinUI GridUnitType enum: Auto=0, Pixel=1, Star=2.
    private _toGridLength(itemSpec: ItemSpecBase): Xaml.GridLength {
        if (itemSpec.gridUnitType === GridUnitType.AUTO) {
            return { Value: 1, GridUnitType: 0 } as any;
        } else if (itemSpec.gridUnitType === GridUnitType.STAR) {
            return { Value: itemSpec.value || 1, GridUnitType: 2 } as any;
        }
        return { Value: layout.toDeviceIndependentPixels(itemSpec.value), GridUnitType: 1 } as any;
    }

    private _createRowDefinition(itemSpec: ItemSpecBase): Xaml.Controls.RowDefinition {
        const rd = new Xaml.Controls.RowDefinition();
        rd.Height = this._toGridLength(itemSpec);
        return rd;
    }

    private _createColumnDefinition(itemSpec: ItemSpecBase): Xaml.Controls.ColumnDefinition {
        const cd = new Xaml.Controls.ColumnDefinition();
        cd.Width = this._toGridLength(itemSpec);
        return cd;
    }

    private _updateRowAndColumnDefinitions(): void {
        const native = this._windows;
        if (!native) return;

        const rowDefs: Xaml.Controls.RowDefinition[] = [];
        for (let i = 0; i < this.rowsInternal.length; i++) {
            rowDefs.push(this._createRowDefinition(this.rowsInternal[i]));
        }
        // ReplaceAll crosses the WinRT IVector bridge and can throw on some
        // projections; fall back to Clear + per-item Append when it does.
        try {
            native.RowDefinitions.ReplaceAll(rowDefs);
        } catch (_e) {
            native.RowDefinitions.Clear();
            for (const rd of rowDefs) {
                native.RowDefinitions.Append(rd);
            }
        }

        const colDefs: Xaml.Controls.ColumnDefinition[] = [];
        for (let i = 0; i < this.columnsInternal.length; i++) {
            colDefs.push(this._createColumnDefinition(this.columnsInternal[i]));
        }
        try {
            native.ColumnDefinitions.ReplaceAll(colDefs);
        } catch (_e) {
            native.ColumnDefinitions.Clear();
            for (const cd of colDefs) {
                native.ColumnDefinitions.Append(cd);
            }
        }
    }

    public _onRowAdded(itemSpec: ItemSpecBase) {
        this._updateRowAndColumnDefinitions();
    }

    public _onColumnAdded(itemSpec: ItemSpecBase) {
        this._updateRowAndColumnDefinitions();
    }

    public _onRowRemoved(itemSpec: ItemSpecBase, index: number) {
        this._updateRowAndColumnDefinitions();
    }

    public _onColumnRemoved(itemSpec: ItemSpecBase, index: number) {
        this._updateRowAndColumnDefinitions();
    }

    public _addViewToNativeVisualTree(child: View, atIndex: number = Number.MAX_SAFE_INTEGER): boolean {
        const res = super._addViewToNativeVisualTree(child, atIndex);

        const nativeChild = child.nativeViewProtected as Xaml.FrameworkElement;
        if (res && nativeChild && this._windows) {
            Xaml.Controls.Grid.SetRow(nativeChild, GridLayout.getRow(child));
            Xaml.Controls.Grid.SetColumn(nativeChild, GridLayout.getColumn(child));
            Xaml.Controls.Grid.SetRowSpan(nativeChild, GridLayout.getRowSpan(child));
            Xaml.Controls.Grid.SetColumnSpan(nativeChild, GridLayout.getColumnSpan(child));
        }

        return res;
    }
}

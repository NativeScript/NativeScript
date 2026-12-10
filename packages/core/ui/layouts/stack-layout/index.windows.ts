import { Xaml } from '../../winui';
export * from './stack-layout-common';

import { StackLayoutBase, orientationProperty } from './stack-layout-common';
import type { ViewCommon } from '../../core/view/view-common';
import { removeNativeChild } from '../../core/view/native-children.windows';

export class StackLayout extends StackLayoutBase {
    // Border wrapper carries Padding; the inner NativeScript.Widgets.StackLayout (C++/WinRT, no DotNetBridge)
    // does the actual measure/arrange. The Border can be dropped once the native panel handles padding.
    nativeViewProtected!: Xaml.Controls.Border;
    private _border!: Xaml.Controls.Border;
    private _panel!: NativeScript.Widgets.StackLayout;

    constructor() {
        super();
        // WinRT deferred to createNativeView(): keeps constructor pure-JS.
    }

    public createNativeView(): Xaml.Controls.Border {
        this._border = new Xaml.Controls.Border();
        this._panel = new NativeScript.Widgets.StackLayout();
        this._panel.Orientation = 0; // 0 = Vertical
        this._border.HorizontalAlignment = Xaml.HorizontalAlignment.Stretch;
        this._border.VerticalAlignment = Xaml.VerticalAlignment.Stretch;
        this._panel.HorizontalAlignment = Xaml.HorizontalAlignment.Stretch;
        this._panel.VerticalAlignment = Xaml.VerticalAlignment.Top;
        this._border.Child = this._panel;
        return this._border;
    }

    // Children go into the inner panel, not the Border.
    public _addViewToNativeVisualTree(child: ViewCommon, atIndex: number = Number.MAX_SAFE_INTEGER): boolean {
        super._addViewToNativeVisualTree(child, atIndex);
        const nativeChild = child.nativeViewProtected as Xaml.FrameworkElement;
        if (!nativeChild) return false;
        const children = this._panel.Children;
        if (!children) return false;
        nativeChild.HorizontalAlignment = Xaml.HorizontalAlignment.Stretch;
        nativeChild.VerticalAlignment = Xaml.VerticalAlignment.Top;
        // InsertAt/Append cross the WinRT collection projection and can throw.
        try {
            const size: number = children.Size;
            if (atIndex >= 0 && atIndex < size && atIndex < Number.MAX_SAFE_INTEGER) {
                children.InsertAt(atIndex, nativeChild);
            } else {
                children.Append(nativeChild);
            }
            return true;
        } catch {
            return false;
        }
    }

    public _removeViewFromNativeVisualTree(child: ViewCommon): void {
        const nativeChild = child.nativeViewProtected as Xaml.UIElement;
        const children = this._panel.Children;
        if (nativeChild && children) {
            removeNativeChild(children, nativeChild);
        }
        super._removeViewFromNativeVisualTree(child);
    }

    [orientationProperty.setNative](value: 'horizontal' | 'vertical') {
        this._panel.Orientation = value === 'vertical' ? 0 : 1;
    }
}

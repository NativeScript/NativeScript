// Xbox: UWP system XAML. Same API as WinUI 3 (see index.windows.ts) under `Windows.UI.*`.
export import Xaml = Windows.UI.Xaml;
export import Composition = Windows.UI.Composition;
export import UIText = Windows.UI.Text;
/** `Window.Activated` args state: UWP raises the CoreWindow's args. */
export import WindowActivationState = Windows.UI.Core.CoreWindowActivationState;

/** Namespace of `Xaml`, for WinRT type names in strings (`NSWinRT.asDelegate`). */
export const XAML_NS = 'Windows.UI.Xaml';

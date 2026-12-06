// The XAML stack core's Windows views are built on. Windows apps use WinUI 3 (Windows App SDK);
// Xbox apps (index.xbox.ts) use the system XAML of UWP, which has the same API under
// `Windows.UI.*`. Windows-family code names these aliases instead of `Microsoft.UI.*` so one
// source serves both platforms.
export import Xaml = Microsoft.UI.Xaml;
export import Composition = Microsoft.UI.Composition;
export import UIText = Microsoft.UI.Text;
/** `Window.Activated` args state. */
export import WindowActivationState = Microsoft.UI.Xaml.WindowActivationState;

/** Namespace of `Xaml`, for WinRT type names in strings (`NSWinRT.asDelegate`). */
export const XAML_NS = 'Microsoft.UI.Xaml';

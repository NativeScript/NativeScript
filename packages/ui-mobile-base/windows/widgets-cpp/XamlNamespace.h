// WinUI 3 (Microsoft.UI.Xaml) for Windows; UWP system XAML (Windows.UI.Xaml) for Xbox when
// NS_XAML_UWP is defined (NsXamlFlavor=UWP). Included by the IDL files and pch.h.
#ifndef NS_XAML_NAMESPACE_H
#define NS_XAML_NAMESPACE_H

#ifdef NS_XAML_UWP
#define XAML_NAMESPACE Windows.UI.Xaml
#else
#define XAML_NAMESPACE Microsoft.UI.Xaml
#endif

#if defined(__cplusplus) && !defined(__midl)
namespace winrt
{
#ifdef NS_XAML_UWP
    namespace xaml = Windows::UI::Xaml;
    namespace xaml_composition = Windows::UI::Composition;
    namespace xaml_directx = Windows::Graphics::DirectX;
#else
    namespace xaml = Microsoft::UI::Xaml;
    namespace xaml_composition = Microsoft::UI::Composition;
    // CompositionGraphicsDevice.CreateDrawingSurface takes these enums on WinUI 3, not Windows.Graphics.DirectX.
    namespace xaml_directx = Microsoft::Graphics::DirectX;
#endif
}
#endif

#endif

// One source, two XAML stacks. Windows builds against WinUI 3 (Windows App SDK,
// Microsoft.UI.Xaml); Xbox builds against UWP's system XAML (Windows.UI.Xaml) with NS_XAML_UWP
// (NsXamlFlavor=UWP in the project). Both have the same API under different namespaces.
// Included by the IDL files (XAML_NAMESPACE) and by pch.h (the winrt::xaml aliases).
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
    // CompositionGraphicsDevice.CreateDrawingSurface takes Microsoft.Graphics.DirectX enums on
    // WinUI 3 (Windows.Graphics.DirectX on UWP).
    namespace xaml_directx = Microsoft::Graphics::DirectX;
#endif
}
#endif

#endif

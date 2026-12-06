#pragma once
#include "ClipHelper.g.h"

namespace winrt::NativeScript::Widgets::implementation
{
    struct ClipHelper
    {
        ClipHelper() = default;

        static void ApplyRoundedRectClip(
            winrt::xaml::UIElement const& element,
            double offsetX, double offsetY,
            double width, double height,
            double cornerRadiusX, double cornerRadiusY);

        static void ApplyPolygonClip(
            winrt::xaml::UIElement const& element,
            double elementWidth, double elementHeight,
            winrt::hstring const& rule, double density);

        static void ClearClip(winrt::xaml::UIElement const& element);
    };
}

namespace winrt::NativeScript::Widgets::factory_implementation
{
    struct ClipHelper : ClipHelperT<ClipHelper, implementation::ClipHelper>
    {
    };
}

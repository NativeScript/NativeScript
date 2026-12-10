#pragma once
#include "PanelHelper.g.h"

namespace winrt::NativeScript::Widgets::implementation
{
    struct PanelHelper
    {
        PanelHelper() = default;

        static int32_t IndexOf(
            winrt::xaml::Controls::UIElementCollection const& children,
            winrt::xaml::UIElement const& child);

        static bool Remove(
            winrt::xaml::Controls::UIElementCollection const& children,
            winrt::xaml::UIElement const& child);
    };
}

namespace winrt::NativeScript::Widgets::factory_implementation
{
    struct PanelHelper : PanelHelperT<PanelHelper, implementation::PanelHelper>
    {
    };
}

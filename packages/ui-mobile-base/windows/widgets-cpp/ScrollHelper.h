#pragma once
#include "ScrollHelper.g.h"

namespace winrt::NativeScript::Widgets::implementation
{
    struct ScrollHelper
    {
        ScrollHelper() = default;

        static bool ScrollToVerticalOffset(winrt::xaml::UIElement const& element, double offset, bool disableAnimation);
        static bool ScrollToHorizontalOffset(winrt::xaml::UIElement const& element, double offset, bool disableAnimation);
        static double GetVerticalOffset(winrt::xaml::UIElement const& element);
        static double GetHorizontalOffset(winrt::xaml::UIElement const& element);
        static double GetExtentHeight(winrt::xaml::UIElement const& element);
        static double GetExtentWidth(winrt::xaml::UIElement const& element);
        static double GetViewportHeight(winrt::xaml::UIElement const& element);
        static double GetViewportWidth(winrt::xaml::UIElement const& element);
    };
}

namespace winrt::NativeScript::Widgets::factory_implementation
{
    struct ScrollHelper : ScrollHelperT<ScrollHelper, implementation::ScrollHelper>
    {
    };
}

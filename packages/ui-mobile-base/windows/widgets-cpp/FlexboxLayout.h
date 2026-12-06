#pragma once
#include "FlexboxLayout.g.h"
#include <vector>

namespace winrt::NativeScript::Widgets::implementation
{
    struct FlexboxLayout : FlexboxLayoutT<FlexboxLayout>
    {
        FlexboxLayout() = default;

        // Container properties (changing any re-measures)
        int32_t FlexDirection() const noexcept { return m_flexDirection; }
        void FlexDirection(int32_t v) { if (m_flexDirection != v) { m_flexDirection = v; InvalidateMeasure(); } }

        int32_t FlexWrap() const noexcept { return m_flexWrap; }
        void FlexWrap(int32_t v) { if (m_flexWrap != v) { m_flexWrap = v; InvalidateMeasure(); } }

        int32_t JustifyContent() const noexcept { return m_justifyContent; }
        void JustifyContent(int32_t v) { if (m_justifyContent != v) { m_justifyContent = v; InvalidateMeasure(); } }

        int32_t AlignItems() const noexcept { return m_alignItems; }
        void AlignItems(int32_t v) { if (m_alignItems != v) { m_alignItems = v; InvalidateMeasure(); } }

        int32_t AlignContent() const noexcept { return m_alignContent; }
        void AlignContent(int32_t v) { if (m_alignContent != v) { m_alignContent = v; InvalidateMeasure(); } }

        double ColumnGap() const noexcept { return m_columnGap; }
        void ColumnGap(double v) { if (m_columnGap != v) { m_columnGap = v; InvalidateMeasure(); } }

        double RowGap() const noexcept { return m_rowGap; }
        void RowGap(double v) { if (m_rowGap != v) { m_rowGap = v; InvalidateMeasure(); } }

        // Layout
        winrt::Windows::Foundation::Size MeasureOverride(winrt::Windows::Foundation::Size const& availableSize);
        winrt::Windows::Foundation::Size ArrangeOverride(winrt::Windows::Foundation::Size const& finalSize);

        // Attached properties (per child): static accessors used by JS
        static int32_t GetOrder(winrt::xaml::UIElement const& e);
        static void SetOrder(winrt::xaml::UIElement const& e, int32_t v);
        static double GetFlexGrow(winrt::xaml::UIElement const& e);
        static void SetFlexGrow(winrt::xaml::UIElement const& e, double v);
        static double GetFlexShrink(winrt::xaml::UIElement const& e);
        static void SetFlexShrink(winrt::xaml::UIElement const& e, double v);
        static int32_t GetAlignSelf(winrt::xaml::UIElement const& e);
        static void SetAlignSelf(winrt::xaml::UIElement const& e, int32_t v);
        static double GetFlexBasisPercent(winrt::xaml::UIElement const& e);
        static void SetFlexBasisPercent(winrt::xaml::UIElement const& e, double v);
        static bool GetWrapBefore(winrt::xaml::UIElement const& e);
        static void SetWrapBefore(winrt::xaml::UIElement const& e, bool v);

    private:
        // Lazily-registered attached DependencyProperties (one-time, thread-safe via function-local
        // statics). Not projected: internal storage + change notification only.
        static winrt::xaml::DependencyProperty OrderProperty();
        static winrt::xaml::DependencyProperty FlexGrowProperty();
        static winrt::xaml::DependencyProperty FlexShrinkProperty();
        static winrt::xaml::DependencyProperty AlignSelfProperty();
        static winrt::xaml::DependencyProperty FlexBasisPercentProperty();
        static winrt::xaml::DependencyProperty WrapBeforeProperty();

        // When a child's flex attached property changes, re-measure the owning FlexboxLayout.
        static void OnChildPropertyChanged(winrt::xaml::DependencyObject const& d,
                                           winrt::xaml::DependencyPropertyChangedEventArgs const& e);

        int32_t m_flexDirection{ 0 };  // row
        int32_t m_flexWrap{ 0 };       // nowrap
        int32_t m_justifyContent{ 0 }; // flex-start
        int32_t m_alignItems{ 4 };     // stretch
        int32_t m_alignContent{ 5 };   // stretch
        double  m_columnGap{ 0.0 };    // gap between items along the main axis (CSS column-gap)
        double  m_rowGap{ 0.0 };       // gap between flex lines along the cross axis (CSS row-gap)

        bool IsRow() const noexcept { return m_flexDirection == 0 || m_flexDirection == 1; }

        struct FlexItem
        {
            winrt::xaml::UIElement Element{ nullptr };
            int32_t OriginalIndex{ 0 };
            int32_t Order{ 1 };            // cached from DependencyProperty: avoids per-comparison WinRT reads
            double FlexGrow{ 0.0 };
            double FlexShrink{ 1.0 };
            double FlexBasisPercent{ -1.0 };
            int32_t AlignSelf{ -1 };
            bool WrapBefore{ false };
            double MainSize{ 0.0 };
            double CrossSize{ 0.0 };
        };

        struct FlexLine
        {
            std::vector<FlexItem> Items;
            double MainSize{ 0.0 };
            double CrossSize{ 0.0 };
        };

        // Cached between Measure and Arrange (XAML layout is single-threaded).
        std::vector<FlexLine> m_lines;
        // Reused scratch buffer for ArrangeOverride main-axis positions (avoids per-line heap allocation).
        std::vector<double> m_scratchMainPos;
    };
}

namespace winrt::NativeScript::Widgets::factory_implementation
{
    struct FlexboxLayout : FlexboxLayoutT<FlexboxLayout, implementation::FlexboxLayout>
    {
    };
}

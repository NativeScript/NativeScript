// Same algorithm as the FlexboxLayout of the other platforms.
#include "flexbox.h"

#include <algorithm>
#include <cmath>

using namespace ns;

namespace {
struct Line {
  double mainSize = 0;
  double gaps = 0;
  double crossSize = 0;
  int32_t first = 0, count = 0;
  double grow = 0, shrink = 0;
  double baseline = 0;
};

struct FlexboxLayout : NSWidget {
  using NSWidget::NSWidget;

  NSFlexDirection direction = NS_FLEX_ROW;
  NSFlexWrap wrap = NS_FLEX_NOWRAP;
  NSFlexAlign justify = NS_FLEX_START, alignItems = NS_FLEX_STRETCH, alignContent = NS_FLEX_STRETCH;
  double rowGap = 0, columnGap = 0;

  struct Item {
    NSWidget* child;
    bool frozen;
  };
  std::vector<Item> items;
  std::vector<Line> lines;

  bool isContainer() const override { return true; }

  bool setParam(NSParam param, double value) override {
    switch (param) {
      case NS_PARAM_FLEX_DIRECTION:
        direction = static_cast<NSFlexDirection>(value);
        return true;
      case NS_PARAM_FLEX_WRAP:
        wrap = static_cast<NSFlexWrap>(value);
        return true;
      case NS_PARAM_JUSTIFY_CONTENT:
        justify = static_cast<NSFlexAlign>(value);
        return true;
      case NS_PARAM_ALIGN_ITEMS:
        alignItems = static_cast<NSFlexAlign>(value);
        return true;
      case NS_PARAM_ALIGN_CONTENT:
        alignContent = static_cast<NSFlexAlign>(value);
        return true;
      case NS_PARAM_ROW_GAP:
        rowGap = value;
        return true;
      case NS_PARAM_COLUMN_GAP:
        columnGap = value;
        return true;
      default:
        return false;
    }
  }

  bool isRow() const { return direction == NS_FLEX_ROW || direction == NS_FLEX_ROW_REVERSE; }
  double mainGap() const { return isRow() ? columnGap : rowGap; }
  double crossGap() const { return isRow() ? rowGap : columnGap; }
  double mainInsets() const { return isRow() ? hInsets() : vInsets(); }
  double crossInsets() const { return isRow() ? vInsets() : hInsets(); }

  double mainOf(const NSWidget* child) const { return isRow() ? child->measuredW() : child->measuredH(); }
  double crossOf(const NSWidget* child) const { return isRow() ? child->measuredH() : child->measuredW(); }
  double mainMargins(const NSWidget* child) const { return isRow() ? child->hMargins() : child->vMargins(); }
  double crossMargins(const NSWidget* child) const { return isRow() ? child->vMargins() : child->hMargins(); }

  // baselines aren't known: 0, like the other platforms
  static double baselineOf(const NSWidget*) { return 0; }

  static int32_t specFor(int32_t spec, double padding, double length, double max) {
    if (length >= 0) return makeSpec(length, EXACTLY);
    double size = std::fmin(modeOf(spec) == UNSPECIFIED ? INF : sizeOf(spec) - padding, max);
    return size == INF ? UNSPECIFIED : makeSpec(size, AT_MOST);
  }

  int32_t childWidthSpec(const NSWidget* child) const {
    return specFor(widthSpec, hInsets() + child->hMargins(), child->effectiveWidth, child->effectiveMaxWidth);
  }
  int32_t childHeightSpec(const NSWidget* child) const {
    return specFor(heightSpec, vInsets() + child->vMargins(), child->effectiveHeight, child->effectiveMaxHeight);
  }

  static void applyLimits(NSWidget* child) {
    double w = child->measuredW(), h = child->measuredH();
    double limitedW = w < child->minWidth ? child->minWidth : std::fmin(w, child->effectiveMaxWidth);
    double limitedH = h < child->minHeight ? child->minHeight : std::fmin(h, child->effectiveMaxHeight);
    if (limitedW != w || limitedH != h) {
      child->measure(makeSpec(limitedW, EXACTLY), makeSpec(limitedH, EXACTLY));
    }
  }

  void onMeasure(int32_t w, int32_t h) override {
    items.clear();
    lines.clear();
    for (NSWidget* child : children) {
      if (!child->collapsed) items.push_back({child, false});
    }
    std::stable_sort(items.begin(), items.end(), [](const Item& a, const Item& b) { return a.child->order < b.child->order; });

    int32_t mainSpec = isRow() ? w : h, crossSpec = isRow() ? h : w;
    int32_t childState = 0;
    Line line;
    line.mainSize = mainInsets();
    for (int32_t i = 0; i < static_cast<int32_t>(items.size()); i++) {
      NSWidget* child = items[i].child;
      child->updateEffective(w, h);
      child->measure(childWidthSpec(child), childHeightSpec(child));
      applyLimits(child);
      childState |= child->measuredState();

      double length = mainOf(child) + mainMargins(child);
      if (needsWrap(child, mainSpec, line, length)) {
        if (line.count > 0) lines.push_back(line);
        line = Line();
        line.first = i;
        line.mainSize = mainInsets();
      }
      if (line.count > 0) {
        line.mainSize += mainGap();
        line.gaps += mainGap();
      }
      line.count++;
      line.mainSize += length;
      line.grow += child->flexGrow;
      line.shrink += child->flexShrink;
      line.crossSize = std::fmax(line.crossSize, crossOf(child) + crossMargins(child));
      line.baseline = std::fmax(line.baseline, wrap != NS_FLEX_WRAP_REVERSE ? baselineOf(child) + child->margins[TOP]
                                                                            : child->measuredH() - baselineOf(child) + child->margins[BOTTOM]);
    }
    if (line.count > 0) lines.push_back(line);

    double mainSize = modeOf(mainSpec) == EXACTLY ? sizeOf(mainSpec) : largestMain();
    for (Line& l : lines) {
      if (l.mainSize < mainSize) {
        expand(l, mainSize);
      } else {
        shrink(l, mainSize);
      }
    }
    if (isRow() && alignItems == NS_FLEX_BASELINE) {
      for (Line& l : lines) l.crossSize = baselineCross(l);
    }
    if (modeOf(crossSpec) == EXACTLY) {
      distributeCross(sizeOf(crossSpec));
    }
    stretchItems();

    double maxMain = largestMain(), maxCross = sumOfCross() + crossInsets();
    double maxWidth = isRow() ? maxMain : maxCross, maxHeight = isRow() ? maxCross : maxMain;
    if (modeOf(w) != UNSPECIFIED && sizeOf(w) < maxWidth) childState |= STATE_TOO_SMALL;
    if (modeOf(h) != UNSPECIFIED && sizeOf(h) < maxHeight) childState |= STATE_TOO_SMALL >> HEIGHT_STATE_SHIFT;
    measuredWidth = flexSize(maxWidth, w, childState);
    measuredHeight = flexSize(maxHeight, h, childState);
  }

  static int32_t flexSize(double size, int32_t spec, int32_t childState) {
    if (modeOf(spec) != UNSPECIFIED) {
      size = modeOf(spec) == EXACTLY ? sizeOf(spec) : std::fmin(size, sizeOf(spec));
    }
    return resolveSize(size, sizeOf(spec), modeOf(spec), childState);
  }

  bool needsWrap(const NSWidget* child, int32_t mainSpec, const Line& line, double length) const {
    if (wrap == NS_FLEX_NOWRAP) return false;
    if (child->wrapBefore) return true;
    if (modeOf(mainSpec) == UNSPECIFIED) return false;
    return sizeOf(mainSpec) < line.mainSize + length + (line.count > 0 ? mainGap() : 0);
  }

  double largestMain() const {
    double size = 0;
    for (const Line& line : lines) size = std::fmax(size, line.mainSize);
    return size;
  }

  double sumOfCross() const {
    double sum = 0;
    bool preceding = false;
    for (const Line& line : lines) {
      if (preceding) sum += crossGap();
      preceding = preceding || line.count > 0;
      sum += line.crossSize;
    }
    return sum;
  }

  double baselineCross(const Line& line) const {
    double cross = 0;
    for (int32_t i = line.first; i < line.first + line.count; i++) {
      const NSWidget* child = items[i].child;
      double height = child->measuredH();
      if (wrap != NS_FLEX_WRAP_REVERSE) {
        cross = std::fmax(cross, height + std::fmax(line.baseline - baselineOf(child), child->margins[TOP]) + child->margins[BOTTOM]);
      } else {
        cross = std::fmax(cross, height + std::fmax(line.baseline - height + baselineOf(child), child->margins[BOTTOM]) + child->margins[TOP]);
      }
    }
    return cross;
  }

  void expand(Line& line, double size) {
    while (line.grow > 0 && size >= line.mainSize) {
      double before = line.mainSize, unit = (size - line.mainSize) / line.grow, error = 0;
      bool again = false;
      line.mainSize = mainInsets() + line.gaps;
      for (int32_t i = line.first; i < line.first + line.count; i++) {
        NSWidget* child = items[i].child;
        if (!items[i].frozen) {
          double raw = mainOf(child) + unit * child->flexGrow + error, length = jsRound(raw);
          double limit = isRow() ? child->effectiveMaxWidth : child->effectiveMaxHeight;
          if (length > limit) {
            again = true;
            length = limit;
            items[i].frozen = true;
            line.grow -= child->flexGrow;
          } else {
            error = raw - length;
          }
          int32_t main = makeSpec(length, EXACTLY), cross = makeSpec(crossOf(child), EXACTLY);
          child->measure(isRow() ? main : cross, isRow() ? cross : main);
        }
        line.mainSize += mainOf(child) + mainMargins(child);
      }
      if (!again || before == line.mainSize) return;
    }
  }

  void shrink(Line& line, double size) {
    while (line.shrink > 0 && size <= line.mainSize) {
      double before = line.mainSize, unit = (line.mainSize - size) / line.shrink, error = 0;
      bool again = false;
      line.mainSize = mainInsets() + line.gaps;
      for (int32_t i = line.first; i < line.first + line.count; i++) {
        NSWidget* child = items[i].child;
        if (!items[i].frozen) {
          double raw = mainOf(child) - unit * child->flexShrink + error, length = jsRound(raw);
          double limit = isRow() ? child->minWidth : child->minHeight;
          if (length < limit) {
            again = true;
            length = limit;
            items[i].frozen = true;
            line.shrink -= child->flexShrink;
          } else {
            error = raw - length;
          }
          if (isRow()) {
            // less width can make text taller
            child->measure(makeSpec(length, EXACTLY), childHeightSpec(child));
            line.crossSize = std::fmax(line.crossSize, crossOf(child) + crossMargins(child));
          } else {
            child->measure(makeSpec(child->measuredW(), EXACTLY), makeSpec(length, EXACTLY));
          }
        }
        line.mainSize += mainOf(child) + mainMargins(child);
      }
      if (!again || before == line.mainSize) return;
    }
  }

  static Line space(double size) {
    Line line;
    line.crossSize = size;
    return line;
  }

  void distributeCross(double size) {
    if (lines.size() == 1) {
      lines[0].crossSize = size - crossInsets();
      return;
    }
    double free = size - sumOfCross() - crossInsets();
    if (lines.size() < 2 || free <= 0) return;

    std::vector<Line> result;
    double error = 0;
    switch (alignContent) {
      case NS_FLEX_STRETCH:
        for (Line& line : lines) {
          double raw = line.crossSize + free / lines.size() + error;
          line.crossSize = jsRound(raw);
          error = raw - line.crossSize;
        }
        return;
      case NS_FLEX_SPACE_AROUND: {
        Line gap = space(free / (lines.size() * 2));
        for (const Line& line : lines) {
          result.push_back(gap);
          result.push_back(line);
          result.push_back(gap);
        }
        break;
      }
      case NS_FLEX_SPACE_BETWEEN:
        for (size_t i = 0; i < lines.size(); i++) {
          if (i > 0) {
            double raw = free / (lines.size() - 1) + error;
            result.push_back(space(jsRound(raw)));
            error = raw - jsRound(raw);
          }
          result.push_back(lines[i]);
        }
        break;
      case NS_FLEX_CENTER:
      case NS_FLEX_END:
        result = lines;
        result.insert(result.begin(), space(alignContent == NS_FLEX_CENTER ? free / 2 : free));
        break;
      default:
        return;
    }
    lines = std::move(result);
  }

  NSFlexAlign alignOf(const NSWidget* child) const { return child->alignSelf == NS_FLEX_AUTO ? alignItems : child->alignSelf; }

  void stretchItems() {
    for (const Line& line : lines) {
      for (int32_t i = line.first; i < line.first + line.count; i++) {
        NSWidget* child = items[i].child;
        if (alignOf(child) != NS_FLEX_STRETCH || child->fixedSize) continue;
        int32_t cross = makeSpec(line.crossSize - crossMargins(child), EXACTLY);
        if (!isRow()) {
          child->measure(cross, makeSpec(child->measuredH(), EXACTLY));
          continue;
        }
        child->measure(makeSpec(child->measuredW(), EXACTLY), cross);
      }
    }
  }

  void onLayout(int32_t width, int32_t height) override {
    bool row = isRow();
    double mainEnd = row ? width : height, crossEnd = row ? height : width;
    int mainStart = row ? LEFT : TOP, mainLast = row ? RIGHT : BOTTOM;
    int crossStart = row ? TOP : LEFT, crossLast = row ? BOTTOM : RIGHT;
    bool reverseMain = row ? (direction == NS_FLEX_ROW_REVERSE) != rtl : direction == NS_FLEX_COLUMN_REVERSE;
    bool reverseCross = row ? wrap == NS_FLEX_WRAP_REVERSE : (wrap == NS_FLEX_WRAP_REVERSE) != rtl;

    double cross = inset(reverseCross ? crossLast : crossStart);
    bool preceding = false;
    for (const Line& line : lines) {
      if (preceding) cross += crossGap();
      preceding = preceding || line.count > 0;

      double free = mainEnd - line.mainSize, between = 0;
      double main = inset(reverseMain ? mainLast : mainStart);
      switch (justify) {
        case NS_FLEX_END:
          main += free;
          break;
        case NS_FLEX_CENTER:
          main += free / 2;
          break;
        case NS_FLEX_SPACE_AROUND:
          between = line.count ? free / line.count : 0;
          main += between / 2;
          break;
        case NS_FLEX_SPACE_BETWEEN:
          between = line.count > 1 ? free / (line.count - 1) : 0;
          break;
        default:
          break;
      }
      between = std::fmax(0, between);

      for (int32_t i = line.first; i < line.first + line.count; i++) {
        NSWidget* child = items[i].child;
        if (i > line.first) main += mainGap();
        double before = child->margins[reverseMain ? mainLast : mainStart], after = child->margins[reverseMain ? mainStart : mainLast];
        double length = mainOf(child), depth = crossOf(child);
        main += before;
        double at = jsRound(reverseMain ? mainEnd - main : main) - (reverseMain ? length : 0);
        main += length + after + between;

        double offset = cross + crossOffset(child, line, reverseCross, reverseCross ? crossLast : crossStart, reverseCross ? crossStart : crossLast);
        double side = reverseCross ? crossEnd - offset - depth : offset;
        if (row) {
          child->layout(at, side, at + length, side + depth);
        } else {
          child->layout(side, at, side + depth, at + length);
        }
      }
      cross += line.crossSize;
    }
  }

  double crossOffset(const NSWidget* child, const Line& line, bool reverse, int start, int end) const {
    double before = child->margins[start], after = child->margins[end], depth = crossOf(child);
    switch (alignOf(child)) {
      case NS_FLEX_END:
        return line.crossSize - depth - after;
      case NS_FLEX_CENTER:
        return (line.crossSize - depth) / 2 + before - after;
      case NS_FLEX_BASELINE:
        if (isRow()) {
          return std::fmax(before, reverse ? line.baseline - depth + baselineOf(child) : line.baseline - baselineOf(child));
        }
        return before;
      default:
        return before;
    }
  }
};

}  // namespace

NSWidget* ns::createFlexbox(void* node, int32_t id) { return new FlexboxLayout(node, id); }

#include <algorithm>

#include "flexbox.h"
#include "widget.h"

using namespace ns;

namespace {
struct Container : NSWidget {
  using NSWidget::NSWidget;
  bool isContainer() const override { return true; }

  template <typename Visit>
  void eachVisible(Visit visit) {
    for (NSWidget* child : children) {
      if (!child->collapsed) {
        visit(child, child == children.back());
      }
    }
  }
};

struct StackLayout : Container {
  using Container::Container;
  bool isVertical = true;
  double total = 0;

  bool setParam(NSParam param, double value) override {
    if (param != NS_PARAM_ORIENTATION) return false;
    isVertical = value != 0;
    return true;
  }

  void onMeasure(int32_t w, int32_t h) override {
    double across = 0, along = 0;
    int32_t alongSpec = isVertical ? h : w, acrossSpec = isVertical ? w : h;
    double alongInsets = isVertical ? vInsets() : hInsets(), acrossInsets = isVertical ? hInsets() : vInsets();
    int32_t mode = modeOf(alongSpec) == UNSPECIFIED ? UNSPECIFIED : AT_MOST;
    double remaining = mode == UNSPECIFIED ? 0 : sizeOf(alongSpec) - alongInsets;
    int32_t childAcross = modeOf(acrossSpec) == UNSPECIFIED ? UNSPECIFIED : makeSpec(sizeOf(acrossSpec) - acrossInsets, modeOf(acrossSpec));

    eachVisible([&](NSWidget* child, bool) {
      int32_t childAlong = makeSpec(remaining, mode);
      Size size = measureChild(this, child, isVertical ? childAcross : childAlong, isVertical ? childAlong : childAcross);
      double length = isVertical ? size.height : size.width;
      across = std::fmax(across, isVertical ? size.width : size.height);
      along += length;
      remaining = std::fmax(0, remaining - length);
    });
    across += acrossInsets;
    along += alongInsets;
    total = std::fmin(std::fmax(along, isVertical ? minHeight : minWidth), isVertical ? effectiveMaxHeight : effectiveMaxWidth);
    setMeasured(isVertical ? across : along, isVertical ? along : across, w, h);
  }

  void onLayout(int32_t width, int32_t height) override {
    double l = inset(LEFT), t = inset(TOP);
    if (isVertical) {
      double r = width - inset(RIGHT);
      if (vertical == NS_ALIGN_CENTER) {
        t += (height - total) / 2;
      } else if (vertical == NS_ALIGN_BOTTOM) {
        t += height - total;
      }
      eachVisible([&](NSWidget* child, bool) {
        double length = child->measuredH() + child->vMargins();
        layoutChild(child, l, t, r, t + length);
        t += length;
      });
      return;
    }
    double b = height - inset(BOTTOM);
    NSAlign align = horizontal;
    if (align == NS_ALIGN_START || align == NS_ALIGN_END) {
      align = (align == NS_ALIGN_END) != rtl ? NS_ALIGN_RIGHT : NS_ALIGN_LEFT;
    }
    if (align == NS_ALIGN_CENTER) {
      l += (width - total) / 2;
    } else if (align == NS_ALIGN_RIGHT) {
      l += width - total;
    }
    eachVisible([&](NSWidget* child, bool) {
      double length = child->measuredW() + child->hMargins();
      layoutChild(child, l, t, l + length, b);
      l += length;
    });
  }
};

struct WrapLayout : Container {
  using Container::Container;
  bool isVertical = false;
  double itemWidth = -1, itemHeight = -1;
  std::vector<double> lengths;

  bool setParam(NSParam param, double value) override {
    switch (param) {
      case NS_PARAM_ORIENTATION:
        isVertical = value != 0;
        return true;
      case NS_PARAM_ITEM_WIDTH:
        itemWidth = value;
        return true;
      case NS_PARAM_ITEM_HEIGHT:
        itemHeight = value;
        return true;
      default:
        return false;
    }
  }

  static int32_t itemSpec(int32_t mode, double available, double item) {
    if (item > 0) return makeSpec(item, EXACTLY);
    return mode == UNSPECIFIED ? UNSPECIFIED : makeSpec(available, AT_MOST);
  }

  void onMeasure(int32_t w, int32_t h) override {
    double availableWidth = modeOf(w) == UNSPECIFIED ? INF : sizeOf(w) - hInsets();
    double availableHeight = modeOf(h) == UNSPECIFIED ? INF : sizeOf(h) - vInsets();
    int32_t childW = itemSpec(modeOf(w), availableWidth, itemWidth), childH = itemSpec(modeOf(h), availableHeight, itemHeight);
    double available = isVertical ? availableHeight : availableWidth;
    double remaining = available, line = 0, longest = 0;

    lengths.clear();
    eachVisible([&](NSWidget* child, bool) {
      Size size = measureChild(this, child, childW, childH);
      double childWidth = itemWidth > 0 ? itemWidth : size.width, childHeight = itemHeight > 0 ? itemHeight : size.height;
      double along = isVertical ? childHeight : childWidth, across = isVertical ? childWidth : childHeight;
      if (lengths.empty() || along > remaining) {
        longest = std::fmax(longest, line);
        lengths.push_back(across);
        line = along;
        remaining = available - along;
      } else {
        lengths.back() = std::fmax(lengths.back(), across);
        line += along;
        remaining -= along;
      }
    });
    longest = std::fmax(longest, line);
    double sum = 0;
    for (double length : lengths) {
      sum += length;
    }
    setMeasured((isVertical ? sum : longest) + hInsets(), (isVertical ? longest : sum) + vInsets(), w, h);
  }

  void onLayout(int32_t width, int32_t height) override {
    double startAlong = inset(isVertical ? TOP : LEFT), across = inset(isVertical ? LEFT : TOP), along = startAlong;
    double endAlong = isVertical ? height - inset(BOTTOM) : width - inset(RIGHT);
    size_t index = 0;
    bool first = true;
    eachVisible([&](NSWidget* child, bool) {
      double childWidth = itemWidth > 0 ? itemWidth : child->measuredW() + child->hMargins();
      double childHeight = itemHeight > 0 ? itemHeight : child->measuredH() + child->vMargins();
      double length = isVertical ? childHeight : childWidth;
      if (!first && along + length > endAlong && index + 1 < lengths.size()) {
        across += lengths[index++];
        along = startAlong;
      }
      first = false;
      double line = index < lengths.size() ? lengths[index] : 0;
      if (isVertical) {
        layoutChild(child, across, along, across + line, along + length);
      } else {
        layoutChild(child, along, across, along + length, across + line);
      }
      along += length;
    });
  }
};

struct DockLayout : Container {
  using Container::Container;
  bool stretchLast = true;

  bool setParam(NSParam param, double value) override {
    if (param != NS_PARAM_STRETCH_LAST_CHILD) return false;
    stretchLast = value != 0;
    return true;
  }

  static bool alongTop(NSWidget* child) { return child->dock == NS_DOCK_TOP || child->dock == NS_DOCK_BOTTOM; }

  void onMeasure(int32_t w, int32_t h) override {
    double width = 0, height = 0, usedWidth = 0, usedHeight = 0;
    int32_t wMode = modeOf(w), hMode = modeOf(h);
    double remainingWidth = wMode == UNSPECIFIED ? INF : sizeOf(w) - hInsets();
    double remainingHeight = hMode == UNSPECIFIED ? INF : sizeOf(h) - vInsets();

    eachVisible([&](NSWidget* child, bool last) {
      bool fill = stretchLast && last;
      int32_t childW = wMode == UNSPECIFIED ? UNSPECIFIED : makeSpec(remainingWidth, fill ? wMode : AT_MOST);
      int32_t childH = hMode == UNSPECIFIED ? UNSPECIFIED : makeSpec(remainingHeight, fill ? hMode : AT_MOST);
      Size size = measureChild(this, child, childW, childH);
      if (alongTop(child)) {
        remainingHeight = std::fmax(0, remainingHeight - size.height);
        usedHeight += size.height;
        width = std::fmax(width, usedWidth + size.width);
        height = std::fmax(height, usedHeight);
      } else {
        remainingWidth = std::fmax(0, remainingWidth - size.width);
        usedWidth += size.width;
        width = std::fmax(width, usedWidth);
        height = std::fmax(height, usedHeight + size.height);
      }
    });
    setMeasured(width + hInsets(), height + vInsets(), w, h);
  }

  void onLayout(int32_t width, int32_t height) override {
    double x = inset(LEFT), y = inset(TOP);
    double remainingWidth = std::fmax(0, width - hInsets()), remainingHeight = std::fmax(0, height - vInsets());

    eachVisible([&](NSWidget* child, bool last) {
      if (last && stretchLast) {
        layoutChild(child, x, y, x + remainingWidth, y + remainingHeight);
        return;
      }
      double l = x, t = y, childWidth = remainingWidth, childHeight = remainingHeight;
      if (alongTop(child)) {
        childHeight = child->measuredH() + child->vMargins();
        if (child->dock == NS_DOCK_TOP) {
          y += childHeight;
        } else {
          t = y + remainingHeight - childHeight;
        }
        remainingHeight = std::fmax(0, remainingHeight - childHeight);
      } else {
        childWidth = child->measuredW() + child->hMargins();
        if (child->dock == NS_DOCK_RIGHT) {
          l = x + remainingWidth - childWidth;
        } else {
          x += childWidth;
        }
        remainingWidth = std::fmax(0, remainingWidth - childWidth);
      }
      layoutChild(child, l, t, l + childWidth, t + childHeight);
    });
  }
};

struct AbsoluteLayout : Container {
  using Container::Container;

  void onMeasure(int32_t w, int32_t h) override {
    double width = 0, height = 0;
    eachVisible([&](NSWidget* child, bool) {
      Size size = measureChild(this, child, UNSPECIFIED, UNSPECIFIED);
      width = std::fmax(width, child->left + size.width);
      height = std::fmax(height, child->top + size.height);
    });
    setMeasured(width + hInsets(), height + vInsets(), w, h);
  }

  void onLayout(int32_t, int32_t) override {
    eachVisible([&](NSWidget* child, bool) {
      double l = inset(LEFT) + child->left, t = inset(TOP) + child->top;
      layoutChild(child, l, t, l + child->measuredW() + child->hMargins(), t + child->measuredH() + child->vMargins());
    });
  }
};

struct ContentLayout : Container {
  using Container::Container;

  static int32_t inner(int32_t spec, double insets) {
    return modeOf(spec) == UNSPECIFIED ? spec : makeSpec(sizeOf(spec) - insets, modeOf(spec));
  }

  void onMeasure(int32_t w, int32_t h) override {
    Size size;
    eachVisible([&](NSWidget* child, bool) {
      Size childSize = measureChild(this, child, inner(w, hInsets()), inner(h, vInsets()));
      size = {std::fmax(size.width, childSize.width), std::fmax(size.height, childSize.height)};
    });
    setMeasured(size.width + hInsets(), size.height + vInsets(), w, h);
  }

  void onLayout(int32_t width, int32_t height) override {
    eachVisible([&](NSWidget* child, bool) { layoutChild(child, inset(LEFT), inset(TOP), width - inset(RIGHT), height - inset(BOTTOM)); });
  }
};

struct ScrollLayout : ContentLayout {
  using ContentLayout::ContentLayout;
  bool isVertical = true;
  Size extent;

  bool setParam(NSParam param, double value) override {
    if (param != NS_PARAM_ORIENTATION) return false;
    isVertical = value != 0;
    return true;
  }

  void onMeasure(int32_t w, int32_t h) override {
    extent = {};
    eachVisible([&](NSWidget* child, bool) {
      extent = measureChild(this, child, isVertical ? inner(w, hInsets()) : UNSPECIFIED, isVertical ? UNSPECIFIED : inner(h, vInsets()));
    });
    extent.width += hInsets();
    extent.height += vInsets();
    setMeasured(extent.width, extent.height, w, h);
  }

  void onLayout(int32_t width, int32_t height) override {
    double r = isVertical ? width : std::fmax(extent.width, width), b = isVertical ? std::fmax(extent.height, height) : height;
    platform::resizeNode(content, r, b);
    eachVisible([&](NSWidget* child, bool) { layoutChild(child, inset(LEFT), inset(TOP), r - inset(RIGHT), b - inset(BOTTOM)); });
  }
};

struct ImageLayout : NSWidget {
  using NSWidget::NSWidget;
  double naturalWidth = 0, naturalHeight = 0;
  NSStretch stretch = NS_STRETCH_ASPECT_FIT;

  bool setParam(NSParam param, double value) override {
    switch (param) {
      case NS_PARAM_NATURAL_WIDTH:
        naturalWidth = value;
        return true;
      case NS_PARAM_NATURAL_HEIGHT:
        naturalHeight = value;
        return true;
      case NS_PARAM_STRETCH:
        stretch = static_cast<NSStretch>(value);
        return true;
      default:
        return false;
    }
  }

  void onMeasure(int32_t w, int32_t h) override {
    bool finiteWidth = modeOf(w) != UNSPECIFIED, finiteHeight = modeOf(h) != UNSPECIFIED;
    double width = std::fmax(0, sizeOf(w) - hInsets()), height = std::fmax(0, sizeOf(h) - vInsets());
    double scaleW = 1, scaleH = 1;
    if (naturalWidth > 0 && naturalHeight > 0 && stretch != NS_STRETCH_NONE && (finiteWidth || finiteHeight)) {
      scaleW = width / naturalWidth;
      scaleH = height / naturalHeight;
      if (!finiteWidth) {
        scaleW = scaleH;
      } else if (!finiteHeight) {
        scaleH = scaleW;
      } else if (stretch == NS_STRETCH_ASPECT_FIT) {
        scaleW = scaleH = std::fmin(scaleW, scaleH);
      } else if (stretch == NS_STRETCH_ASPECT_FILL) {
        scaleW = scaleH = std::fmax(scaleW, scaleH);
      }
    }
    double resultW = jsRound(naturalWidth * scaleW), resultH = jsRound(naturalHeight * scaleH);
    setMeasured((finiteWidth ? std::fmin(resultW, width) : resultW) + hInsets(), (finiteHeight ? std::fmin(resultH, height) : resultH) + vInsets(), w, h);
  }
};

struct GridLayout : Container {
  using Container::Container;

  struct Track {
    double value = 1;
    NSTrackType type = NS_TRACK_STAR;
    double length = 0;
    double actual = 0;
    bool unbounded = false;
    int32_t toFix = 0, fixed = 0;
    bool isAuto() const { return type == NS_TRACK_AUTO || (type == NS_TRACK_STAR && unbounded); }
    bool isStar() const { return type == NS_TRACK_STAR && !unbounded; }
  };

  struct Axis {
    std::vector<Track> requested, tracks;
    double available = 0, measured = 0;
    double starValue = 0, minStarValue = -1;
    bool stretched = false;
  };
  struct Place {
    int32_t start = 0, end = 1;
    double pixels = 0, stars = 0;
    int32_t autos = 0;
  };
  struct Item {
    NSWidget* child;
    Place column, row;
    bool measured = false;
    bool isStar() const { return column.stars > 0 || row.stars > 0; }
    bool isSpanned() const { return column.end - column.start > 1 || row.end - row.start > 1; }
  };

  Axis columns, rows;
  std::vector<Item> items;
  std::vector<double> offsets;

  static void prepare(Axis& axis, int32_t spec, double insets, bool stretch) {
    if (axis.tracks.size() != std::max<size_t>(1, axis.requested.size())) {
      axis.tracks.resize(std::max<size_t>(1, axis.requested.size()));
    }
    bool unbounded = modeOf(spec) == UNSPECIFIED;
    for (size_t i = 0; i < axis.tracks.size(); i++) {
      double actual = axis.tracks[i].actual;
      axis.tracks[i] = i < axis.requested.size() ? axis.requested[i] : Track();
      axis.tracks[i].actual = actual;
      axis.tracks[i].unbounded = unbounded;
      axis.tracks[i].length = axis.tracks[i].type == NS_TRACK_PIXEL ? axis.tracks[i].value : 0;
    }
    axis.available = std::fmax(0, sizeOf(spec) - insets);
    axis.stretched = modeOf(spec) == EXACTLY || (stretch && !unbounded);
    axis.minStarValue = -1;
    axis.starValue = -1;
  }

  static Place placeOn(Axis& axis, int32_t index, int32_t span) {
    Place place;
    int32_t count = static_cast<int32_t>(axis.tracks.size());
    place.start = std::max(0, std::min(index, count - 1));
    place.end = place.start + std::max(1, std::min(span, count - place.start));
    for (int32_t i = place.start; i < place.end; i++) {
      Track& track = axis.tracks[i];
      if (track.isAuto()) {
        place.autos++;
      } else if (track.isStar()) {
        place.stars += track.value;
      } else {
        place.pixels += track.value;
      }
    }
    if (place.autos > 0 && place.stars == 0) {
      for (int32_t i = place.start; i < place.end; i++) {
        axis.tracks[i].toFix += axis.tracks[i].isAuto();
      }
    }
    return place;
  }

  static double span(const Axis& axis, const Place& place) {
    double length = 0;
    for (int32_t i = place.start; i < place.end; i++) {
      length += axis.tracks[i].length;
    }
    return length;
  }

  static void growAutos(Axis& axis, const Place& place, double size) {
    if (place.autos == 0) return;
    double remaining = size - span(axis, place);
    if (remaining <= 0) return;
    for (int32_t i = place.start; i < place.end; i++) {
      if (axis.tracks[i].isAuto()) {
        axis.tracks[i].length += remaining / place.autos;
      }
    }
  }

  static void growStars(Axis& axis, const Place& place, double size) {
    if (axis.stretched || place.stars <= 0) return;
    for (int32_t i = place.start; i < place.end; i++) {
      if (!axis.tracks[i].isStar()) {
        size -= axis.tracks[i].length;
      }
    }
    if (size > 0) {
      axis.minStarValue = std::fmax(size / place.stars, axis.minStarValue);
    }
  }

  static void setStars(Axis& axis, double value) {
    double offset = 0, rounded = 0;
    for (Track& track : axis.tracks) {
      if (track.isStar()) {
        offset += track.value * value;
        track.length = jsRound(offset - rounded);
        rounded += track.length;
      }
    }
  }

  static void fixStars(Axis& axis) {
    double used = 0, stars = 0;
    for (const Track& track : axis.tracks) {
      if (track.type == NS_TRACK_STAR) {
        stars += track.value;
      } else {
        used += track.length;
      }
    }
    axis.starValue = stars > 0 ? std::fmax(0, axis.available - used) / stars : 0;
    setStars(axis, axis.starValue);
  }

  static bool canFix(const Axis& axis) {
    return std::all_of(axis.tracks.begin(), axis.tracks.end(), [](const Track& track) { return track.toFix == track.fixed; });
  }

  static void countFixed(Axis& axis, const Place& place) {
    if (place.autos == 0 || place.stars > 0) return;
    for (int32_t i = place.start; i < place.end; i++) {
      axis.tracks[i].fixed += axis.tracks[i].isAuto();
    }
  }

  static int32_t looseSpec(const Place& place) { return place.autos > 0 ? UNSPECIFIED : makeSpec(place.pixels, EXACTLY); }
  static int32_t starSpec(const Axis& axis, const Place& place) {
    return makeSpec(span(axis, place), place.stars > 0 && !axis.stretched ? AT_MOST : EXACTLY);
  }

  void measureItem(Item& item, int32_t w, int32_t h, bool columnFixed, bool rowFixed, bool trial = false) {
    Size size = measureChild(this, item.child, w, h);
    if (columnFixed) {
      growStars(columns, item.column, size.width);
    } else {
      growAutos(columns, item.column, size.width);
    }
    if (rowFixed) {
      growStars(rows, item.row, size.height);
    } else if (!trial) {
      growAutos(rows, item.row, size.height);
    }
    if (!trial) {
      item.measured = true;
    }
    countFixed(columns, item.column);
    countFixed(rows, item.row);
  }

  void measureStarColumns() {
    for (Item& item : items) {
      if (item.column.stars > 0 && item.row.stars == 0) {
        measureItem(item, starSpec(columns, item.column), looseSpec(item.row), true, false);
      }
    }
  }

  void onMeasure(int32_t w, int32_t h) override {
    prepare(columns, w, hInsets(), horizontal == NS_ALIGN_STRETCH);
    prepare(rows, h, vInsets(), vertical == NS_ALIGN_STRETCH);

    items.clear();
    eachVisible([&](NSWidget* child, bool) {
      items.push_back({child, placeOn(columns, child->column, child->columnSpan), placeOn(rows, child->row, child->rowSpan)});
    });
    std::stable_sort(items.begin(), items.end(), [](const Item& a, const Item& b) { return a.column.start < b.column.start; });

    for (bool spanned : {false, true}) {
      for (Item& item : items) {
        if (!item.isStar() && item.isSpanned() == spanned) {
          measureItem(item, looseSpec(item.column), looseSpec(item.row), false, false);
        }
      }
    }

    bool columnsFixed = canFix(columns), rowsFixed = canFix(rows);
    if (columnsFixed) fixStars(columns);
    if (rowsFixed) fixStars(rows);
    if (!columnsFixed && !rowsFixed) {
      for (Item& item : items) {
        if (item.row.stars > 0 && item.column.autos > 0 && item.column.stars == 0) {
          measureItem(item, UNSPECIFIED, UNSPECIFIED, false, false, true);
        }
      }
      fixStars(columns);
      measureStarColumns();
      fixStars(rows);
    } else if (!rowsFixed) {
      measureStarColumns();
      fixStars(rows);
    } else if (!columnsFixed) {
      for (Item& item : items) {
        if (item.row.stars > 0 && item.column.stars == 0) {
          measureItem(item, looseSpec(item.column), starSpec(rows, item.row), false, true);
        }
      }
      fixStars(columns);
    }
    for (Item& item : items) {
      if (!item.measured) {
        measureItem(item, starSpec(columns, item.column), starSpec(rows, item.row), true, true);
      }
    }

    for (Axis* axis : {&columns, &rows}) {
      if (!axis->stretched && axis->minStarValue != -1 && axis->minStarValue < axis->starValue) {
        setStars(*axis, axis->minStarValue);
      }
      axis->measured = 0;
      for (const Track& track : axis->tracks) {
        axis->measured += track.length;
      }
    }
    setMeasured(columns.measured + hInsets(), rows.measured + vInsets(), w, h);
  }

  static size_t placeTracks(Axis& axis, double start, std::vector<double>& offsets) {
    size_t first = offsets.size();
    double offset = start, rounded = start;
    offsets.push_back(start);
    for (Track& track : axis.tracks) {
      offset += track.length;
      track.actual = jsRound(offset - rounded);
      rounded += track.actual;
      offsets.push_back(rounded);
    }
    return first;
  }

  void onLayout(int32_t, int32_t) override {
    offsets.clear();
    size_t c = placeTracks(columns, inset(LEFT), offsets), r = placeTracks(rows, inset(TOP), offsets);
    for (Item& item : items) {
      layoutChild(item.child, offsets[c + item.column.start], offsets[r + item.row.start], offsets[c + item.column.end], offsets[r + item.row.end]);
    }
  }
};

}  // namespace

namespace ns {
NSWidget* createWidget(void* node, int32_t id, NSLayoutKind kind) {
  switch (kind) {
    case NS_LAYOUT_STACK:
      return new StackLayout(node, id);
    case NS_LAYOUT_GRID:
      return new GridLayout(node, id);
    case NS_LAYOUT_FLEXBOX:
      return createFlexbox(node, id);
    case NS_LAYOUT_WRAP:
      return new WrapLayout(node, id);
    case NS_LAYOUT_DOCK:
      return new DockLayout(node, id);
    case NS_LAYOUT_ABSOLUTE:
      return new AbsoluteLayout(node, id);
    case NS_LAYOUT_CONTENT:
      return new ContentLayout(node, id);
    case NS_LAYOUT_SCROLL:
      return new ScrollLayout(node, id);
    case NS_LAYOUT_IMAGE:
      return new ImageLayout(node, id);
    default:
      return new NSWidget(node, id);
  }
}

void gridSetTracks(NSWidget* grid, bool rows, const double* values, const int32_t* types, int32_t count) {
  auto& requested = (rows ? static_cast<GridLayout*>(grid)->rows : static_cast<GridLayout*>(grid)->columns).requested;
  requested.assign(count, {});
  for (int32_t i = 0; i < count; i++) {
    requested[i].value = values[i];
    requested[i].type = static_cast<NSTrackType>(types[i]);
  }
  grid->requestLayout();
}

double gridLength(NSWidget* grid, bool row, int32_t index) {
  const auto& tracks = (row ? static_cast<GridLayout*>(grid)->rows : static_cast<GridLayout*>(grid)->columns).tracks;
  return index >= 0 && index < static_cast<int32_t>(tracks.size()) ? tracks[index].actual : 0;
}

}  // namespace ns

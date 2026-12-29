#include "widget.h"

#include <algorithm>

using namespace ns;

namespace ns {

// anything but 0 stays visible
static double roundLength(double value) {
  double rounded = jsRound(value);
  return rounded != 0 || value == 0 ? rounded : value > 0 ? 1 : -1;
}

static double toPx(const Length& length, double fallback, double available) {
  switch (length.unit) {
    case NS_UNIT_PX:
      return length.value;
    case NS_UNIT_PERCENT:
      return available < 0 ? fallback : roundLength(available * length.value);
    default:
      return fallback;
  }
}

int32_t resolveSize(double size, double specSize, int32_t mode, int32_t childState) {
  int32_t result;
  if (mode == EXACTLY) {
    result = static_cast<int32_t>(std::ceil(specSize));
  } else if (mode == AT_MOST) {
    result = specSize < size ? static_cast<int32_t>(std::ceil(specSize)) | STATE_TOO_SMALL : static_cast<int32_t>(size);
  } else {
    result = static_cast<int32_t>(std::ceil(std::fmin(size, UNBOUNDED)));
  }
  return result | (childState & STATE_MASK);
}

static int32_t childSpec(int32_t parentSpec, double margins, double length, bool stretched, double maxLength) {
  double available = sizeOf(parentSpec);
  int32_t mode = modeOf(parentSpec);
  double size = 0;
  if (length >= 0) {
    size = mode == UNSPECIFIED ? length : std::fmin(available, length);
    mode = EXACTLY;
  } else if (mode != UNSPECIFIED) {
    size = std::fmax(0, available - margins);
    if (mode == EXACTLY && !stretched) {
      mode = AT_MOST;
    }
  }
  if (std::isfinite(maxLength) && maxLength >= 0) {
    if (mode == UNSPECIFIED) {
      size = maxLength;
      mode = AT_MOST;
    } else if (size > maxLength) {
      size = maxLength;
      if (mode == EXACTLY && length < 0) {
        mode = AT_MOST;
      }
    }
  }
  return makeSpec(size, mode);
}

Size measureChild(NSWidget* parent, NSWidget* child, int32_t w, int32_t h) {
  if (!child || child->collapsed) {
    return {};
  }
  child->updateEffective(parent ? parent->widthSpec : w, parent ? parent->heightSpec : h);
  child->measure(childSpec(w, child->hMargins(), child->effectiveWidth, child->stretchesWidth(), child->effectiveMaxWidth),
                 childSpec(h, child->vMargins(), child->effectiveHeight, child->stretchesHeight(), child->effectiveMaxHeight));
  return {jsRound(child->measuredW() + child->hMargins()), jsRound(child->measuredH() + child->vMargins())};
}

void layoutChild(NSWidget* child, double l, double t, double r, double b) {
  if (!child || child->collapsed) {
    return;
  }
  const double* m = child->margins;
  double width = child->measuredW(), height = child->measuredH();
  double x = l + m[LEFT], y = t + m[TOP];

  NSAlign vertical = child->vertical;
  if (vertical == NS_ALIGN_STRETCH && (child->effectiveHeight >= 0 || child->fixedSize)) {
    vertical = NS_ALIGN_CENTER;
  }
  switch (vertical) {
    case NS_ALIGN_TOP:
      break;
    case NS_ALIGN_CENTER:
      y = t + (b - t - height + (m[TOP] - m[BOTTOM])) / 2;
      break;
    case NS_ALIGN_BOTTOM:
      y = b - height - m[BOTTOM];
      break;
    default:
      height = std::fmax(0, b - t - child->vMargins());
      break;
  }

  NSAlign horizontal = child->horizontal;
  if (horizontal == NS_ALIGN_STRETCH && child->effectiveWidth >= 0) {
    horizontal = NS_ALIGN_CENTER;
  } else if (horizontal == NS_ALIGN_STRETCH && child->fixedSize) {
    horizontal = child->rtl ? NS_ALIGN_RIGHT : NS_ALIGN_LEFT;
  } else if (horizontal == NS_ALIGN_START) {
    horizontal = child->rtl ? NS_ALIGN_RIGHT : NS_ALIGN_LEFT;
  } else if (horizontal == NS_ALIGN_END) {
    horizontal = child->rtl ? NS_ALIGN_LEFT : NS_ALIGN_RIGHT;
  }
  switch (horizontal) {
    case NS_ALIGN_LEFT:
      break;
    case NS_ALIGN_CENTER:
      x = l + (r - l - width + (m[LEFT] - m[RIGHT])) / 2;
      break;
    case NS_ALIGN_RIGHT:
      x = r - width - m[RIGHT];
      break;
    default:
      width = std::fmax(0, r - l - child->hMargins());
      break;
  }
  child->layout(x, y, x + width, y + height);
}

}  // namespace ns

void NSWidget::insert(NSWidget* child, int32_t index) {
  if (child->parent) {
    child->parent->remove(child);
  }
  child->parent = this;
  if (index < 0 || index >= static_cast<int32_t>(children.size())) {
    children.push_back(child);
  } else {
    children.insert(children.begin() + index, child);
  }
  child->requestLayout();
}

void NSWidget::remove(NSWidget* child) {
  auto it = std::find(children.begin(), children.end(), child);
  if (it == children.end()) {
    return;
  }
  children.erase(it);
  child->parent = nullptr;
  requestLayout();
}

void NSWidget::requestLayout() {
  NSWidget* widget = this;
  for (;; widget = widget->parent) {
    widget->forceLayout = true;
    widget->cache.clear();
    if (widget->isRoot || !widget->parent) {
      break;
    }
  }
  platform::layoutRequested(widget);
}

void NSWidget::updateEffective(int32_t parentWidthSpec, int32_t parentHeightSpec) {
  double w = modeOf(parentWidthSpec) == UNSPECIFIED ? -1 : sizeOf(parentWidthSpec);
  double h = modeOf(parentHeightSpec) == UNSPECIFIED ? -1 : sizeOf(parentHeightSpec);
  effectiveWidth = toPx(width, -2, w);
  effectiveHeight = toPx(height, -2, h);
  margins[LEFT] = toPx(margin[LEFT], 0, w);
  margins[RIGHT] = toPx(margin[RIGHT], 0, w);
  margins[TOP] = toPx(margin[TOP], 0, h);
  margins[BOTTOM] = toPx(margin[BOTTOM], 0, h);
  double maxW = toPx(maxWidth, INF, w), maxH = toPx(maxHeight, INF, h);
  if (maxW != effectiveMaxWidth || maxH != effectiveMaxHeight) {
    effectiveMaxWidth = maxW;
    effectiveMaxHeight = maxH;
    forceLayout = true;
    cache.clear();
  }
}

// a leaf that needed less than offered measures the same with anything in between
static bool sameMeasure(int32_t cached, int32_t spec, int32_t measured) {
  if (modeOf(spec) != AT_MOST || modeOf(cached) == EXACTLY || (measured & STATE_MASK)) {
    return false;
  }
  return (measured & SIZE_MASK) <= sizeOf(spec) && (modeOf(cached) == UNSPECIFIED || sizeOf(spec) <= sizeOf(cached));
}

bool NSWidget::findMeasured(int32_t w, int32_t h) {
  bool leaf = !isContainer() && !customMeasure && effectiveMaxWidth == INF && effectiveMaxHeight == INF;
  for (const Measured& entry : cache) {
    if ((entry.w == w || (leaf && sameMeasure(entry.w, w, entry.width))) && (entry.h == h || (leaf && sameMeasure(entry.h, h, entry.height)))) {
      measuredWidth = entry.width;
      measuredHeight = entry.height;
      return true;
    }
  }
  return false;
}

void NSWidget::runMeasure(int32_t w, int32_t h) {
  if (paddingChanged) {
    paddingChanged = false;
    platform::padNode(this);
  }
  if (customMeasure) {
    platform::measureCustom(this, w, h);
  } else {
    onMeasure(w, h);
  }
}

void NSWidget::measure(int32_t w, int32_t h) {
  if (!forceLayout && w == widthSpec && h == heightSpec) {
    return;
  }
  widthSpec = w;
  heightSpec = h;
  layoutRequired = true;
  if (findMeasured(w, h)) {
    // the children still have the sizes of another spec
    measureBeforeLayout = isContainer() || customMeasure;
    return;
  }
  measureBeforeLayout = false;
  runMeasure(w, h);
  if (cache.size() >= 6) {
    cache.erase(cache.begin());
  }
  cache.push_back({w, h, measuredWidth, measuredHeight});
}

void NSWidget::layout(double l, double t, double r, double b) {
  if (measureBeforeLayout) {
    measureBeforeLayout = false;
    runMeasure(widthSpec, heightSpec);
  }
  Rect rect{static_cast<int32_t>(jsRound(l)), static_cast<int32_t>(jsRound(t)), static_cast<int32_t>(jsRound(r)), static_cast<int32_t>(jsRound(b))};
  bool changed = !placed || !(rect == bounds);
  bool resized = !placed || rect.width() != bounds.width() || rect.height() != bounds.height();
  bounds = rect;
  placed = true;
  if (changed || rectCleared) {
    rectCleared = false;
    platform::placeNode(this, layer ? floating : rect);
  }
  if (resized || layoutRequired) {
    layoutRequired = false;
    if (customLayout) {
      platform::layoutCustom(this, rect);
    } else {
      onLayout(rect.width(), rect.height());
    }
  }
  forceLayout = false;
  if (changed && notifyLayout) {
    platform::layoutChanged(this);
  }
}

void NSWidget::setMeasured(double w, double h, int32_t wSpec, int32_t hSpec) {
  w = std::fmin(std::fmax(w, minWidth), effectiveMaxWidth);
  h = std::fmin(std::fmax(h, minHeight), effectiveMaxHeight);
  measuredWidth = resolveSize(w, sizeOf(wSpec), modeOf(wSpec));
  measuredHeight = resolveSize(h, sizeOf(hSpec), modeOf(hSpec));
}

void NSWidget::onMeasure(int32_t w, int32_t h) {
  Size size;
  if (modeOf(w) != EXACTLY || modeOf(h) != EXACTLY) {
    size = platform::measureNode(node, w, h);
    rectCleared = true;
  }
  setMeasured(size.width, size.height, w, h);
}

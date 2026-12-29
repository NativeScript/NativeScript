#pragma once

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <limits>
#include <vector>

#include "nativescript_widgets.h"

namespace ns {
constexpr int32_t MODE_MASK = static_cast<int32_t>(0xC0000000);
constexpr int32_t UNSPECIFIED = 0;
constexpr int32_t EXACTLY = 1 << 30;
constexpr int32_t AT_MOST = static_cast<int32_t>(0x80000000);

constexpr int32_t STATE_TOO_SMALL = 0x01000000;
constexpr int32_t STATE_MASK = static_cast<int32_t>(0xFF000000);
constexpr int32_t SIZE_MASK = 0x00FFFFFF;
constexpr int32_t HEIGHT_STATE_SHIFT = 16;

constexpr double INF = std::numeric_limits<double>::infinity();
// largest size a spec holds
constexpr double UNBOUNDED = SIZE_MASK;

inline int32_t modeOf(int32_t spec) { return spec & MODE_MASK; }
inline int32_t sizeOf(int32_t spec) { return spec & ~MODE_MASK; }
inline double jsRound(double value) { return std::floor(value + 0.5); }
inline int32_t makeSpec(double size, int32_t mode) {
  double rounded = jsRound(std::fmin(std::fmax(0, size), 0x3FFFFFFF));
  return (static_cast<int32_t>(rounded) & ~MODE_MASK) | mode;
}
int32_t resolveSize(double size, double specSize, int32_t mode, int32_t childState = 0);

enum { LEFT, TOP, RIGHT, BOTTOM };

struct Length {
  double value = 0;
  NSLengthUnit unit = NS_UNIT_AUTO;
};

struct Size {
  double width = 0;
  double height = 0;
};

struct Rect {
  int32_t left = 0, top = 0, right = 0, bottom = 0;
  int32_t width() const { return right - left; }
  int32_t height() const { return bottom - top; }
  bool operator==(const Rect& o) const { return left == o.left && top == o.top && right == o.right && bottom == o.bottom; }
};

}  // namespace ns

struct NSWidget {
  NSWidget(void* node, int32_t id) : node(node), content(node), id(id) {}
  virtual ~NSWidget() = default;

  void* node;
  /** The children's parent: a scrolling node moves this one, a LAYOUT_RECT would stay. */
  void* content;
  int32_t id;
  bool ownsNode = false;
  /** The node's type while another widget could use it afterwards, and what to reset for that. */
  int32_t reusableAs = -1;
  std::vector<int32_t> touched;
  bool keepsRadius = false;
  double radius[4] = {};
  bool isRoot = false, layoutPending = false;
  bool attached = false;
  NSWidget* parent = nullptr;
  std::vector<NSWidget*> children;

  ns::Length width, height, maxWidth, maxHeight, margin[4];
  double minWidth = 0, minHeight = 0;
  double padding[4] = {}, border[4] = {};
  // set sides of a leaf, whose node takes them
  bool padded[4] = {}, paddingChanged = false;
  NSAlign horizontal = NS_ALIGN_STRETCH, vertical = NS_ALIGN_STRETCH;
  bool collapsed = false;
  bool rtl = false;
  bool fixedSize = false;

  int32_t row = 0, column = 0, rowSpan = 1, columnSpan = 1;
  NSDock dock = NS_DOCK_LEFT;
  double left = 0, top = 0;
  int32_t order = 1;
  double flexGrow = 0, flexShrink = 1;
  bool wrapBefore = false;
  NSFlexAlign alignSelf = NS_FLEX_AUTO;

  double effectiveWidth = -2, effectiveHeight = -2;
  double effectiveMaxWidth = ns::INF, effectiveMaxHeight = ns::INF;
  double margins[4] = {};

  bool customMeasure = false, customLayout = false;
  bool notifyLayout = false;
  int32_t widthSpec = 0, heightSpec = 0;
  int32_t measuredWidth = 0, measuredHeight = 0;
  ns::Rect bounds;
  /** Where it is in `layer`, while drawn there instead of in its parent. */
  NSWidget* layer = nullptr;
  ns::Rect floating;

  int32_t measuredW() const { return measuredWidth & ns::SIZE_MASK; }
  int32_t measuredH() const { return measuredHeight & ns::SIZE_MASK; }
  int32_t measuredState() const {
    return (measuredWidth & ns::STATE_MASK) | ((measuredHeight >> ns::HEIGHT_STATE_SHIFT) & (ns::STATE_MASK >> ns::HEIGHT_STATE_SHIFT));
  }
  double hMargins() const { return margins[ns::LEFT] + margins[ns::RIGHT]; }
  double vMargins() const { return margins[ns::TOP] + margins[ns::BOTTOM]; }
  double inset(int side) const { return padding[side] + border[side]; }
  double hInsets() const { return inset(ns::LEFT) + inset(ns::RIGHT); }
  double vInsets() const { return inset(ns::TOP) + inset(ns::BOTTOM); }

  bool stretchesWidth() const { return horizontal == NS_ALIGN_STRETCH && !fixedSize; }
  bool stretchesHeight() const { return vertical == NS_ALIGN_STRETCH && !fixedSize; }

  void insert(NSWidget* child, int32_t index);
  void remove(NSWidget* child);
  void requestLayout();
  void updateEffective(int32_t parentWidthSpec, int32_t parentHeightSpec);
  void measure(int32_t w, int32_t h);
  void layout(double l, double t, double r, double b);
  void setMeasured(double w, double h, int32_t wSpec, int32_t hSpec);

  virtual void onMeasure(int32_t w, int32_t h);
  virtual void onLayout(int32_t width, int32_t height) {}
  virtual bool setParam(NSParam param, double value) { return false; }
  virtual bool isContainer() const { return false; }

  bool layoutRequested() const { return forceLayout; }

 private:
  struct Measured {
    int32_t w, h, width, height;
  };
  bool findMeasured(int32_t w, int32_t h);
  void runMeasure(int32_t w, int32_t h);

  std::vector<Measured> cache;
  bool forceLayout = true;
  bool layoutRequired = true;
  bool measureBeforeLayout = false;
  bool placed = false;
  // measuring drops the node's rect
  bool rectCleared = false;
};

namespace ns {
Size measureChild(NSWidget* parent, NSWidget* child, int32_t w, int32_t h);
void layoutChild(NSWidget* child, double l, double t, double r, double b);
NSWidget* createWidget(void* node, int32_t id, NSLayoutKind kind);
double gridLength(NSWidget* grid, bool row, int32_t index);
void gridSetTracks(NSWidget* grid, bool rows, const double* values, const int32_t* types, int32_t count);

namespace platform {
Size measureNode(void* node, int32_t w, int32_t h);
void padNode(NSWidget* leaf);
void placeNode(NSWidget* widget, const Rect& rect);
void resizeNode(void* node, double width, double height);
void measureCustom(NSWidget* widget, int32_t w, int32_t h);
void layoutCustom(NSWidget* widget, const Rect& rect);
void layoutChanged(NSWidget* widget);
void layoutRequested(NSWidget* root);
}  // namespace platform

}  // namespace ns

#include <arkui/native_interface.h>
#include <arkui/native_node.h>
#include <arkui/native_type.h>
#include <dlfcn.h>

#include <algorithm>
#include <chrono>
#include <unordered_map>

#include "widget.h"

using namespace ns;

static ArkUI_NativeNodeAPI_1* ui;
static NSWidgetCallbacks callbacks;
static ArkUI_LayoutConstraint* constraint;
static int32_t inPass = 0;

static ArkUI_NodeHandle handleOf(void* node) { return static_cast<ArkUI_NodeHandle>(node); }
static ArkUI_NodeHandle handleOf(NSWidget* widget) { return handleOf(widget->node); }

Size platform::measureNode(void* node, int32_t w, int32_t h) {
  // a node with a rect measures as that rect
  ui->resetAttribute(handleOf(node), NODE_LAYOUT_RECT);
  int32_t maxWidth = modeOf(w) == UNSPECIFIED ? SIZE_MASK : sizeOf(w), maxHeight = modeOf(h) == UNSPECIFIED ? SIZE_MASK : sizeOf(h);
  OH_ArkUI_LayoutConstraint_SetMaxWidth(constraint, maxWidth);
  OH_ArkUI_LayoutConstraint_SetMaxHeight(constraint, maxHeight);
  OH_ArkUI_LayoutConstraint_SetMinWidth(constraint, modeOf(w) == EXACTLY ? maxWidth : 0);
  OH_ArkUI_LayoutConstraint_SetMinHeight(constraint, modeOf(h) == EXACTLY ? maxHeight : 0);
  ui->measureNode(handleOf(node), constraint);
  ArkUI_IntSize size = ui->getMeasuredSize(handleOf(node));
  return {std::fmax(0, size.width), std::fmax(0, size.height)};
}

static bool animating = false;

void platform::placeNode(NSWidget* widget, const Rect& rect) {
  if (animating) ns_widget_expose(widget);
  ArkUI_NumberValue values[] = {{.i32 = rect.left}, {.i32 = rect.top}, {.i32 = std::max(0, rect.width())}, {.i32 = std::max(0, rect.height())}};
  ArkUI_AttributeItem item = {values, 4, nullptr, nullptr};
  ui->setAttribute(handleOf(widget), NODE_LAYOUT_RECT, &item);
}

void platform::resizeNode(void* node, double width, double height) {
  ArkUI_NumberValue value = {.f32 = static_cast<float>(width)};
  ArkUI_AttributeItem item = {&value, 1, nullptr, nullptr};
  ui->setAttribute(handleOf(node), NODE_WIDTH, &item);
  value.f32 = static_cast<float>(height);
  ui->setAttribute(handleOf(node), NODE_HEIGHT, &item);
}

void platform::padNode(NSWidget* leaf) {
  ArkUI_NodeHandle node = handleOf(leaf);
  bool* set = leaf->padded;
  ui->resetAttribute(node, NODE_PADDING);
  if (!set[LEFT] && !set[TOP] && !set[RIGHT] && !set[BOTTOM]) return;
  // top, right, bottom, left
  const int sides[] = {TOP, RIGHT, BOTTOM, LEFT};
  const ArkUI_AttributeItem* defaults = ui->getAttribute(node, NODE_PADDING);
  ArkUI_NumberValue values[4];
  for (int i = 0; i < 4; i++) {
    values[i].f32 = set[sides[i]] ? static_cast<float>(leaf->padding[sides[i]]) : defaults && defaults->size == 4 ? defaults->value[i].f32 : 0;
  }
  ArkUI_AttributeItem item = {values, 4, nullptr, nullptr};
  ui->setAttribute(node, NODE_PADDING, &item);
}

static void insertNode(void* parent, void* child, void* before) {
  if (before) {
    ui->insertChildBefore(handleOf(parent), handleOf(child), handleOf(before));
  } else {
    ui->addChild(handleOf(parent), handleOf(child));
  }
}

static void removeNode(void* parent, void* child) { ui->removeChild(handleOf(parent), handleOf(child)); }

static void attach(NSWidget* parent, NSWidget* child) {
  void* before = nullptr;
  bool found = false;
  for (NSWidget* sibling : parent->children) {
    if (found && sibling->attached && !sibling->layer) {
      before = sibling->node;
      break;
    }
    found = found || sibling == child;
  }
  child->attached = true;
  insertNode(parent->content, child->node, before);
}

static void detach(NSWidget* parent, NSWidget* child) {
  removeNode(child->layer ? child->layer->content : parent->content, child->node);
  child->layer = nullptr;
}

void platform::measureCustom(NSWidget* widget, int32_t w, int32_t h) {
  if (callbacks.measure) callbacks.measure(widget->id, w, h);
}

void platform::layoutCustom(NSWidget* widget, const Rect& rect) {
  if (callbacks.layout) callbacks.layout(widget->id, rect.left, rect.top, rect.right, rect.bottom);
}

void platform::layoutRequested(NSWidget* root) {
  if (inPass || !root->isRoot || root->layoutPending || !callbacks.layoutRequested) return;
  root->layoutPending = true;
  callbacks.layoutRequested(root->id);
}

static std::vector<int32_t> changed;

void platform::layoutChanged(NSWidget* widget) { changed.push_back(widget->id); }

static void reportChanged() {
  std::vector<int32_t> ids;
  ids.swap(changed);
  for (int32_t id : ids) {
    callbacks.layoutChanged(id);
  }
}

// ArkUI takes long to destroy a node: ns_nodes_dispose does it between frames
struct Released {
  void* node;
  int32_t type;
  std::vector<int32_t> touched;
};

static std::vector<Released> disposed;
static std::unordered_map<int32_t, std::vector<void*>> spare;
constexpr size_t MAX_SPARE = 256;
static void* taken = nullptr;
static int32_t takenType = -1;

static void disposeNode(void* node) { disposed.push_back({node, -1, {}}); }

static void restoreRadius(void* data);

static void onEvent(ArkUI_NodeEvent* event) {
  auto* widget = static_cast<NSWidget*>(OH_ArkUI_NodeEvent_GetUserData(event));
  if (!widget || !callbacks.event) return;
  if (widget->keepsRadius && OH_ArkUI_NodeEvent_GetEventType(event) == NODE_EVENT_ON_AREA_CHANGE) restoreRadius(widget);
  callbacks.event(widget->id, OH_ArkUI_NodeEvent_GetEventType(event), event);
}

static int32_t set(NSWidget* widget, int32_t attribute, const ArkUI_NumberValue* values, int32_t count, const char* string = nullptr, void* object = nullptr) {
  if (widget->reusableAs != -1) {
    if (animating || object) {
      widget->reusableAs = -1;
    } else if (std::find(widget->touched.begin(), widget->touched.end(), attribute) == widget->touched.end()) {
      widget->touched.push_back(attribute);
    }
  }
  ArkUI_AttributeItem item = {values, count, string, object};
  return ui->setAttribute(handleOf(widget), static_cast<ArkUI_NodeAttributeType>(attribute), &item);
}

static const ArkUI_AttributeItem* get(NSWidget* widget, int32_t attribute) {
  return ui->getAttribute(handleOf(widget), static_cast<ArkUI_NodeAttributeType>(attribute));
}

static ArkUI_NumberValue f32(double value) { return {.f32 = static_cast<float>(value)}; }

static void restoreRadius(void* data) {
  auto* widget = static_cast<NSWidget*>(data);
  const double* radius = widget->radius;
  ns_widget_set_floats(widget, NODE_BORDER_RADIUS, radius[0], radius[1], radius[2], radius[3]);
}

// API 15
static auto* registerLayoutCallback = reinterpret_cast<int32_t (*)(ArkUI_NodeHandle, void*, void (*)(void*))>(dlsym(RTLD_DEFAULT, "OH_ArkUI_RegisterLayoutCallbackOnNodeHandle"));
static auto* unregisterLayoutCallback = reinterpret_cast<int32_t (*)(ArkUI_NodeHandle)>(dlsym(RTLD_DEFAULT, "OH_ArkUI_UnregisterLayoutCallbackOnNodeHandle"));

static void setKeepsRadius(NSWidget* widget, bool keep) {
  if (widget->keepsRadius == keep) return;
  widget->keepsRadius = keep;
  ArkUI_NodeHandle node = handleOf(widget);
  if (registerLayoutCallback && unregisterLayoutCallback) {
    keep ? registerLayoutCallback(node, widget, restoreRadius) : unregisterLayoutCallback(node);
  } else if (keep) {
    ui->registerNodeEvent(node, NODE_EVENT_ON_AREA_CHANGE, 0, widget);
  } else {
    ui->unregisterNodeEvent(node, NODE_EVENT_ON_AREA_CHANGE);
  }
}

extern "C" {

void ns_widgets_init(const NSWidgetCallbacks* value) {
  callbacks = *value;
  if (!ui) {
    ui = static_cast<ArkUI_NativeNodeAPI_1*>(OH_ArkUI_QueryModuleInterfaceByName(ARKUI_NATIVE_NODE, "ArkUI_NativeNodeAPI_1"));
    constraint = OH_ArkUI_LayoutConstraint_Create();
  }
}

void* ns_node_create(int32_t type) {
  ArkUI_NodeHandle node = ui->createNode(static_cast<ArkUI_NodeType>(type));
  if (node) ui->setLengthMetricUnit(node, ARKUI_LENGTH_METRIC_UNIT_PX);
  return node;
}

void* ns_node_take(int32_t type) {
  auto& nodes = spare[type];
  if (nodes.empty()) {
    taken = ns_node_create(type);
  } else {
    taken = nodes.back();
    nodes.pop_back();
  }
  takenType = type;
  return taken;
}

void ns_nodes_animating(bool value) { animating = value; }
void ns_widget_expose(NSWidget* widget) { widget->reusableAs = -1; }

NSWidget* ns_widget_create(void* node, NSLayoutKind layout, int32_t id, bool owned) {
  if (!node) return nullptr;
  NSWidget* widget = createWidget(node, id, layout);
  widget->ownsNode = owned;
  if (owned && node == taken) widget->reusableAs = takenType;
  taken = nullptr;
  if (layout == NS_LAYOUT_SCROLL) {
    widget->content = ns_node_create(ARKUI_NODE_STACK);
    insertNode(node, widget->content, nullptr);
  }
  if (widget->isContainer()) ns_widget_set_int(widget, NODE_CLIP, 1);
  ui->addNodeEventReceiver(handleOf(node), onEvent);
  return widget;
}

void ns_widget_destroy(NSWidget* widget) {
  if (!widget) return;
  if (widget->parent) ns_widget_remove(widget->parent, widget);
  for (NSWidget* child : widget->children) {
    child->parent = nullptr;
    if (child->attached) detach(widget, child);
    child->attached = false;
  }
  setKeepsRadius(widget, false);
  ui->removeNodeEventReceiver(handleOf(widget), onEvent);
  if (widget->content != widget->node) {
    removeNode(widget->node, widget->content);
    disposeNode(widget->content);
  }
  if (widget->ownsNode) disposed.push_back({widget->node, widget->reusableAs, std::move(widget->touched)});
  delete widget;
}

bool ns_nodes_dispose(double milliseconds) {
  auto end = std::chrono::steady_clock::now() + std::chrono::duration<double, std::milli>(milliseconds);
  // a share of the backlog keeps it bounded
  size_t keep = disposed.size() - disposed.size() / 8;
  while (!disposed.empty() && (disposed.size() > keep || std::chrono::steady_clock::now() < end)) {
    Released released = std::move(disposed.back());
    disposed.pop_back();
    ArkUI_NodeHandle node = handleOf(released.node);
    if (released.type == -1 || spare[released.type].size() >= MAX_SPARE) {
      ui->disposeNode(node);
      continue;
    }
    for (int32_t attribute : released.touched) ui->resetAttribute(node, static_cast<ArkUI_NodeAttributeType>(attribute));
    ui->resetAttribute(node, NODE_LAYOUT_RECT);
    ui->resetAttribute(node, NODE_PADDING);
    spare[released.type].push_back(node);
  }
  return !disposed.empty();
}

void* ns_widget_node(NSWidget* widget) { return widget->node; }

void ns_widget_insert(NSWidget* parent, NSWidget* child, int32_t index) {
  if (child->parent) ns_widget_remove(child->parent, child);
  parent->insert(child, index);
  attach(parent, child);
}

void ns_widget_remove(NSWidget* parent, NSWidget* child) {
  if (child->parent != parent) return;
  parent->remove(child);
  if (child->attached) {
    child->attached = false;
    detach(parent, child);
  }
}

void ns_widget_float(NSWidget* widget, NSWidget* layer, int32_t left, int32_t top, int32_t right, int32_t bottom) {
  if (!widget->parent || !widget->attached) return;
  if (widget->layer != layer) {
    detach(widget->parent, widget);
    insertNode(layer->content, widget->node, nullptr);
    widget->layer = layer;
  }
  widget->floating = {left, top, right, bottom};
  platform::placeNode(widget, widget->floating);
}

void ns_widget_land(NSWidget* widget) {
  if (!widget->layer) return;
  detach(widget->parent, widget);
  attach(widget->parent, widget);
  platform::placeNode(widget, widget->bounds);
}

void ns_widget_adopt(NSWidget* parent, NSWidget* child) { parent->insert(child, -1); }

void ns_widget_set_custom(NSWidget* widget, bool measure, bool layout) {
  widget->customMeasure = measure;
  widget->customLayout = layout;
}

void ns_widget_notify_layout(NSWidget* widget, bool notify) { widget->notifyLayout = notify; }
void ns_widget_set_root(NSWidget* widget, bool root) { widget->isRoot = root; }
void ns_widget_request_layout(NSWidget* widget) { widget->requestLayout(); }
bool ns_widget_layout_requested(NSWidget* widget) { return widget->layoutRequested(); }

void ns_widget_layout_root(NSWidget* root, int32_t width, int32_t height) {
  inPass++;
  root->layoutPending = false;
  measureChild(nullptr, root, makeSpec(width, EXACTLY), makeSpec(height, EXACTLY));
  layoutChild(root, 0, 0, width, height);
  if (--inPass == 0) reportChanged();
}

void ns_widget_measure(NSWidget* widget, int32_t width, int32_t height) {
  inPass++;
  widget->layoutPending = false;
  widget->measure(width, height);
  inPass--;
}

void ns_widget_layout(NSWidget* widget, double left, double top, double right, double bottom) {
  inPass++;
  widget->layout(left, top, right, bottom);
  if (--inPass == 0) reportChanged();
}

void ns_widget_on_measure(NSWidget* widget, int32_t width, int32_t height) { widget->onMeasure(width, height); }
void ns_widget_on_layout(NSWidget* widget, int32_t left, int32_t top, int32_t right, int32_t bottom) { widget->onLayout(right - left, bottom - top); }

void ns_widget_measure_child(NSWidget* parent, NSWidget* child, int32_t width, int32_t height) {
  inPass++;
  if (!parent) child->layoutPending = false;
  measureChild(parent, child, width, height);
  inPass--;
}

void ns_widget_layout_child(NSWidget* child, double left, double top, double right, double bottom) {
  inPass++;
  layoutChild(child, left, top, right, bottom);
  if (--inPass == 0) reportChanged();
}

void ns_widget_set_measured(NSWidget* widget, int32_t width, int32_t height) {
  widget->measuredWidth = width;
  widget->measuredHeight = height;
}

int32_t ns_widget_measured_width(NSWidget* widget) { return widget->measuredWidth; }
int32_t ns_widget_measured_height(NSWidget* widget) { return widget->measuredHeight; }
int32_t ns_widget_left(NSWidget* widget) { return widget->bounds.left; }
int32_t ns_widget_top(NSWidget* widget) { return widget->bounds.top; }
int32_t ns_widget_right(NSWidget* widget) { return widget->bounds.right; }
int32_t ns_widget_bottom(NSWidget* widget) { return widget->bounds.bottom; }

int32_t ns_widget_set_float(NSWidget* widget, int32_t attribute, double value) {
  ArkUI_NumberValue values[] = {f32(value)};
  return set(widget, attribute, values, 1);
}

int32_t ns_widget_set_floats(NSWidget* widget, int32_t attribute, double a, double b, double c, double d) {
  ArkUI_NumberValue values[] = {f32(a), f32(b), f32(c), f32(d)};
  return set(widget, attribute, values, 4);
}

int32_t ns_widget_set_floats2(NSWidget* widget, int32_t attribute, double a, double b) {
  ArkUI_NumberValue values[] = {f32(a), f32(b)};
  return set(widget, attribute, values, 2);
}

int32_t ns_widget_set_int(NSWidget* widget, int32_t attribute, int32_t value) {
  ArkUI_NumberValue values[] = {{.i32 = value}};
  return set(widget, attribute, values, 1);
}

int32_t ns_widget_set_int2(NSWidget* widget, int32_t attribute, int32_t a, int32_t b) {
  ArkUI_NumberValue values[] = {{.i32 = a}, {.i32 = b}};
  return set(widget, attribute, values, 2);
}

int32_t ns_widget_set_color(NSWidget* widget, int32_t attribute, uint32_t value) {
  ArkUI_NumberValue values[] = {{.u32 = value}};
  return set(widget, attribute, values, 1);
}

int32_t ns_widget_set_colors(NSWidget* widget, int32_t attribute, uint32_t a, uint32_t b, uint32_t c, uint32_t d) {
  ArkUI_NumberValue values[] = {{.u32 = a}, {.u32 = b}, {.u32 = c}, {.u32 = d}};
  return set(widget, attribute, values, 4);
}

int32_t ns_widget_set_border_widths(NSWidget* widget, double top, double right, double bottom, double left) {
  widget->border[TOP] = top;
  widget->border[RIGHT] = right;
  widget->border[BOTTOM] = bottom;
  widget->border[LEFT] = left;
  widget->requestLayout();
  return ns_widget_set_floats(widget, NODE_BORDER_WIDTH, top, right, bottom, left);
}

bool ns_widget_keep_radius(NSWidget* widget, double topLeft, double topRight, double bottomLeft, double bottomRight) {
  const double radius[] = {topLeft, topRight, bottomLeft, bottomRight};
  std::copy(radius, radius + 4, widget->radius);
  setKeepsRadius(widget, topLeft || topRight || bottomLeft || bottomRight);
  return !widget->keepsRadius || registerLayoutCallback;
}

int32_t ns_widget_set_string(NSWidget* widget, int32_t attribute, const char* value) { return set(widget, attribute, nullptr, 0, value); }
int32_t ns_widget_set_object(NSWidget* widget, int32_t attribute, void* value) { return set(widget, attribute, nullptr, 0, nullptr, value); }

int32_t ns_widget_set_values(NSWidget* widget, int32_t attribute, const void* values, int32_t count, const char* string, void* object) {
  return set(widget, attribute, static_cast<const ArkUI_NumberValue*>(values), count, string, object);
}

int32_t ns_widget_reset(NSWidget* widget, int32_t attribute) {
  return ui->resetAttribute(handleOf(widget), static_cast<ArkUI_NodeAttributeType>(attribute));
}

double ns_widget_get_float(NSWidget* widget, int32_t attribute, int32_t index) {
  const ArkUI_AttributeItem* item = get(widget, attribute);
  return item && index < item->size ? item->value[index].f32 : 0;
}

int32_t ns_widget_get_int(NSWidget* widget, int32_t attribute, int32_t index) {
  const ArkUI_AttributeItem* item = get(widget, attribute);
  return item && index < item->size ? item->value[index].i32 : 0;
}

const char* ns_widget_get_string(NSWidget* widget, int32_t attribute) {
  const ArkUI_AttributeItem* item = get(widget, attribute);
  return item ? item->string : nullptr;
}

int32_t ns_widget_on(NSWidget* widget, int32_t eventType) {
  ns_widget_expose(widget);
  return ui->registerNodeEvent(handleOf(widget), static_cast<ArkUI_NodeEventType>(eventType), widget->id, widget);
}

void ns_widget_off(NSWidget* widget, int32_t eventType) { ui->unregisterNodeEvent(handleOf(widget), static_cast<ArkUI_NodeEventType>(eventType)); }

static ArkUI_NumberValue eventValue(void* event, int32_t index) {
  ArkUI_NumberValue value = {.i32 = 0};
  if (auto* component = OH_ArkUI_NodeEvent_GetNodeComponentEvent(static_cast<ArkUI_NodeEvent*>(event))) value = component->data[index];
  return value;
}

double ns_event_float(void* event, int32_t index) { return eventValue(event, index).f32; }
int32_t ns_event_int(void* event, int32_t index) { return eventValue(event, index).i32; }

const char* ns_event_string(void* event) {
  auto* string = OH_ArkUI_NodeEvent_GetStringAsyncEvent(static_cast<ArkUI_NodeEvent*>(event));
  return string ? string->pStr : nullptr;
}

void ns_event_return(void* event, int32_t value) {
  ArkUI_NumberValue result = {.i32 = value};
  OH_ArkUI_NodeEvent_SetReturnNumberValue(static_cast<ArkUI_NodeEvent*>(event), &result, 1);
}

}  // extern "C"

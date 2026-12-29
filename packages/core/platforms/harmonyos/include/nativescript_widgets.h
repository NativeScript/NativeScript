#pragma once

#include <stdbool.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif
#pragma GCC visibility push(default)

/** An ArkUI node laid out by NativeScript. Sizes and positions are in px. */
typedef struct NSWidget NSWidget;

typedef enum {
  /** Measured by ArkUI. */
  NS_LAYOUT_NONE,
  NS_LAYOUT_STACK,
  NS_LAYOUT_GRID,
  NS_LAYOUT_FLEXBOX,
  NS_LAYOUT_WRAP,
  NS_LAYOUT_DOCK,
  NS_LAYOUT_ABSOLUTE,
  NS_LAYOUT_CONTENT,
  /** One child, unbounded along the orientation. */
  NS_LAYOUT_SCROLL,
  /** Sized from NS_PARAM_NATURAL_WIDTH/HEIGHT and NS_PARAM_STRETCH. */
  NS_LAYOUT_IMAGE,
} NSLayoutKind;

typedef enum { NS_UNIT_AUTO, NS_UNIT_PX, NS_UNIT_PERCENT } NSLengthUnit;

typedef enum {
  NS_LENGTH_WIDTH,
  NS_LENGTH_HEIGHT,
  NS_LENGTH_MAX_WIDTH,
  NS_LENGTH_MAX_HEIGHT,
  NS_LENGTH_MARGIN_LEFT,
  NS_LENGTH_MARGIN_TOP,
  NS_LENGTH_MARGIN_RIGHT,
  NS_LENGTH_MARGIN_BOTTOM,
} NSLengthParam;

typedef enum {
  NS_PARAM_MIN_WIDTH,
  NS_PARAM_MIN_HEIGHT,
  /** NAN on a node without a layout: ArkUI's own. */
  NS_PARAM_PADDING_LEFT,
  NS_PARAM_PADDING_TOP,
  NS_PARAM_PADDING_RIGHT,
  NS_PARAM_PADDING_BOTTOM,
  NS_PARAM_BORDER_LEFT,
  NS_PARAM_BORDER_TOP,
  NS_PARAM_BORDER_RIGHT,
  NS_PARAM_BORDER_BOTTOM,
  NS_PARAM_HORIZONTAL_ALIGNMENT,
  NS_PARAM_VERTICAL_ALIGNMENT,
  NS_PARAM_COLLAPSED,
  NS_PARAM_RTL,

  NS_PARAM_ROW,
  NS_PARAM_COLUMN,
  NS_PARAM_ROW_SPAN,
  NS_PARAM_COLUMN_SPAN,
  NS_PARAM_DOCK,
  NS_PARAM_LEFT,
  NS_PARAM_TOP,
  NS_PARAM_ORDER,
  NS_PARAM_FLEX_GROW,
  NS_PARAM_FLEX_SHRINK,
  NS_PARAM_FLEX_WRAP_BEFORE,
  NS_PARAM_ALIGN_SELF,

  /** 1 for vertical */
  NS_PARAM_ORIENTATION,
  NS_PARAM_ITEM_WIDTH,
  NS_PARAM_ITEM_HEIGHT,
  NS_PARAM_STRETCH_LAST_CHILD,
  NS_PARAM_FLEX_DIRECTION,
  NS_PARAM_FLEX_WRAP,
  NS_PARAM_JUSTIFY_CONTENT,
  NS_PARAM_ALIGN_ITEMS,
  NS_PARAM_ALIGN_CONTENT,
  NS_PARAM_ROW_GAP,
  NS_PARAM_COLUMN_GAP,
  NS_PARAM_NATURAL_WIDTH,
  NS_PARAM_NATURAL_HEIGHT,
  NS_PARAM_STRETCH,
  /** 1 for controls that stretching would distort: they keep their size. */
  NS_PARAM_FIXED_SIZE,
} NSParam;

typedef enum { NS_ALIGN_STRETCH, NS_ALIGN_LEFT, NS_ALIGN_TOP, NS_ALIGN_CENTER, NS_ALIGN_RIGHT, NS_ALIGN_BOTTOM, NS_ALIGN_START, NS_ALIGN_END } NSAlign;
typedef enum { NS_DOCK_LEFT, NS_DOCK_TOP, NS_DOCK_RIGHT, NS_DOCK_BOTTOM } NSDock;
typedef enum { NS_TRACK_AUTO, NS_TRACK_PIXEL, NS_TRACK_STAR } NSTrackType;
typedef enum { NS_FLEX_ROW, NS_FLEX_ROW_REVERSE, NS_FLEX_COLUMN, NS_FLEX_COLUMN_REVERSE } NSFlexDirection;
typedef enum { NS_FLEX_NOWRAP, NS_FLEX_WRAP, NS_FLEX_WRAP_REVERSE } NSFlexWrap;
typedef enum {
  NS_FLEX_AUTO,
  NS_FLEX_START,
  NS_FLEX_END,
  NS_FLEX_CENTER,
  NS_FLEX_BASELINE,
  NS_FLEX_STRETCH,
  NS_FLEX_SPACE_BETWEEN,
  NS_FLEX_SPACE_AROUND,
} NSFlexAlign;
typedef enum { NS_STRETCH_NONE, NS_STRETCH_FILL, NS_STRETCH_ASPECT_FIT, NS_STRETCH_ASPECT_FILL } NSStretch;

/** `id` is the widget's id, and `width`/`height` are measure specs. */
typedef void (*NSMeasureCallback)(int32_t id, int32_t width, int32_t height);
typedef void (*NSLayoutCallback)(int32_t id, int32_t left, int32_t top, int32_t right, int32_t bottom);
typedef void (*NSWidgetCallback)(int32_t id);
/** `event` is an ArkUI_NodeEvent. */
typedef void (*NSEventCallback)(int32_t id, int32_t type, void *event);

typedef struct {
  NSMeasureCallback measure;
  NSLayoutCallback layout;
  NSWidgetCallback layoutChanged;
  NSWidgetCallback layoutRequested;
  NSEventCallback event;
} NSWidgetCallbacks;

void ns_widgets_init(const NSWidgetCallbacks *callbacks);

void *ns_node_create(int32_t type);
/** A spare node of a destroyed widget, or a new one. For ns_widget_create, before any other node is taken. */
void *ns_node_take(int32_t type);
/** Whether attributes are being set for an animation, which may outlive the widget. */
void ns_nodes_animating(bool value);
/** The node may change in ways unknown here, and can't be reused. */
void ns_widget_expose(NSWidget *widget);
/** `owned`: destroying the widget lets ns_nodes_dispose take the node. Layouts clip their children. */
NSWidget *ns_widget_create(void *node, NSLayoutKind layout, int32_t id, bool owned);
void ns_widget_destroy(NSWidget *widget);
void *ns_widget_node(NSWidget *widget);
/** Disposes nodes of destroyed widgets, or keeps them for ns_node_take, for about that long. Returns whether any are left. */
bool ns_nodes_dispose(double milliseconds);

/** An `index` past the end appends. */
void ns_widget_insert(NSWidget *parent, NSWidget *child, int32_t index);
void ns_widget_remove(NSWidget *parent, NSWidget *child);
/** Lays the child out without adding its node, which another node hosts. */
void ns_widget_adopt(NSWidget *parent, NSWidget *child);
/** Draws the widget above `layer`'s children, at that place in it, until it lands in its parent again. */
void ns_widget_float(NSWidget *widget, NSWidget *layer, int32_t left, int32_t top, int32_t right, int32_t bottom);
void ns_widget_land(NSWidget *widget);

void ns_widget_set_length(NSWidget *widget, NSLengthParam param, double value, NSLengthUnit unit);
void ns_widget_set_param(NSWidget *widget, NSParam param, double value);
void ns_widget_set_margins(NSWidget *widget, double left, double top, double right, double bottom);
void ns_grid_set_rows(NSWidget *grid, const double *values, const int32_t *types, int32_t count);
void ns_grid_set_columns(NSWidget *grid, const double *values, const int32_t *types, int32_t count);
double ns_grid_row_height(NSWidget *grid, int32_t index);
double ns_grid_column_width(NSWidget *grid, int32_t index);

void ns_widget_set_custom(NSWidget *widget, bool measure, bool layout);
void ns_widget_notify_layout(NSWidget *widget, bool notify);

/** Reports layoutRequested once until it is laid out. */
void ns_widget_set_root(NSWidget *widget, bool root);
void ns_widget_request_layout(NSWidget *widget);
bool ns_widget_layout_requested(NSWidget *widget);
void ns_widget_layout_root(NSWidget *root, int32_t width, int32_t height);
void ns_widget_measure(NSWidget *widget, int32_t width, int32_t height);
void ns_widget_layout(NSWidget *widget, double left, double top, double right, double bottom);
/** For custom widgets to extend the native behaviour. */
void ns_widget_on_measure(NSWidget *widget, int32_t width, int32_t height);
void ns_widget_on_layout(NSWidget *widget, int32_t left, int32_t top, int32_t right, int32_t bottom);
void ns_widget_measure_child(NSWidget *parent, NSWidget *child, int32_t width, int32_t height);
void ns_widget_layout_child(NSWidget *child, double left, double top, double right, double bottom);
void ns_widget_set_measured(NSWidget *widget, int32_t width, int32_t height);

int32_t ns_widget_measured_width(NSWidget *widget);
int32_t ns_widget_measured_height(NSWidget *widget);
int32_t ns_widget_left(NSWidget *widget);
int32_t ns_widget_top(NSWidget *widget);
int32_t ns_widget_right(NSWidget *widget);
int32_t ns_widget_bottom(NSWidget *widget);

/** These return an ArkUI error code. */
int32_t ns_widget_set_float(NSWidget *widget, int32_t attribute, double value);
int32_t ns_widget_set_floats(NSWidget *widget, int32_t attribute, double a, double b, double c, double d);
int32_t ns_widget_set_floats2(NSWidget *widget, int32_t attribute, double a, double b);
int32_t ns_widget_set_int(NSWidget *widget, int32_t attribute, int32_t value);
int32_t ns_widget_set_int2(NSWidget *widget, int32_t attribute, int32_t a, int32_t b);
int32_t ns_widget_set_color(NSWidget *widget, int32_t attribute, uint32_t value);
int32_t ns_widget_set_colors(NSWidget *widget, int32_t attribute, uint32_t a, uint32_t b, uint32_t c, uint32_t d);
/** Draws the border, and insets a layout's children. */
int32_t ns_widget_set_border_widths(NSWidget *widget, double top, double right, double bottom, double left);
/** For a button, whose layout drops its border radius. When false, call it again after its label changes. */
bool ns_widget_keep_radius(NSWidget *widget, double topLeft, double topRight, double bottomLeft, double bottomRight);
int32_t ns_widget_set_string(NSWidget *widget, int32_t attribute, const char *value);
int32_t ns_widget_set_object(NSWidget *widget, int32_t attribute, void *value);
/** `values` holds `count` 32 bit numbers, as ArkUI_NumberValue. */
int32_t ns_widget_set_values(NSWidget *widget, int32_t attribute, const void *values, int32_t count, const char *string, void *object);
int32_t ns_widget_reset(NSWidget *widget, int32_t attribute);
double ns_widget_get_float(NSWidget *widget, int32_t attribute, int32_t index);
int32_t ns_widget_get_int(NSWidget *widget, int32_t attribute, int32_t index);
const char *ns_widget_get_string(NSWidget *widget, int32_t attribute);

int32_t ns_widget_on(NSWidget *widget, int32_t eventType);
void ns_widget_off(NSWidget *widget, int32_t eventType);
double ns_event_float(void *event, int32_t index);
int32_t ns_event_int(void *event, int32_t index);
const char *ns_event_string(void *event);
/** Return value of events that take one. */
void ns_event_return(void *event, int32_t value);

#pragma GCC visibility pop
#ifdef __cplusplus
}
#endif

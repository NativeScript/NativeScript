#include "widget.h"

using namespace ns;

extern "C" {
void ns_widget_set_length(NSWidget* widget, NSLengthParam param, double value, NSLengthUnit unit) {
  Length* lengths[] = {&widget->width,        &widget->height,      &widget->maxWidth,     &widget->maxHeight,
                       &widget->margin[LEFT], &widget->margin[TOP], &widget->margin[RIGHT], &widget->margin[BOTTOM]};
  *lengths[param] = {value, unit};
  widget->requestLayout();
}

void ns_widget_set_margins(NSWidget* widget, double left, double top, double right, double bottom) {
  double values[] = {left, top, right, bottom};
  for (int side = LEFT; side <= BOTTOM; side++) {
    widget->margin[side] = {values[side], NS_UNIT_PX};
  }
  widget->requestLayout();
}

void ns_widget_set_param(NSWidget* widget, NSParam param, double value) {
  NSWidget* changed = widget;
  int32_t number = static_cast<int32_t>(value);
  switch (param) {
    case NS_PARAM_MIN_WIDTH:
      widget->minWidth = value;
      break;
    case NS_PARAM_MIN_HEIGHT:
      widget->minHeight = value;
      break;
    case NS_PARAM_PADDING_LEFT:
    case NS_PARAM_PADDING_TOP:
    case NS_PARAM_PADDING_RIGHT:
    case NS_PARAM_PADDING_BOTTOM:
      widget->padded[param - NS_PARAM_PADDING_LEFT] = !std::isnan(value);
      widget->padding[param - NS_PARAM_PADDING_LEFT] = std::isnan(value) ? 0 : value;
      widget->paddingChanged = !widget->isContainer();
      break;
    case NS_PARAM_BORDER_LEFT:
    case NS_PARAM_BORDER_TOP:
    case NS_PARAM_BORDER_RIGHT:
    case NS_PARAM_BORDER_BOTTOM:
      widget->border[param - NS_PARAM_BORDER_LEFT] = value;
      break;
    case NS_PARAM_HORIZONTAL_ALIGNMENT:
      widget->horizontal = static_cast<NSAlign>(number);
      break;
    case NS_PARAM_VERTICAL_ALIGNMENT:
      widget->vertical = static_cast<NSAlign>(number);
      break;
    case NS_PARAM_COLLAPSED:
      if (widget->collapsed == (value != 0)) return;
      widget->collapsed = value != 0;
      break;
    case NS_PARAM_FIXED_SIZE:
      widget->fixedSize = value != 0;
      break;
    case NS_PARAM_RTL:
      widget->rtl = value != 0;
      break;
    default:
      if (!widget->setParam(param, value)) {
        switch (param) {
          case NS_PARAM_ROW:
            widget->row = number;
            break;
          case NS_PARAM_COLUMN:
            widget->column = number;
            break;
          case NS_PARAM_ROW_SPAN:
            widget->rowSpan = number;
            break;
          case NS_PARAM_COLUMN_SPAN:
            widget->columnSpan = number;
            break;
          case NS_PARAM_DOCK:
            widget->dock = static_cast<NSDock>(number);
            break;
          case NS_PARAM_LEFT:
            widget->left = value;
            break;
          case NS_PARAM_TOP:
            widget->top = value;
            break;
          case NS_PARAM_ORDER:
            widget->order = number;
            break;
          case NS_PARAM_FLEX_GROW:
            widget->flexGrow = value;
            break;
          case NS_PARAM_FLEX_SHRINK:
            widget->flexShrink = value;
            break;
          case NS_PARAM_FLEX_WRAP_BEFORE:
            widget->wrapBefore = value != 0;
            break;
          case NS_PARAM_ALIGN_SELF:
            widget->alignSelf = static_cast<NSFlexAlign>(number);
            break;
          default:
            return;
        }
        if (!widget->parent) return;
        changed = widget->parent;
      }
      break;
  }
  changed->requestLayout();
}

void ns_grid_set_rows(NSWidget* grid, const double* values, const int32_t* types, int32_t count) { gridSetTracks(grid, true, values, types, count); }
void ns_grid_set_columns(NSWidget* grid, const double* values, const int32_t* types, int32_t count) { gridSetTracks(grid, false, values, types, count); }
double ns_grid_row_height(NSWidget* grid, int32_t index) { return gridLength(grid, true, index); }
double ns_grid_column_width(NSWidget* grid, int32_t index) { return gridLength(grid, false, index); }

}  // extern "C"

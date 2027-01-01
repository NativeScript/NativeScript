// Reads trees from stdin and prints where each widget ends up.
#include <cstdio>
#include <cstring>
#include <map>

#include "../src/widget.h"

using namespace ns;

static std::map<int, int> chars;
static int measures = 0;

void platform::padNode(NSWidget*) {}

// text: 8 wide and 20 high characters that wrap
Size platform::measureNode(void* node, int32_t w, int32_t h) {
  measures++;
  int count = chars[static_cast<int>(reinterpret_cast<intptr_t>(node))];
  double width = count * 8, height = 20;
  if (modeOf(w) != UNSPECIFIED && sizeOf(w) < width) {
    int perLine = std::max(1, sizeOf(w) / 8), lines = (count + perLine - 1) / perLine;
    width = perLine * 8;
    height = lines * 20;
  }
  if (modeOf(w) == EXACTLY) width = sizeOf(w);
  if (modeOf(h) == EXACTLY) height = sizeOf(h);
  return {width, height};
}
void platform::placeNode(NSWidget*, const Rect&) {}
void platform::resizeNode(void*, double, double) {}
void platform::measureCustom(NSWidget*, int32_t, int32_t) {}
void platform::layoutCustom(NSWidget*, const Rect&) {}
void platform::layoutChanged(NSWidget*) {}
void platform::layoutRequested(NSWidget*) {}

static void setLength(NSWidget* w, int param, double value, int unit) {
  Length* all[] = {&w->width, &w->height, &w->maxWidth, &w->maxHeight, &w->margin[LEFT], &w->margin[TOP], &w->margin[RIGHT], &w->margin[BOTTOM]};
  *all[param] = {value, static_cast<NSLengthUnit>(unit)};
}

int main() {
  std::map<int, NSWidget*> widgets;
  char op;
  int id;
  while (scanf(" %c", &op) == 1) {
    if (op == 'R') {
      int width, height;
      scanf("%d %d", &width, &height);
      NSWidget* root = widgets.begin()->second;
      for (int pass = 0; pass < 2; pass++) {
        // the second pass, with one dirty leaf, has to end the same
        if (pass) widgets.rbegin()->second->requestLayout();
        measureChild(nullptr, root, makeSpec(width, EXACTLY), makeSpec(height, EXACTLY));
        layoutChild(root, 0, 0, width, height);
        for (auto& [key, w] : widgets) printf("%d %d %d %d %d\n", key, w->bounds.left, w->bounds.top, w->bounds.right, w->bounds.bottom);
        printf("measures %d\n", measures);
        measures = 0;
      }
      for (auto& entry : widgets) delete entry.second;
      widgets.clear();
      chars.clear();
      continue;
    }
    scanf("%d", &id);
    if (op == 'N') {
      int parent, kind, count;
      scanf("%d %d %d", &parent, &kind, &count);
      chars[id] = count;
      widgets[id] = createWidget(reinterpret_cast<void*>(static_cast<intptr_t>(id)), id, static_cast<NSLayoutKind>(kind));
      if (parent >= 0) widgets[parent]->insert(widgets[id], -1);
    } else if (op == 'L') {
      int param, unit;
      double value;
      scanf("%d %lf %d", &param, &value, &unit);
      setLength(widgets[id], param, value, unit);
    } else if (op == 'P') {
      int param;
      double value;
      scanf("%d %lf", &param, &value);
      ns_widget_set_param(widgets[id], static_cast<NSParam>(param), value);
    } else if (op == 'G') {
      int rows, count;
      scanf("%d %d", &rows, &count);
      std::vector<double> values(count);
      std::vector<int32_t> types(count);
      for (int i = 0; i < count; i++) scanf("%lf %d", &values[i], &types[i]);
      gridSetTracks(widgets[id], rows, values.data(), types.data(), count);
    }
  }
}

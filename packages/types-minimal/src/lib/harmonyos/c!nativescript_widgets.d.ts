
declare const enum NSAlign {

	STRETCH = 0,

	LEFT = 1,

	TOP = 2,

	CENTER = 3,

	RIGHT = 4,

	BOTTOM = 5,

	START = 6,

	END = 7
}

declare const enum NSDock {

	LEFT = 0,

	TOP = 1,

	RIGHT = 2,

	BOTTOM = 3
}

declare const enum NSFlexAlign {

	AUTO = 0,

	START = 1,

	END = 2,

	CENTER = 3,

	BASELINE = 4,

	STRETCH = 5,

	SPACE_BETWEEN = 6,

	SPACE_AROUND = 7
}

declare const enum NSFlexDirection {

	ROW = 0,

	ROW_REVERSE = 1,

	COLUMN = 2,

	COLUMN_REVERSE = 3
}

declare const enum NSFlexWrap {

	NOWRAP = 0,

	WRAP = 1,

	WRAP_REVERSE = 2
}

declare const enum NSLayoutKind {

	NONE = 0,

	STACK = 1,

	GRID = 2,

	FLEXBOX = 3,

	WRAP = 4,

	DOCK = 5,

	ABSOLUTE = 6,

	CONTENT = 7,

	SCROLL = 8,

	IMAGE = 9
}

declare const enum NSLengthParam {

	WIDTH = 0,

	HEIGHT = 1,

	MAX_WIDTH = 2,

	MAX_HEIGHT = 3,

	MARGIN_LEFT = 4,

	MARGIN_TOP = 5,

	MARGIN_RIGHT = 6,

	MARGIN_BOTTOM = 7
}

declare const enum NSLengthUnit {

	AUTO = 0,

	PX = 1,

	PERCENT = 2
}

declare const enum NSParam {

	MIN_WIDTH = 0,

	MIN_HEIGHT = 1,

	PADDING_LEFT = 2,

	PADDING_TOP = 3,

	PADDING_RIGHT = 4,

	PADDING_BOTTOM = 5,

	BORDER_LEFT = 6,

	BORDER_TOP = 7,

	BORDER_RIGHT = 8,

	BORDER_BOTTOM = 9,

	HORIZONTAL_ALIGNMENT = 10,

	VERTICAL_ALIGNMENT = 11,

	COLLAPSED = 12,

	RTL = 13,

	ROW = 14,

	COLUMN = 15,

	ROW_SPAN = 16,

	COLUMN_SPAN = 17,

	DOCK = 18,

	LEFT = 19,

	TOP = 20,

	ORDER = 21,

	FLEX_GROW = 22,

	FLEX_SHRINK = 23,

	FLEX_WRAP_BEFORE = 24,

	ALIGN_SELF = 25,

	ORIENTATION = 26,

	ITEM_WIDTH = 27,

	ITEM_HEIGHT = 28,

	STRETCH_LAST_CHILD = 29,

	FLEX_DIRECTION = 30,

	FLEX_WRAP = 31,

	JUSTIFY_CONTENT = 32,

	ALIGN_ITEMS = 33,

	ALIGN_CONTENT = 34,

	ROW_GAP = 35,

	COLUMN_GAP = 36,

	NATURAL_WIDTH = 37,

	NATURAL_HEIGHT = 38,

	STRETCH = 39,

	FIXED_SIZE = 40
}

declare const enum NSStretch {

	NONE = 0,

	FILL = 1,

	ASPECT_FIT = 2,

	ASPECT_FILL = 3
}

declare const enum NSTrackType {

	AUTO = 0,

	PIXEL = 1,

	STAR = 2
}

interface NSWidget {
}
declare var NSWidget: interop.StructType<NSWidget>;

interface NSWidgetCallbacks {
	measure: interop.FunctionReference<(p1: number, p2: number, p3: number) => void>;
	layout: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: number, p5: number) => void>;
	layoutChanged: interop.FunctionReference<(p1: number) => void>;
	layoutRequested: interop.FunctionReference<(p1: number) => void>;
	event: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>;
}
declare var NSWidgetCallbacks: interop.StructType<NSWidgetCallbacks>;

declare function ns_event_float(event: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): number;

declare function ns_event_int(event: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): number;

declare function ns_event_return(event: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): void;

declare function ns_event_string(event: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string | null;

declare function ns_grid_column_width(grid: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, index: number): number;

declare function ns_grid_row_height(grid: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, index: number): number;

declare function ns_grid_set_columns(grid: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, types: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

declare function ns_grid_set_rows(grid: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, types: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

declare function ns_node_create(type: number): interop.Pointer | interop.Reference<any> | null;

declare function ns_node_take(type: number): interop.Pointer | interop.Reference<any> | null;

declare function ns_nodes_animating(value: boolean): void;

declare function ns_nodes_dispose(milliseconds: number): boolean;

declare function ns_widget_adopt(parent: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, child: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_bottom(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widget_create(node: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, layout: NSLayoutKind, id: number, owned: boolean): interop.Pointer | interop.Reference<NSWidget> | null;

declare function ns_widget_destroy(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_expose(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_float(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, layer: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, left: number, top: number, right: number, bottom: number): void;

declare function ns_widget_get_float(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, index: number): number;

declare function ns_widget_get_int(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, index: number): number;

declare function ns_widget_get_string(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number): string | null;

declare function ns_widget_insert(parent: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, child: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, index: number): void;

declare function ns_widget_keep_radius(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, topLeft: number, topRight: number, bottomLeft: number, bottomRight: number): boolean;

declare function ns_widget_land(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_layout(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, left: number, top: number, right: number, bottom: number): void;

declare function ns_widget_layout_child(child: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, left: number, top: number, right: number, bottom: number): void;

declare function ns_widget_layout_requested(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): boolean;

declare function ns_widget_layout_root(root: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, width: number, height: number): void;

declare function ns_widget_left(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widget_measure(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, width: number, height: number): void;

declare function ns_widget_measure_child(parent: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, child: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, width: number, height: number): void;

declare function ns_widget_measured_height(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widget_measured_width(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widget_node(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): interop.Pointer | interop.Reference<any> | null;

declare function ns_widget_notify_layout(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, notify: boolean): void;

declare function ns_widget_off(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, eventType: number): void;

declare function ns_widget_on(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, eventType: number): number;

declare function ns_widget_on_layout(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, left: number, top: number, right: number, bottom: number): void;

declare function ns_widget_on_measure(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, width: number, height: number): void;

declare function ns_widget_remove(parent: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, child: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_request_layout(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): void;

declare function ns_widget_reset(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number): number;

declare function ns_widget_right(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widget_set_border_widths(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, top: number, right: number, bottom: number, left: number): number;

declare function ns_widget_set_color(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, value: number): number;

declare function ns_widget_set_colors(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, a: number, b: number, c: number, d: number): number;

declare function ns_widget_set_custom(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, measure: boolean, layout: boolean): void;

declare function ns_widget_set_float(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, value: number): number;

declare function ns_widget_set_floats(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, a: number, b: number, c: number, d: number): number;

declare function ns_widget_set_floats2(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, a: number, b: number): number;

declare function ns_widget_set_int(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, value: number): number;

declare function ns_widget_set_int2(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, a: number, b: number): number;

declare function ns_widget_set_length(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, param: NSLengthParam, value: number, unit: NSLengthUnit): void;

declare function ns_widget_set_margins(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, left: number, top: number, right: number, bottom: number): void;

declare function ns_widget_set_measured(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, width: number, height: number): void;

declare function ns_widget_set_object(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function ns_widget_set_param(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, param: NSParam, value: number): void;

declare function ns_widget_set_root(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, root: boolean): void;

declare function ns_widget_set_string(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function ns_widget_set_values(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null, attribute: number, values: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, count: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function ns_widget_top(widget: interop.Pointer | interop.Reference<NSWidget> | ArrayBufferLike | ArrayBufferView | NSWidget | null): number;

declare function ns_widgets_init(callbacks: interop.Pointer | interop.Reference<NSWidgetCallbacks> | ArrayBufferLike | ArrayBufferView | NSWidgetCallbacks | null): void;

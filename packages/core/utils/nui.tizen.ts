import type { Color } from '../color';

/** The app's C# classes. */
declare const NativeScript: any;
declare function __nsNui(operation: Op, view: number, ...args: (number | string | boolean)[]): number;
declare function __nsNuiEvents(callback: (view: number, kind: EventKind, a: number, b: number, c: number, text?: string) => boolean | void): void;

/** What the runtime's Widgets class does; the numbers are the same there. */
export const enum Op {
	Create = 1,
	Dispose,
	Insert,
	Remove,
	Raise,
	Frame,
	Position,
	Background,
	Border,
	Radius,
	Gradient,
	Shadow,
	Visible,
	Opacity,
	Transform,
	Sensitive,
	Clip,
	Rtl,
	Name,
	Focusable,
	Focus,
	FocusChildren,
	Listen,
	Animate,
	Text = 40,
	TextColor,
	Font,
	Align,
	Lines,
	Padding,
	LetterSpacing,
	LineHeight,
	Decoration,
	TextShadow,
	Measure,
	Image = 60,
	Fitting,
	Tint,
	ImageSize,
	Hint = 70,
	InputType,
	Secure,
	MaxLength,
	Editable,
	Select,
	InputText,
	Edit,
	WindowStart = 90,
	WindowSize,
	WindowColor,
	AddRoot,
	RemoveRoot,
	Dpi,
	Exit,
	Frames,
}

export const enum Kind {
	View,
	Label,
	Image,
	Field,
	Editor,
}

export const enum EventKind {
	Focus = 1,
	Blur,
	Touch,
	Text,
	Return,
	Ready,
	Finished,
	Key,
	Resized,
	Visibility,
	Keyboard,
	Tick,
}

/** HorizontalAlignment and VerticalAlignment */
export const enum Align {
	Begin,
	Center,
	End,
}

export const enum Property {
	PositionX,
	PositionY,
	Opacity,
	Orientation,
}

type Handler = (a: number, b: number, c: number, text?: string) => boolean | void;

const nodes = new Map<number, WeakRef<NUINode>>();

/** A NUI view, by its number. */
export class NUINode {
	id: number;
	private _view: any;
	private _handlers: Map<EventKind, Handler> | null = null;
	private _parts: NUINode[] = [];

	constructor(kind: Kind | null, view?: any) {
		this._view = view;
		this.id = kind === null ? NativeScript.Widgets.Adopt(view) : __nsNui(Op.Create, 0, kind);
		nodes.set(this.id, new WeakRef(this));
	}

	/** The .NET object. */
	get view(): any {
		return (this._view ??= this.id ? NativeScript.Widgets.Get(this.id) : null);
	}

	call(operation: Op, ...args: (number | string | boolean)[]): number {
		return this.id ? __nsNui(operation, this.id, ...args) : 0;
	}

	add(child: NUINode): void {
		__nsNui(Op.Insert, this.id, child.id);
	}

	/** Adds a view that is disposed with this one. */
	part(child: NUINode): NUINode {
		this.add(child);
		this._parts.push(child);
		return child;
	}

	removePart(child: NUINode): void {
		this._parts = this._parts.filter((part) => part !== child);
		child.dispose();
	}

	remove(child: NUINode): void {
		if (this.id && child.id) {
			__nsNui(Op.Remove, this.id, child.id);
		}
	}

	on(kind: EventKind, handler: Handler): void {
		const first = !this._handlers?.has(kind);
		(this._handlers ??= new Map()).set(kind, handler);
		if (first && kind !== EventKind.Blur) {
			__nsNui(Op.Listen, this.id, kind);
		}
	}

	handle(kind: EventKind, a: number, b: number, c: number, text?: string): boolean {
		return !!this._handlers?.get(kind)?.(a, b, c, text);
	}

	dispose(): void {
		if (this.id) {
			this._parts.splice(0).forEach((part) => part.dispose());
			nodes.delete(this.id);
			__nsNui(Op.Dispose, this.id);
			this.id = 0;
			this._view = null;
		}
	}
}

export function createView(): NUINode {
	return new NUINode(Kind.View);
}

/** A single line of text; the size is in pixels. */
export function createLabel(text: string, size: number, color: number, align = Align.Begin): NUINode {
	const label = new NUINode(Kind.Label);
	label.call(Op.Font, size, 400, false, '');
	label.call(Op.TextColor, color);
	label.call(Op.Align, align, Align.Center);
	label.call(Op.Text, 0, text);
	return label;
}

/** An operation of the window or the app. */
export function callWindow(operation: Op, ...args: (number | string | boolean)[]): number {
	return __nsNui(operation, 0, ...args);
}

/** Two whole numbers that an operation returns as one. */
export function unpack(size: number): { width: number; height: number } {
	return { width: Math.floor(size / 1048576), height: size % 1048576 };
}

export function argb(color: Color | null | undefined): number {
	return color ? color.argb >>> 0 : 0;
}

let onFrame: ((timeMillis: number) => void) | null = null;

/** Calls `handler` once per frame of the display, or stops with null. */
export function setFrameHandler(handler: typeof onFrame): void {
	onFrame = handler;
	callWindow(Op.Frames, !!handler);
}

let onWindowEvent: (kind: EventKind, a: number, text?: string) => boolean | void = () => {};

export function setWindowEventHandler(handler: typeof onWindowEvent): void {
	onWindowEvent = handler;
}

__nsNuiEvents((id, kind, a, b, c, text) => {
	if (kind === EventKind.Tick) {
		return onFrame?.(a);
	}
	if (!id) {
		return onWindowEvent(kind, a, text) ?? false;
	}
	return nodes.get(id)?.deref()?.handle(kind, a, b, c, text) ?? false;
});

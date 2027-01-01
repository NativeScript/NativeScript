import type { Color } from '../color';

/** Tizen's NUI controls. Every call crosses into .NET, so keep what was read instead of reading again. */
const NUI = Tizen.NUI;

export type NUIView = any;

/** A box without a size of its own. */
export function createView(): NUIView {
	return new NUI.BaseComponents.View();
}

const colors = new Map<number, any>();

export function nuiColor(color: Color | null | undefined): any {
	const argb = color ? color.argb >>> 0 : 0;
	let value = colors.get(argb);
	if (!value) {
		value = color ? new NUI.Color(color.r / 255, color.g / 255, color.b / 255, color.a / 255) : NUI.Color.Transparent;
		colors.set(argb, value);
	}
	return value;
}

export function propertyMap(values: Record<string, string | number | boolean | object>): any {
	const map = new NUI.PropertyMap();
	for (const key in values) {
		map.Add(key, new NUI.PropertyValue(values[key]));
	}
	return map;
}

/** Calls `handler` with the live owner, which the .NET event doesn't keep alive. */
export function weakly<T extends object>(owner: T, handler: (owner: T, args: any) => void): (sender: any, args: any) => void {
	const ref = new WeakRef(owner);
	return (_sender, args) => {
		const target = ref.deref();
		if (target) {
			handler(target, args);
		}
	};
}

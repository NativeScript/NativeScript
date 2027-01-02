export * from './gestures-common';
export * from './gestures-types';
export * from './touch-manager';

import { GesturesObserverBase, GestureTypes, toString } from './gestures-common';
import type { GestureEventData } from './gestures-types';
import type { View } from '../core/view';

export function observe(target: View, type: GestureTypes, callback: (args: GestureEventData) => void, context?: any): GesturesObserver {
	const observer = new GesturesObserver(target, callback, context);
	observer.observe(type);
	return observer;
}

export function isHovered(_view: View): boolean {
	return false;
}

/** A TV has keys instead of touches: a tap is OK on the remote, which the view can then be reached with. */
export class GesturesObserver extends GesturesObserverBase {
	public androidOnTouchEvent(_motionEvent: any): void {}

	public observe(type: GestureTypes) {
		this.type = type;
		const target = this.target as any;
		if (!target || type !== GestureTypes.tap) {
			return;
		}
		target._setFocusable();
		target._onOkKey = (down: boolean) => {
			if (down) {
				target._addVisualState('highlighted');
				return;
			}
			target._removeVisualState('highlighted');
			this.callback?.call(this.context, { type, view: target, object: target, eventName: toString(type), ios: undefined, android: undefined, getPointerCount: () => 1, getX: () => 0, getY: () => 0 } as any);
		};
	}

	public disconnect() {
		const target = this.target as any;
		if (target && this.type === GestureTypes.tap) {
			delete target._onOkKey;
		}
		super.disconnect();
	}
}

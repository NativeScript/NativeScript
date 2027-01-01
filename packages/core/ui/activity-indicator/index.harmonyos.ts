export * from './activity-indicator-common';

import { ActivityIndicatorBase, busyProperty } from './activity-indicator-common';
import { colorProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { layout } from '../../utils';
import { createNode, setColor } from '../../utils/arkui.harmonyos';

const SIZE = 32;

export class ActivityIndicator extends ActivityIndicatorBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.LOADING_PROGRESS);
	}

	initNativeView(): void {
		super.initNativeView();
		const size = layout.toDevicePixels(SIZE);
		ns_widget_set_param(this._widget, NSParam.MIN_WIDTH, size);
		ns_widget_set_param(this._widget, NSParam.MIN_HEIGHT, size);
		this._setBusy(this.busy);
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		// ArkUI's fills what it is offered
		const size = layout.toDevicePixels(SIZE);
		const measured = (spec: number) => (layout.getMeasureSpecMode(spec) === layout.EXACTLY ? layout.getMeasureSpecSize(spec) : size);
		this.setMeasuredDimension(measured(widthMeasureSpec), measured(heightMeasureSpec));
	}

	private _setBusy(busy: boolean): void {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.LOADING_PROGRESS_ENABLE_LOADING, busy ? 1 : 0);
	}

	[busyProperty.setNative](value: boolean) {
		this._setBusy(value);
	}

	[colorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.LOADING_PROGRESS_COLOR, value);
	}
}

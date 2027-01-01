import { LayoutBaseCommon, clipToBoundsProperty, isPassThroughParentEnabledProperty } from './layout-base-common';

export * from './layout-base-common';

export class LayoutBase extends LayoutBaseCommon {
	[clipToBoundsProperty.getDefault](): boolean {
		return true;
	}

	[clipToBoundsProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.CLIP, value ? 1 : 0);
	}

	[isPassThroughParentEnabledProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.HIT_TEST_BEHAVIOR, value ? ArkUI_HitTestMode.NONE : ArkUI_HitTestMode.DEFAULT);
	}
}

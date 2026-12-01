import { SDK_VERSION } from '../utils/constants';
import { getNativeApp, updateA11yPropertiesCallback } from './helpers-common';
import { AccessibilityRole, AccessibilityState } from '../accessibility/accessibility-common';
import { Trace } from '../trace';

let _startActivity: androidx.appcompat.app.AppCompatActivity;
let _foregroundActivity: androidx.appcompat.app.AppCompatActivity;

export function androidGetCurrentActivity(): androidx.appcompat.app.AppCompatActivity {
	return _foregroundActivity || _startActivity;
}
export function androidGetForegroundActivity(): androidx.appcompat.app.AppCompatActivity {
	return _foregroundActivity;
}
export function androidSetForegroundActivity(activity: androidx.appcompat.app.AppCompatActivity): void {
	_foregroundActivity = activity;
}
export function androidGetStartActivity(): androidx.appcompat.app.AppCompatActivity {
	return _startActivity;
}
export function androidSetStartActivity(activity: androidx.appcompat.app.AppCompatActivity): void {
	_startActivity = activity;
}

function getApplicationContext(): android.content.Context {
	return getNativeApp<android.app.Application>().getApplicationContext();
}

export function updateContentDescription(view: any /* View */, forceUpdate?: boolean): string | null {
	if (!view.nativeViewProtected) {
		return;
	}

	return applyContentDescription(view, forceUpdate);
}

export function applyContentDescription(view: any /* View */, forceUpdate?: boolean) {
	const originalAndroidView = view.nativeViewProtected as android.view.View;
	if (!originalAndroidView) {
		return null;
	}

	if (!view._androidContentDescriptionUpdated && view._hasDefaultAccessibilityContentDescription) {
		return null;
	}

	const titleValue = view['title'] as string;
	const textValue = view['text'] as string;
	const isSwitch = view.accessibilityRole === AccessibilityRole.Switch;
	const labelValue = view.accessibilityLabel;
	const accessibilityValue = view.accessibilityValue;
	const hintValue = view.accessibilityHint;

	// Keep in sync with contentDescriptionBuilder below; skips native instanceof/setter calls when empty.
	const hasInputs = isSwitch || !!labelValue || !!accessibilityValue || !!textValue || !!titleValue || !!hintValue;

	if (!forceUpdate && !hasInputs && !view['_hasAppliedContentDescription']) {
		view['_lastTitle'] = titleValue;
		view['_lastText'] = textValue;
		view._androidContentDescriptionUpdated = false;
		return null;
	}

	if (!view._androidContentDescriptionUpdated && originalAndroidView instanceof android.widget.TextView) {
		return null;
	}

	let androidView = originalAndroidView;

	if (androidView instanceof androidx.appcompat.widget.Toolbar) {
		const numChildren = androidView.getChildCount();

		for (let i = 0; i < numChildren; i += 1) {
			const childAndroidView = androidView.getChildAt(i);
			if (childAndroidView instanceof androidx.appcompat.widget.AppCompatTextView) {
				androidView = childAndroidView;
				break;
			}
		}
	}

	const cls = `applyContentDescription(${view})`;

	if (!forceUpdate && view._androidContentDescriptionUpdated === false && textValue === view['_lastText'] && titleValue === view['_lastTitle']) {
		// prevent updating this too much
		return androidView.getContentDescription();
	}

	const contentDescriptionBuilder = new Array<string>();

	// Workaround: TalkBack won't read the checked state for fake Switch.
	if (isSwitch) {
		const androidSwitch = new android.widget.Switch(getApplicationContext());
		if (view.accessibilityState === AccessibilityState.Checked) {
			contentDescriptionBuilder.push(androidSwitch.getTextOn());
		} else {
			contentDescriptionBuilder.push(androidSwitch.getTextOff());
		}
	}

	if (labelValue) {
		if (Trace.isEnabled()) {
			Trace.write(`${cls} - have accessibilityLabel`, Trace.categories.Accessibility);
		}

		contentDescriptionBuilder.push(`${labelValue}`);
	}

	if (accessibilityValue) {
		if (Trace.isEnabled()) {
			Trace.write(`${cls} - have accessibilityValue`, Trace.categories.Accessibility);
		}

		contentDescriptionBuilder.push(`${accessibilityValue}`);
	} else if (textValue) {
		if (textValue !== labelValue) {
			if (Trace.isEnabled()) {
				Trace.write(`${cls} - don't have accessibilityValue - use 'text' value`, Trace.categories.Accessibility);
			}

			contentDescriptionBuilder.push(`${textValue}`);
		}
	} else if (titleValue) {
		if (titleValue !== labelValue) {
			if (Trace.isEnabled()) {
				Trace.write(`${cls} - don't have accessibilityValue - use 'title' value`, Trace.categories.Accessibility);
			}

			contentDescriptionBuilder.push(`${titleValue}`);
		}
	}

	if (hintValue) {
		if (Trace.isEnabled()) {
			Trace.write(`${cls} - have accessibilityHint`, Trace.categories.Accessibility);
		}

		contentDescriptionBuilder.push(`${hintValue}`);
	}

	const contentDescription = contentDescriptionBuilder.join('. ').trim().replace(/^\.$/, '');

	if (contentDescription) {
		if (Trace.isEnabled()) {
			Trace.write(`${cls} - set to "${contentDescription}"`, Trace.categories.Accessibility);
		}

		androidView.setContentDescription(contentDescription);
		view['_hasAppliedContentDescription'] = true;
	} else if (view['_hasAppliedContentDescription'] || forceUpdate) {
		if (Trace.isEnabled()) {
			Trace.write(`${cls} - remove value`, Trace.categories.Accessibility);
		}

		androidView.setContentDescription(null);
		view['_hasAppliedContentDescription'] = false;
	}

	view['_lastTitle'] = titleValue;
	view['_lastText'] = textValue;
	view._androidContentDescriptionUpdated = false;

	return contentDescription;
}

export function setupAccessibleView(view: any /* View */): void {
	updateA11yPropertiesCallback(view);
}

export function teardownAccessibleView(view: any /* View */): void {}

// stubs

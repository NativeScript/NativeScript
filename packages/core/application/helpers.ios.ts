import { setupA11yViewCallback, teardownA11yViewCallback } from './helpers-common';

// stubs to avoid bundler warnings
export const updateContentDescription = (view: any /* View */, forceUpdate?: boolean): string | null => null;
export function applyContentDescription(view: any /* View */, forceUpdate?: boolean) {
	return null;
}
export function androidGetCurrentActivity() {}
export function androidGetForegroundActivity() {}
export function androidSetForegroundActivity(activity: androidx.appcompat.app.AppCompatActivity): void {}
export function androidGetStartActivity() {}
export function androidSetStartActivity(activity: androidx.appcompat.app.AppCompatActivity): void {}

export function setupAccessibleView(view: any /* View */): void {
	setupA11yViewCallback(view);
}

export function teardownAccessibleView(view: any /* View */): void {
	teardownA11yViewCallback(view);
}

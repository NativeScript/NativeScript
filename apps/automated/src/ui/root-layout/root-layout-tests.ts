import * as helper from '../../ui-helper';
import * as TKUnit from '../../tk-unit';
import { Animation, GridLayout, Label, RootLayout } from '@nativescript/core';

export function tearDown() {
	Animation.rejectOnCancel = false;
}

function prepareRootLayout(): RootLayout {
	const rootLayout = new RootLayout();
	const host = new GridLayout();
	host.addChild(rootLayout);
	helper.getCurrentPage().content = host;
	TKUnit.waitUntilReady(() => rootLayout.isLoaded);

	return rootLayout;
}

function openPopup(rootLayout: RootLayout, duration: number) {
	const popup = new Label();
	popup.text = 'popup';
	const opened = rootLayout.open(popup, {
		animation: {
			enterFrom: { opacity: 0, translateY: 100, duration },
			exitTo: { opacity: 0, translateY: 100, duration },
		},
	});

	return { popup, opened };
}

function delay(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export function test_OpenThenClose(done) {
	const rootLayout = prepareRootLayout();
	const { popup, opened } = openPopup(rootLayout, 20);

	opened
		.then(() => {
			TKUnit.assertEqual(popup.opacity, 1, 'popup.opacity');

			return rootLayout.close(popup);
		})
		.then(() => {
			TKUnit.assertEqual(rootLayout.getChildIndex(popup), -1, 'popup index after close');
			done();
		})
		.catch(done);
}

export function test_ClosingWhileOpeningSettlesBoth_WhenRejectOnCancelIsSet(done) {
	Animation.rejectOnCancel = true;
	const rootLayout = prepareRootLayout();
	const { popup, opened } = openPopup(rootLayout, 200);

	delay(50)
		.then(() => Promise.all([opened, rootLayout.close(popup)]))
		.then(() => {
			TKUnit.assertEqual(rootLayout.getChildIndex(popup), -1, 'popup index after close');
			done();
		})
		.catch(done);
}

export function test_CloseFinishesWhenThePopupIsRemovedMidAnimation_WhenRejectOnCancelIsSet(done) {
	Animation.rejectOnCancel = true;
	const rootLayout = prepareRootLayout();
	const { popup, opened } = openPopup(rootLayout, 100);

	opened
		.then(() => {
			const closed = rootLayout.close(popup);
			rootLayout.removeChild(popup);

			return closed;
		})
		.then(() => {
			TKUnit.assertEqual(rootLayout.getChildIndex(popup), -1, 'popup index after close');
			done();
		})
		.catch(done);
}

export function test_CloseRemovesThePopupWhenTheRootLayoutIsTornDownMidAnimation_WhenRejectOnCancelIsSet(done) {
	Animation.rejectOnCancel = true;
	const rootLayout = prepareRootLayout();
	const { popup, opened } = openPopup(rootLayout, 100);

	opened
		.then(() => {
			const closed = rootLayout.close(popup);
			(<GridLayout>rootLayout.parent).removeChild(rootLayout);

			return closed;
		})
		.then(() => {
			TKUnit.assertEqual(rootLayout.getChildIndex(popup), -1, 'popup index after close');
			done();
		})
		.catch(done);
}

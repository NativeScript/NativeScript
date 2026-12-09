import * as TKUnit from '../../tk-unit';
import { PercentLength, unsetValue, Frame, Page } from '@nativescript/core';
export * from './frame-tests-common';

export function test_percent_width_and_height_set_to_page_support() {
	const topFrame = Frame.topmost();
	const currentPage = topFrame.currentPage;

	(<any>currentPage).width = '50%';
	(<any>currentPage).height = '50%';

	TKUnit.waitUntilReady(() => {
		return currentPage.isLayoutValid;
	}, 1);

	const topFrameWidth = topFrame.getMeasuredWidth();
	const topFrameHeight = topFrame.getMeasuredHeight();

	const currentPageWidth = currentPage.getMeasuredWidth();
	const currentPageHeight = currentPage.getMeasuredHeight();

	TKUnit.assertEqual(currentPageWidth, Math.floor(topFrameWidth / 2), 'Current page measuredWidth incorrect');
	TKUnit.assertEqual(currentPageHeight, Math.floor(topFrameHeight / 2), 'Current page measuredHeight incorrect');

	//reset values.
	currentPage.height = unsetValue;
	currentPage.width = unsetValue;

	TKUnit.assertTrue(PercentLength.equals(currentPage.width, 'auto'));
	TKUnit.assertTrue(PercentLength.equals(currentPage.height, 'auto'));
}

export function test_percent_margin_set_to_page_support() {
	const topFrame = Frame.topmost();
	const currentPage = topFrame.currentPage;
	currentPage.margin = '10%';

	TKUnit.waitUntilReady(() => {
		return currentPage.isLayoutValid;
	}, 1);

	const topFrameWidth = topFrame.getMeasuredWidth();
	const topFrameHeight = topFrame.getMeasuredHeight();

	const currentPageWidth = currentPage.getMeasuredWidth();
	const currentPageHeight = currentPage.getMeasuredHeight();

	const marginLeft = topFrameWidth * 0.1;
	const marginTop = topFrameHeight * 0.1;

	const bounds = currentPage._getCurrentLayoutBounds();
	TKUnit.assertEqual(bounds.left, Math.floor(marginLeft), 'Current page LEFT position incorrect');
	TKUnit.assertEqual(bounds.top, Math.floor(marginTop), 'Current page  TOP position incorrect');
	TKUnit.assertEqual(bounds.right, Math.floor(marginLeft + currentPageWidth), 'Current page  RIGHT position incorrect');
	TKUnit.assertEqual(bounds.bottom, Math.floor(marginTop + currentPageHeight), 'Current page  BOTTOM position incorrect');

	//reset values.
	currentPage.margin = '0';

	TKUnit.assertTrue(PercentLength.equals(currentPage.marginLeft, 0));
	TKUnit.assertTrue(PercentLength.equals(currentPage.marginTop, 0));
	TKUnit.assertTrue(PercentLength.equals(currentPage.marginRight, 0));
	TKUnit.assertTrue(PercentLength.equals(currentPage.marginBottom, 0));
}

export function test_back_after_activity_recreation(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const previous = frame.currentPage;
	frame.navigate({ create: () => new Page(), animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const activity = frame.android.activity;
	activity.recreate();

	const deadline = Date.now() + 10000;
	let wentBack = false;
	const poll = () => {
		try {
			if (!wentBack && frame.android.activity !== activity && frame.isLoaded && frame.currentPage.isLoaded) {
				wentBack = true;
				frame.goBack();
			} else if (wentBack && frame.navigationQueueIsEmpty()) {
				TKUnit.assertEqual(frame.currentPage, previous, 'Back resumes after early native attachment');
				done();
				return;
			}
			TKUnit.assertTrue(Date.now() < deadline, wentBack ? 'Back navigation stalled after Activity recreation' : 'Activity recreated and Frame loaded');
			setTimeout(poll, 50);
		} catch (e) {
			done(e);
		}
	};
	setTimeout(poll, 50);
}

function pollUntil(done: (error?: Error) => void, timeoutMs: number, step: () => boolean | void) {
	const deadline = Date.now() + timeoutMs;
	const poll = () => {
		try {
			if (step()) {
				done();
				return;
			}
			TKUnit.assertTrue(Date.now() < deadline, 'timed out');
			setTimeout(poll, 50);
		} catch (e) {
			done(e);
		}
	};
	setTimeout(poll, 50);
}

export function test_animated_back_to_seeded_page(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const seed = new Page();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: true, transition: { name: 'slide', duration: 50 }, backstack: [{ create: () => seed }] });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);

	TKUnit.assertTrue(frame.onBackPressed(), 'back handled');
	pollUntil(done, 10000, () => {
		if (frame.navigationQueueIsEmpty() && frame.currentPage === seed) {
			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
			TKUnit.assertTrue(seed.isLoaded, 'seed loaded');
			return true;
		}
	});
}

export function test_back_to_seeded_page_after_activity_recreation(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const seed = new Page();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false, backstack: [{ create: () => seed }] });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const activity = frame.android.activity;
	activity.recreate();

	let wentBack = false;
	pollUntil(done, 10000, () => {
		if (!wentBack && frame.android.activity !== activity && frame.isLoaded && frame.currentPage.isLoaded) {
			TKUnit.assertEqual(frame.backStack.length, 1, 'seed kept across recreation');
			wentBack = true;
			frame.goBack();
		} else if (wentBack && frame.navigationQueueIsEmpty() && frame.currentPage === seed) {
			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
			return true;
		}
	});
}

export function test_animated_back_through_seed_into_kept_history(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const first = new Page();
	const previous = new Page();
	frame.navigate({ create: () => first, clearHistory: true, animated: false });
	frame.navigate({ create: () => previous, animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const seed = new Page();
	frame.navigate({ create: () => new Page(), animated: true, transition: { name: 'slide', duration: 50 }, backstack: [{ create: () => seed }] });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	TKUnit.assertEqual(frame.backStack.length, 3, 'kept history then seed');

	TKUnit.assertTrue(frame.onBackPressed(), 'first back handled');
	let atSeed = false;
	pollUntil(done, 10000, () => {
		if (!atSeed && frame.navigationQueueIsEmpty() && frame.currentPage === seed) {
			atSeed = true;
			TKUnit.assertTrue(frame.onBackPressed(), 'second back handled');
		} else if (atSeed && frame.navigationQueueIsEmpty() && frame.currentPage === previous) {
			TKUnit.assertEqual(frame.backStack.length, 1, 'backstack');
			TKUnit.assertEqual(frame.backStack[0].resolvedPage, first, 'oldest page kept');
			return true;
		}
	});
}

function frameFragments(frame: Frame): androidx.fragment.app.Fragment[] {
	const manager = frame._getFragmentManager();
	const fragments = manager.getFragments();
	const result: androidx.fragment.app.Fragment[] = [];
	for (let i = 0; i < fragments.size(); i++) {
		const fragment = fragments.get(i);
		if (fragment.getId() === (<any>frame).containerViewId && fragment.isAdded() && !fragment.isRemoving()) {
			result.push(fragment);
		}
	}
	return result;
}

export function test_back_reuses_kept_page_view(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const previous = new Page();
	frame.navigate({ create: () => previous, clearHistory: true, animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const previousView = previous.nativeViewProtected;
	frame.navigate({ create: () => new Page(), animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);

	const previousFragment: androidx.fragment.app.Fragment = (<any>frame.backStack[0]).fragment;
	TKUnit.assertTrue(previousFragment.isAdded() && previousFragment.isHidden(), 'previous fragment kept hidden');
	TKUnit.assertEqual(previous.nativeViewProtected, previousView, 'previous native view kept');
	TKUnit.assertFalse(previous.isLoaded, 'covered page unloaded');

	frame.goBack();
	pollUntil(done, 10000, () => {
		if (frame.navigationQueueIsEmpty() && frame.currentPage === previous && frameFragments(frame).length === 1) {
			TKUnit.assertEqual(previous.nativeViewProtected, previousView, 'native view reused');
			TKUnit.assertTrue(previous.isLoaded, 'page loaded again');
			TKUnit.assertFalse(previousFragment.isHidden(), 'fragment shown');
			return true;
		}
	});
}

export function test_clear_history_drops_kept_fragments(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	TKUnit.assertEqual(frameFragments(frame).length, 3, 'one fragment per page');

	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false });
	pollUntil(done, 10000, () => frame.navigationQueueIsEmpty() && frameFragments(frame).length === 1);
}

export function test_hidden_from_backstack_page_drops_fragment(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	frame.navigate({ create: () => new Page(), clearHistory: true, animated: false });
	frame.navigate({ create: () => new Page(), backstackVisible: false, animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	pollUntil(done, 10000, () => frame.navigationQueueIsEmpty() && frame.backStack.length === 1 && frameFragments(frame).length === 2);
}

export function test_back_to_entry_drops_skipped_fragments(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const first = new Page();
	frame.navigate({ create: () => first, clearHistory: true, animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	frame.navigate({ create: () => new Page(), animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);

	frame.goBack(frame.backStack[0]);
	pollUntil(done, 10000, () => frame.navigationQueueIsEmpty() && frame.currentPage === first && frameFragments(frame).length === 1);
}

function setUpInteractiveBack() {
	const frame = Frame.topmost();
	const previous = new Page();
	const current = new Page();
	frame.navigate({ create: () => previous, clearHistory: true, animated: false });
	frame.navigate({ create: () => current, animated: false });
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), 15);
	const previousFragment: androidx.fragment.app.Fragment = (<any>frame.backStack[0]).fragment;
	const events: string[] = [];
	const onNavigatingTo = () => events.push('navigatingTo');
	const onNavigatedTo = () => events.push('navigatedTo');
	frame.on(Frame.navigatingToEvent, onNavigatingTo);
	frame.on(Frame.navigatedToEvent, onNavigatedTo);
	const stopRecording = () => {
		frame.off(Frame.navigatingToEvent, onNavigatingTo);
		frame.off(Frame.navigatedToEvent, onNavigatedTo);
	};

	TKUnit.assertTrue((<any>frame)._startInteractiveBack(0), 'gesture followed');
	TKUnit.assertFalse(previousFragment.isHidden(), 'previous page revealed');
	TKUnit.assertTrue(previous.isLoaded, 'revealed page loaded');
	(<any>frame)._updateInteractiveBack(0.5);
	TKUnit.assertTrue(current.nativeViewProtected.getScaleX() < 1, 'current page follows the gesture');

	return { frame, previous, current, previousFragment, events, stopRecording };
}

export function test_interactive_back_commit(done: (error?: Error) => void) {
	const { frame, previous, previousFragment, events, stopRecording } = setUpInteractiveBack();
	const previousView = previous.nativeViewProtected;

	TKUnit.assertTrue((<any>frame)._commitInteractiveBack(), 'gesture committed');
	pollUntil(done, 10000, () => {
		if (frame.navigationQueueIsEmpty() && !frame._executingContext && frame.currentPage === previous) {
			stopRecording();
			TKUnit.assertEqual(events.join(), 'navigatingTo,navigatedTo', 'events');
			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
			TKUnit.assertEqual(previous.nativeViewProtected, previousView, 'native view reused');
			TKUnit.assertTrue(previousFragment.isResumed(), 'previous fragment resumed');
			TKUnit.assertEqual(frameFragments(frame).length, 1, 'current fragment removed');
			return true;
		}
	});
}

export function test_interactive_back_cancel(done: (error?: Error) => void) {
	const { frame, previous, current, previousFragment, events, stopRecording } = setUpInteractiveBack();

	(<any>frame)._cancelInteractiveBack();
	let wentBack = false;
	pollUntil(done, 10000, () => {
		if (!wentBack && !frame._executingContext) {
			stopRecording();
			TKUnit.assertEqual(events.join(), 'navigatingTo', 'events');
			TKUnit.assertEqual(frame.currentPage, current, 'current page kept');
			TKUnit.assertTrue(previousFragment.isHidden(), 'previous page hidden again');
			TKUnit.assertFalse(previous.isLoaded, 'previous page unloaded');
			TKUnit.assertEqual(current.nativeViewProtected.getScaleX(), 1, 'current page transform restored');
			TKUnit.assertEqual(current.nativeViewProtected.getTranslationX(), 0, 'current page position restored');
			wentBack = true;
			frame.goBack();
		} else if (wentBack && frame.navigationQueueIsEmpty() && frame.currentPage === previous) {
			TKUnit.assertTrue(previous.isLoaded, 'previous page loaded after back');
			return true;
		}
	});
}

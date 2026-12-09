import { Frame, GridLayout, Label, Page, TabView, Transition, View } from '@nativescript/core';
import * as TKUnit from '../../tk-unit';
import * as helper from '../../ui-helper';

export * from './frame-tests-common';

function assertHostedBelowHeader(hosted: View) {
	const header = new Label();
	header.text = 'Header';
	const grid = new GridLayout();
	grid.rows = '50, *';
	GridLayout.setRow(hosted, 1);
	grid.addChild(header);
	grid.addChild(hosted);

	helper.buildUIAndRunTest(grid, () => {
		helper.waitUntilLayoutReady(hosted);

		const headerFrame = (header.nativeViewProtected as UIView).frame;
		const hostedFrame = (hosted.nativeViewProtected as UIView).frame;
		const container = (grid.nativeViewProtected as UIView).bounds;

		TKUnit.assertAreClose(hostedFrame.origin.y, headerFrame.origin.y + headerFrame.size.height, 0.5, 'top');
		TKUnit.assertAreClose(hostedFrame.origin.y + hostedFrame.size.height, container.size.height, 0.5, 'bottom');
		TKUnit.assertAreClose(hostedFrame.origin.x, 0, 0.5, 'left');
		TKUnit.assertAreClose(hostedFrame.size.width, container.size.width, 0.5, 'width');
	});
}

export function test_frame_hosted_in_layout_fills_its_cell() {
	assertHostedBelowHeader(new Frame());
}

export function test_tab_view_hosted_in_layout_fills_its_cell() {
	assertHostedBelowHeader(new TabView());
}

export function test_default_navigation_delegate_does_not_advertise_custom_animation(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const original = frame.currentPage;
	const selector = 'navigationController:animationControllerForOperation:fromViewController:toViewController:';
	function assertDelegate(page: Page, custom: boolean) {
		TKUnit.assertEqual(frame.currentPage, page, 'current page');
		TKUnit.assertTrue(frame.navigationQueueIsEmpty(), 'navigation settled');
		const delegate = frame.ios.controller.delegate as NSObject;
		TKUnit.assertEqual(delegate.respondsToSelector(selector), custom, 'custom animation selector');
		TKUnit.assertTrue(delegate.respondsToSelector('navigationController:didShowViewController:animated:'), 'didShow selector');
	}
	function whenNavigated(page: Page, action: () => void): Promise<void> {
		return new Promise((resolve) => {
			// Page restores its delegate after dispatching navigatedTo.
			page.once(Page.navigatedToEvent, () => setTimeout(resolve, 0));
			action();
		});
	}
	(async () => {
		const standard = new Page();
		await whenNavigated(standard, () => frame.navigate({ create: () => standard, transition: null, animated: true }));
		assertDelegate(standard, false);
		const custom = new Page();
		await whenNavigated(custom, () => frame.navigate({ create: () => custom, transition: { name: 'fade', duration: 20 }, animated: true }));
		assertDelegate(custom, true);
		const next = new Page();
		await whenNavigated(next, () => frame.navigate({ create: () => next, transition: null, animated: true }));
		assertDelegate(next, false);
		await whenNavigated(custom, () => frame.goBack());
		assertDelegate(custom, true);
		await whenNavigated(standard, () => frame.goBack());
		assertDelegate(standard, false);
		await whenNavigated(original, () => frame.goBack());
	})().then(() => done(), done);
}

function waitForNavigation(frame: Frame) {
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty() && !frame._executingContext, 15);
}

export function test_native_back_navigates_to_seeded_page() {
	const frame = Frame.topmost();
	const seed = new Page();
	seed.actionBar.title = 'Seeded title';
	let navigatingTo: { isBack: boolean; context: any };
	seed.on(Page.navigatingToEvent, (args: any) => (navigatingTo = { isBack: args.isBackNavigation, context: args.context }));
	const top = new Page();
	frame.navigate({ create: () => top, clearHistory: true, backstack: [{ create: () => seed, context: 'seed' }] });
	waitForNavigation(frame);

	const controller = frame.ios.controller;
	TKUnit.assertEqual(controller.viewControllers.count, 2, 'native stack');
	TKUnit.assertEqual(controller.viewControllers.objectAtIndex(0), seed.ios, 'seed controller');
	TKUnit.assertEqual(seed.ios.navigationItem.title, 'Seeded title', 'seed title');
	TKUnit.assertFalse(top.ios.navigationItem.hidesBackButton, 'back button shown');
	TKUnit.assertFalse(!!seed.isLoaded, 'seed not loaded');

	controller.popViewControllerAnimated(false);
	TKUnit.waitUntilReady(() => frame.currentPage === seed && !frame._executingContext, 15);

	TKUnit.assertTrue(navigatingTo?.isBack, 'navigatingTo isBackNavigation');
	TKUnit.assertEqual(navigatingTo?.context, 'seed', 'navigatingTo context');
	TKUnit.assertTrue(seed.isLoaded, 'seed loaded');
	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
	TKUnit.assertEqual(controller.viewControllers.count, 1, 'native stack after back');
	TKUnit.assertNull(top.parent, 'top removed');
}

export function test_animated_back_to_seeded_page(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const seed = new Page();
	const top = new Page();
	frame.navigate({ create: () => top, clearHistory: true, animated: true, transition: { name: 'slide', duration: 50 }, backstack: [{ create: () => seed, animated: true }] });
	waitForNavigation(frame);

	TKUnit.assertEqual((top.ios as any)._transition?.name, 'slide', 'top transition recorded');
	seed.once(Page.navigatedToEvent, (args: any) => {
		try {
			TKUnit.assertTrue(args.isBackNavigation, 'isBackNavigation');
			TKUnit.assertEqual(frame.currentPage, seed, 'seed shown');
			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
			setTimeout(() => done(), 0);
		} catch (e) {
			done(e);
		}
	});
	frame.goBack();
}

export function test_first_navigation_of_a_frame_with_backstack() {
	const frame = new Frame();
	const seed = new Page();
	const top = new Page();

	helper.buildUIAndRunTest(frame, () => {
		try {
			frame.navigate({ create: () => top, backstack: [{ create: () => seed }] });
			TKUnit.waitUntilReady(() => frame.currentPage === top && !frame._executingContext, 15);

			TKUnit.assertEqual(frame.backStack.length, 1, 'backstack');
			TKUnit.assertEqual(frame.ios.controller.viewControllers.count, 2, 'native stack');
			TKUnit.assertFalse(!!seed.isLoaded, 'seed not loaded');

			frame.goBack();
			TKUnit.waitUntilReady(() => frame.currentPage === seed && !frame._executingContext, 15);

			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack after back');
			TKUnit.assertTrue(seed.isLoaded, 'seed loaded');
		} finally {
			frame._removeFromFrameStack();
		}
	});
}

export function test_default_animated_native_back_after_seeded_first_navigation() {
	const frame = new Frame();
	const seed = new Page();
	const top = new Page();

	helper.buildUIAndRunTest(frame, () => {
		try {
			frame.navigate({ create: () => top, animated: true, backstack: [{ create: () => seed, animated: true }] });
			TKUnit.waitUntilReady(() => frame.currentPage === top && !frame._executingContext, 15);

			TKUnit.assertNotEqual((top.ios as any)._transition?.name, 'non-animated', 'top pops animated');

			frame.ios.controller.popViewControllerAnimated(true);
			TKUnit.waitUntilReady(() => frame.currentPage === seed && !frame._executingContext, 15);

			TKUnit.assertEqual(frame.backStack.length, 0, 'backstack after back');
			TKUnit.assertEqual(frame.ios.controller.viewControllers.count, 1, 'native stack after back');
			TKUnit.assertTrue(seed.isLoaded, 'seed loaded');
		} finally {
			frame._removeFromFrameStack();
		}
	});
}

export function test_replacing_a_seeded_page_keeps_the_seeded_backstack() {
	const frame = Frame.topmost();
	const seed = new Page();
	frame.navigate({ create: () => new Page(), clearHistory: true, backstack: [{ create: () => seed }] });
	waitForNavigation(frame);

	const replacement = new Page();
	frame.replacePage({ create: () => replacement });
	TKUnit.waitUntilReady(() => frame.currentPage === replacement && !frame._executingContext, 15);

	TKUnit.assertEqual(frame.backStack.length, 1, 'backstack');
	TKUnit.assertEqual(frame.backStack[0].resolvedPage, seed, 'seed kept');
	TKUnit.assertEqual(frame.ios.controller.viewControllers.count, 2, 'native stack');
	TKUnit.assertFalse(replacement.ios.navigationItem.hidesBackButton, 'back button shown');

	frame.goBack();
	TKUnit.waitUntilReady(() => frame.currentPage === seed && !frame._executingContext, 15);

	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack after back');
}

export function test_native_back_walks_seeds_then_kept_history() {
	const frame = Frame.topmost();
	const first = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	waitForNavigation(frame);
	const seed = new Page();
	const top = new Page();
	frame.navigate({ create: () => top, backstack: [{ create: () => seed }] });
	waitForNavigation(frame);

	const controller = frame.ios.controller;
	TKUnit.assertEqual(controller.viewControllers.count, 3, 'native stack');
	TKUnit.assertEqual(controller.viewControllers.objectAtIndex(0), first.ios, 'kept controller');
	TKUnit.assertEqual(controller.viewControllers.objectAtIndex(1), seed.ios, 'seed controller');

	controller.popViewControllerAnimated(false);
	TKUnit.waitUntilReady(() => frame.currentPage === seed && !frame._executingContext, 15);
	TKUnit.assertEqual(frame.backStack.length, 1, 'backstack at seed');

	controller.popViewControllerAnimated(false);
	TKUnit.waitUntilReady(() => frame.currentPage === first && !frame._executingContext, 15);
	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack at first');
	TKUnit.assertEqual(controller.viewControllers.count, 1, 'native stack at first');
}

class RecordingTransition extends Transition {
	operations: Array<{ operation: number; from: UIViewController; to: UIViewController }> = [];

	iosNavigatedController(navigationController: UINavigationController, operation: number, from: UIViewController, to: UIViewController): UIViewControllerAnimatedTransitioning {
		this.operations.push({ operation, from, to });
		return null;
	}
}

export function test_seeded_navigation_over_kept_history_animates_as_a_push(done: (error?: Error) => void) {
	const frame = Frame.topmost();
	const first = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	waitForNavigation(frame);

	const recorder = new RecordingTransition(50);
	const top = new Page();
	top.once(Page.navigatedToEvent, () => {
		setTimeout(() => {
			try {
				TKUnit.assertEqual(recorder.operations.length, 1, 'one animated operation');
				const [{ operation, from, to }] = recorder.operations;
				TKUnit.assertEqual(operation, UINavigationControllerOperation.Push, 'push operation');
				TKUnit.assertEqual(from, first.ios, 'from the previous page');
				TKUnit.assertEqual(to, top.ios, 'to the navigated page');
				TKUnit.assertEqual(frame.ios.controller.viewControllers.count, 4, 'native stack');
				done();
			} catch (e) {
				done(e);
			}
		}, 0);
	});
	frame.navigate({ create: () => top, animated: true, transition: { instance: recorder }, backstack: [{ create: () => new Page() }, { create: () => new Page() }] });
}

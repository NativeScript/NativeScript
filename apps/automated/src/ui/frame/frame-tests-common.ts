// >> frame-require
import { Frame, NavigationEntry } from '@nativescript/core/ui/frame';
// << frame-require

import { Label } from '@nativescript/core/ui/label';
import { Page } from '@nativescript/core/ui/page';
import * as TKUnit from '../../tk-unit';

const NAV_WAIT = 15;
function emptyNavigationQueue(frame: { navigationQueueIsEmpty(): boolean }) {
	TKUnit.waitUntilReady(() => frame.navigationQueueIsEmpty(), NAV_WAIT);
}

export function ignore_test_DummyTestForSnippetOnly0() {
	// >> frame-navigating
	const frame = Frame.topmost();
	frame.navigate('details-page');
	// << frame-navigating
}

export function ignore_test_DummyTestForSnippetOnly1() {
	// >> frame-factory-func
	const func = function () {
		const label = new Label();
		label.text = 'Hello, world!';
		const page = new Page();
		page.content = label;

		return page;
	};
	const frame = Frame.topmost();
	frame.navigate(func);
	// <<frame-factory-func
}

export function ignore_test_DummyTestForSnippetOnly2() {
	// >> frame-naventry
	const navigationEntry = {
		moduleName: 'details-page',
		context: { info: 'something you want to pass to your page' },
		animated: false,
	};
	const frame = Frame.topmost();
	frame.navigate(navigationEntry);
	// << frame-naventry
}

export function ignore_test_DummyTestForSnippetOnly3() {
	// >> frame-naventrycontext
	const navigationEntry: NavigationEntry = {
		moduleName: 'details-page',
		bindingContext: { info: 'something you want to pass as binding context to your page' },
		animated: false,
	};
	const frame = Frame.topmost();
	frame.navigate(navigationEntry);
	// << frame-naventrycontext
}

export function ignore_test_DummyTestForSnippetOnly4() {
	// >> frame-back
	const frame = Frame.topmost();
	frame.goBack();
	// << frame-back
}

export function test_can_go_back() {
	const frame = Frame.topmost();

	frame.navigate({ create: () => new Page(), clearHistory: true });
	emptyNavigationQueue(frame);

	frame.navigate(() => new Page());
	frame.navigate(() => new Page());
	frame.navigate({ create: () => new Page(), backstackVisible: false });
	frame.navigate(() => new Page());

	TKUnit.assertTrue(frame.canGoBack(), '1');
	frame.goBack();

	TKUnit.assertTrue(frame.canGoBack(), '2');
	frame.goBack();

	TKUnit.assertTrue(frame.canGoBack(), '3');
	frame.goBack();

	TKUnit.assertFalse(frame.canGoBack(), '4');
	frame.goBack();

	frame.navigate({ create: () => new Page(), backstackVisible: false });
	frame.navigate(() => new Page());

	TKUnit.assertTrue(frame.canGoBack(), '5');
	frame.goBack();

	TKUnit.assertFalse(frame.canGoBack(), '6');
	frame.goBack();

	frame.navigate(() => new Page());
	frame.navigate({ create: () => new Page(), clearHistory: true });

	TKUnit.assertFalse(frame.canGoBack(), '7');
	frame.goBack();

	frame.navigate(() => new Page());
	frame.navigate({ create: () => new Page(), backstackVisible: false });

	TKUnit.assertTrue(frame.canGoBack(), '8');
	frame.goBack();

	TKUnit.assertTrue(frame.canGoBack(), '9');
	frame.goBack();

	TKUnit.assertFalse(frame.canGoBack(), '10');
	frame.goBack();

	frame.navigate(() => new Page());
	frame.navigate({ create: () => new Page(), clearHistory: true });
	frame.navigate({ create: () => new Page(), backstackVisible: false });

	TKUnit.assertTrue(frame.canGoBack(), '11');
	frame.goBack();

	TKUnit.assertFalse(frame.canGoBack(), '12');
	frame.goBack();

	frame.navigate({ create: () => new Page(), clearHistory: true });
	frame.navigate({ create: () => new Page(), backstackVisible: false });
	frame.navigate(() => new Page());

	TKUnit.assertTrue(frame.canGoBack(), '13');
	frame.goBack();

	TKUnit.assertFalse(frame.canGoBack(), '14');
	frame.goBack();

	emptyNavigationQueue(frame);
}

export function test_go_back_to_backstack_entry() {
	const frame = Frame.topmost();
	frame.navigate(() => new Page());
	emptyNavigationQueue(frame);

	frame.navigate(() => new Page());
	frame.navigate(() => new Page());
	frame.navigate({ create: () => new Page(), backstackVisible: false });
	frame.navigate(() => new Page());

	TKUnit.assertTrue(frame.canGoBack(), '1');
	frame.goBack(frame.backStack[0]);

	TKUnit.assertFalse(frame.canGoBack(), '2');
	frame.goBack();
	emptyNavigationQueue(frame);
}

export function test_page_parent_when_backstackVisible_is_false() {
	const frame = Frame.topmost();

	const pages = new Array<Page>();
	const create = () => {
		const page = new Page();
		pages.push(page);

		return page;
	};

	frame.navigate({ create: () => new Page(), clearHistory: true });
	frame.navigate({ create, backstackVisible: false });
	frame.navigate(() => new Page());
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(pages.length, 1);
	TKUnit.assertEqual(frame.backStack.length, 1);
	pages.forEach((p) => {
		TKUnit.assertNull(p.parent);
		TKUnit.assertNull(p.frame);
	});

	pages.length = 0;
}

export function test_page_parent_when_navigate_with_clear_history() {
	const frame = Frame.topmost();

	const pages = new Array<Page>();
	const create = () => {
		const page = new Page();
		pages.push(page);

		return page;
	};

	frame.navigate({ create });
	frame.navigate({ create, backstackVisible: false });
	frame.navigate({ create });
	frame.navigate({ create: () => new Page(), clearHistory: true });
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(pages.length, 3);
	TKUnit.assertEqual(frame.backStack.length, 0);
	pages.forEach((p) => {
		TKUnit.assertNull(p.parent);
		TKUnit.assertNull(p.frame);
	});

	pages.length = 0;
}

export function test_page_parent_when_navigate_back() {
	const frame = Frame.topmost();

	const pages = new Array<Page>();
	const create = () => {
		const page = new Page();
		pages.push(page);

		return page;
	};

	frame.navigate({ create: () => new Page(), clearHistory: true });
	frame.navigate({ create });
	frame.goBack();
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(pages.length, 1);
	TKUnit.assertEqual(frame.backStack.length, 0);
	pages.forEach((p) => {
		TKUnit.assertNull(p.parent);
		TKUnit.assertNull(p.frame);
	});

	pages.length = 0;
}

interface SeededPage {
	page: Page;
	navigatingTo: Array<{ isBack: boolean; context: any }>;
}

function createSeededPage(): SeededPage {
	const page = new Page();
	const seeded: SeededPage = { page, navigatingTo: [] };
	page.on(Page.navigatingToEvent, (args: any) => seeded.navigatingTo.push({ isBack: args.isBackNavigation, context: args.context }));

	return seeded;
}

function assertBackstackPages(frame: Frame, expected: Page[], message: string) {
	const actual = frame.backStack.map((entry) => entry.resolvedPage);
	TKUnit.assertEqual(actual.length, expected.length, `${message} length`);
	expected.forEach((page, i) => TKUnit.assertEqual(actual[i], page, `${message} [${i}]`));
}

function assertNotShown(seeded: SeededPage, message: string) {
	TKUnit.assertFalse(!!seeded.page.isLoaded, `${message} loaded`);
	TKUnit.assertNull(seeded.page.parent, `${message} parent`);
	TKUnit.assertEqual(seeded.navigatingTo.length, 0, `${message} navigatingTo`);
}

export function test_navigate_with_backstack_goes_back_through_seeded_pages() {
	const frame = Frame.topmost();
	frame.navigate({ create: () => new Page(), clearHistory: true });
	emptyNavigationQueue(frame);

	const bottom = createSeededPage();
	const middle = createSeededPage();
	const top = new Page();
	frame.navigate({
		create: () => top,
		clearHistory: true,
		backstack: [
			{ create: () => bottom.page, context: 'bottom' },
			{ create: () => middle.page, context: 'middle' },
		],
	});
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(frame.currentPage, top, 'top shown');
	assertBackstackPages(frame, [bottom.page, middle.page], 'seeded backstack');
	TKUnit.assertTrue(frame.canGoBack(), 'can go back');
	assertNotShown(bottom, 'bottom');
	assertNotShown(middle, 'middle');

	frame.goBack();
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(frame.currentPage, middle.page, 'middle shown');
	TKUnit.assertDeepEqual(middle.navigatingTo, [{ isBack: true, context: 'middle' }], 'middle navigatingTo');
	TKUnit.assertTrue(middle.page.isLoaded, 'middle loaded');
	TKUnit.assertEqual(frame.backStack.length, 1, 'backstack after first back');
	assertNotShown(bottom, 'bottom after first back');

	frame.goBack();
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(frame.currentPage, bottom.page, 'bottom shown');
	TKUnit.assertDeepEqual(bottom.navigatingTo, [{ isBack: true, context: 'bottom' }], 'bottom navigatingTo');
	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack after second back');
	TKUnit.assertFalse(frame.canGoBack(), 'cannot go back');
	TKUnit.assertNull(top.parent, 'top removed');
	TKUnit.assertNull(middle.page.parent, 'middle removed');
}

export function test_navigate_with_backstack_goes_back_to_a_seeded_entry() {
	const frame = Frame.topmost();
	const bottom = createSeededPage();
	const middle = createSeededPage();
	frame.navigate({ create: () => new Page(), clearHistory: true, backstack: [{ create: () => bottom.page }, { create: () => middle.page }] });
	emptyNavigationQueue(frame);

	frame.goBack(frame.backStack[0]);
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(frame.currentPage, bottom.page, 'bottom shown');
	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
	assertNotShown(middle, 'skipped middle');
}

export function test_navigate_with_backstack_and_clear_history_replaces_history() {
	const frame = Frame.topmost();
	frame.navigate(() => new Page());
	frame.navigate(() => new Page());
	emptyNavigationQueue(frame);
	const previous = frame.backStack.map((entry) => entry.resolvedPage);

	const seed = createSeededPage();
	frame.navigate({ create: () => new Page(), clearHistory: true, backstack: [{ create: () => seed.page }] });
	emptyNavigationQueue(frame);

	assertBackstackPages(frame, [seed.page], 'seeded backstack');
	previous.forEach((page, i) => TKUnit.assertNull(page.parent, `previous page ${i} removed`));

	frame.navigate({ create: () => new Page(), clearHistory: true, backstack: [] });
	emptyNavigationQueue(frame);

	TKUnit.assertEqual(frame.backStack.length, 0, 'empty seed clears history');
	TKUnit.assertFalse(frame.canGoBack(), 'cannot go back');
	assertNotShown(seed, 'cleared seed');
}

function goBackTo(frame: Frame, page: Page, message: string, entry?: any) {
	frame.goBack(entry);
	emptyNavigationQueue(frame);
	TKUnit.assertEqual(frame.currentPage, page, message);
}

export function test_navigate_with_backstack_keeps_history() {
	const frame = Frame.topmost();
	const first = new Page();
	const second = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	frame.navigate({ create: () => second });
	emptyNavigationQueue(frame);

	const bottom = createSeededPage();
	const middle = createSeededPage();
	frame.navigate({ create: () => new Page(), backstack: [{ create: () => bottom.page, context: 'bottom' }, { create: () => middle.page }] });
	emptyNavigationQueue(frame);

	assertBackstackPages(frame, [first, second, bottom.page, middle.page], 'kept history then seeds');
	assertNotShown(bottom, 'bottom');
	assertNotShown(middle, 'middle');

	goBackTo(frame, middle.page, 'middle shown');
	goBackTo(frame, bottom.page, 'bottom shown');
	TKUnit.assertDeepEqual(bottom.navigatingTo, [{ isBack: true, context: 'bottom' }], 'bottom navigatingTo');
	goBackTo(frame, second, 'previous page shown');
	goBackTo(frame, first, 'oldest page shown');
	TKUnit.assertEqual(frame.backStack.length, 0, 'backstack');
	TKUnit.assertNull(bottom.page.parent, 'bottom removed');
}

export function test_navigate_with_backstack_over_a_page_hidden_from_the_backstack() {
	const frame = Frame.topmost();
	const first = new Page();
	const hidden = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	frame.navigate({ create: () => hidden, backstackVisible: false });
	emptyNavigationQueue(frame);

	const seed = createSeededPage();
	frame.navigate({ create: () => new Page(), backstack: [{ create: () => seed.page }] });
	emptyNavigationQueue(frame);

	assertBackstackPages(frame, [first, seed.page], 'hidden page dropped');
	TKUnit.assertNull(hidden.parent, 'hidden page removed');

	goBackTo(frame, seed.page, 'seed shown');
	goBackTo(frame, first, 'first shown');
}

export function test_navigate_with_backstack_goes_back_past_the_seeds() {
	const frame = Frame.topmost();
	const first = new Page();
	const second = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	frame.navigate({ create: () => second });
	emptyNavigationQueue(frame);

	const seed = createSeededPage();
	frame.navigate({ create: () => new Page(), backstack: [{ create: () => seed.page }] });
	emptyNavigationQueue(frame);

	goBackTo(frame, second, 'previous page shown', frame.backStack[1]);
	assertBackstackPages(frame, [first], 'older history kept');
	assertNotShown(seed, 'skipped seed');
}

export function test_navigate_with_empty_backstack_keeps_history() {
	const frame = Frame.topmost();
	const first = new Page();
	frame.navigate({ create: () => first, clearHistory: true });
	emptyNavigationQueue(frame);

	frame.navigate({ create: () => new Page(), backstack: [] });
	emptyNavigationQueue(frame);

	assertBackstackPages(frame, [first], 'plain navigation');
}

export function test_frame_retrieval_API_when_navigating() {
	const initialFrame = new Frame();
	initialFrame.id = 'initialFrame';
	initialFrame.navigate(() => new Page());

	const initialTopmost = Frame.topmost();
	const initialFrameById = Frame.getFrameById('initialFrame');

	TKUnit.assertEqual(initialTopmost as any, initialFrame as any);
	TKUnit.assertEqual(initialFrameById as any, initialFrame as any);

	const newFrame = new Frame();
	newFrame.id = 'newFrame';
	newFrame.navigate(() => new Page());

	const newTopmost = Frame.topmost();
	const newFrameById = Frame.getFrameById('newFrame');

	TKUnit.assertEqual(newTopmost as any, newFrame as any);
	TKUnit.assertEqual(newFrameById as any, newFrame as any);

	initialFrame.navigate(() => new Page());

	const previousTopmost = Frame.topmost();
	const previousFrameById = Frame.getFrameById('initialFrame');

	TKUnit.assertEqual(previousTopmost as any, initialFrame as any);
	TKUnit.assertEqual(previousFrameById as any, initialFrame as any);

	// clean up the frame stack
	initialFrame._removeFromFrameStack();
	newFrame._removeFromFrameStack();
}

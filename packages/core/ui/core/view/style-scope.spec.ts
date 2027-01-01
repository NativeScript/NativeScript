import { describe, it, expect, afterEach, vi } from 'vitest';

import { FrameBase } from '../../frame/frame-common';
import type { Page } from '../../page';
import { PageBase } from '../../page/page-common';
import { StackLayout } from '../../layouts/stack-layout';
import { Label } from '../../label';
import '../../../globals';

interface PageTree {
	page: PageBase;
	stack: StackLayout;
	label: Label;
}

function navigateToNewPage(frame: FrameBase): PageTree {
	const previous = frame._resolvedPage;
	if (previous?.isLoaded) {
		previous.callUnloaded();
	}

	const page = new PageBase();
	const stack = new StackLayout();
	const label = new Label();
	stack.addChild(label);
	page.content = stack;
	frame._resolvedPage = page as unknown as Page;
	frame._addView(page);
	page.callLoaded();

	return { page, stack, label };
}

function navigateBackTo(frame: FrameBase, target: PageBase): void {
	const current = frame._resolvedPage;
	if (current?.isLoaded) {
		current.callUnloaded();
	}

	frame._resolvedPage = target as unknown as Page;
	target.onNavigatingTo(undefined, true);
	frame._inheritStyles(target);
	target.callLoaded();
}

function createFrameWithPages(frameCss?: string): {
	frame: FrameBase;
	first: PageTree;
	second: PageTree;
} {
	const frame = new FrameBase();
	frame._setupAsRootView(undefined);
	if (frameCss !== undefined) {
		frame.css = frameCss;
	}
	const first = navigateToNewPage(frame);
	const second = navigateToNewPage(frame);

	return { frame, first, second };
}

describe('View style scope isolation', () => {
	const registeredModules: string[] = [];

	function registerCssModule(name: string, css: string): void {
		registeredModules.push(name);
		global.registerModule(name, () => css);
	}

	afterEach(() => {
		vi.restoreAllMocks();
		while (registeredModules.length) {
			global._unregisterModule(registeredModules.pop());
		}
	});

	it('isolates page.css when the page inherited its style scope from a frame', () => {
		const { frame, first, second } = createFrameWithPages();
		const frameScope = frame._styleScope;

		expect(first.page._styleScope).toBe(frameScope);
		expect(second.page._styleScope).toBe(frameScope);

		second.page.css = 'Page { background-color: red; } Label { color: blue; }';

		expect(second.page._isStyleScopeHost).toBe(true);
		expect(second.page._styleScope).not.toBe(frameScope);
		expect(second.label._styleScope).toBe(second.page._styleScope);
		expect(second.page.style.backgroundColor.toString()).toBe('#FF0000');
		expect(second.label.style.color.toString()).toBe('#0000FF');

		expect(frame._styleScope).toBe(frameScope);
		expect(frame._styleScope.css).toBe('');
		expect(first.page._styleScope).toBe(frameScope);

		navigateBackTo(frame, first.page);

		expect(first.page.style.backgroundColor).toBeUndefined();
		expect(first.label.style.color).toBeUndefined();
	});

	it('keeps a page own style scope on re-inheritance and updates it in place', () => {
		const { frame, second } = createFrameWithPages();

		second.page.css = 'Page { background-color: red; }';
		const ownScope = second.page._styleScope;

		const third = navigateToNewPage(frame);
		expect(third.page._styleScope).toBe(frame._styleScope);
		expect(third.page.style.backgroundColor).toBeUndefined();

		navigateBackTo(frame, second.page);
		expect(second.page._styleScope).toBe(ownScope);
		expect(second.page.style.backgroundColor.toString()).toBe('#FF0000');

		second.page.css = 'Page { background-color: green; }';

		expect(second.page._styleScope).toBe(ownScope);
		expect(second.page.style.backgroundColor.toString()).toBe('#008000');
		expect(frame._styleScope.css).toBe('');
	});

	it('isolates addCss when called on a view with an inherited scope', () => {
		const { frame, first, second } = createFrameWithPages('Label { color: red; }');

		second.page.addCss('');
		expect(second.page._isStyleScopeHost).toBeFalsy();
		expect(second.page._styleScope).toBe(frame._styleScope);
		expect(second.label.style.color.toString()).toBe('#FF0000');

		second.page.addCss('Label { color: green; }');
		const ownScope = second.page._styleScope;

		expect(second.page._isStyleScopeHost).toBe(true);
		expect(ownScope).not.toBe(frame._styleScope);
		expect(second.label.style.color.toString()).toBe('#008000');
		expect(frame._styleScope.css).toBe('Label { color: red; }');

		second.page.addCss('Page { background-color: yellow; }');

		expect(second.page._styleScope).toBe(ownScope);
		expect(second.label.style.color.toString()).toBe('#008000');
		expect(second.page.style.backgroundColor.toString()).toBe('#FFFF00');

		navigateBackTo(frame, first.page);
		expect(first.label.style.color.toString()).toBe('#FF0000');
		expect(first.page.style.backgroundColor).toBeUndefined();
	});

	it('isolates addCssFile and changeCssFile on a view with an inherited scope', () => {
		registerCssModule('page-add.css', 'Page { background-color: red; }');
		registerCssModule('page-change-a.css', 'Label { color: blue; }');
		registerCssModule('page-change-b.css', 'Label { color: green; }');

		const { frame, first, second } = createFrameWithPages('Label { color: red; }');

		second.page.addCssFile('');
		expect(second.page._isStyleScopeHost).toBeFalsy();
		expect(second.page._styleScope).toBe(frame._styleScope);
		expect(second.label.style.color.toString()).toBe('#FF0000');

		second.page.addCssFile('page-add.css');

		expect(second.page._isStyleScopeHost).toBe(true);
		expect(second.page._styleScope).not.toBe(frame._styleScope);
		expect(second.page.style.backgroundColor.toString()).toBe('#FF0000');

		const third = navigateToNewPage(frame);
		third.page.changeCssFile('');
		expect(third.page._isStyleScopeHost).toBeFalsy();
		expect(third.page._styleScope).toBe(frame._styleScope);
		expect(third.label.style.color.toString()).toBe('#FF0000');

		third.page.changeCssFile('page-change-a.css');
		const thirdScope = third.page._styleScope;

		expect(third.page._isStyleScopeHost).toBe(true);
		expect(thirdScope).not.toBe(frame._styleScope);
		expect(third.label.style.color.toString()).toBe('#0000FF');

		third.page.changeCssFile('page-change-b.css');

		expect(third.page._styleScope).toBe(thirdScope);
		expect(third.label.style.color.toString()).toBe('#008000');

		navigateBackTo(frame, first.page);
		expect(first.page.style.backgroundColor).toBeUndefined();
		expect(first.label.style.color.toString()).toBe('#FF0000');
	});

	it('preserves an already hosted descendant scope when an ancestor creates its own scope', () => {
		const { frame, second } = createFrameWithPages();
		const hosted = new StackLayout();
		hosted.css = 'Label { color: purple; }';
		const hostedLabel = new Label();
		hosted.addChild(hostedLabel);
		second.stack.addChild(hosted);

		const hostedScope = hosted._styleScope;

		second.page.css = 'Label { color: red; }';

		expect(second.label.style.color.toString()).toBe('#FF0000');
		expect(hosted._styleScope).toBe(hostedScope);
		expect(hostedLabel._styleScope).toBe(hostedScope);
		expect(hostedLabel.style.color.toString()).toBe('#800080');
		expect(frame._styleScope.css).toBe('');
	});

	it('does not clear an ancestor scope when setting empty css on a non-host view', () => {
		const { frame, first, second } = createFrameWithPages('Label { color: red; }');

		expect(second.label.style.color.toString()).toBe('#FF0000');

		second.page.css = '';

		expect(second.label.style.color).toBeUndefined();
		expect(frame._styleScope.css).toBe('Label { color: red; }');

		navigateBackTo(frame, first.page);
		expect(first.label.style.color.toString()).toBe('#FF0000');
	});

	it('re-matches loaded descendants once with the new scope when switching scopes', () => {
		const { second } = createFrameWithPages('Page { --brand: red; } Label { color: var(--brand); }');

		expect(second.label.style.color.toString()).toBe('#FF0000');

		const onChangeSpy = vi.spyOn(second.label._cssState, 'onChange');
		const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(second.label.style), 'css:color');
		const writtenColors: string[] = [];
		Object.defineProperty(second.label.style, 'css:color', {
			configurable: true,
			get: descriptor.get,
			set(value: unknown) {
				writtenColors.push(String(value));
				descriptor.set.call(this, value);
			},
		});

		second.page.css = 'Page { --brand: blue; } Label { color: green; }';

		expect(onChangeSpy).toHaveBeenCalledTimes(1);
		expect(writtenColors).toEqual(['green']);
		expect(second.label.style.color.toString()).toBe('#008000');
	});
});

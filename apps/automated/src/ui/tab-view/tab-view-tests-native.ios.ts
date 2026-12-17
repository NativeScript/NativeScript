import { Font, TabView, Utils } from '@nativescript/core';

export function getNativeTabCount(tabView: TabView): number {
	const controllers = tabView.ios.viewControllers ?? (Utils.SDK_VERSION >= 27 ? tabView.ios.tabs : null);

	return controllers ? controllers.count : 0;
}

export function selectNativeTab(tabView: TabView, index: number): void {
	if (!tabView.ios.viewControllers && Utils.SDK_VERSION >= 27 && tabView.ios.tabs) {
		const tab = tabView.ios.tabs.objectAtIndex(index);
		const previousTab = tabView.ios.selectedTab;
		tabView.ios.selectedTab = tab;
		tabView.ios.delegate.tabBarControllerDidSelectTabPreviousTab(tabView.ios, tab, previousTab);
		return;
	}

	tabView.ios.selectedIndex = index;
	tabView.ios.delegate.tabBarControllerDidSelectViewController(tabView.ios, tabView.ios.selectedViewController);
}

export function getNativeSelectedIndex(tabView: TabView): number {
	if (!tabView.ios.viewControllers && Utils.SDK_VERSION >= 27 && tabView.ios.tabs) {
		return tabView.ios.selectedTab ? tabView.ios.tabs.indexOfObject(tabView.ios.selectedTab) : -1;
	}

	return tabView.ios.selectedIndex;
}

export function getNativeProminentTabIndex(tabView: TabView): number | null | undefined {
	if (Utils.SDK_VERSION < 27) {
		return undefined;
	}

	const identifier = tabView.ios.prominentTabIdentifier;
	if (!identifier) {
		return null;
	}
	const tabs = tabView.ios.tabs;
	for (let i = 0; i < tabs.count; i++) {
		if (tabs.objectAtIndex(i).identifier === identifier) {
			return i;
		}
	}

	return -1;
}

export function getNativeFont(tabView: TabView): UIFont {
	const tabBar = <UITabBar>tabView.ios.tabBar;
	if (tabBar.items.count > 0) {
		const currentAttrs = tabBar.items[0].titleTextAttributesForState(UIControlState.Normal);
		if (currentAttrs) {
			return currentAttrs.objectForKey(NSFontAttributeName);
		}
	}

	return null;
}

export function getOriginalFont(tabView: TabView): UIFont {
	return (tabView.style.fontInternal || Font.default).getUIFont(UIFont.systemFontOfSize(10));
}

export function getMoreControllers(tabView: TabView): { tabBarController: UITabBarController; controllers: Array<UIViewController> } {
	const tabBarController = tabView.ios;
	const all = tabBarController.viewControllers;
	const children = tabBarController.childViewControllers;
	const controllers = new Array<UIViewController>();
	for (let i = 0; all && i < all.count; i++) {
		const controller = all.objectAtIndex(i);
		if (controller.parentViewController === tabBarController && !children.containsObject(controller)) {
			controllers.push(controller);
		}
	}

	return { tabBarController, controllers };
}

export function countControllersParentedTo(tabBarController: UITabBarController, controllers: Array<UIViewController>): number {
	return controllers.filter((controller) => controller.parentViewController === tabBarController).length;
}

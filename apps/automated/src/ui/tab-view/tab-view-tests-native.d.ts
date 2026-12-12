//@private
import { TabView } from '@nativescript/core/ui/tab-view';

export function getNativeTabCount(tabView: TabView): number;
export function selectNativeTab(tabView: TabView, index: number): void;
export function getNativeSelectedIndex(tabView: TabView): number;
/** Index of the prominent tab, `null` when none; `undefined` where the platform has no prominent tab (Android, iOS < 27). */
export function getNativeProminentTabIndex(tabView: TabView): number | null | undefined;
export function getNativeFont(tabView: TabView): any;
export function getOriginalFont(tabView: TabView): any;
/** The native tab bar controller and the tab controllers it parents without listing them as children (iOS "More" tabs); empty elsewhere. */
export function getMoreControllers(tabView: TabView): { tabBarController: any; controllers: Array<any> };
/** How many of `controllers` still name `tabBarController` as their parent. */
export function countControllersParentedTo(tabBarController: any, controllers: Array<any>): number;

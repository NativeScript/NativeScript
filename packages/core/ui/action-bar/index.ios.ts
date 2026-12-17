import { IOSActionItemSettings, ActionItem as ActionItemDefinition } from '.';
import { ActionItemBase, ActionBarBase, isVisible, flatProperty, iosIconRenderingModeProperty, traceMissingIcon, iosShadowProperty, iosLargeTitleProperty } from './action-bar-common';
import { View } from '../core/view';
import { Color } from '../../color';
import { ios as iosBackground } from '../styling/background';
import { LinearGradient } from '../styling/linear-gradient';
import { colorProperty, backgroundInternalProperty, backgroundColorProperty, backgroundImageProperty } from '../styling/style-properties';
import { ios as iosViewUtils } from '../utils';
import { ImageSource } from '../../image-source';
import { layout, isFontIconURI } from '../../utils';
import { SDK_VERSION } from '../../utils/constants';
import { accessibilityHintProperty, accessibilityLabelProperty, accessibilityLanguageProperty, accessibilityValueProperty } from '../../accessibility/accessibility-properties';

export * from './action-bar-common';

const UNSPECIFIED = layout.makeMeasureSpec(0, layout.UNSPECIFIED);

interface NSUINavigationBar extends UINavigationBar {
	gradientLayer?: CAGradientLayer;
}

function loadActionIcon(item: ActionItemDefinition): any /* UIImage */ {
	let is = null;
	let img = null;

	const itemIcon = item.icon;
	const itemStyle = item.style;
	if (isFontIconURI(itemIcon)) {
		const fontIconCode = itemIcon.split('//')[1];
		const font = itemStyle.fontInternal;
		const color = itemStyle.color;
		is = ImageSource.fromFontIconCodeSync(fontIconCode, font, color);
	} else {
		is = ImageSource.fromFileOrResourceSync(itemIcon);
	}

	if (is && is.ios) {
		img = is.ios;
	} else {
		traceMissingIcon(itemIcon);
	}

	return img;
}

function applyBarPlacement(barButtonItem: UIBarButtonItem, settings: IOSActionItemSettings): void {
	if (!barButtonItem || !settings) {
		return;
	}

	if (barButtonItem.respondsToSelector('setVisibilityPriority:')) {
		const priority = settings.visibilityPriority;
		if (priority === 'high') {
			barButtonItem.visibilityPriority = UIBarButtonItemVisibilityPriorityHigh;
		} else if (priority === 'low') {
			barButtonItem.visibilityPriority = UIBarButtonItemVisibilityPriorityLow;
		} else if (priority !== undefined && priority !== 'standard' && !isNaN(+priority)) {
			barButtonItem.visibilityPriority = +priority;
		}
	}

	if (barButtonItem.respondsToSelector('setAxisBehavior:')) {
		if (settings.axisBehavior === 'horizontalOnly') {
			barButtonItem.axisBehavior = UIBarButtonItemAxisBehavior.HorizontalOnly;
		} else if (settings.axisBehavior === 'verticalPreferred') {
			barButtonItem.axisBehavior = UIBarButtonItemAxisBehavior.VerticalPreferred;
		}
	}
}

@NativeClass
class TapBarItemHandlerImpl extends NSObject {
	private _owner: WeakRef<ActionItemDefinition>;

	public static initWithOwner(owner: WeakRef<ActionItemDefinition>): TapBarItemHandlerImpl {
		const handler = <TapBarItemHandlerImpl>TapBarItemHandlerImpl.new();
		handler._owner = owner;

		return handler;
	}

	public tap(args) {
		const owner = this._owner?.deref();
		if (owner) {
			owner._raiseTap();
		}
	}

	public static ObjCExposedMethods = {
		tap: { returns: interop.types.void, params: [interop.types.id] },
	};
}

export class ActionItem extends ActionItemBase {
	private _ios: IOSActionItemSettings = {
		position: 'left',
		systemIcon: undefined,
	};

	// @ts-ignore
	public get ios(): IOSActionItemSettings {
		return this._ios;
	}
	public set ios(value: IOSActionItemSettings) {
		throw new Error('ActionItem.ios is read-only');
	}
}

export class NavigationButton extends ActionItem {
	_navigationItem: UINavigationItem;

	public _onVisibilityChanged(visibility: string): void {
		if (this._navigationItem) {
			const visible: boolean = visibility === 'visible';
			this._navigationItem.setHidesBackButtonAnimated(!visible, true);
		}
	}
}

export class ActionBar extends ActionBarBase {
	get ios(): UIView {
		const page = this.page;
		if (!page || !page.parent) {
			return;
		}

		const viewController = <UIViewController>page.ios;
		return viewController?.navigationController?.navigationBar;
	}

	[accessibilityValueProperty.setNative](value: string): void {
		value = value == null ? null : `${value}`;
		this.nativeViewProtected.accessibilityValue = value;

		const navigationItem = this._getNavigationItem();
		if (navigationItem) {
			navigationItem.accessibilityValue = value;
		}
	}

	[accessibilityLabelProperty.setNative](value: string): void {
		value = value == null ? null : `${value}`;
		this.nativeViewProtected.accessibilityLabel = value;

		const navigationItem = this._getNavigationItem();
		if (navigationItem) {
			navigationItem.accessibilityLabel = value;
		}
	}

	[accessibilityHintProperty.setNative](value: string): void {
		value = value == null ? null : `${value}`;
		this.nativeViewProtected.accessibilityHint = value;

		const navigationItem = this._getNavigationItem();
		if (navigationItem) {
			navigationItem.accessibilityHint = value;
		}
	}

	[accessibilityLanguageProperty.setNative](value: string): void {
		value = value == null ? null : `${value}`;
		this.nativeViewProtected.accessibilityLanguage = value;

		const navigationItem = this._getNavigationItem();
		if (navigationItem) {
			navigationItem.accessibilityLanguage = value;
		}
	}

	public createNativeView(): UIView {
		return this.ios;
	}

	public disposeNativeView() {
		const navBar = this.navBar as NSUINavigationBar;
		if (navBar?.gradientLayer) {
			navBar.gradientLayer = null;
		}

		super.disposeNativeView();
	}

	public _addChildFromBuilder(name: string, value: any) {
		if (value instanceof NavigationButton) {
			this.navigationButton = value;
		} else if (value instanceof ActionItem) {
			this.actionItems?.addItem(value);
		} else if (value instanceof View) {
			this.titleView = value;
		}
	}

	public get _getActualSize(): { width: number; height: number } {
		const nativeView = this.ios;
		if (!nativeView) {
			return { width: 0, height: 0 };
		}

		const frame = nativeView.frame;
		const size = frame.size;
		const width = layout.toDevicePixels(size.width);
		const height = layout.toDevicePixels(size.height);

		return { width, height };
	}

	public layoutInternal(): void {
		const { width, height } = this._getActualSize;
		const widthSpec = layout.makeMeasureSpec(width, layout.EXACTLY);
		const heightSpec = layout.makeMeasureSpec(height, layout.EXACTLY);

		this.measure(widthSpec, heightSpec);
		this.layout(0, 0, width, height, false);
	}

	private _getIconRenderingMode(): UIImageRenderingMode {
		switch (this.iosIconRenderingMode) {
			case 'alwaysOriginal':
				return UIImageRenderingMode.AlwaysOriginal;
			case 'alwaysTemplate':
				return UIImageRenderingMode.AlwaysTemplate;
			case 'automatic':
			default:
				return UIImageRenderingMode.AlwaysOriginal;
		}
	}

	private _getNavigationItem(): UINavigationItem | null {
		const page = this.page;
		// Page should be attached to frame to update the action bar.
		if (!page || !page.frame) {
			return null;
		}

		const viewController = <UIViewController>page.ios;
		return viewController.navigationItem;
	}

	public update(): void {
		const page = this.page;
		// Page should be attached to frame to update the action bar.
		if (!page || !page.frame) {
			return;
		}

		const viewController = <UIViewController>page.ios;
		// visionOS may init with different nav stack setup
		if (!viewController) {
			return;
		}
		const navigationItem: UINavigationItem = viewController.navigationItem;
		const navController = <UINavigationController>viewController.navigationController;

		if (!navController) {
			return;
		}

		const navigationBar = navController.navigationBar;
		let previousController: UIViewController;

		// Set Title
		navigationItem.title = this.title;
		const titleView = this.titleView;
		if (titleView && titleView.ios) {
			navigationItem.titleView = titleView.ios;
		} else {
			navigationItem.titleView = null;
		}

		// Find previous ViewController in the navigation stack
		const indexOfViewController = navController.viewControllers.indexOfObject(viewController);
		if (indexOfViewController > 0 && indexOfViewController < navController.viewControllers.count) {
			previousController = navController.viewControllers[indexOfViewController - 1];
		}

		// Set back button text
		if (previousController) {
			if (this.navigationButton) {
				const tapHandler = TapBarItemHandlerImpl.initWithOwner(new WeakRef(this.navigationButton));
				const barButtonItem = UIBarButtonItem.alloc().initWithTitleStyleTargetAction(this.navigationButton.text + '', UIBarButtonItemStyle.Plain, tapHandler, 'tap');
				const accessibilityDescription = this.navigationButton._getAccessibilityDescription();
				if (accessibilityDescription) {
					barButtonItem.isAccessibilityElement = true;
					barButtonItem.accessibilityLabel = accessibilityDescription;
					if (this.navigationButton.accessibilityIdentifier) {
						barButtonItem.accessibilityIdentifier = this.navigationButton.accessibilityIdentifier;
					}
				}
				previousController.navigationItem.backBarButtonItem = barButtonItem;
			} else {
				previousController.navigationItem.backBarButtonItem = null;
			}
		}

		// Set back button image
		let img: UIImage;
		if (this.navigationButton && isVisible(this.navigationButton) && this.navigationButton.icon) {
			img = loadActionIcon(this.navigationButton);
		}

		// TODO: This could cause issue when canceling BackEdge gesture - we will change the backIndicator to
		// show the one from the old page but the new page will still be visible (because we canceled EdgeBackSwipe gesutre)
		// Consider moving this to new method and call it from - navigationControllerDidShowViewControllerAnimated.
		const image = img ? img.imageWithRenderingMode(UIImageRenderingMode.AlwaysOriginal) : null;
		if (SDK_VERSION >= 15) {
			const appearance = this._getAppearance(navigationBar);
			appearance.setBackIndicatorImageTransitionMaskImage(image, image);
			this._updateAppearance(navigationBar, appearance);
		} else {
			navigationBar.backIndicatorImage = image;
			navigationBar.backIndicatorTransitionMaskImage = image;
		}

		// Set back button visibility
		if (this.navigationButton) {
			this.navigationButton._navigationItem = navigationItem;
			navigationItem.setHidesBackButtonAnimated(!isVisible(this.navigationButton), false);
		}

		// Populate action items
		this.populateMenuItems(navigationItem);

		// update colors explicitly - they may have to be cleared form a previous page
		this.updateFills(navigationBar);

		// the 'flat' property may have changed in between pages
		this.updateFlatness(navigationBar);

		if (!this.isLayoutValid) {
			this.layoutInternal();
		}

		// Make sure accessibility values are up-to-date on the navigationItem
		navigationItem.accessibilityValue = this.accessibilityValue;
		navigationItem.accessibilityLabel = this.accessibilityLabel;
		navigationItem.accessibilityLanguage = this.accessibilityLanguage;
		navigationItem.accessibilityHint = this.accessibilityHint;

		// Configure large title support for this navigation item
		this.checkLargeTitleSupport(navigationItem);
	}

	private populateMenuItems(navigationItem: UINavigationItem) {
		const items = this.actionItems?.getVisibleItems() ?? [];
		const leftBarItems = NSMutableArray.new();
		const rightBarItems = NSMutableArray.new();
		for (let i = 0; i < items.length; i++) {
			const barButtonItem = this.createBarButtonItem(items[i]);
			if (items[i].ios.position === 'left') {
				leftBarItems.addObject(barButtonItem);
			} else {
				rightBarItems.insertObjectAtIndex(barButtonItem, 0);
			}
		}

		navigationItem.setLeftBarButtonItemsAnimated(<any>leftBarItems, false);
		navigationItem.setRightBarButtonItemsAnimated(<any>rightBarItems, false);
		if (leftBarItems.count > 0) {
			navigationItem.leftItemsSupplementBackButton = true;
		}
	}

	private createBarButtonItem(item: ActionItemDefinition): UIBarButtonItem {
		const tapHandler = TapBarItemHandlerImpl.initWithOwner(new WeakRef(item));
		// associate handler with menuItem or it will get collected by JSC.
		(<any>item).handler = tapHandler;

		let barButtonItem: UIBarButtonItem;
		if (item.actionView && item.actionView.ios) {
			const recognizer = UITapGestureRecognizer.alloc().initWithTargetAction(tapHandler, 'tap');
			item.actionView.ios.addGestureRecognizer(recognizer);
			barButtonItem = UIBarButtonItem.alloc().initWithCustomView(item.actionView.ios);
		} else if (item.ios.systemIcon !== undefined) {
			let id: number = item.ios.systemIcon;
			if (typeof id === 'string') {
				id = parseInt(id);
			}

			barButtonItem = UIBarButtonItem.alloc().initWithBarButtonSystemItemTargetAction(id, tapHandler, 'tap');
		} else if (item.icon) {
			const img = loadActionIcon(item);
			if (img) {
				const image = img.imageWithRenderingMode(this._getIconRenderingMode());
				barButtonItem = UIBarButtonItem.alloc().initWithImageStyleTargetAction(image, UIBarButtonItemStyle.Plain, tapHandler, 'tap');
				if (item.text) {
					barButtonItem.title = item.text;
				}
			}
		} else {
			barButtonItem = UIBarButtonItem.alloc().initWithTitleStyleTargetAction(item.text + '', UIBarButtonItemStyle.Plain, tapHandler, 'tap');
		}

		const accessibilityDescription = item._getAccessibilityDescription();
		if (barButtonItem && accessibilityDescription) {
			barButtonItem.isAccessibilityElement = true;
			barButtonItem.accessibilityLabel = accessibilityDescription;
			barButtonItem.accessibilityTraits = UIAccessibilityTraitButton;
			if (item.accessibilityIdentifier) {
				barButtonItem.accessibilityIdentifier = item.accessibilityIdentifier;
			}
		}

		applyBarPlacement(barButtonItem, item.ios);

		return barButtonItem;
	}

	private updateFills(navBar: UINavigationBar) {
		const color = this.color;
		this.setColor(navBar, color);

		this._setBackgroundColor(navBar, this.style.backgroundColor);
		this._createBackgroundUIImage(navBar, this.style.backgroundImage, (image: UIImage) => {
			this._setBackgroundImage(navBar, image);
		});
	}

	private setColor(navBar: UINavigationBar, color?: Color) {
		if (!navBar) {
			return;
		}
		if (color) {
			const titleTextColor = NSDictionary.dictionaryWithObjectForKey(color.ios, NSForegroundColorAttributeName);
			if (SDK_VERSION >= 15) {
				const appearance = this._getAppearance(navBar);
				appearance.titleTextAttributes = titleTextColor;
			}
			navBar.titleTextAttributes = titleTextColor;
			navBar.largeTitleTextAttributes = titleTextColor;
			navBar.tintColor = color.ios;
		} else {
			navBar.titleTextAttributes = null;
			navBar.largeTitleTextAttributes = null;
			navBar.tintColor = null;
		}
	}

	private _setBackgroundColor(navBar: UINavigationBar, color?: UIColor | Color) {
		if (!navBar) {
			return;
		}

		const nativeColor = color instanceof Color ? color.ios : color;
		if (__VISIONOS__ || SDK_VERSION >= 15) {
			const appearance = this._getAppearance(navBar);
			// appearance.configureWithOpaqueBackground();
			appearance.backgroundColor = nativeColor;
			this._updateAppearance(navBar, appearance);
		} else {
			// legacy styling
			navBar.barTintColor = nativeColor;
		}
	}

	private _getBackgroundColor(navBar: UINavigationBar) {
		if (!navBar) {
			return null;
		}

		let color: UIColor;

		if (__VISIONOS__ || SDK_VERSION >= 15) {
			const appearance = this._getAppearance(navBar);
			color = appearance.backgroundColor;
		} else {
			// legacy styling
			color = navBar.barTintColor;
		}

		return color;
	}

	private _setBackgroundImage(navBar: UINavigationBar, image: UIImage) {
		if (!navBar) {
			return;
		}

		if (__VISIONOS__ || SDK_VERSION >= 15) {
			const appearance = this._getAppearance(navBar);
			// appearance.configureWithOpaqueBackground();
			appearance.backgroundImage = image;
			this._updateAppearance(navBar, appearance);
		} else {
			// legacy styling

			// Set a blank image in case image is null and flatness is enabled
			if (this.flat && !image) {
				image = UIImage.new();
			}

			navBar.setBackgroundImageForBarMetrics(image, UIBarMetrics.Default);
		}
	}

	private _getBackgroundImage(navBar: UINavigationBar) {
		if (!navBar) {
			return null;
		}

		let image: UIImage;

		if (__VISIONOS__ || SDK_VERSION >= 15) {
			const appearance = this._getAppearance(navBar);
			image = appearance.backgroundImage;
		} else {
			// legacy styling
			image = navBar.backgroundImageForBarMetrics(UIBarMetrics.Default);
		}

		return image;
	}

	private _createBackgroundUIImage(navBar: NSUINavigationBar, value: string | LinearGradient, callback: (image: UIImage) => void): void {
		if (!navBar) {
			return;
		}

		if (value) {
			if (value instanceof LinearGradient) {
				if (!navBar.gradientLayer) {
					navBar.gradientLayer = CAGradientLayer.new();
				}

				iosViewUtils.drawGradient(navBar, navBar.gradientLayer, value);

				const renderer = UIGraphicsImageRenderer.alloc().initWithSize(navBar.bounds.size);
				const img = renderer.imageWithActions((context: UIGraphicsRendererContext) => {
					navBar.gradientLayer.renderInContext(context.CGContext);
				});

				callback(img);
				// Return here to avoid unnecessary cleanups
				return;
			}

			// Background image
			iosBackground.createUIImageFromURI(this, value, false, callback);
		} else {
			callback(null);
		}

		if (navBar.gradientLayer) {
			navBar.gradientLayer = null;
		}
	}

	public _onTitlePropertyChanged() {
		const page = this.page;
		if (!page) {
			return;
		}

		if (page.frame) {
			page.frame._updateActionBar(page);
		}

		const navigationItem: UINavigationItem = (<UIViewController>page.ios).navigationItem;
		navigationItem.title = this.title;
	}

	private updateFlatness(navBar: UINavigationBar) {
		if (this.flat) {
			if (SDK_VERSION >= 15) {
				const appearance = this._getAppearance(navBar);
				appearance.shadowColor = UIColor.clearColor;
				this._updateAppearance(navBar, appearance);
			} else {
				// Do not apply blank image if background image is already set
				if (!this.backgroundImage) {
					navBar.setBackgroundImageForBarMetrics(UIImage.new(), UIBarMetrics.Default);
				}
				navBar.shadowImage = UIImage.new();
				navBar.translucent = false;
			}
		} else {
			if (SDK_VERSION >= 15) {
				if (navBar.standardAppearance) {
					// Not flat and never been set do nothing.
					const appearance = navBar.standardAppearance;
					appearance.shadowColor = this.iosShadow ? UINavigationBarAppearance.new().shadowColor : UIColor.clearColor;
					this._updateAppearance(navBar, appearance);
				}
			} else {
				// Do not apply blank image if background image is already set
				if (!this.backgroundImage) {
					// Bar metrics is needed even when unsetting the image
					navBar.setBackgroundImageForBarMetrics(null, UIBarMetrics.Default);
				}
				navBar.shadowImage = null;
				navBar.translucent = true;
			}
		}
	}

	private _getAppearance(navBar: UINavigationBar) {
		return navBar.standardAppearance ?? UINavigationBarAppearance.new();
	}

	private _updateAppearance(navBar: UINavigationBar, appearance: UINavigationBarAppearance) {
		navBar.standardAppearance = appearance;
		navBar.compactAppearance = appearance;
		navBar.scrollEdgeAppearance = appearance;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number) {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);

		if (this.titleView) {
			View.measureChild(this, this.titleView, UNSPECIFIED, UNSPECIFIED);
		}

		this.actionItems?.getItems().forEach((actionItem) => {
			const actionView = actionItem.actionView;
			if (actionView) {
				View.measureChild(this, actionView, UNSPECIFIED, UNSPECIFIED);
			}
		});

		// We ignore our width/height, minWidth/minHeight dimensions because it is against Apple policy to change height of NavigationBar.
		this.setMeasuredDimension(width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number) {
		const titleView = this.titleView;
		if (titleView) {
			if (SDK_VERSION > 10) {
				// On iOS 11 titleView is wrapped in another view that is centered with constraints.
				View.layoutChild(this, titleView, 0, 0, titleView.getMeasuredWidth(), titleView.getMeasuredHeight());
			} else {
				// On iOS <11 titleView is direct child of UINavigationBar so we give it full width and leave
				// the layout to center it.
				View.layoutChild(this, titleView, 0, 0, right - left, bottom - top);
			}
		}

		this.actionItems?.getItems().forEach((actionItem) => {
			const actionView = actionItem.actionView;
			if (actionView && actionView.ios) {
				const measuredWidth = actionView.getMeasuredWidth();
				const measuredHeight = actionView.getMeasuredHeight();
				View.layoutChild(this, actionView, 0, 0, measuredWidth, measuredHeight);
			}
		});

		super.onLayout(left, top, right, bottom);
	}

	public layoutNativeView(left: number, top: number, right: number, bottom: number) {
		return;
	}

	private get navBar(): UINavigationBar {
		// Page should be attached to frame to update the action bar.
		if (this.page?.frame?.ios?.controller) {
			return (<UINavigationController>this.page.frame.ios.controller).navigationBar;
		}

		return null;
	}

	[colorProperty.getDefault](): UIColor {
		return null;
	}
	[colorProperty.setNative](color: Color) {
		const navBar = this.navBar;
		this.setColor(navBar, color);
	}

	[backgroundColorProperty.getDefault](): UIColor {
		return this._getBackgroundColor(this.navBar);
	}
	[backgroundColorProperty.setNative](color: UIColor | Color) {
		this._setBackgroundColor(this.navBar, color);
	}

	[backgroundImageProperty.getDefault](): UIImage {
		return this._getBackgroundImage(this.navBar);
	}
	[backgroundImageProperty.setNative](value: string | LinearGradient) {
		const navBar = this.navBar;

		this._createBackgroundUIImage(navBar, value, (image: UIImage) => {
			this._setBackgroundImage(navBar, image);
		});
	}

	[backgroundInternalProperty.getDefault](): UIColor {
		return null;
	}
	// @ts-ignore
	[backgroundInternalProperty.setNative](value: UIColor) {}

	[flatProperty.setNative](value: boolean) {
		const navBar = this.navBar;
		if (navBar) {
			this.updateFlatness(navBar);
		}
	}

	[iosIconRenderingModeProperty.getDefault](): 'automatic' | 'alwaysOriginal' | 'alwaysTemplate' {
		return 'alwaysOriginal';
	}
	[iosIconRenderingModeProperty.setNative](value: 'automatic' | 'alwaysOriginal' | 'alwaysTemplate') {
		this.update();
	}

	[iosLargeTitleProperty.setNative](value: boolean) {
		if (!this.navBar) {
			return;
		}
		if (SDK_VERSION >= 11) {
			this.navBar.prefersLargeTitles = value;
		}
	}

	private checkLargeTitleSupport(navigationItem: UINavigationItem) {
		const navBar = this.navBar;
		if (!navBar) {
			return;
		}
		// Configure large title display mode only when not using a custom titleView
		if (SDK_VERSION >= 11) {
			if (this.iosLargeTitle) {
				// Always show large title for this navigation item when large titles are enabled
				navigationItem.largeTitleDisplayMode = UINavigationItemLargeTitleDisplayMode.Always;
			} else {
				if (SDK_VERSION >= 26) {
					// Explicitly disable large titles for this navigation item
					// Due to overlapping title issue in iOS 26
					navigationItem.largeTitleDisplayMode = UINavigationItemLargeTitleDisplayMode.Never;
				} else {
					navigationItem.largeTitleDisplayMode = UINavigationItemLargeTitleDisplayMode.Automatic;
				}
			}
		}
	}
}

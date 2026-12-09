//Types
import { iOSFrame as iOSFrameDefinition, NavigationTransition } from '.';
import { FrameBase, NavigationType } from './frame-common';
import type { BackstackEntry } from './frame-interfaces';
import type { Page } from '../page';
import { CoreTypes } from '../enums';
import { View } from '../core/view';
import { IOSHelper } from '../core/view/view-helper';
import { profile } from '../../profiling';
import { layout } from '../../utils/layout-helper';
import { CORE_ANIMATION_DEFAULTS } from '../../utils/animation-helpers';
import { SDK_VERSION } from '../../utils/constants';
import { Trace } from '../../trace';
import { SlideTransition } from '../transition/slide-transition';
import { FadeTransition } from '../transition/fade-transition';
import { SharedTransition } from '../transition/shared-transition';
import type { Transition } from '../transition';

export * from './frame-common';

const ENTRY = '_entry';
const DELEGATE = '_delegate';
const NAV_DEPTH = '_navDepth';
const TRANSITION = '_transition';
const NON_ANIMATED_TRANSITION = 'non-animated';

let navDepth: number = -1;
let navControllerDelegate: UINavigationControllerDelegate = null;
let transitionControllerDelegate: UINavigationControllerDelegate = null;

export class Frame extends FrameBase {
	viewController: UINavigationControllerImpl;
	iosNavigationBarClass?: typeof NSObject;
	iosToolbarClass?: typeof NSObject;

	private _ios: iOSFrame;

	constructor() {
		super();
		this._ios = new iOSFrame(this);
		this.viewController = this._ios.controller;
	}

	createNativeView() {
		// Push frame back in frame stack since it was removed in disposeNativeView() method.
		if (this._currentEntry) {
			this._pushInFrameStack();
		}

		// View controller can be disposed during view disposal, so make sure to create a new one if not defined
		if (!this._ios) {
			this._ios = new iOSFrame(this);
			this.viewController = this._ios.controller;
		}

		return this._ios.controller.view;
	}

	public disposeNativeView() {
		const current = this._currentEntry;
		const executingEntry = this._executingContext ? this._executingContext.entry : null;

		if (executingEntry) {
			this._disposeBackstackEntry(executingEntry);
		}

		this.backStack.forEach((entry) => {
			if (entry !== executingEntry) {
				this._disposeBackstackEntry(entry);
			}
		});

		if (current) {
			this._disposeBackstackEntry(current);
		}

		this._removeFromFrameStack();

		if (this.viewController) {
			this.viewController.lastExecutingTransition = null;
			this.viewController = null;
		}

		// This was the last frame so we can get rid of the controller delegate reference
		if (this._isFrameStackEmpty()) {
			navControllerDelegate = null;
			transitionControllerDelegate = null;
		}

		if (this._ios) {
			this._ios.controller = null;
			this._ios = null;
		}

		super.disposeNativeView();
	}

	// @ts-ignore
	public get ios(): iOSFrame {
		return this._ios;
	}

	public setCurrent(entry: BackstackEntry, navigationType: NavigationType): void {
		const current = this._currentEntry;
		const currentEntryChanged = current !== entry;
		if (entry?.resolvedPage && currentEntryChanged) {
			this._updateBackstack(entry, navigationType);

			super.setCurrent(entry, navigationType);
		}
	}

	// !!! THIS PROFILE DECORATOR CREATES A CIRCULAR DEPENDENCY
	// !!! BECAUSE THE PARAMETER TYPE IS EVALUATED WITH TYPEOF
	@profile
	public _navigateCore(backstackEntry: BackstackEntry) {
		super._navigateCore(backstackEntry);

		const viewController: UIViewController = backstackEntry.resolvedPage.ios;
		if (!viewController) {
			throw new Error('Required page does not have a viewController created.');
		}

		const navigationType = this._executingContext?.navigationType ?? NavigationType.forward;
		const isReplace = navigationType === NavigationType.replace;
		const clearHistory = FrameBase._clearsHistory(backstackEntry, navigationType);
		if (clearHistory) {
			navDepth = -1;
		}

		const seeded = isReplace ? [] : (backstackEntry.seededBackstack ?? []);
		const seededControllers = seeded.map((seed) => {
			navDepth++;
			prepareController(this, seed, this._getIsAnimatedNavigation(seed.entry));

			return seed.resolvedPage.ios as UIViewController;
		});

		if (!isReplace) {
			navDepth++;
		}

		const animated = this.currentPage ? this._getIsAnimatedNavigation(backstackEntry.entry) : false;
		// Popping to a seed animates as if this entry was pushed.
		const navigationTransition = prepareController(this, backstackEntry, animated || (seeded.length > 0 && this._getIsAnimatedNavigation(backstackEntry.entry)));
		this._ios.controller.delegate = viewController[DELEGATE];

		const nativeTransition = _getNativeTransition(navigationTransition, true, this.direction);
		if (!nativeTransition && navigationTransition) {
			if (navigationTransition.instance) {
				this.transitionId = navigationTransition.instance.id;
				const transitionState = SharedTransition.getState(this.transitionId);
				if (transitionState?.interactive?.dismiss) {
					// interactive transitions via gestures
					// TODO - allow users to define their own custom gesture dismissals
					navigationTransition.instance.setupInteractiveGesture(() => {
						this._ios.controller.popViewControllerAnimated(true);
					}, this);
				}
			}
		}

		if (!animated && SDK_VERSION > 10) {
			// Reset back button title before pushing view controller to prevent
			// displaying default 'back' title (when NavigaitonButton custom title is set).
			const barButtonItem = UIBarButtonItem.alloc().initWithTitleStyleTargetAction('', UIBarButtonItemStyle.Plain, null, null);
			viewController.navigationItem.backBarButtonItem = barButtonItem;
		}

		// First navigation.
		if (!this._currentEntry) {
			// Update action-bar with disabled animations before the initial navigation.
			this._updateActionBar(backstackEntry.resolvedPage, true);
			// Core defaults modalPresentationStyle to 1 for standard frame navigation
			// for all others, it's modal presentation
			const isModal = this._ios?.controller?.modalPresentationStyle !== 1;
			if (seededControllers.length) {
				viewController.navigationItem.hidesBackButton = false;
				const newControllers = NSArray.arrayWithArray<UIViewController>([...seededControllers, viewController]);
				afterCurrentTransition(this._ios.controller, isModal, () => this._ios.controller.setViewControllersAnimated(newControllers, false));
				if (Trace.isEnabled()) {
					Trace.write(`${this}.setViewControllersAnimated([${seededControllers.length} seeded, ${viewController}], false); depth = ${navDepth}`, Trace.categories.Navigation);
				}

				return;
			}

			afterCurrentTransition(this._ios.controller, isModal, () => this._ios.controller.pushViewControllerAnimated(viewController, animated));
			if (Trace.isEnabled()) {
				Trace.write(`${this}.pushViewControllerAnimated(${viewController}, ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
			}

			return;
		}

		// We should clear the entire history.
		if (clearHistory) {
			viewController.navigationItem.hidesBackButton = seededControllers.length === 0;
			const newControllers = NSMutableArray.alloc().initWithCapacity(seededControllers.length + 1);
			seededControllers.forEach((controller) => newControllers.addObject(controller));
			newControllers.addObject(viewController);

			// Mark all previous ViewControllers as cleared
			const oldControllers = this._ios.controller.viewControllers;
			for (let i = 0; i < oldControllers.count; i++) {
				(<any>oldControllers.objectAtIndex(i)).isBackstackCleared = true;
			}

			this._ios.controller.setViewControllersAnimated(newControllers, animated);
			if (Trace.isEnabled()) {
				Trace.write(`${this}.setViewControllersAnimated([${seededControllers.length} seeded, ${viewController}], ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
			}

			return;
		}

		// We should hide the current entry from the back stack.
		// This is the case for HMR when NavigationType.replace.
		if (!Frame._isEntryBackstackVisible(this._currentEntry) || isReplace) {
			const newControllers = NSMutableArray.alloc<UIViewController>().initWithArray(this._ios.controller.viewControllers);
			if (newControllers.count === 0) {
				throw new Error('Wrong controllers count.');
			}

			// the code below fixes a phantom animation that appears on the Back button in this case
			// TODO: investigate why the animation happens at first place before working around it
			viewController.navigationItem.hidesBackButton = this.backStack.length === 0 && seededControllers.length === 0;

			// swap the top entry with the new one
			const skippedNavController = newControllers.lastObject;
			(<any>skippedNavController).isBackstackSkipped = true;
			newControllers.removeLastObject();
			seededControllers.forEach((controller) => newControllers.addObject(controller));
			newControllers.addObject(viewController);

			// replace the controllers instead of pushing directly
			this._ios.controller.setViewControllersAnimated(newControllers, animated);
			if (Trace.isEnabled()) {
				Trace.write(`${this}.setViewControllersAnimated([originalControllers - lastController + ${seededControllers.length} seeded + ${viewController}], ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
			}

			return;
		}

		if (seededControllers.length) {
			const newControllers = NSMutableArray.alloc<UIViewController>().initWithArray(this._ios.controller.viewControllers);
			seededControllers.forEach((controller) => newControllers.addObject(controller));
			newControllers.addObject(viewController);
			this._ios.controller.setViewControllersAnimated(newControllers, animated);
			if (Trace.isEnabled()) {
				Trace.write(`${this}.setViewControllersAnimated([originalControllers + ${seededControllers.length} seeded + ${viewController}], ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
			}

			return;
		}

		// General case.
		this._ios.controller.pushViewControllerAnimated(viewController, animated);
		if (Trace.isEnabled()) {
			Trace.write(`${this}.pushViewControllerAnimated(${viewController}, ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
		}
	}

	public _goBackCore(backstackEntry: BackstackEntry) {
		super._goBackCore(backstackEntry);
		navDepth = backstackEntry[NAV_DEPTH];

		const controller = backstackEntry.resolvedPage.ios;
		const animated = this._currentEntry ? this._getIsAnimatedNavigation(this._currentEntry.entry) : false;

		this._updateActionBar(backstackEntry.resolvedPage);

		if (Trace.isEnabled()) {
			Trace.write(`${this}.popToViewControllerAnimated(${controller}, ${animated}); depth = ${navDepth}`, Trace.categories.Navigation);
		}

		this._ios.controller.popToViewControllerAnimated(controller, animated);
	}

	public _updateActionBar(page?: Page, disableNavBarAnimation = false): void {
		super._updateActionBar(page);

		if (!this._ios || (page && this.currentPage && this.currentPage.modal === page)) {
			return;
		}

		page = page || this.currentPage;
		const newValue = this._getNavBarVisible(page);
		const disableNavBarAnimationCache = this._ios._disableNavBarAnimation;

		if (disableNavBarAnimation) {
			this._ios._disableNavBarAnimation = true;
		}

		// when showing/hiding navigationbar, the page needs a relayout to avoid overlapping or hidden layouts
		const needsPageLayout = this._ios.showNavigationBar !== newValue;
		this._ios.showNavigationBar = newValue;

		if (disableNavBarAnimation) {
			this._ios._disableNavBarAnimation = disableNavBarAnimationCache;
		}

		if (this._ios.controller?.navigationBar) {
			this._ios.controller.navigationBar.userInteractionEnabled = this.navigationQueueIsEmpty();
		}

		if (needsPageLayout && page) {
			page.requestLayout();
		}
	}

	public _getNavBarVisible(page: Page): boolean {
		switch (this.actionBarVisibility) {
			case 'always':
				return true;

			case 'never':
				return false;

			case 'auto':
				switch (this._ios.navBarVisibility) {
					case 'always':
						return true;

					case 'never':
						return false;

					case 'auto': {
						let newValue: boolean;

						if (page && page.actionBarHidden !== undefined) {
							newValue = !page.actionBarHidden;
						} else {
							newValue = this.ios.controller.viewControllers.count > 1 || (page && page.actionBar && !page.actionBar._isEmpty());
						}

						newValue = !!newValue;

						return newValue;
					}
				}
		}
	}

	public static get defaultAnimatedNavigation(): boolean {
		return FrameBase.defaultAnimatedNavigation;
	}
	public static set defaultAnimatedNavigation(value: boolean) {
		FrameBase.defaultAnimatedNavigation = value;
	}

	public static get defaultTransition(): NavigationTransition {
		return FrameBase.defaultTransition;
	}
	public static set defaultTransition(value: NavigationTransition) {
		FrameBase.defaultTransition = value;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const widthMode = layout.getMeasureSpecMode(widthMeasureSpec);

		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		const heightMode = layout.getMeasureSpecMode(heightMeasureSpec);

		const widthAndState = View.resolveSizeAndState(width, width, widthMode, 0);
		const heightAndState = View.resolveSizeAndState(height, height, heightMode, 0);

		this.setMeasuredDimension(widthAndState, heightAndState);
	}

	public _setNativeViewFrame(nativeView: UIView, frame: CGRect) {
		// UIKit lays out the controller's view inside a container controller, but not inside a NativeScript view.
		if (IOSHelper.isHostedInView(this)) {
			super._setNativeViewFrame(nativeView, frame);
		}
	}

	protected applySafeAreaInsets(frame: CGRect): CGRect {
		return IOSHelper.extendUnderContainerSafeArea(this.nativeViewProtected, frame);
	}

	// Emits an event whenever the UINavigationController shows a view controller.
	// Consumers can subscribe to 'viewControllerShown'
	// to safely interact with the visible controller/navigationItem once it exists.
	public _onViewControllerShown(viewController: UIViewController): void {
		this.notify({
			eventName: 'viewControllerShown',
			object: this,
			viewController,
		});
	}
}

function afterCurrentTransition(controller: UINavigationController, isModal: boolean, action: () => void) {
	const transitionCoordinator = controller.transitionCoordinator;
	if (!isModal && transitionCoordinator) {
		transitionCoordinator.animateAlongsideTransitionCompletion(null, action);
	} else {
		// modal should always push immediately without transition coordinator
		action();
	}
}

/**
 * Tags the entry's controller with what the navigation delegates and the page lifecycle read back.
 * @returns The transition recorded for the controller, if animated.
 */
function prepareController(frame: Frame, backstackEntry: BackstackEntry, animated: boolean): NavigationTransition {
	const viewController: UIViewController = backstackEntry.resolvedPage.ios;
	if (!viewController) {
		throw new Error('Required page does not have a viewController created.');
	}

	let navigationTransition: NavigationTransition;
	if (animated) {
		navigationTransition = frame._getNavigationTransition(backstackEntry.entry);
		viewController[TRANSITION] = navigationTransition;
	} else {
		//https://github.com/NativeScript/NativeScript/issues/1787
		viewController[TRANSITION] = { name: NON_ANIMATED_TRANSITION };
	}

	// UIKit disables content Back when custom animation callbacks are advertised.
	if (navigationTransition) {
		if (!transitionControllerDelegate) {
			transitionControllerDelegate = UINavigationControllerTransitionDelegateImpl.new();
		}
		viewController[DELEGATE] = transitionControllerDelegate;
	} else {
		if (!navControllerDelegate) {
			navControllerDelegate = UINavigationControllerDelegateImpl.new();
		}
		viewController[DELEGATE] = navControllerDelegate;
	}

	backstackEntry[NAV_DEPTH] = navDepth;
	viewController[ENTRY] = backstackEntry;

	return navigationTransition;
}

const transitionDelegates = new Array<TransitionDelegate>();

@NativeClass
class TransitionDelegate extends NSObject {
	private _id: string;

	public static initWithOwnerId(id: string): TransitionDelegate {
		const delegate = <TransitionDelegate>TransitionDelegate.new();
		delegate._id = id;
		transitionDelegates.push(delegate);

		return delegate;
	}

	public animationWillStart(animationID: string, context: any): void {
		if (Trace.isEnabled()) {
			Trace.write(`START ${this._id}`, Trace.categories.Transition);
		}
	}

	public animationDidStop(animationID: string, finished: boolean, context: any): void {
		if (finished) {
			if (Trace.isEnabled()) {
				Trace.write(`END ${this._id}`, Trace.categories.Transition);
			}
		} else {
			if (Trace.isEnabled()) {
				Trace.write(`CANCEL ${this._id}`, Trace.categories.Transition);
			}
		}

		const index = transitionDelegates.indexOf(this);
		if (index > -1) {
			transitionDelegates.splice(index, 1);
		}
	}

	public static ObjCExposedMethods = {
		animationWillStart: {
			returns: interop.types.void,
			params: [NSString, NSObject],
		},
		animationDidStop: {
			returns: interop.types.void,
			params: [NSString, NSNumber, NSObject],
		},
	};
}

function navigationControllerDidShow(navigationController: UINavigationControllerImpl, viewController: UIViewController, animated: boolean): void {
	if (Trace.isEnabled()) {
		Trace.write('Frame.navigationController.DID_show(' + navigationController + ', ' + viewController + ', ' + animated + ');', Trace.categories.Debug);
	}
	const owner = navigationController.owner;
	if (owner) {
		owner._onViewControllerShown(viewController);
	}
	IOSHelper.invalidateStatusBarAppearance(navigationController, 'navigationControllerDidShowViewControllerAnimated');
}

@NativeClass
class UINavigationControllerDelegateImpl extends NSObject implements UINavigationControllerDelegate {
	public static ObjCProtocols = [UINavigationControllerDelegate];

	navigationControllerDidShowViewControllerAnimated(navigationController: UINavigationControllerImpl, viewController: UIViewController, animated: boolean): void {
		navigationControllerDidShow(navigationController, viewController, animated);
	}
}

@NativeClass
class UINavigationControllerTransitionDelegateImpl extends NSObject implements UINavigationControllerDelegate {
	public static ObjCProtocols = [UINavigationControllerDelegate];

	navigationControllerDidShowViewControllerAnimated(navigationController: UINavigationControllerImpl, viewController: UIViewController, animated: boolean): void {
		navigationControllerDidShow(navigationController, viewController, animated);
	}

	navigationControllerAnimationControllerForOperationFromViewControllerToViewController(navigationController: UINavigationControllerImpl, operation: number, fromVC: UIViewController, toVC: UIViewController): UIViewControllerAnimatedTransitioning {
		let viewController: UIViewController;
		switch (operation) {
			case UINavigationControllerOperation.Push:
				viewController = toVC;
				break;
			case UINavigationControllerOperation.Pop:
				viewController = fromVC;
				break;
		}

		if (!viewController) {
			return null;
		}

		const navigationTransition = <NavigationTransition>viewController[TRANSITION];
		if (!navigationTransition) {
			return null;
		}

		const layoutDirection: CoreTypes.LayoutDirectionType = navigationController.owner?.direction;

		if (Trace.isEnabled()) {
			Trace.write(`UINavigationControllerImpl.navigationControllerAnimationControllerForOperationFromViewControllerToViewController(${operation}, ${fromVC}, ${toVC}), transition: ${JSON.stringify(navigationTransition)}`, Trace.categories.NativeLifecycle);
		}

		let transition = navigationTransition.instance;

		if (!transition) {
			if (navigationTransition.name) {
				const curve = _getNativeCurve(navigationTransition);
				const name = navigationTransition.name.toLowerCase();
				const type = 'slide';
				const defaultDirection = layoutDirection === CoreTypes.LayoutDirection.rtl ? 'right' : 'left';

				if (name.indexOf(type) === 0) {
					// Extract the direction from the string
					const direction = name === type ? defaultDirection : name.substring(type.length);

					transition = new SlideTransition(direction, navigationTransition.duration, curve);
				} else if (name === 'fade') {
					transition = new FadeTransition(navigationTransition.duration, curve);
				}
			}
		}

		// Keep a strong reference of the last executing transition to prevent gc from collecting it
		navigationController.lastExecutingTransition = transition;

		if (transition?.iosNavigatedController) {
			return transition.iosNavigatedController(navigationController, operation, fromVC, toVC);
		}
		return null;
	}

	navigationControllerInteractionControllerForAnimationController(navigationController: UINavigationControllerImpl, animationController: UIViewControllerAnimatedTransitioning): UIViewControllerInteractiveTransitioning {
		const owner = navigationController.owner;
		if (owner) {
			const state = SharedTransition.getState(owner.transitionId);
			if (state?.instance?.iosInteractionDismiss) {
				if (state?.interactiveBegan) {
					return state?.instance?.iosInteractionDismiss(null);
				}
			}
		}

		return null;
	}
}

@NativeClass
class UINavigationControllerImpl extends UINavigationController {
	private _owner: WeakRef<Frame>;
	public lastExecutingTransition: Transition;

	public static initWithOwner(owner: WeakRef<Frame>): UINavigationControllerImpl {
		const navigationBarClass = owner.deref()?.iosNavigationBarClass ?? null;
		const toolbarClass = owner.deref()?.iosToolbarClass ?? null;
		const controller = navigationBarClass || toolbarClass ? <UINavigationControllerImpl>UINavigationControllerImpl.alloc().initWithNavigationBarClassToolbarClass(navigationBarClass, toolbarClass) : <UINavigationControllerImpl>UINavigationControllerImpl.new();
		controller._owner = owner;

		return controller;
	}

	get owner(): Frame {
		return this._owner?.deref?.();
	}

	@profile
	public viewWillAppear(animated: boolean): void {
		super.viewWillAppear(animated);
		const owner = this._owner?.deref?.();
		if (owner && !owner.isLoaded && !owner.parent) {
			owner.callLoaded();
		}
	}

	@profile
	public viewDidDisappear(animated: boolean): void {
		super.viewDidDisappear(animated);
		const owner = this._owner?.deref?.();
		if (owner && owner.isLoaded && !owner.parent && !this.presentedViewController) {
			owner.callUnloaded();
			owner._tearDownUI(true);
		}
	}

	private animateWithDuration(navigationTransition: NavigationTransition, nativeTransition: UIViewAnimationTransition, transitionType: string, baseCallback: () => void): void {
		const duration = navigationTransition.duration ? navigationTransition.duration / 1000 : CORE_ANIMATION_DEFAULTS.duration;
		const curve = _getNativeCurve(navigationTransition);

		const transitionTraced = Trace.isCategorySet(Trace.categories.Transition);
		let transitionDelegate: TransitionDelegate;
		if (transitionTraced) {
			const id = _getTransitionId(nativeTransition, transitionType);
			transitionDelegate = TransitionDelegate.initWithOwnerId(id);
		}

		UIView.animateWithDurationAnimations(duration, () => {
			if (transitionTraced) {
				UIView.setAnimationDelegate(transitionDelegate);
			}

			UIView.setAnimationWillStartSelector('animationWillStart');
			UIView.setAnimationDidStopSelector('animationDidStop');
			UIView.setAnimationCurve(curve);
			baseCallback();
			UIView.setAnimationTransitionForViewCache(nativeTransition, this.view, true);
		});
	}

	@profile
	public pushViewControllerAnimated(viewController: UIViewController, animated: boolean): void {
		const navigationTransition = <NavigationTransition>viewController[TRANSITION];
		const owner = this._owner?.deref?.();

		const logTag = 'UINavigationControllerImpl.pushViewControllerAnimated';
		if (Trace.isEnabled()) {
			Trace.write(`${logTag}(${viewController}, ${animated}); transition: ${JSON.stringify(navigationTransition)}`, Trace.categories.NativeLifecycle);
		}

		const nativeTransition = _getNativeTransition(navigationTransition, true, owner?.direction);
		if (!animated || !navigationTransition || !nativeTransition) {
			super.pushViewControllerAnimated(viewController, animated);
			IOSHelper.invalidateStatusBarAppearance(this, logTag);
			return;
		}

		this.animateWithDuration(navigationTransition, nativeTransition, 'push', () => {
			super.pushViewControllerAnimated(viewController, false);
		});
		IOSHelper.invalidateStatusBarAppearance(this, logTag);
	}

	@profile
	public setViewControllersAnimated(viewControllers: NSArray<any>, animated: boolean): void {
		const viewController = viewControllers?.lastObject;
		const navigationTransition = viewController ? <NavigationTransition>viewController[TRANSITION] : null;

		if (Trace.isEnabled()) {
			Trace.write(`UINavigationControllerImpl.setViewControllersAnimated(${viewControllers}, ${animated}); transition: ${JSON.stringify(navigationTransition)}`, Trace.categories.NativeLifecycle);
		}

		const logTag = 'UINavigationControllerImpl.setViewControllersAnimated';

		if (!animated || !navigationTransition) {
			super.setViewControllersAnimated(viewControllers, animated);
			IOSHelper.invalidateStatusBarAppearance(this, logTag);
			return;
		}

		const owner = this._owner?.deref?.();
		const nativeTransition = _getNativeTransition(navigationTransition, true, owner?.direction);

		if (!nativeTransition) {
			super.setViewControllersAnimated(viewControllers, animated);
			IOSHelper.invalidateStatusBarAppearance(this, logTag);
			return;
		}

		this.animateWithDuration(navigationTransition, nativeTransition, 'set', () => {
			super.setViewControllersAnimated(viewControllers, false);
		});
		IOSHelper.invalidateStatusBarAppearance(this, logTag);
	}

	public popViewControllerAnimated(animated: boolean): UIViewController {
		const lastViewController = this.viewControllers.lastObject;
		const navigationTransition = <NavigationTransition>lastViewController[TRANSITION];

		if (Trace.isEnabled()) {
			Trace.write(`UINavigationControllerImpl.popViewControllerAnimated(${animated}); transition: ${JSON.stringify(navigationTransition)}`, Trace.categories.NativeLifecycle);
		}

		if (navigationTransition && navigationTransition.name === NON_ANIMATED_TRANSITION) {
			//https://github.com/NativeScript/NativeScript/issues/1787
			return super.popViewControllerAnimated(false);
		}

		const owner = this._owner?.deref?.();

		const nativeTransition = _getNativeTransition(navigationTransition, false, owner?.direction);
		if (!animated || !navigationTransition || !nativeTransition) {
			return super.popViewControllerAnimated(animated);
		}

		this.animateWithDuration(navigationTransition, nativeTransition, 'pop', () => {
			super.popViewControllerAnimated(false);
		});

		return null;
	}

	public popToViewControllerAnimated(viewController: UIViewController, animated: boolean): NSArray<UIViewController> {
		const lastViewController = this.viewControllers.lastObject;
		const navigationTransition = <NavigationTransition>lastViewController[TRANSITION];

		if (Trace.isEnabled()) {
			Trace.write(`UINavigationControllerImpl.popToViewControllerAnimated(${viewController}, ${animated}); transition: ${JSON.stringify(navigationTransition)}`, Trace.categories.NativeLifecycle);
		}

		if (navigationTransition && navigationTransition.name === NON_ANIMATED_TRANSITION) {
			//https://github.com/NativeScript/NativeScript/issues/1787
			return super.popToViewControllerAnimated(viewController, false);
		}

		const owner = this._owner?.deref?.();

		const nativeTransition = _getNativeTransition(navigationTransition, false, owner?.direction);
		if (!animated || !navigationTransition || !nativeTransition) {
			return super.popToViewControllerAnimated(viewController, animated);
		}

		this.animateWithDuration(navigationTransition, nativeTransition, 'popTo', () => {
			super.popToViewControllerAnimated(viewController, false);
		});

		return null;
	}

	// Mind implementation for other controllers
	public traitCollectionDidChange(previousTraitCollection: UITraitCollection): void {
		super.traitCollectionDidChange(previousTraitCollection);

		const owner = this._owner?.deref?.();
		if (owner) {
			if (SDK_VERSION >= 13) {
				if (this.traitCollection.hasDifferentColorAppearanceComparedToTraitCollection && this.traitCollection.hasDifferentColorAppearanceComparedToTraitCollection(previousTraitCollection)) {
					owner.notify({
						eventName: IOSHelper.traitCollectionColorAppearanceChangedEvent,
						object: owner,
					});
				}
			}

			if (this.traitCollection.layoutDirection !== previousTraitCollection.layoutDirection) {
				owner.notify({
					eventName: IOSHelper.traitCollectionLayoutDirectionChangedEvent,
					object: owner,
				});
			}
		}
	}

	// @ts-ignore
	public get childViewControllerForStatusBarStyle() {
		return this.topViewController;
	}

	// @ts-ignore
	public get preferredStatusBarStyle(): UIStatusBarStyle {
		const top = this.topViewController;
		return top?.preferredStatusBarStyle ?? UIStatusBarStyle.Default;
	}
}

function _getTransitionId(nativeTransition: UIViewAnimationTransition, transitionType: string): string {
	let name;
	switch (nativeTransition) {
		case UIViewAnimationTransition.CurlDown:
			name = 'CurlDown';
			break;
		case UIViewAnimationTransition.CurlUp:
			name = 'CurlUp';
			break;
		case UIViewAnimationTransition.FlipFromLeft:
			name = 'FlipFromLeft';
			break;
		case UIViewAnimationTransition.FlipFromRight:
			name = 'FlipFromRight';
			break;
		case UIViewAnimationTransition.None:
			name = 'None';
			break;
	}

	return `${name} ${transitionType}`;
}

function _getNativeTransition(navigationTransition: NavigationTransition, push: boolean, direction: CoreTypes.LayoutDirectionType): UIViewAnimationTransition {
	if (navigationTransition && navigationTransition.name) {
		switch (navigationTransition.name.toLowerCase()) {
			case 'flip':
				if (direction === CoreTypes.LayoutDirection.rtl) {
					return push ? UIViewAnimationTransition.FlipFromLeft : UIViewAnimationTransition.FlipFromRight;
				}
				return push ? UIViewAnimationTransition.FlipFromRight : UIViewAnimationTransition.FlipFromLeft;
			case 'flipright':
				return push ? UIViewAnimationTransition.FlipFromRight : UIViewAnimationTransition.FlipFromLeft;
			case 'flipleft':
				return push ? UIViewAnimationTransition.FlipFromLeft : UIViewAnimationTransition.FlipFromRight;
			case 'curl':
			case 'curlup':
				return push ? UIViewAnimationTransition.CurlUp : UIViewAnimationTransition.CurlDown;
			case 'curldown':
				return push ? UIViewAnimationTransition.CurlDown : UIViewAnimationTransition.CurlUp;
		}
	}

	return null;
}

export function _getNativeCurve(transition: NavigationTransition): UIViewAnimationCurve {
	if (transition.curve) {
		switch (transition.curve) {
			case 'easeIn':
				if (Trace.isEnabled()) {
					Trace.write('Transition curve resolved to UIViewAnimationCurve.EaseIn.', Trace.categories.Transition);
				}

				return UIViewAnimationCurve.EaseIn;

			case 'easeOut':
				if (Trace.isEnabled()) {
					Trace.write('Transition curve resolved to UIViewAnimationCurve.EaseOut.', Trace.categories.Transition);
				}

				return UIViewAnimationCurve.EaseOut;

			case 'easeInOut':
				if (Trace.isEnabled()) {
					Trace.write('Transition curve resolved to UIViewAnimationCurve.EaseInOut.', Trace.categories.Transition);
				}

				return UIViewAnimationCurve.EaseInOut;

			case 'linear':
				if (Trace.isEnabled()) {
					Trace.write('Transition curve resolved to UIViewAnimationCurve.Linear.', Trace.categories.Transition);
				}

				return UIViewAnimationCurve.Linear;

			default:
				if (Trace.isEnabled()) {
					Trace.write('Transition curve resolved to original: ' + transition.curve, Trace.categories.Transition);
				}

				return transition.curve;
		}
	}

	return UIViewAnimationCurve.EaseInOut;
}

class iOSFrame implements iOSFrameDefinition {
	private _controller: UINavigationControllerImpl;
	private _showNavigationBar: boolean;
	private _navBarVisibility: 'auto' | 'never' | 'always' = 'auto';

	// TabView uses this flag to disable animation while showing/hiding the navigation bar because of the "< More" bar.
	// See the TabView._handleTwoNavigationBars method for more details.
	public _disableNavBarAnimation: boolean;

	constructor(frame: Frame) {
		this._controller = UINavigationControllerImpl.initWithOwner(new WeakRef(frame));
	}

	public get controller() {
		return this._controller;
	}
	public set controller(value: UINavigationControllerImpl) {
		this._controller = value;
	}

	public get showNavigationBar(): boolean {
		return this._showNavigationBar;
	}
	public set showNavigationBar(value: boolean) {
		this._showNavigationBar = value;
		if (this._controller) {
			this._controller.setNavigationBarHiddenAnimated(!value, !this._disableNavBarAnimation);
		}
	}

	public get navBarVisibility(): 'auto' | 'never' | 'always' {
		return this._navBarVisibility;
	}
	public set navBarVisibility(value: 'auto' | 'never' | 'always') {
		this._navBarVisibility = value;
	}
}

export function setActivityCallbacks(activity: any): void {}

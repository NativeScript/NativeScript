import type { AndroidActivityCallbacks, Frame as FrameDefinition, AndroidFrame as AndroidFrameDefinition, NavigationTransition } from '.';
import type { BackstackEntry } from './frame-interfaces';
import type { Page } from '../page';
import { TransitionState } from './frame-common';
import { Observable } from '../../data/observable';
import { Trace } from '../../trace';
import { View } from '../core/view';
import { getAncestor } from '../core/view-base';
import type { ViewBase } from '../core/view-base';
import { _stack, FrameBase, NavigationType } from './frame-common';
import { _clearEntry, _clearFragment, _getAnimatedEntries, _getTransitionState, _restoreTransitionState, _reverseTransitions, _setAndroidFragmentTransitions, _updateTransitions } from './fragment.transitions';
import { profile } from '../../profiling';
import { android as androidUtils, dataDeserialize } from '../../utils/native-helper';
import type { ExpandedEntry } from './fragment.transitions.android';
import { ensureFragmentClass, fragmentClass } from './fragment';
import { getAppMainEntry } from '../../application/helpers-common';

import { AndroidActivityBackPressedEventData, AndroidActivityNewIntentEventData, AndroidActivityRequestPermissionsEventData, AndroidActivityResultEventData } from '../../application/application-interfaces';
import { Application } from '../../application/application';
import { NativeWindowEvents } from '../../native-window/native-window-interfaces';
import { AndroidNativeWindow } from '../../native-window/native-window.android';
import { isEmbedded, setEmbeddedView } from '../embedding';
import { CALLBACKS, FRAMEID, framesCache, setFragmentCallbacks } from './frame-helper-for-android';
import { SDK_VERSION, layout } from '../../utils';
import { getNativeScriptGlobals } from '../../globals/global-utils';
import { _observeBackPressedListeners, _setBackPressedListenersChangedHandler } from '../../application/back-pressed-listeners';

export * from './frame-common';
export { setFragmentClass } from './fragment';

const INTENT_EXTRA = 'com.tns.activity';

const ownerSymbol = Symbol('_owner');

let navDepth = -1;
let fragmentId = -1;

export let attachStateChangeListener: android.view.View.OnAttachStateChangeListener;

function getAttachListener(): android.view.View.OnAttachStateChangeListener {
	if (!attachStateChangeListener) {
		/**
		 * NOTE: We cannot use NativeClass here because this is used in appComponents in webpack.config
		 * Whereby it bypasses the decorator transformation, hence pure es5 style written here
		 */
		const AttachListener = (<any>java.lang.Object).extend({
			interfaces: [android.view.View.OnAttachStateChangeListener],
			init() {
				// init must be defined at least
			},
			onViewAttachedToWindow(view: android.view.View): void {
				const owner: View = view[ownerSymbol];
				if (owner) {
					owner._onAttachedToWindow();
				}
			},
			onViewDetachedFromWindow(view: android.view.View): void {
				const owner: View = view[ownerSymbol];
				if (owner) {
					owner._onDetachedFromWindow();
				}
			},
		});

		attachStateChangeListener = new AttachListener();
	}

	return attachStateChangeListener;
}

export class Frame extends FrameBase {
	public _originalBackground: any;
	private _android: AndroidFrame;
	private _containerViewId = -1;
	private _tearDownPending = false;
	private _attachedToWindow = false;
	/**
	 * This property indicates that the view is to be reused as a root view or has been previously disposed.
	 */
	private _isReset = false;
	private _cachedTransitionState: TransitionState;
	private _pendingResume: BackstackEntry;
	private _interactiveBack: InteractiveBack;

	constructor() {
		super();
		this._android = new AndroidFrame(this);
		this.androidOverflowEdge = 'ignore';
	}

	public static reloadPage(context?: ModuleContext): void {
		const activity = androidUtils.getCurrentActivity();
		const callbacks: AndroidActivityCallbacks = activity[CALLBACKS];
		if (callbacks) {
			const rootView: View = callbacks.getRootView();
			// Handle application root module
			const isAppRootModuleChanged = context && context.path && context.path.includes(getAppMainEntry().moduleName) && context.type !== 'style';

			// Reset activity content when:
			// + Application root module is changed
			// + View did not handle the change
			// Note:
			// The case when neither app root module is changed, neighter livesync is handled on View,
			// then changes will not apply until navigate forward to the module.
			if (isAppRootModuleChanged || !rootView || !rootView._onLivesync(context)) {
				callbacks.resetActivityContent(activity);
			}
		} else {
			Trace.error(`${activity}[CALLBACKS] is null or undefined`);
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

	get containerViewId(): number {
		return this._containerViewId;
	}

	// @ts-ignore
	get android(): AndroidFrame {
		return this._android;
	}

	get _hasFragments(): boolean {
		return true;
	}

	_onAttachedToWindow(): void {
		super._onAttachedToWindow();

		// _onAttachedToWindow called from OS again after it was detach
		// still happens with androidx.fragment:1.3.2
		const activity = this._android.activity;
		const lifecycleState = (activity as androidx.fragment.app.FragmentActivity)?.getLifecycle?.()?.getCurrentState() || androidx.lifecycle.Lifecycle.State.CREATED;
		if ((this._manager && this._manager.isDestroyed()) || !lifecycleState.isAtLeast(androidx.lifecycle.Lifecycle.State.CREATED)) {
			return;
		}

		this._attachedToWindow = true;
		this._isReset = false;
		this._processNextNavigationEntry();
	}

	_onDetachedFromWindow(): void {
		super._onDetachedFromWindow();
		this._attachedToWindow = false;
	}

	protected _processNextNavigationEntry(): void {
		requestBackPressedCallbacksUpdate();

		// In case activity was destroyed because of back button pressed (e.g. app exit)
		// and application is restored from recent apps, current fragment isn't recreated.
		// In this case call _navigateCore in order to recreate the current fragment.
		// Don't call navigate because it will fire navigation events.
		// As JS instances are alive it is already done for the current page.
		if (!this.isLoaded || this._executingContext) {
			return;
		}

		// in case the activity is "reset" using resetRootView or disposed we must wait for
		// the attachedToWindow event to make the first navigation or it will crash
		// https://github.com/NativeScript/NativeScript/commit/9dd3e1a8076e5022e411f2f2eeba34aabc68d112
		// though we should not do it on app "start"
		// or it will create a "flash" to activity background color
		if (this._isReset && !this._attachedToWindow) {
			return;
		}

		const animatedEntries = _getAnimatedEntries(this._android.frameId);
		if (animatedEntries) {
			// Wait until animations are completed.
			if (animatedEntries.size > 0) {
				return;
			}
		}

		const manager = this._getFragmentManager();
		const entry = this._currentEntry;
		const isNewEntry = !this._cachedTransitionState || entry !== this._cachedTransitionState.entry;

		if (isNewEntry && entry && manager && !manager.findFragmentByTag(entry.fragmentTag)) {
			// Simulate first navigation (e.g. no animations or transitions)
			// we need to cache the original animation settings so we can restore them later; otherwise as the
			// simulated first navigation is not animated (it is actually a zero duration animator) the "popExit" animation
			// is broken when transaction.setCustomAnimations(...) is used in a scenario with:
			// 1) forward navigation
			// 2) suspend / resume app
			// 3) back navigation -- the exiting fragment is erroneously animated with the exit animator from the
			// simulated navigation (NoTransition, zero duration animator) and thus the fragment immediately disappears;
			// the user only sees the animation of the entering fragment as per its specific enter animation settings.
			// NOTE: we are restoring the animation settings in Frame.setCurrent(...) as navigation completes asynchronously
			const cachedTransitionState = _getTransitionState(this._currentEntry);

			if (cachedTransitionState) {
				this._cachedTransitionState = cachedTransitionState;
				this._currentEntry = null;
				// NavigateCore will eventually call _processNextNavigationEntry again
				this._navigateCore(entry);
				this._currentEntry = entry;
			} else {
				super._processNextNavigationEntry();
			}
		} else {
			super._processNextNavigationEntry();
		}
	}

	public _getChildFragmentManager(child?: ViewBase) {
		// Pages below the current one keep their fragments, so resolve by the asking page.
		let backstackEntry = child ? this._findEntryForPage(child) : undefined;
		if (!backstackEntry) {
			backstackEntry = this._executingContext?.entry ?? this._currentEntry;
		}

		return getAddedFragment(backstackEntry)?.getChildFragmentManager() ?? null;
	}

	private _findEntryForPage(page: ViewBase): BackstackEntry {
		const executingEntry = this._executingContext?.entry;
		if (executingEntry?.resolvedPage === page) {
			return executingEntry;
		}

		if (this._currentEntry?.resolvedPage === page) {
			return this._currentEntry;
		}

		return this.backStack.find((entry) => entry.resolvedPage === page);
	}

	public _onRootViewReset(): void {
		super._onRootViewReset();
		// used to handle the "first" navigate differently on first run and on reset
		this._isReset = true;
		// call this AFTER the super call to ensure descendants apply their rootview-reset logic first
		// i.e. in a scenario with nested frames / frame with tabview let the descendandt cleanup the inner
		// fragments first, and then cleanup the parent fragments
		this.disposeCurrentFragment();
	}

	onLoaded(): void {
		if (this._originalBackground) {
			this.backgroundColor = null;
			this.backgroundColor = this._originalBackground;
			this._originalBackground = null;
		}

		super.onLoaded();
		// Recreation can attach the native view before Activity reaches CREATED.
		if (!this._attachedToWindow && this.nativeViewProtected?.isAttachedToWindow()) {
			this._onAttachedToWindow();
		}
	}

	private disposeCurrentFragment(): void {
		const fragments = [this._currentEntry, ...this.backStack].map(getAddedFragment).filter(Boolean);
		if (!fragments.length) {
			return;
		}

		const current: androidx.fragment.app.Fragment = this._currentEntry?.fragment;
		const fragmentExitTransition = current?.getExitTransition();

		// Reset animation to its initial state to prevent mirrored effect when restore current fragment transitions
		if (fragmentExitTransition && fragmentExitTransition instanceof org.nativescript.widgets.CustomTransition) {
			fragmentExitTransition.setResetOnTransitionEnd(true);
		}

		const transaction = fragments[0].getParentFragmentManager().beginTransaction();
		for (const fragment of fragments) {
			transaction.remove(fragment);
		}
		transaction.commitNowAllowingStateLoss();
	}

	private createFragment(backstackEntry: BackstackEntry, fragmentTag: string): androidx.fragment.app.Fragment {
		ensureFragmentClass();
		const newFragment = new fragmentClass();
		const args = new android.os.Bundle();
		args.putInt(FRAMEID, this._android.frameId);
		newFragment.setArguments(args);
		setFragmentCallbacks(newFragment);

		const callbacks = newFragment[CALLBACKS];
		callbacks.frame = this;
		callbacks.entry = backstackEntry;

		// backstackEntry
		backstackEntry.fragment = newFragment;
		backstackEntry.fragmentTag = fragmentTag;
		backstackEntry.navDepth = navDepth;

		return newFragment;
	}

	public setCurrent(entry: BackstackEntry, navigationType: NavigationType): void {
		// Only the gesture completes the navigation it drives.
		if (this._interactiveBack) {
			return;
		}

		const current = this._currentEntry;
		const currentEntryChanged = current !== entry;
		if (currentEntryChanged) {
			this._updateBackstack(entry, navigationType);

			// If activity was destroyed we need to destroy fragment and UI
			// of current and new entries.
			if (this._tearDownPending) {
				this._tearDownPending = false;
				if (!entry.recreated) {
					this._disposeBackstackEntry(entry);
				}

				if (current && !current.recreated) {
					this._disposeBackstackEntry(current);
				}

				// If we have context activity was recreated. Create new fragment
				// and UI for the new current page.
				const context = this._context;
				if (context && !entry.recreated) {
					entry.fragment = this.createFragment(entry, entry.fragmentTag);
					entry.resolvedPage._setupUI(context);
				}

				entry.recreated = false;

				if (current) {
					current.recreated = false;
				}
			}

			if (this._pendingResume === entry) {
				this._pendingResume = null;
				setFragmentMaxLifecycle(entry.fragment, androidx.lifecycle.Lifecycle.State.RESUMED);
			}

			super.setCurrent(entry, navigationType);
			requestBackPressedCallbacksUpdate();

			// If we had real navigation process queue.
			this._processNavigationQueue(entry.resolvedPage);
		} else {
			// Otherwise currentPage was recreated so this wasn't real navigation.
			// Continue with next item in the queue.
			this._processNextNavigationEntry();
		}

		// Restore cached animation settings if we just completed simulated first navigation (no animation)
		this._restoreTransitionState();

		// restore original fragment transitions if we just completed replace navigation (hmr)
		if (navigationType === NavigationType.replace) {
			_clearEntry(entry);

			const animated = this._getIsAnimatedNavigation(entry.entry);
			const navigationTransition = this._getNavigationTransition(entry.entry);
			const currentEntry = null;
			const newEntry = entry;
			const transaction = null;
			_setAndroidFragmentTransitions(animated, navigationTransition, currentEntry, newEntry, this._android.frameId, transaction, this.direction);
		}
	}

	public onBackPressed(): boolean {
		if (this.canGoBack()) {
			this.goBack();

			return true;
		}

		if (!this.navigationQueueIsEmpty()) {
			const manager = this._getFragmentManager();
			if (manager) {
				manager.executePendingTransactions();

				return true;
			}
		}

		return false;
	}

	/**
	 * Reveals the previous page under the current one for a back gesture.
	 * Returns false when this frame cannot follow the gesture.
	 * @internal
	 */
	public _startInteractiveBack(swipeEdge: number): boolean {
		if (this._interactiveBack || !this.nativeViewProtected?.isLaidOut()) {
			return false;
		}

		const from = this._currentEntry;
		const backStack = this.backStack;
		const entry = backStack[backStack.length - 1];
		const fragment: androidx.fragment.app.Fragment = entry?.fragment;
		const isKept = !!fragment && fragment.isAdded() && fragment.isHidden() && !fragment.isRemoving();
		if (!isKept || !from?.fragment?.isAdded() || !from.resolvedPage?.nativeViewProtected) {
			return false;
		}

		if (this._startInteractiveBackNavigation() !== entry) {
			return false;
		}

		// The revealed page follows the gesture, not its own transitions.
		_clearFragment(entry);
		const transaction = fragment.getParentFragmentManager().beginTransaction();
		transaction.setReorderingAllowed(true);
		transaction.show(fragment);
		transaction.commitNowAllowingStateLoss();

		// Exit animators can leave their end values on the hidden view.
		applyPageTransform(entry.resolvedPage);

		this._interactiveBack = {
			entry,
			from,
			settling: false,
			direction: swipeEdge === BACK_EVENT_EDGE_RIGHT ? -1 : 1,
		};

		return true;
	}

	/**
	 * @internal
	 */
	public _updateInteractiveBack(progress: number): void {
		const state = this._interactiveBack;
		const view: android.view.View = state && !state.settling ? state.from.resolvedPage?.nativeViewProtected : null;
		if (!view) {
			return;
		}

		const scale = 1 - INTERACTIVE_BACK_SCALE * progress;
		view.setScaleX(scale);
		view.setScaleY(scale);
		view.setTranslationX(state.direction * interactiveBackShift(view) * progress);
	}

	/**
	 * @internal
	 */
	public _cancelInteractiveBack(): void {
		const state = this._interactiveBack;
		if (!state || state.settling) {
			return;
		}

		state.settling = true;
		const page = state.from.resolvedPage;
		animateInteractiveBackView(page?.nativeViewProtected, page?.scaleX ?? 1, layout.toDevicePixels(page?.translateX ?? 0), page?.opacity ?? 1, INTERACTIVE_BACK_CANCEL_DURATION, () => this._finishInteractiveBack(state, false));
	}

	/**
	 * Completes the back gesture. Returns false when no gesture is in progress.
	 * @internal
	 */
	public _commitInteractiveBack(): boolean {
		const state = this._interactiveBack;
		if (!state || state.settling) {
			return false;
		}

		state.settling = true;
		const view: android.view.View = state.from.resolvedPage?.nativeViewProtected;
		animateInteractiveBackView(view, view?.getScaleX() ?? 1, state.direction * (view?.getWidth() ?? 0), 0, INTERACTIVE_BACK_COMMIT_DURATION, () => this._finishInteractiveBack(state, true));

		return true;
	}

	private _finishInteractiveBack(state: InteractiveBack, committed: boolean): void {
		if (this._interactiveBack !== state) {
			return;
		}

		this._interactiveBack = null;
		const { entry, from } = state;
		const fragment: androidx.fragment.app.Fragment = entry.fragment;
		const transaction = fragment?.isAdded() ? fragment.getParentFragmentManager().beginTransaction() : null;
		transaction?.setReorderingAllowed(true);

		if (committed) {
			_clearEntry(from);
			if (transaction) {
				if (from.fragment?.isAdded()) {
					transaction.remove(from.fragment);
				}

				transaction.setMaxLifecycle(fragment, androidx.lifecycle.Lifecycle.State.RESUMED);
				transaction.commitNowAllowingStateLoss();
			}

			applyPageTransform(from.resolvedPage);
			_updateTransitions(entry);
			if (this._executingContext?.entry === entry) {
				this.setCurrent(entry, NavigationType.back);
			}

			return;
		}

		applyPageTransform(from.resolvedPage);
		if (transaction) {
			transaction.hide(fragment);
			transaction.commitNowAllowingStateLoss();
		}

		_updateTransitions(entry);
		const page = entry.resolvedPage;
		if (page?.isLoaded) {
			page.callUnloaded();
		}

		this._resolvedPage = from.resolvedPage;
		this._abortInteractiveBackNavigation();
	}

	// HACK: This @profile decorator creates a circular dependency
	// HACK: because the function parameter type is evaluated with 'typeof'
	@profile
	public _navigateCore(newEntry: BackstackEntry) {
		// should be (newEntry: BackstackEntry)
		super._navigateCore(newEntry);

		// set frameId here so that we could use it in fragment.transitions
		newEntry.frameId = this._android.frameId;

		const activity = this._android.activity;
		if (!activity) {
			// Activity not associated. In this case we have two execution paths:
			// 1. This is the main frame for the application
			// 2. This is an inner frame which requires a new Activity
			const currentActivity = this._android.currentActivity;
			if (currentActivity) {
				startActivity(currentActivity, this._android.frameId);
			}

			return;
		}

		const manager: androidx.fragment.app.FragmentManager = this._getFragmentManager();
		const navigationType = this._executingContext?.navigationType ?? NavigationType.forward;
		const isReplace = navigationType === NavigationType.replace;
		const currentEntry = this._currentEntry;

		// New Fragment
		if (FrameBase._clearsHistory(newEntry, navigationType)) {
			navDepth = -1;
		}

		// Seeded fragments are created by _goBackCore when first shown.
		const seeded = isReplace ? [] : (newEntry.seededBackstack ?? []);
		for (const seed of seeded) {
			navDepth++;
			if (!seed.fragmentTag) {
				fragmentId++;
				seed.fragmentTag = `fragment${fragmentId}[${navDepth}]`;
			}
			seed.navDepth = navDepth;
			seed.frameId = this._android.frameId;
		}

		if (!isReplace) {
			navDepth++;
		}

		fragmentId++;
		const newFragmentTag = `fragment${fragmentId}[${navDepth}]`;
		const newFragment = this.createFragment(newEntry, newFragmentTag);
		const transaction = manager.beginTransaction();
		transaction.setReorderingAllowed(true);
		const animated = currentEntry ? this._getIsAnimatedNavigation(newEntry.entry) : false;
		// NOTE: Don't use transition for the initial navigation (same as on iOS)
		// On API 21+ transition won't be triggered unless there was at least one
		// layout pass so we will wait forever for transitionCompleted handler...
		// https://github.com/NativeScript/NativeScript/issues/4895
		let navigationTransition: NavigationTransition;
		if (currentEntry) {
			navigationTransition = this._getNavigationTransition(newEntry.entry);
		} else {
			navigationTransition = null;
		}

		const isNestedDefaultTransition = !currentEntry;

		_setAndroidFragmentTransitions(animated, navigationTransition, currentEntry, newEntry, this._android.frameId, transaction, this.direction, isNestedDefaultTransition);

		if (currentEntry && animated && !navigationTransition) {
			//TODO: Check whether or not this is still necessary. For Modal views?
			// transaction.setTransition(androidx.fragment.app.FragmentTransaction.TRANSIT_FRAGMENT_OPEN);
		}

		const currentFragment = getAddedFragment(currentEntry);
		if (!currentFragment || FrameBase._clearsHistory(newEntry, navigationType)) {
			// Also drops the hidden fragments of the cleared history.
			transaction.replace(this.containerViewId, newFragment, newFragmentTag);
		} else {
			if (isReplace || !FrameBase._isEntryBackstackVisible(currentEntry)) {
				transaction.remove(currentFragment);
			} else {
				transaction.hide(currentFragment);
				transaction.setMaxLifecycle(currentFragment, androidx.lifecycle.Lifecycle.State.STARTED);
			}

			transaction.add(this.containerViewId, newFragment, newFragmentTag);
		}

		navigationTransition?.instance?.androidFragmentTransactionCallback?.(transaction, currentEntry, newEntry);

		transaction.commitAllowingStateLoss();
	}

	public _goBackCore(backstackEntry: BackstackEntry & ExpandedEntry) {
		super._goBackCore(backstackEntry);
		navDepth = backstackEntry.navDepth;

		const manager: androidx.fragment.app.FragmentManager = this._getFragmentManager();
		const transaction = manager.beginTransaction();
		transaction.setReorderingAllowed(true);

		const currentEntry = this._currentEntry;
		const backFragment = getAddedFragment(backstackEntry);
		const reuseFragment = !!backFragment && !backFragment.isRemoving();

		if (!reuseFragment) {
			// Seeded entries, entries disposed with their frame's view, and
			// entries whose fragment Android destroyed get a new fragment.
			backstackEntry.fragment = this.createFragment(backstackEntry, backstackEntry.fragmentTag);
			if (backstackEntry.transitionName === undefined) {
				// Seeded entries have no transitions to reverse; completion needs both sides.
				_setAndroidFragmentTransitions(this._getIsAnimatedNavigation(currentEntry.entry), this._getNavigationTransition(currentEntry.entry), null, backstackEntry, this._android.frameId, transaction, this.direction);
			} else {
				_updateTransitions(backstackEntry);
			}
		}

		_reverseTransitions(backstackEntry, currentEntry);

		// Hidden fragments run no effect when removed, so skipped entries need no clearing.
		const backStack = this.backStack;
		for (let i = backStack.indexOf(backstackEntry) + 1; i < backStack.length; i++) {
			const skipped = getAddedFragment(backStack[i]);
			if (skipped) {
				transaction.remove(skipped);
			}
		}

		const currentFragment = getAddedFragment(currentEntry);
		if (currentFragment) {
			transaction.remove(currentFragment);
		}

		if (reuseFragment) {
			transaction.show(backFragment);
			this._pendingResume = backstackEntry;
			transaction.runOnCommit(completeBackNavigationRunnable(this, backstackEntry));
		} else {
			transaction.add(this.containerViewId, backstackEntry.fragment, backstackEntry.fragmentTag);
		}

		backstackEntry.transition?.androidFragmentTransactionCallback?.(transaction, currentEntry, backstackEntry);

		transaction.commitAllowingStateLoss();
	}

	public _removeEntry(removed: BackstackEntry): void {
		const fragment = removed.fragment;
		if (fragment) {
			removeAddedFragment(fragment);
			_clearEntry(removed);
			removed.fragment = null;
		}

		super._removeEntry(removed);

		removed.viewSavedState = null;
		requestBackPressedCallbacksUpdate();
	}

	public _pushInFrameStack(): void {
		super._pushInFrameStack();
		requestBackPressedCallbacksUpdate();
	}

	public _popFromFrameStack(): void {
		super._popFromFrameStack();
		requestBackPressedCallbacksUpdate();
	}

	public _removeFromFrameStack(): void {
		super._removeFromFrameStack();
		requestBackPressedCallbacksUpdate();
	}

	protected _disposeBackstackEntry(entry: BackstackEntry): void {
		const fragment = entry.fragment;
		if (fragment) {
			// Removing the shown fragment here would blank the frame.
			if (getAddedFragment(entry)?.isHidden()) {
				removeAddedFragment(fragment);
			}
			_clearFragment(entry);
			entry.fragment = null;
		}

		entry.recreated = false;

		super._disposeBackstackEntry(entry);
	}

	public createNativeView() {
		// Create native view with available _currentEntry occur in Don't Keep Activities
		// scenario when Activity is recreated on app suspend/resume. Push frame back in frame stack
		// since it was removed in disposeNativeView() method.
		if (this._currentEntry) {
			this._pushInFrameStack();
		}

		return new org.nativescript.widgets.ContentLayout(this._context);
	}

	public initNativeView(): void {
		super.initNativeView();
		const listener = getAttachListener();
		const nativeView = this.nativeViewProtected as android.view.ViewGroup;

		nativeView.addOnAttachStateChangeListener(listener);
		nativeView[ownerSymbol] = this;

		this._android.rootViewGroup = nativeView;
		if (this._containerViewId < 0) {
			this._containerViewId = android.view.View.generateViewId();
		}
		this._android.rootViewGroup.setId(this._containerViewId);
	}

	public disposeNativeView() {
		const nativeView = this.nativeViewProtected as android.view.ViewGroup;
		const listener = getAttachListener();

		nativeView.removeOnAttachStateChangeListener(listener);
		nativeView[ownerSymbol] = null;

		// There are cases like root view when detach listener is not called before the native view gets disposed
		// so call detach method directly for these views
		if (this._attachedToWindow) {
			this._onDetachedFromWindow();
		}

		if (this._interactiveBack) {
			this._interactiveBack.from.resolvedPage?.nativeViewProtected?.animate().cancel();
			this._interactiveBack = null;
			this._abortInteractiveBackNavigation();
		}

		this._tearDownPending = !!this._executingContext;

		const current = this._currentEntry;
		const executingEntry = this._executingContext ? this._executingContext.entry : null;

		this.backStack.forEach((entry) => {
			// Don't destroy current and executing entries or UI will look blank.
			// We will do it in setCurrent.
			if (entry !== executingEntry) {
				this._disposeBackstackEntry(entry);
			}
		});

		if (current && !executingEntry) {
			this._disposeBackstackEntry(current);
		}

		// Dispose cached transition and store it again if view ever gets re-used
		this._cachedTransitionState = null;

		// Mark as reset in order to properly re-initialize fragments if view ever gets re-used
		this._isReset = true;

		this._android.rootViewGroup = null;
		this._removeFromFrameStack();
		super.disposeNativeView();
	}

	public _getNavBarVisible(page: Page): boolean {
		switch (this.actionBarVisibility) {
			case 'never':
				return false;

			case 'always':
				return true;

			default:
				if (page.actionBarHidden !== undefined) {
					return !page.actionBarHidden;
				}

				if (this._android && this._android.showActionBar !== undefined) {
					return this._android.showActionBar;
				}

				return true;
		}
	}

	public _restoreTransitionState(): void {
		if (this._cachedTransitionState) {
			_restoreTransitionState(this._cachedTransitionState);
			this._cachedTransitionState = null;
		}
	}

	public _saveFragmentsState(): void {
		// We save only fragments in backstack.
		// Current fragment is saved by FragmentManager.
		this.backStack.forEach((entry) => {
			const view: android.view.View = entry.resolvedPage.nativeViewProtected;
			if (!entry.viewSavedState && view) {
				const viewState = new android.util.SparseArray<android.os.Parcelable>();
				view.saveHierarchyState(viewState);
				entry.viewSavedState = viewState;
			}
		});
	}
}

export function reloadPage(context?: ModuleContext): void {
	console.warn('reloadPage() is deprecated. Use Frame.reloadPage() instead.');

	return Frame.reloadPage(context);
}

// attach on global, so it can be overwritten in NativeScript Angular
global.__onLiveSyncCore = Frame.reloadPage;

let framesCounter = 0;

class AndroidFrame extends Observable implements AndroidFrameDefinition {
	public rootViewGroup: android.view.ViewGroup;
	public readonly frameId: number;

	private _showActionBar = true;
	private readonly _owner: FrameDefinition;

	constructor(owner: FrameDefinition) {
		super();
		this._owner = owner;
		this.frameId = framesCounter++;
		framesCache.push(new WeakRef(this));
	}

	public get showActionBar(): boolean {
		return this._showActionBar;
	}

	public set showActionBar(value: boolean) {
		if (this._showActionBar !== value) {
			this._showActionBar = value;
			if (this.owner.currentPage) {
				this.owner.currentPage.actionBar.update();
			}
		}
	}

	public get activity(): androidx.appcompat.app.AppCompatActivity {
		const activity: androidx.appcompat.app.AppCompatActivity = this.owner._context;
		if (activity) {
			return activity;
		}

		// traverse the parent chain for an ancestor Frame
		let currView = this._owner.parent;
		while (currView) {
			if (currView instanceof Frame) {
				return (<Frame>currView).android.activity;
			}

			currView = currView.parent;
		}

		return undefined;
	}

	public get actionBar(): android.app.ActionBar {
		const activity = this.currentActivity;
		if (!activity) {
			return undefined;
		}

		const bar = activity.getActionBar();
		if (!bar) {
			return undefined;
		}

		return bar;
	}

	public get currentActivity(): androidx.appcompat.app.AppCompatActivity {
		let activity = this.activity;
		if (activity) {
			return activity;
		}

		const frames = _stack();
		for (let length = frames.length, i = length - 1; i >= 0; i--) {
			activity = frames[i].android.activity;
			if (activity) {
				return activity;
			}
		}

		return undefined;
	}

	public get owner(): FrameDefinition {
		return this._owner;
	}

	public canGoBack() {
		if (!this.activity) {
			return false;
		}

		// can go back only if it is not the main one.
		return this.activity.getIntent().getAction() !== android.content.Intent.ACTION_MAIN;
	}

	public fragmentForPage(entry: BackstackEntry): any {
		const tag = entry && entry.fragmentTag;
		if (tag) {
			return this.owner._getFragmentManager().findFragmentByTag(tag);
		}

		return undefined;
	}
}

function getAddedFragment(entry: BackstackEntry): androidx.fragment.app.Fragment | null {
	const fragment: androidx.fragment.app.Fragment = entry?.fragment;

	return fragment?.isAdded() ? fragment : null;
}

function removeAddedFragment(fragment: androidx.fragment.app.Fragment): void {
	if (!fragment.isAdded() || fragment.isRemoving()) {
		return;
	}

	const transaction = fragment.getParentFragmentManager().beginTransaction();
	transaction.setReorderingAllowed(true);
	transaction.remove(fragment);
	transaction.commitAllowingStateLoss();
}

function setFragmentMaxLifecycle(fragment: androidx.fragment.app.Fragment, state: androidx.lifecycle.Lifecycle.State): void {
	if (!fragment?.isAdded() || fragment.isRemoving()) {
		return;
	}

	const transaction = fragment.getParentFragmentManager().beginTransaction();
	transaction.setReorderingAllowed(true);
	transaction.setMaxLifecycle(fragment, state);
	transaction.commitAllowingStateLoss();
}

function completeBackNavigationRunnable(frame: Frame, entry: BackstackEntry): java.lang.Runnable {
	const frameRef = new WeakRef(frame);

	return new java.lang.Runnable({
		run() {
			// Fragment effects are skipped in a container not laid out when the transaction runs.
			if (frameRef.deref()?.nativeViewProtected?.isLaidOut()) {
				return;
			}

			setTimeout(() => {
				const owner = frameRef.deref();
				if (owner?._executingContext?.entry === entry) {
					owner.setCurrent(entry, NavigationType.back);
				}
			});
		},
	});
}

interface InteractiveBack {
	entry: BackstackEntry;
	from: BackstackEntry;
	settling: boolean;
	// 1 when the gesture starts at the left edge.
	direction: number;
}

// androidx.activity.BackEventCompat.EDGE_RIGHT
const BACK_EVENT_EDGE_RIGHT = 1;
const INTERACTIVE_BACK_SCALE = 0.1;
const INTERACTIVE_BACK_CANCEL_DURATION = 150;
const INTERACTIVE_BACK_COMMIT_DURATION = 200;

function interactiveBackShift(view: android.view.View): number {
	return Math.max(0, view.getWidth() / 20 - layout.toDevicePixels(8));
}

function applyPageTransform(page: Page): void {
	const view: android.view.View = page?.nativeViewProtected;
	if (!view) {
		return;
	}

	view.animate().cancel();
	view.setScaleX(page.scaleX ?? 1);
	view.setScaleY(page.scaleY ?? 1);
	view.setTranslationX(layout.toDevicePixels(page.translateX ?? 0));
	view.setAlpha(page.opacity ?? 1);
}

function animateInteractiveBackView(view: android.view.View, scale: number, translationX: number, alpha: number, duration: number, onEnd: () => void): void {
	if (!view) {
		onEnd();

		return;
	}

	let ended = false;
	const animator = view.animate();
	animator.cancel();
	animator
		.scaleX(scale)
		.scaleY(scale)
		.translationX(translationX)
		.alpha(alpha)
		.setDuration(duration)
		.setInterpolator(new android.view.animation.DecelerateInterpolator())
		.setListener(
			new android.animation.Animator.AnimatorListener({
				onAnimationStart() {},
				onAnimationRepeat() {},
				onAnimationCancel() {},
				onAnimationEnd() {
					if (ended) {
						return;
					}

					ended = true;
					animator.setListener(null);
					onEnd();
				},
			}),
		);
}

function startActivity(activity: androidx.appcompat.app.AppCompatActivity, frameId: number) {
	// TODO: Implicitly, we will open the same activity type as the current one
	const intent = new android.content.Intent(activity, activity.getClass());
	intent.setAction(android.content.Intent.ACTION_DEFAULT);
	intent.putExtra(INTENT_EXTRA, frameId);

	// TODO: Put the navigation context (if any) in the intent
	activity.startActivity(intent);
}

const BACK_PRESSED_EVENT = NativeWindowEvents.activityBackPressed;

/**
 * Runs an activity back press through the NativeScript handlers.
 * Returns false when none of them handled it.
 * @internal
 */
export function _dispatchActivityBackPressed(activity: androidx.appcompat.app.AppCompatActivity, view: View): boolean {
	const nativeWindow = Application.android._getWindowForActivity(activity);
	const args = <AndroidActivityBackPressedEventData>{
		eventName: BACK_PRESSED_EVENT,
		object: Application,
		android: Application.android,
		window: nativeWindow,
		activity: activity,
		cancel: false,
	};

	// Emit on NativeWindow first
	if (nativeWindow) {
		nativeWindow.notify({
			...args,
			object: nativeWindow,
		} as AndroidActivityBackPressedEventData);
	}

	Application.android.notify(args);
	if (args.cancel || !view) {
		return true;
	}

	const viewArgs = <AndroidActivityBackPressedEventData>{
		eventName: BACK_PRESSED_EVENT,
		object: view,
		activity: activity,
		cancel: false,
	};
	view.notify(viewArgs);
	if (viewArgs.cancel) {
		return true;
	}

	// In the case of Frame, use this callback only if it was overridden, since the original will cause navigation issues
	if (view.onBackPressed !== Frame.prototype.onBackPressed && view.onBackPressed()) {
		return true;
	}

	return view instanceof Frame && Frame.goBack(Frame.topmost(nativeWindow));
}

/**
 * Whether _dispatchActivityBackPressed would handle a back press right now.
 * @internal
 */
export function _activityHandlesBackPressed(activity: androidx.appcompat.app.AppCompatActivity, view: View): boolean {
	const nativeWindow = Application.android._getWindowForActivity(activity);
	if (!view || hasBackPressedListeners(nativeWindow, view)) {
		return true;
	}

	const onBackPressed = view.onBackPressed;
	if (onBackPressed === Frame.prototype.onBackPressed) {
		return !!goBackTarget(Frame.topmost(nativeWindow));
	}

	if (onBackPressed !== View.prototype.onBackPressed) {
		return true;
	}

	// Mirrors View.onBackPressed, which delegates to the topmost descendant frame.
	const frame = Frame.topmost(view.getNativeWindow()) as Frame;
	if (!frame || !frame._hasAncestorView(view)) {
		return false;
	}

	return frame.onBackPressed !== Frame.prototype.onBackPressed || frame.canGoBack() || !frame.navigationQueueIsEmpty();
}

/**
 * The frame that would go back for a back press, when no handler can intervene.
 * @internal
 */
export function _interactiveBackFrame(activity: androidx.appcompat.app.AppCompatActivity, view: View): Frame {
	const nativeWindow = Application.android._getWindowForActivity(activity);
	if (!view || hasBackPressedListeners(nativeWindow, view)) {
		return null;
	}

	let frame: FrameBase;
	if (view.onBackPressed === Frame.prototype.onBackPressed) {
		frame = goBackTarget(Frame.topmost(nativeWindow));
	} else if (view.onBackPressed === View.prototype.onBackPressed) {
		const topmost = Frame.topmost(view.getNativeWindow());
		if (topmost?._hasAncestorView(view) && topmost.onBackPressed === Frame.prototype.onBackPressed && topmost.canGoBack()) {
			frame = topmost;
		}
	}

	return frame instanceof Frame ? frame : null;
}

function hasBackPressedListeners(nativeWindow: Observable, view: View): boolean {
	return Application.android.hasListeners(BACK_PRESSED_EVENT) || !!nativeWindow?.hasListeners(BACK_PRESSED_EVENT) || view.hasListeners(BACK_PRESSED_EVENT);
}

function goBackTarget(frame: FrameBase): FrameBase {
	while (frame) {
		if (frame.canGoBack()) {
			return frame;
		}

		frame = getAncestor(frame, 'Frame') as FrameBase;
	}

	return null;
}

const backPressedCallbacks = new Set<androidx.activity.OnBackPressedCallback>();
let backPressedCallbacksUpdateScheduled = false;

_setBackPressedListenersChangedHandler(requestBackPressedCallbacksUpdate);

/**
 * @internal
 */
export function _trackBackPressedCallback(callback: androidx.activity.OnBackPressedCallback): void {
	backPressedCallbacks.add(callback);
	requestBackPressedCallbacksUpdate();
}

function requestBackPressedCallbacksUpdate(): void {
	if (backPressedCallbacksUpdateScheduled || !backPressedCallbacks.size) {
		return;
	}

	backPressedCallbacksUpdateScheduled = true;
	Promise.resolve().then(() => {
		backPressedCallbacksUpdateScheduled = false;
		for (const callback of backPressedCallbacks) {
			if (!updateBackPressedCallback(callback)) {
				backPressedCallbacks.delete(callback);
			}
		}
	});
}

/**
 * The callback is enabled only while NativeScript would handle back, so the
 * system can run its predictive back-to-home animation otherwise.
 */
function updateBackPressedCallback(callback: androidx.activity.OnBackPressedCallback): boolean {
	const activity = callback['_activity']?.get() as androidx.appcompat.app.AppCompatActivity;
	if (!activity || activity.isDestroyed()) {
		callback.setEnabled(false);

		return false;
	}

	const callbacks: AndroidActivityCallbacks = activity[CALLBACKS];
	callback.setEnabled(_activityHandlesBackPressed(activity, callbacks?.getRootView()));

	return true;
}

let OnBackPressedCallback;

if (SDK_VERSION >= 33) {
	_observeBackPressedListeners(getNativeScriptGlobals().events);

	OnBackPressedCallback = (<any>androidx.activity.OnBackPressedCallback).extend('com.tns.OnBackPressedCallback', {
		handleOnBackPressed() {
			if (Trace.isEnabled()) {
				Trace.write('NativeScriptActivity.onBackPressed;', Trace.categories.NativeLifecycle);
			}

			const activity = this['_activity']?.get() as androidx.appcompat.app.AppCompatActivity;
			if (!activity) {
				if (Trace.isEnabled()) {
					Trace.write('NativeScriptActivity.onBackPressed; Activity is null, calling super', Trace.categories.NativeLifecycle);
				}

				this.setEnabled(false);
				return;
			}

			const interactiveFrame: Frame = this['_interactiveFrame']?.deref();
			this['_interactiveFrame'] = null;
			const callbacks: AndroidActivityCallbacks = activity[CALLBACKS];
			if (!interactiveFrame?._commitInteractiveBack() && !_dispatchActivityBackPressed(activity, callbacks?.getRootView())) {
				this.setEnabled(false);
				activity.getOnBackPressedDispatcher().onBackPressed();
			}

			updateBackPressedCallback(this);
		},

		handleOnBackStarted(backEvent: any) {
			const activity = this['_activity']?.get() as androidx.appcompat.app.AppCompatActivity;
			const callbacks: AndroidActivityCallbacks = activity?.[CALLBACKS];
			const frame = activity ? _interactiveBackFrame(activity, callbacks?.getRootView()) : null;
			this['_interactiveFrame'] = frame?._startInteractiveBack(backEvent.getSwipeEdge()) ? new WeakRef(frame) : null;
		},

		handleOnBackProgressed(backEvent: any) {
			this['_interactiveFrame']?.deref()?._updateInteractiveBack(backEvent.getProgress());
		},

		handleOnBackCancelled() {
			const frame: Frame = this['_interactiveFrame']?.deref();
			this['_interactiveFrame'] = null;
			frame?._cancelInteractiveBack();
		},
	});
}

const activityRootViewsMap = new Map<number, WeakRef<View>>();
const ROOT_VIEW_ID_EXTRA = 'com.tns.activity.rootViewId';

export let moduleLoaded: boolean;

export class ActivityCallbacksImplementation implements AndroidActivityCallbacks {
	private _rootView: View;

	public getRootView(): View {
		return this._rootView;
	}

	@profile
	public onCreate(activity: androidx.appcompat.app.AppCompatActivity, savedInstanceState: android.os.Bundle, intentOrSuperFunc: android.content.Intent | Function, superFunc?: Function): void {
		if (Trace.isEnabled()) {
			Trace.write(`Activity.onCreate(${savedInstanceState})`, Trace.categories.NativeLifecycle);
		}

		const intent: android.content.Intent = superFunc ? <android.content.Intent>intentOrSuperFunc : undefined;

		if (!superFunc) {
			console.log('AndroidActivityCallbacks.onCreate(activity: any, savedInstanceState: any, superFunc: Function) ' + 'is deprecated. Use AndroidActivityCallbacks.onCreate(activity: any, savedInstanceState: any, intent: any, superFunc: Function) instead.');
			superFunc = <Function>intentOrSuperFunc;
		}

		// If there is savedInstanceState this call will recreate all fragments that were previously in the navigation.
		// We take care of associating them with a Page from our backstack in the onAttachFragment callback.
		// If there is savedInstanceState and moduleLoaded is false we are restarted but process was killed.
		// For now we treat it like first run (e.g. we are not passing savedInstanceState so no fragments are being restored).
		// When we add support for application save/load state - revise this logic.
		const isRestart = !!savedInstanceState && moduleLoaded;
		superFunc.call(activity, isRestart ? savedInstanceState : null);

		if (isRestart && activity.getSupportFragmentManager) {
			// Remove restored fragments that NativeScript will recreate via _setupUI/createNativeView.
			// NativeScript tears down and rebuilds the entire view tree on activity recreation,
			// so restored fragments (especially from ViewPager2/tabs) become orphaned without views.
			// NativeScript core's own fragments use tags like "fragment{id}[{depth}]" and are
			// handled by _processNextNavigationEntry. We remove all non-NativeScript fragments.
			const fm = activity.getSupportFragmentManager();
			const fragments = fm.getFragments();
			const size = fragments?.size?.() ?? 0;
			if (size > 0) {
				const ft = fm.beginTransaction();
				let removed = false;
				for (let i = size - 1; i >= 0; i--) {
					const f = fragments.get(i);
					if (!f) continue;
					const tag = f.getTag();
					if (tag && tag.startsWith('fragment')) {
						continue;
					}
					ft.remove(f);
					removed = true;
				}
				if (removed) {
					ft.commitNowAllowingStateLoss();
				}
			}
		}

		// Try to get the rootViewId form the saved state in case the activity
		// was destroyed and we are now recreating it.
		if (savedInstanceState) {
			const rootViewId = savedInstanceState.getInt(ROOT_VIEW_ID_EXTRA, -1);
			if (rootViewId !== -1 && activityRootViewsMap.has(rootViewId)) {
				this._rootView = activityRootViewsMap.get(rootViewId)?.get();
			}
		}

		if (intent && intent.getAction()) {
			const nativeWindow = Application.android._getWindowForActivity(activity);
			const newIntentArgs = <AndroidActivityNewIntentEventData>{
				eventName: NativeWindowEvents.activityNewIntent,
				object: Application.android,
				window: nativeWindow,
				activity,
				intent,
			};

			// Emit on NativeWindow first
			if (nativeWindow) {
				nativeWindow.notify({
					...newIntentArgs,
					object: nativeWindow,
				} as AndroidActivityNewIntentEventData);
			}

			Application.android.notify(newIntentArgs);
		}

		this.setActivityContent(activity, savedInstanceState, true);
		moduleLoaded = true;
	}

	@profile
	public onSaveInstanceState(activity: androidx.appcompat.app.AppCompatActivity, outState: android.os.Bundle, superFunc: Function): void {
		superFunc.call(activity, outState);
		const rootView = this.getRootViewShownBy(activity);
		if (rootView instanceof Frame) {
			outState.putInt(INTENT_EXTRA, rootView.android.frameId);
			rootView._saveFragmentsState();
		}

		if (rootView) {
			outState.putInt(ROOT_VIEW_ID_EXTRA, rootView._domId);
		}
	}

	@profile
	public onNewIntent(activity: androidx.appcompat.app.AppCompatActivity, intent: android.content.Intent, superSetIntentFunc: Function, superFunc: Function): void {
		superFunc.call(activity, intent);
		superSetIntentFunc.call(activity, intent);

		const nativeWindow = Application.android._getWindowForActivity(activity);
		const newIntentArgs = <AndroidActivityNewIntentEventData>{
			eventName: NativeWindowEvents.activityNewIntent,
			object: Application.android,
			window: nativeWindow,
			activity,
			intent,
		};

		// Emit on NativeWindow first
		if (nativeWindow) {
			nativeWindow.notify({
				...newIntentArgs,
				object: nativeWindow,
			} as AndroidActivityNewIntentEventData);
		}

		Application.android.notify(newIntentArgs);
	}

	@profile
	public onStart(activity: any, superFunc: Function): void {
		superFunc.call(activity);

		if (Trace.isEnabled()) {
			Trace.write('NativeScriptActivity.onStart();', Trace.categories.NativeLifecycle);
		}

		const rootView = this._rootView;
		if (rootView && rootView._context !== activity && !isEmbedded()) {
			this.setActivityContent(activity, null, false);
		}

		if (rootView && !rootView.isLoaded && !isEmbedded()) {
			rootView.callLoaded();
		}
	}

	@profile
	public onStop(activity: any, superFunc: Function): void {
		superFunc.call(activity);

		if (Trace.isEnabled()) {
			Trace.write('NativeScriptActivity.onStop();', Trace.categories.NativeLifecycle);
		}

		const rootView = this.getRootViewShownBy(activity);
		if (rootView && rootView.isLoaded && !isEmbedded()) {
			rootView.callUnloaded();
		}
	}

	@profile
	public onPostResume(activity: any, superFunc: Function): void {
		superFunc.call(activity);

		if (Trace.isEnabled()) {
			Trace.write('NativeScriptActivity.onPostResume();', Trace.categories.NativeLifecycle);
		}

		// NOTE: activity.onPostResume() is called when activity resume is complete and we can
		// safely raise the application resume event;
		// onActivityResumed(...) lifecycle callback registered in application is called too early
		// and raising the application resume event there causes issues like
		// https://github.com/NativeScript/NativeScript/issues/6708
		if ((<any>activity).isNativeScriptActivity) {
			Application.android._setWindowActive(Application.android._getWindowForActivity(activity), true, activity);
		}
	}

	@profile
	public onDestroy(activity: any, superFunc: Function): void {
		try {
			if (Trace.isEnabled()) {
				Trace.write('NativeScriptActivity.onDestroy();', Trace.categories.NativeLifecycle);
			}

			const rootView = this.getRootViewShownBy(activity);
			if (rootView) {
				rootView._tearDownUI(true);
			}
		} finally {
			superFunc.call(activity);
		}
	}

	@profile
	public onBackPressed(activity: any, superFunc: Function): void {
		if (Trace.isEnabled()) {
			Trace.write('NativeScriptActivity.onBackPressed;', Trace.categories.NativeLifecycle);
		}

		if (!_dispatchActivityBackPressed(activity, this._rootView)) {
			superFunc.call(activity);
		}
	}

	@profile
	public onRequestPermissionsResult(activity: any, requestCode: number, permissions: Array<string>, grantResults: Array<number>, superFunc: Function): void {
		if (Trace.isEnabled()) {
			Trace.write('NativeScriptActivity.onRequestPermissionsResult;', Trace.categories.NativeLifecycle);
		}

		const nativeWindow = Application.android._getWindowForActivity(activity);
		const permArgs = <AndroidActivityRequestPermissionsEventData>{
			eventName: NativeWindowEvents.activityRequestPermissions,
			object: Application,
			android: Application.android,
			window: nativeWindow,
			activity: activity,
			requestCode: requestCode,
			permissions: permissions,
			grantResults: grantResults,
		};

		// Emit on NativeWindow first
		if (nativeWindow) {
			nativeWindow.notify({
				...permArgs,
				object: nativeWindow,
			} as AndroidActivityRequestPermissionsEventData);
		}

		Application.android.notify(permArgs);
	}

	@profile
	public onActivityResult(activity: any, requestCode: number, resultCode: number, data: android.content.Intent, superFunc: Function): void {
		superFunc.call(activity, requestCode, resultCode, data);
		if (Trace.isEnabled()) {
			Trace.write(`NativeScriptActivity.onActivityResult(${requestCode}, ${resultCode}, ${data})`, Trace.categories.NativeLifecycle);
		}

		const nativeWindow = Application.android._getWindowForActivity(activity);
		const resultArgs = <AndroidActivityResultEventData>{
			eventName: NativeWindowEvents.activityResult,
			object: Application,
			android: Application.android,
			window: nativeWindow,
			activity: activity,
			requestCode: requestCode,
			resultCode: resultCode,
			intent: data,
		};

		// Emit on NativeWindow first
		if (nativeWindow) {
			nativeWindow.notify({
				...resultArgs,
				object: nativeWindow,
			} as AndroidActivityResultEventData);
		}

		Application.android.notify(resultArgs);
	}

	private getRootViewShownBy(activity: any): View | undefined {
		return this._rootView?._context === activity ? this._rootView : undefined;
	}

	public resetActivityContent(activity: androidx.appcompat.app.AppCompatActivity, view?: View): void {
		if (this._rootView) {
			const manager = this._rootView._getFragmentManager();
			manager.executePendingTransactions();

			// Some flavors reuse the same root view, so unload the view in order to load it successfully when needed
			this._rootView.callUnloaded();
			this._rootView._onRootViewReset();
		}
		// Delete previously cached root view in order to recreate it.
		this._rootView = null;
		this.setActivityContent(activity, null, false, view);
		this._rootView.callLoaded();
	}

	// Paths that go trough this method:
	// 1. Application initial start - there is no rootView in callbacks.
	// 2. Application revived after Activity is destroyed. this._rootView should have been restored by id in onCreate.
	// 3. Livesync if rootView has no custom _onLivesync. this._rootView should have been cleared upfront. Launch event should not fired
	// 4. resetRootView method. this._rootView should have been cleared upfront. Launch event should not fired
	// 5. NativeWindow.setContent - the caller supplies the view, so nothing is resolved from the main entry.
	private setActivityContent(activity: androidx.appcompat.app.AppCompatActivity, savedInstanceState: android.os.Bundle, fireLaunchEvent: boolean, view?: View): void {
		let rootView = view ?? this._rootView;

		if (Trace.isEnabled()) {
			Trace.write(`Frame.setActivityContent rootView: ${rootView} shouldCreateRootFrame: false fireLaunchEvent: ${fireLaunchEvent}`, Trace.categories.NativeLifecycle);
		}

		const intent = activity.getIntent();
		const launchData = {
			// todo: deprecate in favor of args.intent?
			android: intent,
			intent,
			savedInstanceState,
		};

		let nativeWindow = Application.android._getWindowForActivity(activity);

		if (!nativeWindow && isEmbedded()) {
			// When embedded, the host owns the activity and may never install our lifecycle
			// callbacks, so this is the only place the window can come into existence.
			const embeddedWindow = new AndroidNativeWindow(activity, AndroidNativeWindow.newWindowId(), Application.android._getWindows().length === 0, 'embedded');
			Application.android._registerWindow(embeddedWindow);
			embeddedWindow._registerConfigurationCallbacks();
			nativeWindow = embeddedWindow;
		}

		if (!rootView && fireLaunchEvent && nativeWindow) {
			// This method installs the root view on the activity itself, so the resolved view is
			// handed back rather than applied through NativeWindow.setContent(), which would
			// re-enter here through resetActivityContent().
			rootView = Application._resolveWindowContent(
				nativeWindow,
				{
					window: nativeWindow,
					isPrimary: nativeWindow.isPrimary,
					data: dataDeserialize(intent?.getExtras()) ?? undefined,
					android: { intent, savedInstanceState },
				},
				{ install: false, launchData },
			);
		} else {
			rootView = Application.createRootView(rootView, fireLaunchEvent, launchData);
		}

		if (!rootView) {
			// no root view created
			return;
		}

		activityRootViewsMap.set(rootView._domId, new WeakRef(rootView));

		if (rootView.isLoaded && rootView._context !== activity && !isEmbedded()) {
			rootView.callUnloaded();
		}

		// setup view as styleScopeHost
		rootView._setupAsRootView(activity);

		if (isEmbedded()) {
			setEmbeddedView(rootView);
		} else {
			activity.setContentView(rootView.nativeViewProtected, new org.nativescript.widgets.CommonLayoutParams());
		}

		this._rootView = rootView;

		// sets root classes once rootView is ready...
		Application.initRootView(rootView, nativeWindow);
		requestBackPressedCallbacksUpdate();

		nativeWindow?._adoptRootView(rootView);
	}
}

export function setActivityCallbacks(activity: androidx.appcompat.app.AppCompatActivity): void {
	activity[CALLBACKS] = new ActivityCallbacksImplementation();
	if (OnBackPressedCallback && !activity['_onBackPressed']) {
		const callback = new OnBackPressedCallback(true);

		callback['_activity'] = new WeakRef(activity);

		activity['_onBackPressed'] = callback;

		(activity as androidx.activity.ComponentActivity).getOnBackPressedDispatcher().addCallback(activity, callback);
		_trackBackPressedCallback(callback);
	}
}

// Definitions.
import { NavigationType, TransitionState } from './frame-common';
import { NavigationTransition, BackstackEntry } from '.';

// Types.
import { Transition } from '../transition';
import { FlipTransition } from '../transition/flip-transition';
import { _resolveAnimationCurve } from '../animation';
import { CoreTypes } from '../enums';
import lazy from '../../utils/lazy';
import { Trace } from '../../trace';
import { SharedTransition, SharedTransitionAnimationType } from '../transition/shared-transition';

interface TransitionListener {
	new (entry: ExpandedEntry): ExpandedTransitionListener;
}

const defaultInterpolator = lazy(() => new android.view.animation.AccelerateDecelerateInterpolator());

const animFadeIn = 17432576; // android.R.anim.fade_in
const animFadeOut = 17432577; // android.R.anim.fade_out

export const waitingQueue = new Map<number, Set<ExpandedEntry>>();
export const completedEntries = new Map<number, ExpandedEntry>();

const TransitionListener = lazy(() => {
	@NativeClass
	@Interfaces([(<any>androidx).transition.Transition.TransitionListener])
	class TransitionListenerImpl extends java.lang.Object implements androidx.transition.Transition.TransitionListener {
		public entry: WeakRef<ExpandedEntry>;
		constructor(entry: ExpandedEntry) {
			super();
			this.entry = new WeakRef(entry);
		}

		public onTransitionStart(transition: androidx.transition.Transition): void {
			const entry = this.entry.deref();
			if (!entry) {
				return;
			}
			entry.isAnimationRunning = true;
			addToWaitingQueue(entry);
			if (Trace.isEnabled()) {
				Trace.write(`START ${toShortString(transition)} transition for ${entry.fragmentTag}`, Trace.categories.Transition);
			}
			if (entry?.transition) {
				notifySharedTransition(entry.transition?.id, SharedTransition.startedEvent);
			}
		}

		onTransitionEnd(transition: androidx.transition.Transition): void {
			const entry = this.entry.deref();
			if (!entry) {
				return;
			}
			if (Trace.isEnabled()) {
				Trace.write(`END ${toShortString(transition)} transition for ${entry.fragmentTag}`, Trace.categories.Transition);
			}
			entry.isAnimationRunning = false;
			transitionOrAnimationCompleted(entry, undefined);
			if (entry?.transition) {
				notifySharedTransition(entry.transition?.id, SharedTransition.finishedEvent);
			}
		}

		onTransitionResume(transition: androidx.transition.Transition): void {
			if (Trace.isEnabled()) {
				const fragment = this.entry.deref()?.fragmentTag;
				Trace.write(`RESUME ${toShortString(transition)} transition for ${fragment}`, Trace.categories.Transition);
			}
		}

		onTransitionPause(transition: androidx.transition.Transition): void {
			if (Trace.isEnabled()) {
				Trace.write(`PAUSE ${toShortString(transition)} transition for ${this.entry.deref()?.fragmentTag}`, Trace.categories.Transition);
			}
		}

		onTransitionCancel(transition: androidx.transition.Transition): void {
			const entry = this.entry.deref();
			if (!entry) {
				return;
			}
			entry.isAnimationRunning = false;
			if (Trace.isEnabled()) {
				Trace.write(`CANCEL ${toShortString(transition)} transition for ${entry.fragmentTag}`, Trace.categories.Transition);
			}
		}
	}
	return TransitionListenerImpl;
});
let AnimationListener: android.animation.Animator.AnimatorListener;

interface ExpandedTransitionListener extends androidx.transition.Transition.TransitionListener {
	entry: WeakRef<ExpandedEntry>;
}

// The transition holds its listener from Java, so the listener must not reference
// the transition back: a JS <-> Java cycle that no collector can see through.
interface AttachedTransitionListener {
	listener: ExpandedTransitionListener;
	transition: androidx.transition.Transition;
}

interface ExpandedAnimator extends android.animation.Animator {
	entry: WeakRef<ExpandedEntry>;
	backEntry?: WeakRef<BackstackEntry>;
	transitionType?: string;
}

export interface ExpandedEntry extends BackstackEntry {
	enterTransitionListener?: AttachedTransitionListener;
	exitTransitionListener?: AttachedTransitionListener;
	reenterTransitionListener?: AttachedTransitionListener;
	returnTransitionListener?: AttachedTransitionListener;

	enterAnimator?: ExpandedAnimator;
	exitAnimator?: ExpandedAnimator;
	popEnterAnimator?: ExpandedAnimator;
	popExitAnimator?: ExpandedAnimator;

	transition?: Transition;
	transitionName?: string;
	frameId?: number;

	isNestedDefaultTransition?: boolean;
	isAnimationRunning?: boolean;
}

export function _setAndroidFragmentTransitions(animated: boolean, navigationTransition: NavigationTransition, currentEntry: ExpandedEntry, newEntry: ExpandedEntry, frameId: number, fragmentTransaction: androidx.fragment.app.FragmentTransaction, layoutDirection: CoreTypes.LayoutDirectionType, isNestedDefaultTransition?: boolean): void {
	const currentFragment: androidx.fragment.app.Fragment = currentEntry ? currentEntry.fragment : null;
	const newFragment: androidx.fragment.app.Fragment = newEntry.fragment;
	const entries = waitingQueue.get(frameId);
	if (entries && entries.size > 0) {
		throw new Error('Calling navigation before previous navigation finish.');
	}
	newEntry.isAnimationRunning = false;

	allowTransitionOverlap(currentFragment);
	allowTransitionOverlap(newFragment);

	let name = '';
	let transition: Transition;

	if (navigationTransition) {
		transition = navigationTransition.instance;
		name = navigationTransition.name ? navigationTransition.name.toLowerCase() : '';
	}

	if (!animated) {
		name = 'none';
	} else if (transition) {
		name = 'custom';
	} else if (name.indexOf('slide') !== 0 && name !== 'fade' && name.indexOf('flip') !== 0 && name.indexOf('explode') !== 0) {
		// If we are given name that doesn't match any of ours - fallback to default.
		name = 'default';
	}

	let currentFragmentNeedsDifferentAnimation = false;
	if (currentEntry) {
		// Its first-show animator would otherwise run again when its kept fragment is shown.
		currentEntry.isNestedDefaultTransition = false;
		_updateTransitions(currentEntry);
		if (currentEntry.transitionName !== name || currentEntry.transition !== transition || isNestedDefaultTransition) {
			clearExitAndReenterTransitions(currentEntry, true);
			currentFragmentNeedsDifferentAnimation = true;
		}
	}

	if (name === 'none') {
		const noTransition = new NoTransition(0, null);

		// Setup empty/immediate animator when transitioning to nested frame for first time.
		// Also setup empty/immediate transition to be executed when navigating back to this page.
		// TODO: Consider removing empty/immediate animator when migrating to official androidx.fragment.app.Fragment:1.2.
		if (isNestedDefaultTransition) {
			fragmentTransaction.setCustomAnimations(animFadeIn, animFadeOut);
			setupAllAnimation(newEntry, noTransition);
			setupNewFragmentCustomTransition({ duration: 0, curve: null }, newEntry, noTransition);
		} else {
			setupNewFragmentCustomTransition({ duration: 0, curve: null }, newEntry, noTransition);
		}

		newEntry.isNestedDefaultTransition = isNestedDefaultTransition;

		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentCustomTransition({ duration: 0, curve: null }, currentEntry, noTransition);
		}
	} else if (name === 'custom') {
		setupNewFragmentCustomTransition(
			{
				duration: transition.getDuration(),
				curve: transition.getCurve(),
			},
			newEntry,
			transition,
		);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentCustomTransition(
				{
					duration: transition.getDuration(),
					curve: transition.getCurve(),
				},
				currentEntry,
				transition,
			);
		}
	} else if (name === 'default') {
		setupNewFragmentFadeTransition({ duration: 150, curve: null }, newEntry);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentFadeTransition({ duration: 150, curve: null }, currentEntry);
		}
	} else if (name.indexOf('slide') === 0) {
		const defaultDirection = layoutDirection === CoreTypes.LayoutDirection.rtl ? 'right' : 'left';
		const direction = name.substring('slide'.length) || defaultDirection; // Extract the direction from the string

		setupNewFragmentSlideTransition(navigationTransition, newEntry, direction);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentSlideTransition(navigationTransition, currentEntry, direction);
		}
	} else if (name === 'fade') {
		setupNewFragmentFadeTransition(navigationTransition, newEntry);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentFadeTransition(navigationTransition, currentEntry);
		}
	} else if (name === 'explode') {
		setupNewFragmentExplodeTransition(navigationTransition, newEntry);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentExplodeTransition(navigationTransition, currentEntry);
		}
	} else if (name.indexOf('flip') === 0) {
		const defaultDirection = layoutDirection === CoreTypes.LayoutDirection.rtl ? 'left' : 'right';
		const direction = name.substring('flip'.length) || defaultDirection; // Extract the direction from the string
		const flipTransition = new FlipTransition(direction, navigationTransition.duration, navigationTransition.curve);

		setupNewFragmentCustomTransition(navigationTransition, newEntry, flipTransition);
		if (currentFragmentNeedsDifferentAnimation) {
			setupCurrentFragmentCustomTransition(navigationTransition, currentEntry, flipTransition);
		}
	}

	newEntry.transitionName = name;

	if (currentEntry) {
		currentEntry.transitionName = name;
		if (name === 'custom') {
			currentEntry.transition = transition;
		}
	}

	printTransitions(currentEntry);
	printTransitions(newEntry);
}

function setupAllAnimation(entry: ExpandedEntry, transition: Transition): void {
	setupExitAndPopEnterAnimation(entry, transition);
	const listener = getAnimationListener();

	// setupAllAnimation is called only for new fragments so we don't
	// need to clearAnimationListener for enter & popExit animators.
	const enterAnimator = <ExpandedAnimator>transition.createAndroidAnimator(Transition.AndroidTransitionType.enter);
	enterAnimator.transitionType = Transition.AndroidTransitionType.enter;
	enterAnimator.entry = new WeakRef(entry);
	enterAnimator.addListener(listener);
	entry.enterAnimator = enterAnimator;

	const popExitAnimator = <ExpandedAnimator>transition.createAndroidAnimator(Transition.AndroidTransitionType.popExit);
	popExitAnimator.transitionType = Transition.AndroidTransitionType.popExit;
	popExitAnimator.entry = new WeakRef(entry);
	popExitAnimator.addListener(listener);
	entry.popExitAnimator = popExitAnimator;
}

function setupExitAndPopEnterAnimation(entry: ExpandedEntry, transition: Transition): void {
	const listener = getAnimationListener();

	// remove previous listener if we are changing the animator.
	clearAnimationListener(entry.exitAnimator, listener);
	clearAnimationListener(entry.popEnterAnimator, listener);

	const exitAnimator = <ExpandedAnimator>transition.createAndroidAnimator(Transition.AndroidTransitionType.exit);
	exitAnimator.transitionType = Transition.AndroidTransitionType.exit;
	exitAnimator.entry = new WeakRef(entry);
	exitAnimator.addListener(listener);
	entry.exitAnimator = exitAnimator;

	const popEnterAnimator = <ExpandedAnimator>transition.createAndroidAnimator(Transition.AndroidTransitionType.popEnter);
	popEnterAnimator.transitionType = Transition.AndroidTransitionType.popEnter;
	popEnterAnimator.entry = new WeakRef(entry);
	popEnterAnimator.addListener(listener);
	entry.popEnterAnimator = popEnterAnimator;
}

function getAnimationListener(): android.animation.Animator.AnimatorListener {
	if (!AnimationListener) {
		@NativeClass
		@Interfaces([android.animation.Animator.AnimatorListener])
		class AnimationListenerImpl extends java.lang.Object implements android.animation.Animator.AnimatorListener {
			constructor() {
				super();
			}

			onAnimationStart(animator: ExpandedAnimator): void {
				const entry = animator.entry.deref();
				if (Trace.isEnabled()) {
					Trace.write(`START ${animator.transitionType} for ${entry?.fragmentTag}`, Trace.categories.Transition);
				}
				if (!entry) {
					return;
				}
				addToWaitingQueue(entry);
				entry.isAnimationRunning = true;
			}

			onAnimationRepeat(animator: ExpandedAnimator): void {
				if (Trace.isEnabled()) {
					Trace.write(`REPEAT ${animator.transitionType} for ${animator.entry.deref()?.fragmentTag}`, Trace.categories.Transition);
				}
			}

			onAnimationEnd(animator: ExpandedAnimator): void {
				if (Trace.isEnabled()) {
					Trace.write(`END ${animator.transitionType} for ${animator.entry.deref()?.fragmentTag}`, Trace.categories.Transition);
				}
				const entry = animator.entry.deref();
				if (!entry) {
					return;
				}
				entry.isAnimationRunning = false;
				transitionOrAnimationCompleted(entry, animator.backEntry?.deref());
			}

			onAnimationCancel(animator: ExpandedAnimator): void {
				if (Trace.isEnabled()) {
					Trace.write(`CANCEL ${animator.transitionType} for ${animator.entry.deref()?.fragmentTag}`, Trace.categories.Transition);
				}
				const entry = animator.entry.deref();
				if (!entry) {
					return;
				}
				entry.isAnimationRunning = false;
			}
		}

		AnimationListener = new AnimationListenerImpl();
	}

	return AnimationListener;
}

function clearAnimationListener(animator: ExpandedAnimator, listener: android.animation.Animator.AnimatorListener): void {
	if (!animator) {
		return;
	}

	animator.removeListener(listener);

	if (animator.entry?.deref() && Trace.isEnabled()) {
		const entry = animator.entry.deref();
		Trace.write(`Clear ${animator.transitionType} - ${entry.transition} for ${entry.fragmentTag}`, Trace.categories.Transition);
	}

	animator.entry = null;
}

export function _getAnimatedEntries(frameId: number): Set<BackstackEntry> {
	return waitingQueue.get(frameId);
}

export function _updateTransitions(entry: ExpandedEntry): void {
	const fragment = entry.fragment;

	if (!fragment) {
		return;
	}

	const enterTransitionListener = entry.enterTransitionListener;
	if (enterTransitionListener) {
		fragment.setEnterTransition(enterTransitionListener.transition);
	}

	const exitTransitionListener = entry.exitTransitionListener;
	if (exitTransitionListener) {
		fragment.setExitTransition(exitTransitionListener.transition);
	}

	const reenterTransitionListener = entry.reenterTransitionListener;
	if (reenterTransitionListener) {
		fragment.setReenterTransition(reenterTransitionListener.transition);
	}

	const returnTransitionListener = entry.returnTransitionListener;
	if (returnTransitionListener) {
		fragment.setReturnTransition(returnTransitionListener.transition);
	}
}

export function _reverseTransitions(previousEntry: ExpandedEntry, currentEntry: ExpandedEntry): boolean {
	const previousFragment = previousEntry.fragment;
	const currentFragment = currentEntry.fragment;
	let transitionUsed = false;

	const returnTransitionListener = currentEntry.returnTransitionListener;
	if (returnTransitionListener) {
		transitionUsed = true;
		currentFragment.setExitTransition(returnTransitionListener.transition);
	} else {
		currentFragment.setExitTransition(null);
	}

	const reenterTransitionListener = previousEntry.reenterTransitionListener;
	if (reenterTransitionListener) {
		transitionUsed = true;
		previousFragment.setEnterTransition(reenterTransitionListener.transition);
	} else {
		previousFragment.setEnterTransition(null);
	}

	return transitionUsed;
}

function notifySharedTransition(id: number, eventName: string) {
	const state = SharedTransition.getState(id);
	if (!state) {
		return;
	}
	SharedTransition.notifyEvent(eventName, {
		id,
		type: 'page',
		action: state.activeType === SharedTransitionAnimationType.present ? 'present' : 'dismiss',
	});
	if (eventName === SharedTransition.finishedEvent) {
		if (state.activeType === SharedTransitionAnimationType.present) {
			SharedTransition.updateState(id, {
				activeType: SharedTransitionAnimationType.dismiss,
			});
		} else {
			SharedTransition.finishState(id);
		}
	}
}

// Transition listener can't be static because
// android is cloning transitions and we can't expand them :(
function getTransitionListener(entry: ExpandedEntry): ExpandedTransitionListener {
	return new (TransitionListener())(entry);
}

function addToWaitingQueue(entry: ExpandedEntry): void {
	const frameId = entry.frameId;
	let entries = waitingQueue.get(frameId);
	if (!entries) {
		entries = new Set<ExpandedEntry>();
		waitingQueue.set(frameId, entries);
	}

	entries.add(entry);
}

function cloneExpandedTransitionListener(attachedListener: AttachedTransitionListener) {
	if (!attachedListener) {
		return null;
	}

	const cloneTransition = attachedListener.transition.clone();

	return addNativeTransitionListener(attachedListener.listener.entry.deref(), cloneTransition);
}

function clearExitAndReenterTransitions(entry: ExpandedEntry, removeListener: boolean): void {
	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	if (!fragment) {
		if (removeListener) {
			entry.exitTransitionListener = null;
			entry.reenterTransitionListener = null;
		}

		return;
	}

	const exitListener = entry.exitTransitionListener;
	if (exitListener) {
		const exitTransition = fragment.getExitTransition();
		if (exitTransition) {
			if (removeListener) {
				exitTransition.removeListener(exitListener.listener);
			}

			fragment.setExitTransition(null);
			if (Trace.isEnabled()) {
				Trace.write(`Cleared Exit ${exitTransition.getClass().getSimpleName()} transition for ${fragment}`, Trace.categories.Transition);
			}
		}

		if (removeListener) {
			entry.exitTransitionListener = null;
		}
	}

	const reenterListener = entry.reenterTransitionListener;
	if (reenterListener) {
		const reenterTransition = fragment.getReenterTransition();
		if (reenterTransition) {
			if (removeListener) {
				reenterTransition.removeListener(reenterListener.listener);
			}

			fragment.setReenterTransition(null);
			if (Trace.isEnabled()) {
				Trace.write(`Cleared Reenter ${reenterTransition.getClass().getSimpleName()} transition for ${fragment}`, Trace.categories.Transition);
			}
		}

		if (removeListener) {
			entry.reenterTransitionListener = null;
		}
	}
}

export function _getTransitionState(entry: ExpandedEntry): TransitionState {
	let transitionState: TransitionState;

	if (entry.enterTransitionListener && entry.exitTransitionListener) {
		transitionState = {
			enterTransitionListener: cloneExpandedTransitionListener(entry.enterTransitionListener),
			exitTransitionListener: cloneExpandedTransitionListener(entry.exitTransitionListener),
			reenterTransitionListener: cloneExpandedTransitionListener(entry.reenterTransitionListener),
			returnTransitionListener: cloneExpandedTransitionListener(entry.returnTransitionListener),
			transitionName: entry.transitionName,
			entry,
		};
	} else {
		transitionState = null;
	}

	return transitionState;
}

export function _restoreTransitionState(snapshot: TransitionState): void {
	const entry = snapshot.entry as ExpandedEntry;

	if (snapshot.enterTransitionListener) {
		entry.enterTransitionListener = snapshot.enterTransitionListener;
	}

	if (snapshot.exitTransitionListener) {
		entry.exitTransitionListener = snapshot.exitTransitionListener;
	}

	if (snapshot.reenterTransitionListener) {
		entry.reenterTransitionListener = snapshot.reenterTransitionListener;
	}

	if (snapshot.returnTransitionListener) {
		entry.returnTransitionListener = snapshot.returnTransitionListener;
	}

	entry.transitionName = snapshot.transitionName;
}

export function _clearFragment(entry: ExpandedEntry): void {
	clearTransitions(entry, false);
}

export function _clearEntry(entry: ExpandedEntry): void {
	clearTransitions(entry, true);
}

function clearTransitions(entry: ExpandedEntry, removeListener: boolean): void {
	clearExitAndReenterTransitions(entry, removeListener);

	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	if (!fragment) {
		if (removeListener) {
			entry.enterTransitionListener = null;
			entry.returnTransitionListener = null;
		}

		return;
	}

	const enterListener = entry.enterTransitionListener;
	if (enterListener) {
		const enterTransition = fragment.getEnterTransition();
		if (enterTransition) {
			if (removeListener) {
				enterTransition.removeListener(enterListener.listener);
			}

			fragment.setEnterTransition(null);
			if (Trace.isEnabled()) {
				Trace.write(`Cleared Enter ${enterTransition.getClass().getSimpleName()} transition for ${fragment}`, Trace.categories.Transition);
			}
		}

		if (removeListener) {
			entry.enterTransitionListener = null;
		}
	}

	const returnListener = entry.returnTransitionListener;
	if (returnListener) {
		const returnTransition = fragment.getReturnTransition();
		if (returnTransition) {
			if (removeListener) {
				returnTransition.removeListener(returnListener.listener);
			}

			fragment.setReturnTransition(null);
			if (Trace.isEnabled()) {
				Trace.write(`Cleared Return ${returnTransition.getClass().getSimpleName()} transition for ${fragment}`, Trace.categories.Transition);
			}
		}

		if (removeListener) {
			entry.returnTransitionListener = null;
		}
	}
}

function allowTransitionOverlap(fragment: androidx.fragment.app.Fragment): void {
	if (fragment) {
		fragment.setAllowEnterTransitionOverlap(true);
		fragment.setAllowReturnTransitionOverlap(true);
	}
}

function setEnterTransition(navigationTransition: NavigationTransition, entry: ExpandedEntry, transition: androidx.transition.Transition): void {
	setUpNativeTransition(navigationTransition, transition);
	const listener = addNativeTransitionListener(entry, transition);

	// attach listener to JS object so that it will be alive as long as entry.
	entry.enterTransitionListener = listener;
	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	fragment.setEnterTransition(transition);
}

function setExitTransition(navigationTransition: NavigationTransition, entry: ExpandedEntry, transition: androidx.transition.Transition): void {
	setUpNativeTransition(navigationTransition, transition);
	const listener = addNativeTransitionListener(entry, transition);

	// attach listener to JS object so that it will be alive as long as entry.
	entry.exitTransitionListener = listener;
	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	fragment.setExitTransition(transition);
}

function setReenterTransition(navigationTransition: NavigationTransition, entry: ExpandedEntry, transition: androidx.transition.Transition): void {
	setUpNativeTransition(navigationTransition, transition);
	const listener = addNativeTransitionListener(entry, transition);

	// attach listener to JS object so that it will be alive as long as entry.
	entry.reenterTransitionListener = listener;
	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	fragment.setReenterTransition(transition);
}

function setReturnTransition(navigationTransition: NavigationTransition, entry: ExpandedEntry, transition: androidx.transition.Transition): void {
	setUpNativeTransition(navigationTransition, transition);
	const listener = addNativeTransitionListener(entry, transition);

	// attach listener to JS object so that it will be alive as long as entry.
	entry.returnTransitionListener = listener;
	const fragment: androidx.fragment.app.Fragment = entry.fragment;
	fragment.setReturnTransition(transition);
}

function setupNewFragmentSlideTransition(navTransition: NavigationTransition, entry: ExpandedEntry, direction: string): void {
	setupCurrentFragmentSlideTransition(navTransition, entry, direction);

	switch (direction) {
		case 'left':
			setEnterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.RIGHT));
			setReturnTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.RIGHT));
			break;

		case 'right':
			setEnterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.LEFT));
			setReturnTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.LEFT));
			break;

		case 'top':
			setEnterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.BOTTOM));
			setReturnTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.BOTTOM));
			break;

		case 'bottom':
			setEnterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.TOP));
			setReturnTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.TOP));
			break;
	}
}

function setupCurrentFragmentSlideTransition(navTransition: NavigationTransition, entry: ExpandedEntry, direction: string): void {
	switch (direction) {
		case 'left':
			setExitTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.LEFT));
			setReenterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.LEFT));
			break;

		case 'right':
			setExitTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.RIGHT));
			setReenterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.RIGHT));
			break;

		case 'top':
			setExitTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.TOP));
			setReenterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.TOP));
			break;

		case 'bottom':
			setExitTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.BOTTOM));
			setReenterTransition(navTransition, entry, new androidx.transition.Slide(android.view.Gravity.BOTTOM));
			break;
	}
}

function setupCurrentFragmentCustomTransition(navTransition: NavigationTransition, entry: ExpandedEntry, transition: Transition): void {
	const exitAnimator = transition.createAndroidAnimator(Transition.AndroidTransitionType.exit);
	const exitTransition = new org.nativescript.widgets.CustomTransition(exitAnimator, transition.constructor.name + Transition.AndroidTransitionType.exit.toString());

	setExitTransition(navTransition, entry, exitTransition);

	const reenterAnimator = transition.createAndroidAnimator(Transition.AndroidTransitionType.popEnter);
	const reenterTransition = new org.nativescript.widgets.CustomTransition(reenterAnimator, transition.constructor.name + Transition.AndroidTransitionType.popEnter.toString());

	setReenterTransition(navTransition, entry, reenterTransition);
}

function setupNewFragmentCustomTransition(navTransition: NavigationTransition, entry: ExpandedEntry, transition: Transition): void {
	setupCurrentFragmentCustomTransition(navTransition, entry, transition);

	const enterAnimator = transition.createAndroidAnimator(Transition.AndroidTransitionType.enter);
	const enterTransition = new org.nativescript.widgets.CustomTransition(enterAnimator, transition.constructor.name + Transition.AndroidTransitionType.enter.toString());
	setEnterTransition(navTransition, entry, enterTransition);

	const returnAnimator = transition.createAndroidAnimator(Transition.AndroidTransitionType.popExit);
	const returnTransition = new org.nativescript.widgets.CustomTransition(returnAnimator, transition.constructor.name + Transition.AndroidTransitionType.popExit.toString());
	setReturnTransition(navTransition, entry, returnTransition);
}

function setupNewFragmentFadeTransition(navTransition: NavigationTransition, entry: ExpandedEntry): void {
	setupCurrentFragmentFadeTransition(navTransition, entry);

	const fadeInEnter = new androidx.transition.Fade(androidx.transition.Fade.IN);
	setEnterTransition(navTransition, entry, fadeInEnter);

	const fadeOutReturn = new androidx.transition.Fade(androidx.transition.Fade.OUT);
	setReturnTransition(navTransition, entry, fadeOutReturn);
}

function setupCurrentFragmentFadeTransition(navTransition: NavigationTransition, entry: ExpandedEntry): void {
	const fadeOutExit = new androidx.transition.Fade(androidx.transition.Fade.OUT);
	setExitTransition(navTransition, entry, fadeOutExit);

	// NOTE: There is a bug in Fade transition so we need to set all 4
	// otherwise back navigation will complete immediately (won't run the reverse transition).
	const fadeInReenter = new androidx.transition.Fade(androidx.transition.Fade.IN);
	setReenterTransition(navTransition, entry, fadeInReenter);
}

function setupCurrentFragmentExplodeTransition(navTransition: NavigationTransition, entry: ExpandedEntry): void {
	setExitTransition(navTransition, entry, new androidx.transition.Explode());
	setReenterTransition(navTransition, entry, new androidx.transition.Explode());
}

function setupNewFragmentExplodeTransition(navTransition: NavigationTransition, entry: ExpandedEntry): void {
	setupCurrentFragmentExplodeTransition(navTransition, entry);

	setEnterTransition(navTransition, entry, new androidx.transition.Explode());
	setReturnTransition(navTransition, entry, new androidx.transition.Explode());
}

function setUpNativeTransition(navigationTransition: NavigationTransition, nativeTransition: androidx.transition.Transition) {
	if (navigationTransition.duration) {
		nativeTransition.setDuration(navigationTransition.duration);
	}

	const interpolator = navigationTransition.curve ? _resolveAnimationCurve(navigationTransition.curve) : defaultInterpolator();
	nativeTransition.setInterpolator(interpolator);
}

export function addNativeTransitionListener(entry: ExpandedEntry, nativeTransition: androidx.transition.Transition): AttachedTransitionListener {
	const listener = getTransitionListener(entry);
	nativeTransition.addListener(listener);

	return { listener, transition: nativeTransition };
}

function transitionOrAnimationCompleted(entry: ExpandedEntry, backEntry: BackstackEntry): void {
	const frameId = entry.frameId;
	const entries = waitingQueue.get(frameId);
	// https://github.com/NativeScript/NativeScript/issues/5759
	// https://github.com/NativeScript/NativeScript/issues/5780
	// transitionOrAnimationCompleted fires again (probably bug in android)
	// NOTE: we cannot reproduce this issue so this is a blind fix
	if (!entries) {
		return;
	}

	entries.delete(entry);
	if (entries.size === 0) {
		// We have 0 or 1 entry per frameId in completedEntries
		// So there is no need to make it to Set like waitingQueue
		const previousCompletedEntry = completedEntries.get(frameId);
		completedEntries.delete(frameId);
		waitingQueue.delete(frameId);

		if (!entry.resolvedPage) {
			if (Trace.isEnabled()) {
				Trace.write(`Transition completed - Entry ${entry} with unexpected null value for the resolvedPage property.`, Trace.categories.Transition, Trace.messageType.error);
			}
			return;
		}
		const frame = entry.resolvedPage.frame;
		const navigationContext = frame._executingContext || {
			navigationType: NavigationType.back,
		};
		const current = frame.isCurrent(entry) && previousCompletedEntry ? previousCompletedEntry : entry;

		// Will be null if Frame is shown modally...
		// transitionOrAnimationCompleted fires again (probably bug in android).
		if (current) {
			setTimeout(() => frame.setCurrent(backEntry || current, navigationContext.navigationType));
		}
	} else {
		completedEntries.set(frameId, entry);
	}
}

function toShortString(nativeTransition: androidx.transition.Transition): string {
	return `${nativeTransition.getClass().getSimpleName()}@${nativeTransition.hashCode().toString(16)}`;
}

function printTransitions(entry: ExpandedEntry) {
	if (entry && Trace.isEnabled()) {
		let result = `${entry.fragmentTag} Transitions:`;
		if (entry.transitionName) {
			result += `transitionName=${entry.transitionName}, `;
		}

		const fragment = entry.fragment;
		result += `${fragment.getEnterTransition() ? ' enter=' + toShortString(fragment.getEnterTransition()) : ''}`;
		result += `${fragment.getExitTransition() ? ' exit=' + toShortString(fragment.getExitTransition()) : ''}`;
		result += `${fragment.getReenterTransition() ? ' popEnter=' + toShortString(fragment.getReenterTransition()) : ''}`;
		result += `${fragment.getReturnTransition() ? ' popExit=' + toShortString(fragment.getReturnTransition()) : ''}`;

		Trace.write(result, Trace.categories.Transition);
	}
}

function javaObjectArray(...params: java.lang.Object[]) {
	const nativeArray = Array.create(java.lang.Object, params.length);
	params.forEach((value, i) => (nativeArray[i] = value));

	return nativeArray;
}

function createDummyZeroDurationAnimator(duration: number): android.animation.AnimatorSet {
	const animatorSet = new android.animation.AnimatorSet();
	const objectAnimators = Array.create(android.animation.Animator, 1);

	const values = Array.create('float', 2);
	values[0] = 0.0;
	values[1] = 1.0;

	const animator = <android.animation.Animator>android.animation.ObjectAnimator.ofFloat(null, 'alpha', values);
	animator.setDuration(duration);
	objectAnimators[0] = animator;
	animatorSet.playTogether(objectAnimators);

	return animatorSet;
}

class NoTransition extends Transition {
	public createAndroidAnimator(transitionType: string): android.animation.AnimatorSet {
		return createDummyZeroDurationAnimator(this.getDuration());
	}
}

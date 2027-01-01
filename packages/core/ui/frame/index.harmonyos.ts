import { syncSystemBars } from '../styling/system-bars.harmonyos';
import type { BackstackEntry, NavigationTransition } from '.';
import { FrameBase, NavigationType } from './frame-common';
import { profile } from '../../profiling';
import type { Page } from '../page';
import type { View } from '../core/view';
import { SharedTransition } from '../transition/shared-transition';
import { SharedTransitionHelper } from '../transition/shared-transition-helper';
import type { SharedTransitionContext } from '../transition/shared-transition-helper.harmonyos';
import { layout } from '../../utils';
import { animateTo, curveOptions, setTranslation, setValues, type AnimateOptions } from '../../utils/arkui.harmonyos';
import { setNavigateBack, windowHostOf } from '../../application/window-helper.harmonyos';

export * from './frame-common';

const DURATION = 300;

type Placement = { x: number; y: number; opacity: number };

const inPlace: Placement = { x: 0, y: 0, opacity: 1 };

// where a page comes from, in its own sizes
const origins: Record<string, Placement> = {
	fade: { x: 0, y: 0, opacity: 0 },
	slide: { x: 1, y: 0, opacity: 1 },
	slideLeft: { x: 1, y: 0, opacity: 1 },
	slideRight: { x: -1, y: 0, opacity: 1 },
	slideTop: { x: 0, y: 1, opacity: 1 },
	slideBottom: { x: 0, y: -1, opacity: 1 },
};

function placePage(page: View, { x, y, opacity }: Placement): void {
	const widget = page._widget;
	if (!widget) {
		return;
	}
	if (x || y) {
		setTranslation(widget, x * page.getMeasuredWidth(), y * page.getMeasuredHeight());
	} else {
		page._syncTranslation();
	}
	ns_widget_set_float(widget, ArkUI_NodeAttributeType.OPACITY, opacity * (page.opacity ?? 1));
}

function turn(page: View, degrees: number): void {
	setValues(page._widget, ArkUI_NodeAttributeType.ROTATE, [0, 1, 0, degrees, layout.toDeviceIndependentPixels(page.perspective || 0)]);
}

/** The old page turns until it's edge-on, then the new one from there. */
function flip(node: any, incoming: View, outgoing: View, degrees: number, options: AnimateOptions, done: () => void): void {
	const duration = options.duration / 2;
	turn(incoming, degrees);
	// ArkUI doesn't animate from an unset value
	turn(outgoing, 0);
	animateTo(node, { duration, curve: ArkUI_AnimationCurve.EASE_IN }, () => turn(outgoing, -degrees));
	animateTo(
		node,
		{ duration, delay: duration, curve: ArkUI_AnimationCurve.EASE_OUT },
		() => turn(incoming, 0),
		() => {
			[incoming, outgoing].forEach((page) => page._widget && (page as any)._syncRotation());
			done();
		},
	);
}

/** The first views down the page that have siblings. */
function piecesOf(page: View): View[] {
	let views = [page];
	while (views.length === 1) {
		const children: View[] = [];
		views[0].eachChildView((child) => {
			if (child._widget && child.getMeasuredWidth() && child.getMeasuredHeight()) {
				children.push(child);
			}
			return true;
		});
		if (!children.length) {
			break;
		}
		views = children;
	}
	return views;
}

/** Moves the pieces away from the page's center, past its edges. */
function scatter(page: View, pieces: View[], away: boolean): void {
	const width = page.getMeasuredWidth(),
		height = page.getMeasuredHeight();
	for (const piece of pieces) {
		if (!piece._widget) {
			continue;
		}
		if (!away) {
			piece._syncTranslation();
			continue;
		}
		let dx = (piece.getMeasuredWidth() - width) / 2,
			dy = (piece.getMeasuredHeight() - height) / 2;
		for (let view = piece; view !== page; view = view.parent as View) {
			dx += ns_widget_left(view._widget);
			dy += ns_widget_top(view._widget);
		}
		const distance = Math.hypot(dx, dy) || 1;
		setTranslation(piece._widget, (dx / distance) * width, (dy / distance || (dx ? 0 : 1)) * height);
	}
}

export class Frame extends FrameBase {
	/** The back stack's size after the running navigation. */
	private _depth: number | null = null;

	public get navigationBarHeight(): number {
		const bar = this.currentPage?.hasActionBar ? this.currentPage.actionBar : null;
		return bar ? layout.toDeviceIndependentPixels(bar.getMeasuredHeight()) : 0;
	}

	_showsBack(): boolean {
		return (this._depth ?? this.backStack.length) > 0;
	}

	@profile
	public _navigateCore(entry: BackstackEntry) {
		super._navigateCore(entry);
		const type = this._executingContext?.navigationType ?? NavigationType.forward;
		const depth = this.backStack.length;
		this._depth = entry.entry.clearHistory ? 0 : type !== NavigationType.replace && this._currentEntry && FrameBase._isEntryBackstackVisible(this._currentEntry) ? depth + 1 : depth;
		this._show(entry, type, entry);
	}

	public _goBackCore(entry: BackstackEntry) {
		super._goBackCore(entry);
		this._depth = Math.max(0, this.backStack.indexOf(entry));
		this._show(entry, NavigationType.back, this._currentEntry);
	}

	private _show(entry: BackstackEntry, type: NavigationType, animated: BackstackEntry): void {
		const page = entry.resolvedPage as Page;
		const previous = this.currentPage;
		const isBack = type === NavigationType.back;
		this._resolvedPage = page;
		if (!page.frame) {
			this._addView(page);
		}
		const incoming = page as unknown as View;
		const outgoing = previous as unknown as View;
		if (incoming._widget) {
			ns_widget_insert(this._widget, incoming._widget, isBack ? 0 : -1);
		}
		if (this.isLoaded && !page.isLoaded) {
			page.callLoaded();
		}
		this._updateActionBar(page);

		const finish = () => {
			if (previous && previous !== page && outgoing._widget && this._widget) {
				ns_widget_remove(this._widget, outgoing._widget);
				placePage(outgoing, inPlace);
			}
			if (previous && previous !== page && previous.isLoaded) {
				previous.callUnloaded();
			}
			this._depth = null;
			this.setCurrent(entry, type);
		};
		const transition = this._getNavigationTransition(animated?.entry);
		if (!previous || previous === page || !this._widget || !this._getIsAnimatedNavigation(animated?.entry)) {
			finish();
			return;
		}
		this._animationInProgress = true;
		// lay the new page out before it moves
		windowHostOf(incoming as any)?.flush();
		this._animate(incoming, outgoing, isBack, transition, () => {
			this._animationInProgress = false;
			finish();
		});
	}

	private _animate(incoming: View, outgoing: View, isBack: boolean, transition: NavigationTransition, done: () => void): void {
		const instance = transition?.instance;
		const state = instance && SharedTransition.getState(instance.id);
		const moving = isBack ? outgoing : incoming;
		if (state) {
			const presenting = isBack ? incoming : ((state.page as View) ?? outgoing);
			SharedTransitionHelper.animate(state, { host: windowHostOf(this as any), presented: moving as any, presenting: presenting as any, dismiss: isBack, done } as SharedTransitionContext as any, 'page');
			return;
		}
		const duration = transition?.duration ?? instance?.getDuration() ?? DURATION;
		const options = { duration, ...curveOptions(transition?.curve ?? instance?.getCurve() ?? 'easeInOut') };
		const name = transition?.name ?? instance?.name;
		if (name?.startsWith('flip')) {
			flip(this.nativeViewProtected, incoming, outgoing, (name === 'flipLeft') !== isBack ? -90 : 90, options, done);
			return;
		}
		const origin = origins[name] ?? (name || instance ? origins.fade : origins.slide);
		const pieces = name === 'explode' ? piecesOf(moving) : [];
		const place = (away: boolean) => {
			placePage(moving, away ? origin : inPlace);
			scatter(moving, pieces, away);
		};
		place(!isBack);
		animateTo(
			this.nativeViewProtected,
			options,
			() => place(isBack),
			() => {
				scatter(moving, pieces, false);
				done();
			},
		);
	}

	public setCurrent(entry: BackstackEntry, navigationType: NavigationType): void {
		if (entry?.resolvedPage && this._currentEntry !== entry) {
			this._updateBackstack(entry, navigationType);
			super.setCurrent(entry, navigationType);
			syncSystemBars();
			this._processNavigationQueue(entry.resolvedPage);
		} else {
			this._executingContext = null;
			this._processNextNavigationEntry();
		}
	}

	public _updateActionBar(page?: Page, disableNavBarAnimation?: boolean): void {
		super._updateActionBar(page, disableNavBarAnimation);
		page = page ?? this.currentPage;
		if (page?.hasActionBar) {
			(page as any)._syncActionBar();
			page.actionBar.update();
		}
	}

	public _getNavBarVisible(page: Page): boolean {
		switch (this.actionBarVisibility) {
			case 'always':
				return true;
			case 'never':
				return false;
			default:
				if (page && page.actionBarHidden !== undefined) {
					return !page.actionBarHidden;
				}
				return this._showsBack() || !!(page?.hasActionBar && !page.actionBar._isEmpty());
		}
	}
}

setNavigateBack((root) => {
	const frame = FrameBase.topmost();
	let ancestor = frame as unknown as View;
	while (ancestor && (ancestor as unknown) !== root) {
		ancestor = ancestor.parent as View;
	}
	return !!ancestor && FrameBase.goBack(frame);
});

export function setActivityCallbacks(_callbacks: any): void {}
export function setWindowContent(_view: any): void {}

import * as inspectorCommands from './InspectorBackendCommands';
import { emit } from '../inspector';
import type { InspectorClient } from '../inspector';
import type { ViewBase } from '../ui/core/view-base';
import { getHighlightBands, getViewAtLocation, getViewBoxes, getViewForNodeParams, HighlightBand, HighlightConfig, RGBA, ringBands } from './devtools-layout';
import { viewForObject } from './devtools-references';
import { hideHighlight, showHighlight, startInspectTouches, stopInspectTouches } from './devtools-screen';

const DEFAULT_HIGHLIGHT_CONFIG: HighlightConfig = {
	contentColor: { r: 111, g: 168, b: 220, a: 0.66 },
	paddingColor: { r: 147, g: 196, b: 125, a: 0.55 },
	borderColor: { r: 255, g: 229, b: 153, a: 0.66 },
	marginColor: { r: 246, g: 178, b: 107, a: 0.66 },
};

let highlightedView: WeakRef<ViewBase>;

function onHighlightedViewUnloaded() {
	clearHighlight();
}

function clearHighlight() {
	const view = highlightedView?.deref();
	view?.off('unloaded', onHighlightedViewUnloaded);
	highlightedView = undefined;
	hideHighlight();
}

function highlightView(view: ViewBase, config: HighlightConfig | undefined): boolean {
	const boxes = getViewBoxes(view);
	if (!boxes) {
		clearHighlight();

		return false;
	}
	if (highlightedView?.deref() !== view) {
		clearHighlight();
		highlightedView = new WeakRef(view);
		view.on('unloaded', onHighlightedViewUnloaded);
	}
	showHighlight(getHighlightBands(boxes, config ?? DEFAULT_HIGHLIGHT_CONFIG));

	return true;
}

function highlightRect(x: number, y: number, width: number, height: number, color: RGBA | undefined, outlineColor: RGBA | undefined) {
	clearHighlight();
	const bands: HighlightBand[] = [];
	if (color) {
		bands.push({ x, y, width, height, color });
	}
	if (outlineColor) {
		ringBands({ x, y, width, height }, { x: x + 1, y: y + 1, width: width - 2, height: height - 2 }, outlineColor, bands);
	}
	showHighlight(bands);
}

let inspecting = false;
let inspectConfig: HighlightConfig;
let inspectHoveredNodeId: number;

function stopInspecting() {
	if (!inspecting) {
		return;
	}
	inspecting = false;
	inspectHoveredNodeId = undefined;
	stopInspectTouches();
	clearHighlight();
}

function viewAt(x: number, y: number): ViewBase | undefined {
	const view = getViewAtLocation(x, y);
	view?.ensureDomNode();

	return view;
}

function startInspecting(config: HighlightConfig | undefined) {
	inspectConfig = config;
	if (inspecting) {
		return;
	}
	inspecting = true;
	startInspectTouches({
		onMove(x, y) {
			const view = viewAt(x, y);
			if (!view || !highlightView(view, inspectConfig)) {
				clearHighlight();

				return;
			}
			if (view._domId !== inspectHoveredNodeId) {
				inspectHoveredNodeId = view._domId;
				emit('Overlay.nodeHighlightRequested', { nodeId: view._domId });
			}
		},
		onTap(x, y) {
			const view = viewAt(x, y);
			// The frontend exits inspect mode locally without sending mode none.
			stopInspecting();
			if (view) {
				emit('Overlay.inspectNodeRequested', { backendNodeId: view._domId });
			} else {
				emit('Overlay.inspectModeCanceled', {});
			}
		},
		onCancel() {
			clearHighlight();
		},
	});
}

function resetOverlay() {
	stopInspecting();
	clearHighlight();
}

interface HighlightNodeParams {
	highlightConfig?: HighlightConfig;
	nodeId?: number;
	backendNodeId?: number;
	objectId?: string;
}

interface HighlightRectParams {
	x: number;
	y: number;
	width: number;
	height: number;
	color?: RGBA;
	outlineColor?: RGBA;
}

interface SetInspectModeParams {
	mode: 'searchForNode' | 'searchForUAShadowDOM' | 'captureAreaScreenshot' | 'none';
	highlightConfig?: HighlightConfig;
}

@inspectorCommands.DomainDispatcher('Overlay')
export class OverlayDomainDebugger {
	enable(): void {
		resetOverlay();
	}

	disable(): void {
		resetOverlay();
	}

	highlightNode(params: HighlightNodeParams, client: InspectorClient): void {
		const view = params.objectId ? viewForObject(client, params.objectId) : getViewForNodeParams(params);
		if (view) {
			highlightView(view, params.highlightConfig);
		} else {
			clearHighlight();
		}
	}

	highlightRect(params: HighlightRectParams): void {
		highlightRect(params.x, params.y, params.width, params.height, params.color, params.outlineColor);
	}

	hideHighlight(): void {
		clearHighlight();
	}

	setInspectMode(params: SetInspectModeParams): void {
		if (params.mode === 'searchForNode' || params.mode === 'searchForUAShadowDOM') {
			startInspecting(params.highlightConfig);
		} else {
			stopInspecting();
		}
	}

	setPausedInDebuggerMessage(): void {}
	setShowViewportSizeOnResize(): void {}
	setShowGridOverlays(): void {}
	setShowFlexOverlays(): void {}
	setShowScrollSnapOverlays(): void {}
	setShowContainerQueryOverlays(): void {}
	setShowIsolatedElements(): void {}
	setShowPaintRects(): void {}
	setShowLayoutShiftRegions(): void {}
	setShowAdHighlights(): void {}
	setShowDebugBorders(): void {}
	setShowFPSCounter(): void {}
	setShowScrollBottleneckRects(): void {}
}

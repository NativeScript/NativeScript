import type { View } from '../core/view';
import { Background } from './background-common';
import { ClipPathFunction } from './clip-path-function';
import { LinearGradient } from './linear-gradient';
import { Length } from './length-shared';
import { layout } from '../../utils';
import { Int, setValues, type Widget } from '../../utils/arkui.harmonyos';
import { imageUrl } from '../../utils/image-url.harmonyos';

export * from './background-common';

const enum Applied {
	COLOR = 1,
	BORDER = 1 << 1,
	RADIUS = 1 << 2,
	SHADOW = 1 << 3,
	GRADIENT = 1 << 4,
	IMAGE = 1 << 5,
	IMAGE_SIZE = 1 << 6,
	IMAGE_POSITION = 1 << 7,
	CLIP = 1 << 8,
}

const colorOf = (color: any) => (color ? color.harmonyos : 0);

function toPx(value: string, size: number): number {
	value = value?.trim() ?? '';
	return value.endsWith('%') ? (parseFloat(value) / 100) * size : Length.toDevicePixels(Length.parse(value), 0);
}

function polygon(points: number[][]): string {
	return points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + ' Z';
}

function ellipse(x: number, y: number, rx: number, ry: number): string {
	return `M${x - rx} ${y} A${rx} ${ry} 0 1 0 ${x + rx} ${y} A${rx} ${ry} 0 1 0 ${x - rx} ${y} Z`;
}

function rect(left: number, top: number, right: number, bottom: number): string {
	return polygon([
		[left, top],
		[right, top],
		[right, bottom],
		[left, bottom],
	]);
}

function clipPathCommands(clipPath: string | ClipPathFunction, width: number, height: number): string | null {
	if (!(clipPath instanceof ClipPathFunction)) {
		return null;
	}
	const args = clipPath.rule.trim().split(/\s+/);
	switch (clipPath.shape) {
		case 'rect':
			return rect(toPx(args[3], width), toPx(args[0], height), toPx(args[1], width), toPx(args[2], height));
		case 'inset': {
			const [top, right = top, bottom = top, left = right] = args;
			return rect(toPx(left, width), toPx(top, height), width - toPx(right, width), height - toPx(bottom, height));
		}
		case 'circle': {
			const radius = toPx(args[0], Math.min(width, height) / 2);
			return ellipse(toPx(args[3] ?? '50%', width), toPx(args[2] ?? '50%', height), radius, radius);
		}
		case 'ellipse':
			return ellipse(toPx(args[3] ?? '50%', width), toPx(args[4] ?? '50%', height), toPx(args[0], width), toPx(args[1], height));
		case 'polygon':
			return polygon(
				clipPath.rule.split(',').map((point) => {
					const [x, y] = point.trim().split(/\s+/);
					return [toPx(x, width), toPx(y, height)];
				}),
			);
		default:
			return null;
	}
}

function setGradient(widget: Widget, gradient: LinearGradient): void {
	const { colorStops } = gradient;
	const last = Math.max(1, colorStops.length - 1);
	const colors = new Uint32Array(colorStops.map((stop) => colorOf(stop.color)));
	const stops = new Float32Array(colorStops.map((stop, i) => (stop.offset ? stop.offset.value : i / last)));
	const stop = new ArkUI_ColorStop({ colors: interop.handleof(colors) as any, stops: interop.handleof(stops) as any, size: colors.length });
	const degrees = ((gradient.angle ?? Math.PI) * 180) / Math.PI;
	setValues(widget, ArkUI_NodeAttributeType.LINEAR_GRADIENT, [degrees, new Int(ArkUI_LinearGradientDirection.CUSTOM), new Int(0)], null, stop);
}

const repeats = {
	repeat: ArkUI_ImageRepeat.XY,
	'repeat-x': ArkUI_ImageRepeat.X,
	'repeat-y': ArkUI_ImageRepeat.Y,
	'no-repeat': ArkUI_ImageRepeat.NONE,
};

function setImageSize(widget: Widget, size: string, width: number, height: number): void {
	const [w, h = 'auto'] = size.trim().split(/\s+/);
	if (w === 'cover' || w === 'contain') {
		ns_widget_set_int(widget, ArkUI_NodeAttributeType.BACKGROUND_IMAGE_SIZE_WITH_STYLE, w === 'cover' ? ArkUI_ImageSize.COVER : ArkUI_ImageSize.CONTAIN);
	} else if (w !== 'auto' || h !== 'auto') {
		ns_widget_set_floats2(widget, ArkUI_NodeAttributeType.BACKGROUND_IMAGE_SIZE, w === 'auto' ? 0 : toPx(w, width), h === 'auto' ? 0 : toPx(h, height));
	}
}

const sides: Record<string, string> = { left: '0%', top: '0%', center: '50%', right: '100%', bottom: '100%' };

function setImagePosition(widget: Widget, position: string, width: number, height: number): void {
	let [x, y = 'center'] = position.trim().toLowerCase().split(/\s+/);
	if (x === 'top' || x === 'bottom' || y === 'left' || y === 'right') {
		[x, y] = [y, x];
	}
	ns_widget_set_floats2(widget, ArkUI_NodeAttributeType.BACKGROUND_IMAGE_POSITION, toPx(sides[x] ?? x, width), toPx(sides[y] ?? y, height));
}

export namespace harmonyos {
	export function dependsOnSize(background: Background): boolean {
		return !!background?.clipPath || (typeof background?.image === 'string' && /%|center|right|bottom/.test(`${background.size} ${background.position}`));
	}

	/** Resets what `applied` had set. */
	export function apply(view: View, widget: Widget, background: Background | null, applied: number): number {
		let next = 0;
		const reset = (flag: Applied, attribute: ArkUI_NodeAttributeType) => {
			if (applied & flag && !(next & flag)) {
				ns_widget_reset(widget, attribute);
			}
		};
		if (background) {
			if (background.color) {
				next |= Applied.COLOR;
				ns_widget_set_color(widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, background.color.harmonyos);
			}

			const { borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth } = background;
			if (borderTopWidth || borderRightWidth || borderBottomWidth || borderLeftWidth) {
				next |= Applied.BORDER;
				ns_widget_set_border_widths(widget, borderTopWidth, borderRightWidth, borderBottomWidth, borderLeftWidth);
				ns_widget_set_colors(widget, ArkUI_NodeAttributeType.BORDER_COLOR, colorOf(background.borderTopColor), colorOf(background.borderRightColor), colorOf(background.borderBottomColor), colorOf(background.borderLeftColor));
			}

			const { borderTopLeftRadius, borderTopRightRadius, borderBottomLeftRadius, borderBottomRightRadius } = background;
			if (borderTopLeftRadius || borderTopRightRadius || borderBottomLeftRadius || borderBottomRightRadius) {
				next |= Applied.RADIUS;
				ns_widget_set_floats(widget, ArkUI_NodeAttributeType.BORDER_RADIUS, borderTopLeftRadius, borderTopRightRadius, borderBottomLeftRadius, borderBottomRightRadius);
			}

			// ArkUI draws a single outer shadow
			const shadow = background.boxShadows?.find((shadow) => !shadow.inset);
			if (shadow) {
				next |= Applied.SHADOW;
				// in vp, and nothing is drawn without a blur
				const vp = (length: any) => layout.toDeviceIndependentPixels(Length.toDevicePixels(length, 0));
				setValues(widget, ArkUI_NodeAttributeType.CUSTOM_SHADOW, [vp(shadow.blurRadius) || 0.01, new Int(0), vp(shadow.offsetX), vp(shadow.offsetY), new Int(ArkUI_ShadowType.COLOR), new Int(shadow.color ? colorOf(shadow.color) : 0xff000000), new Int(0)]);
			}

			const { image } = background;
			const { left, top, right, bottom } = view._getCurrentLayoutBounds();
			const width = right - left;
			const height = bottom - top;
			if (image instanceof LinearGradient) {
				next |= Applied.GRADIENT;
				setGradient(widget, image);
			} else if (image && image !== 'none') {
				next |= Applied.IMAGE;
				setValues(widget, ArkUI_NodeAttributeType.BACKGROUND_IMAGE, [new Int(repeats[background.repeat] ?? ArkUI_ImageRepeat.XY)], imageUrl(image.replace(/^url\(\s*['"]?|['"]?\s*\)$/g, '')));
				if (background.size) {
					next |= Applied.IMAGE_SIZE;
					setImageSize(widget, background.size, width, height);
				}
				if (background.position) {
					next |= Applied.IMAGE_POSITION;
					setImagePosition(widget, background.position, width, height);
				}
			}

			const clip = background.clipPath && width && height ? clipPathCommands(background.clipPath, width, height) : null;
			if (clip) {
				next |= Applied.CLIP;
				setValues(widget, ArkUI_NodeAttributeType.CLIP_SHAPE, [new Int(ArkUI_ClipType.PATH), width, height], clip);
			}
		}

		if (applied & Applied.BORDER && !(next & Applied.BORDER)) {
			ns_widget_set_border_widths(widget, 0, 0, 0, 0);
		}
		reset(Applied.COLOR, ArkUI_NodeAttributeType.BACKGROUND_COLOR);
		reset(Applied.RADIUS, ArkUI_NodeAttributeType.BORDER_RADIUS);
		reset(Applied.SHADOW, ArkUI_NodeAttributeType.CUSTOM_SHADOW);
		reset(Applied.GRADIENT, ArkUI_NodeAttributeType.LINEAR_GRADIENT);
		reset(Applied.IMAGE, ArkUI_NodeAttributeType.BACKGROUND_IMAGE);
		reset(Applied.IMAGE_SIZE, ArkUI_NodeAttributeType.BACKGROUND_IMAGE_SIZE);
		reset(Applied.IMAGE_POSITION, ArkUI_NodeAttributeType.BACKGROUND_IMAGE_POSITION);
		reset(Applied.CLIP, ArkUI_NodeAttributeType.CLIP_SHAPE);
		return next;
	}
}

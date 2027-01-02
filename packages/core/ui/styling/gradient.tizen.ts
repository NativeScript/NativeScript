import type { LinearGradient } from './linear-gradient';
import { argb } from '../../utils/nui.tizen';

/** The gradient's line in the view, from -0.5 to 0.5 on each axis, then the offset and color of each stop. */
export function gradientLine(gradient: LinearGradient): number[] {
	const stops = gradient.colorStops;
	// CSS angles: 0 is up, clockwise
	const x = Math.sin(gradient.angle);
	const y = -Math.cos(gradient.angle);
	const reach = (Math.abs(x) + Math.abs(y)) / 2;
	const offsets = stops.map((stop, i) => stop.offset?.value ?? i / Math.max(1, stops.length - 1));
	return [-x * reach, -y * reach, x * reach, y * reach, ...stops.flatMap((stop, i) => [offsets[i], argb(stop.color)])];
}

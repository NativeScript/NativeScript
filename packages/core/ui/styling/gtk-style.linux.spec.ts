import { describe, expect, it, vi } from 'vitest';

vi.mock('../../utils/gtk.linux', () => ({}));
vi.hoisted(() => vi.stubGlobal('GTK_STYLE_PROVIDER_PRIORITY_USER', 800));

import { gradientCss } from './gtk-style.linux';
import { LinearGradient } from './linear-gradient';

const color = (linux: string) => ({ linux }) as any;

describe('gradientCss', () => {
	it('keeps the angle and the stops', () => {
		const gradient = LinearGradient.parse({
			angle: Math.PI / 2,
			colors: [{ color: color('red'), offset: { unit: '%', value: 0 } }, { color: color('lime'), offset: { unit: '%', value: 0.45 } }, { color: color('blue') }],
		} as any);

		expect(gradientCss(gradient)).toBe(`linear-gradient(${Math.PI / 2}rad, red 0%, lime 45%, blue)`);
	});

	it('goes down without an angle', () => {
		const gradient = LinearGradient.parse({ colors: [{ color: color('red') }, { color: color('blue') }] } as any);

		expect(gradientCss(gradient)).toBe(`linear-gradient(${Math.PI}rad, red, blue)`);
	});
});

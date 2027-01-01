// Prints random but repeatable trees for layout-test: node trees.mjs [count]
const KINDS = { stack: 1, grid: 2, flex: 3, wrap: 4, dock: 5, absolute: 6 };
const [WIDTH, HEIGHT, MAX_WIDTH, MAX_HEIGHT, MARGIN] = [0, 1, 2, 3, 4];
const [PIXELS, PERCENT] = [1, 2];

let seed = 1;
const random = () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const int = (from, to) => from + Math.floor(random() * (to - from + 1));
const pick = (values) => values[int(0, values.length - 1)];
const maybe = (chance) => random() < chance;

for (let tree = 0; tree < +(process.argv[2] ?? 300); tree++) {
	let ids = 0;
	const add = (parent, depth, parentKind) => {
		const id = ids++;
		const kind = id === 0 || (depth < 3 && maybe(0.3)) ? pick(Object.keys(KINDS)) : 'leaf';
		const param = (key, value) => console.log(`P ${id} ${key} ${value}`);
		const length = (key, value, unit = PIXELS) => console.log(`L ${id} ${key} ${value} ${unit}`);
		console.log(`N ${id} ${parent} ${KINDS[kind] ?? 0} ${int(1, 12)}`);
		if (id > 0) {
			if (maybe(0.2)) maybe(0.3) ? length(WIDTH, int(10, 60) / 100, PERCENT) : length(WIDTH, int(5, 150));
			if (maybe(0.2)) length(HEIGHT, int(5, 90));
			if (maybe(0.1)) length(MAX_WIDTH, int(20, 100));
			if (maybe(0.1)) length(MAX_HEIGHT, int(10, 60));
			if (maybe(0.15)) param(0, int(5, 100));
			if (maybe(0.15)) param(1, int(5, 60));
			for (let side = 0; side < 4; side++) if (maybe(0.25)) length(MARGIN + side, int(1, 12));
			if (maybe(0.3)) param(10, pick([1, 3, 4, 6, 7]));
			if (maybe(0.3)) param(11, pick([2, 3, 5]));
			if (maybe(0.06)) param(12, 1);
			if (parentKind === 'grid') [int(0, 2), int(0, 2), int(1, 2), int(1, 2)].forEach((value, i) => param(14 + i, value));
			if (parentKind === 'dock') param(18, int(0, 3));
			if (parentKind === 'absolute') [int(0, 50), int(0, 50)].forEach((value, i) => param(19 + i, value));
			if (parentKind === 'flex') {
				if (maybe(0.2)) param(21, int(0, 4));
				if (maybe(0.3)) param(22, int(1, 3));
				if (maybe(0.2)) param(23, int(0, 2));
				if (maybe(0.1)) param(24, 1);
				if (maybe(0.2)) param(25, pick([1, 2, 3, 5]));
			}
		}
		if (kind === 'leaf') return;
		if (maybe(0.4)) {
			const padding = int(1, 9);
			for (let side = 0; side < 4; side++) param(2 + side, padding);
		}
		if (kind === 'stack' || kind === 'wrap') param(26, int(0, 1));
		if (kind === 'dock') param(29, int(0, 1));
		if (kind === 'flex') {
			[int(0, 3), int(0, 2), pick([1, 2, 3, 6, 7]), pick([1, 2, 3, 5]), pick([1, 2, 3, 5, 6, 7])].forEach((value, i) => param(30 + i, value));
			if (maybe(0.3)) param(35, int(1, 8));
			if (maybe(0.3)) param(36, int(1, 8));
		}
		if (kind === 'grid') {
			for (const rows of [1, 0]) {
				const tracks = Array.from({ length: int(0, 3) }, () => pick([`${int(1, 3)} 0`, `${int(10, 80)} 1`, `${int(1, 3)} 2`]));
				console.log(`G ${id} ${rows} ${tracks.length} ${tracks.join(' ')}`);
			}
		}
		for (let children = int(1, 5); children; children--) add(id, depth + 1, kind);
	};
	add(-1, 0);
	console.log(`R ${int(100, 400)} ${int(100, 400)}`);
}

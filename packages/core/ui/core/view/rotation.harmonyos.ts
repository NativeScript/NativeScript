/** ArkUI rotates around a single axis. */
export function rotationOf(rotateX: number, rotateY: number, rotateZ: number): { x: number; y: number; z: number; angle: number } {
	if (!rotateX && !rotateY) {
		return { x: 0, y: 0, z: 1, angle: rotateZ };
	}
	const half = Math.PI / 360;
	const [sx, cx, sy, cy, sz, cz] = [rotateX, rotateY, rotateZ].flatMap((degrees) => [Math.sin(degrees * half), Math.cos(degrees * half)]);
	// quaternion of z * y * x
	const w = cx * cy * cz + sx * sy * sz;
	const x = sx * cy * cz - cx * sy * sz;
	const y = cx * sy * cz + sx * cy * sz;
	const z = cx * cy * sz - sx * sy * cz;
	const length = Math.hypot(x, y, z) || 1;
	return { x: x / length, y: y / length, z: z / length, angle: (2 * Math.atan2(length, w)) / (half * 2) };
}

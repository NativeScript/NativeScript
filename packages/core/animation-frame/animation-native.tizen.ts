// the clock FPSCallback reports
export function getTimeInFrameBase(): number {
	return Number(g_get_monotonic_time()) / 1000;
}

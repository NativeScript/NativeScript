import { systemModule } from '../utils/arkts.harmonyos';

export enum connectionType {
	none = 0,
	wifi = 1,
	mobile = 2,
	ethernet = 3,
	bluetooth = 4,
	vpn = 5,
}

// NetBearType
const types: Record<number, connectionType> = {
	0: connectionType.mobile,
	1: connectionType.wifi,
	2: connectionType.bluetooth,
	3: connectionType.ethernet,
	4: connectionType.vpn,
};

const connection = () => systemModule('@ohos.net.connection');

/** Needs ohos.permission.GET_NETWORK_INFO. */
export function getConnectionType(): number {
	const net = connection();
	const handle = net.getDefaultNetSync();
	if (!handle?.netId) {
		return connectionType.none;
	}
	const bearers: number[] = net.getNetCapabilitiesSync(handle)?.bearerTypes ?? [];
	return types[bearers[0]] ?? connectionType.none;
}

let monitor: any = null;

export function startMonitoring(connectionTypeChangedCallback: (newConnectionType: number) => void): void {
	stopMonitoring();
	monitor = connection().createNetConnection();
	let last = getConnectionType();
	const changed = () => {
		const type = getConnectionType();
		if (type !== last) {
			last = type;
			connectionTypeChangedCallback(type);
		}
	};
	monitor.on('netCapabilitiesChange', changed);
	monitor.on('netLost', changed);
	monitor.on('netUnavailable', changed);
	monitor.register(() => {});
}

export function stopMonitoring(): void {
	monitor?.unregister(() => {});
	monitor = null;
}

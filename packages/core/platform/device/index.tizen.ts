import * as ApplicationSettings from '../../application-settings';

const UUID_KEY = '__ns_device_uuid';

function readFile(path: string): string {
	const contents = new interop.Reference(interop.types.pointer, null);
	if (!g_file_get_contents(path, contents as any, null, null)) {
		return '';
	}
	const text = interop.stringFromCString(contents.value);
	g_free(contents.value);
	return text;
}

class DeviceRef {
	private _release: string;
	private _uuid: string;

	get manufacturer(): string {
		return 'Samsung';
	}

	get os(): string {
		return 'Tizen';
	}

	/** Tizen's version, e.g. "9.0". */
	get osVersion(): string {
		this._release ??= readFile('/etc/os-release');
		return /^VERSION_ID="?([\d.]+)/m.exec(this._release)?.[1] ?? 'unknown';
	}

	get model(): string {
		return 'TV';
	}

	get sdkVersion(): string {
		return this.osVersion;
	}

	get deviceType(): 'Phone' | 'Tablet' {
		return 'Tablet';
	}

	get uuid(): string {
		this._uuid ??= ApplicationSettings.getString(UUID_KEY);
		if (!this._uuid) {
			this._uuid = crypto.randomUUID();
			ApplicationSettings.setString(UUID_KEY, this._uuid);
		}
		return this._uuid;
	}

	private get locale(): string[] {
		return new Intl.DateTimeFormat().resolvedOptions().locale.split('-');
	}

	get language(): string {
		return this.locale[0] || 'en';
	}

	get region(): string {
		return this.locale[this.locale.length - 1].toUpperCase();
	}
}

export const Device = new DeviceRef();

export const device = Device;

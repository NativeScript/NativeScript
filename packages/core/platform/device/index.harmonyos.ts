import { systemModule } from '../../utils/arkts.harmonyos';
import { platformNames } from '../common';
import { Screen } from '../screen';
import { getConfiguration } from '../../application/window-helper.harmonyos';

const MIN_TABLET_PIXELS = 600;

let deviceInfo: any;
const info = () => (deviceInfo ??= systemModule('@ohos.deviceInfo'));

class DeviceRef {
	get manufacturer(): string {
		return info().manufacture;
	}

	get os(): string {
		return platformNames.harmonyos;
	}

	get osVersion(): string {
		const { majorVersion, seniorVersion, featureVersion } = info();
		return `${majorVersion}.${seniorVersion}.${featureVersion}`;
	}

	get model(): string {
		return info().marketName || info().productModel;
	}

	get sdkVersion(): string {
		return String(info().sdkApiVersion);
	}

	get deviceType(): 'Phone' | 'Tablet' {
		return Math.min(Screen.mainScreen.widthDIPs, Screen.mainScreen.heightDIPs) >= MIN_TABLET_PIXELS ? 'Tablet' : 'Phone';
	}

	/** Stays the same for the developer's apps while one of them is installed. */
	get uuid(): string {
		return info().ODID;
	}

	private get locale(): Intl.Locale {
		return new Intl.Locale(getConfiguration().language || 'en-US');
	}

	get language(): string {
		const { language, region } = this.locale;
		return region ? `${language}-${region}` : language;
	}

	get region(): string {
		return this.locale.region ?? '';
	}
}

export const Device = new DeviceRef();

export const device = Device;

import { host } from 'ns:arkts';
import { systemModule } from '../utils/arkts.harmonyos';
import * as Common from './application-settings-common';

let store: any = null;

function preferences(): any {
	return (store ??= systemModule('@ohos.data.preferences').getPreferencesSync(host.context, { name: 'settings' }));
}

function save(): boolean {
	preferences().flush(() => {});
	return true;
}

function values() {
	const data = preferences();
	return {
		HasKey: (key: string): boolean => data.hasSync(key),
		Lookup: (key: string) => data.getSync(key, null),
		Insert: (key: string, value: any) => {
			data.putSync(key, value);
			save();
		},
		Remove: (key: string) => {
			data.deleteSync(key);
			save();
		},
		Clear: () => {
			data.clearSync();
			save();
		},
		Keys: () => Object.keys(data.getAllSync()),
	};
}

export function hasKey(key: string): boolean | undefined {
	if (!Common.checkKey(key)) {
		return;
	}

	return values().HasKey(key);
}

function getValue(key: string, defaultValue: any): any {
	if (!Common.checkKey(key)) {
		return undefined;
	}
	const settings = values();
	return settings.HasKey(key) ? settings.Lookup(key) : defaultValue;
}

export function getBoolean(key: string, defaultValue?: boolean): boolean | undefined {
	return getValue(key, defaultValue);
}

export function getString(key: string, defaultValue?: string): string | undefined {
	return getValue(key, defaultValue);
}

export function getNumber(key: string, defaultValue?: number): number | undefined {
	return getValue(key, defaultValue);
}

function setValue(key: string, value: any, valueType: string): void {
	if (!Common.checkKey(key)) {
		return;
	}
	if (!Common.ensureValidValue(value, valueType)) {
		return;
	}
	values().Insert(key, value);
}

export function setBoolean(key: string, value: boolean): void {
	setValue(key, value, 'boolean');
}

export function setString(key: string, value: string): void {
	setValue(key, value, 'string');
}

export function setNumber(key: string, value: number): void {
	setValue(key, value, 'number');
}

export function remove(key: string): void {
	if (!Common.checkKey(key)) {
		return;
	}
	const settings = values();
	if (settings.HasKey(key)) {
		settings.Remove(key);
	}
}

export function clear(): void {
	values().Clear();
}

export function flush(): boolean {
	return save();
}

export function getAllKeys(): Array<string> {
	return values().Keys();
}

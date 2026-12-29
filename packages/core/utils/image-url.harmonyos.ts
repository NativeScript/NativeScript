import { toBase64 } from './base64.harmonyos';
import { RESOURCE_PREFIX } from './common';
import { knownFolders, path as fsPath } from '../file-system';
import { host } from 'ns:arkts';

const resources = new Map<string, Uint8Array | null>();

export function resourceBytes(name: string): Uint8Array | null {
	if (!resources.has(name)) {
		let bytes: Uint8Array | null = null;
		try {
			bytes = host.context.resourceManager.getMediaByNameSync(name.replace(/\.\w+$/, ''));
		} catch {
			// no such resource
		}
		resources.set(name, bytes);
	}
	return resources.get(name);
}

function mimeType(bytes: Uint8Array): string {
	switch (bytes[0]) {
		case 0xff:
			return 'image/jpeg';
		case 0x47:
			return 'image/gif';
		case 0x52:
			return 'image/webp';
		case 0x3c:
			return 'image/svg+xml';
		default:
			return 'image/png';
	}
}

const resourceUrls = new Map<string, string>();

export function imageUrl(source: string): string {
	if (source.startsWith('~/')) {
		return 'file://' + fsPath.join(knownFolders.currentApp().path, source.slice(2));
	}
	if (source.startsWith(RESOURCE_PREFIX)) {
		if (!resourceUrls.has(source)) {
			const bytes = resourceBytes(source.slice(RESOURCE_PREFIX.length));
			resourceUrls.set(source, bytes ? `data:${mimeType(bytes)};base64,${toBase64(bytes)}` : '');
		}
		return resourceUrls.get(source);
	}
	return source.startsWith('/') ? 'file://' + source : source;
}

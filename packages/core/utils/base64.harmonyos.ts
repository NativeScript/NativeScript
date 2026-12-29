import { systemModule } from './arkts.harmonyos';

let helper: { encodeToStringSync(bytes: Uint8Array): string; decodeSync(text: string): Uint8Array };

function base64() {
	return (helper ??= new (systemModule('@ohos.util').Base64Helper)());
}

export function toBase64(data: ArrayBuffer | Uint8Array): string {
	return base64().encodeToStringSync(data instanceof Uint8Array ? data : new Uint8Array(data));
}

export function fromBase64(text: string): Uint8Array {
	return base64().decodeSync(text);
}

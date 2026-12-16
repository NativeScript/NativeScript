/** The part of the runtime's `ns:inspector` module that core uses. */
export interface NsInspectorSession {
	readonly closed: boolean;
	emit(method: string, params?: object): void;
	wrapObject(value: unknown, options?: { objectGroup?: string; generatePreview?: boolean }): object;
	unwrapObject(objectId: string): unknown;
	releaseObjectGroup(objectGroup: string): void;
	addInspectedObject(get: () => unknown): void;
}

export interface NsInspectorDisposable {
	dispose(): void;
}

export interface NsInspectorModule {
	provide(domain: string): NsInspectorDisposable;
	handle(method: string, handler: (params: any, session: NsInspectorSession, next: () => unknown) => unknown): NsInspectorDisposable;
	on(event: 'enable' | 'disable', domain: string, listener: (session: NsInspectorSession) => void): NsInspectorDisposable;
	on(event: 'close', listener: (session: NsInspectorSession) => void): NsInspectorDisposable;
	emit(method: string, params?: object | ((session: NsInspectorSession) => object | undefined)): void;
	subtype?(prototype: object, subtype: 'node', options?: { describe?: (value: object) => string | undefined }): NsInspectorDisposable;
	ProtocolError: new (code: number, message: string) => Error;
}

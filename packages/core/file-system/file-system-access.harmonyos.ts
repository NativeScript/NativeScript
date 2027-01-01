import { host } from 'ns:arkts';
import { systemModule } from '../utils/arkts.harmonyos';

const O_RDONLY = 0;
const O_WRONLY = 1;
const O_CREAT = 0o100;
const O_TRUNC = 0o1000;
const O_APPEND = 0o2000;

type Entity = { path: string; name: string; extension: string };

let fileIo: any;
const fs = () => (fileIo ??= systemModule('@ohos.file.fs'));

// not told to workers
const APP_FILES = '/data/storage/el2/base/haps/entry';

function nameOf(path: string): string {
	const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
	return trimmed.substring(trimmed.lastIndexOf('/') + 1);
}

function extensionOf(name: string): string {
	const dot = name.lastIndexOf('.');
	return dot > 0 ? name.substring(dot) : '';
}

function parentOf(path: string): string {
	const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
	const i = trimmed.lastIndexOf('/');
	return i <= 0 ? '/' : trimmed.substring(0, i);
}

function fail(onError: ((error: any) => any) | undefined, error: any) {
	if (onError) {
		onError(error);
	} else {
		throw error;
	}
}

function toBytes(content: ArrayBuffer | ArrayBufferView): Uint8Array {
	return content instanceof ArrayBuffer ? new Uint8Array(content) : new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
}

export class FileSystemAccess {
	private _stat(path: string): any {
		try {
			return path ? fs().statSync(path) : null;
		} catch {
			return null;
		}
	}

	private _existing(path: string): any {
		const stat = this._stat(path);
		if (!stat) {
			throw new Error(`'${path}' does not exist`);
		}
		return stat;
	}

	private _makeFolder(path: string): void {
		if (!this.folderExists(path)) {
			fs().mkdirSync(path, true);
		}
	}

	public getLastModified(path: string): Date {
		return new Date(this._existing(path).mtime * 1000);
	}

	public getFileSize(path: string): number {
		return this._existing(path).size;
	}

	public getParent(path: string, onError?: (error: any) => any): { path: string; name: string } {
		const parent = parentOf(path);
		return { path: parent, name: nameOf(parent) };
	}

	public getFile(path: string, onError?: (error: any) => any): Entity {
		try {
			if (!this.fileExists(path)) {
				this._makeFolder(parentOf(path));
				this._write(path, new Uint8Array(0));
			}
			const name = nameOf(path);
			return { path, name, extension: extensionOf(name) };
		} catch (e) {
			fail(onError, e);
			return undefined;
		}
	}

	public getFolder(path: string, onError?: (error: any) => any): { path: string; name: string } {
		try {
			this._makeFolder(path);
			return { path, name: nameOf(path) };
		} catch (e) {
			fail(onError, e);
			return undefined;
		}
	}

	public getExistingFolder(path: string, onError?: (error: any) => any): { path: string; name: string } {
		if (!this.folderExists(path)) {
			fail(onError, new Error(`Folder '${path}' does not exist`));
			return undefined;
		}
		return { path, name: nameOf(path) };
	}

	public eachEntity(path: string, onEntity: (file: Entity) => any, onError?: (error: any) => any) {
		let names: string[];
		try {
			names = fs().listFileSync(path);
		} catch (e) {
			fail(onError, e);
			return;
		}
		for (const name of names) {
			const child = this.joinPath(path, name);
			if (onEntity({ path: child, name, extension: this.folderExists(child) ? '' : extensionOf(name) }) === false) {
				break;
			}
		}
	}

	public getEntities(path: string, onError?: (error: any) => any): Array<Entity> {
		const entities: Entity[] = [];
		this.eachEntity(path, (e) => (entities.push(e), true), onError);
		return entities;
	}

	public fileExists(path: string): boolean {
		return !!this._stat(path)?.isFile();
	}

	public folderExists(path: string): boolean {
		return !!this._stat(path)?.isDirectory();
	}

	public deleteFile(path: string, onError?: (error: any) => any) {
		try {
			fs().unlinkSync(path);
		} catch (e) {
			fail(onError, e);
		}
	}

	public deleteFolder(path: string, onError?: (error: any) => any) {
		try {
			fs().rmdirSync(path);
		} catch (e) {
			fail(onError, e);
		}
	}

	public emptyFolder(path: string, onError?: (error: any) => any) {
		try {
			for (const entity of this.getEntities(path)) {
				if (this.folderExists(entity.path)) {
					this.deleteFolder(entity.path);
				} else {
					this.deleteFile(entity.path);
				}
			}
		} catch (e) {
			fail(onError, e);
		}
	}

	public rename(path: string, newPath: string, onError?: (error: any) => any) {
		try {
			fs().renameSync(path, newPath);
		} catch (e) {
			fail(onError, e);
		}
	}

	public getFileExtension(path: string): string {
		return extensionOf(nameOf(path));
	}

	public readBufferSync(path: string, onError?: (error: any) => any): ArrayBuffer {
		try {
			const file = fs().openSync(path, O_RDONLY);
			try {
				const buffer = new ArrayBuffer(fs().statSync(file.fd).size);
				let offset = 0;
				while (offset < buffer.byteLength) {
					const count = Number(read(file.fd, new Uint8Array(buffer, offset) as any, buffer.byteLength - offset));
					if (count <= 0) {
						throw new Error(`Cannot read '${path}'`);
					}
					offset += count;
				}
				return buffer;
			} finally {
				fs().closeSync(file);
			}
		} catch (e) {
			fail(onError, e);
			return undefined;
		}
	}

	public readBufferAsync(path: string): Promise<ArrayBuffer> {
		return new Promise((resolve, reject) => setTimeout(() => resolve(this.readBufferSync(path, reject))));
	}

	public readTextSync(path: string, onError?: (error: any) => any, _encoding?: any): string {
		const buffer = this.readBufferSync(path, onError);
		return buffer ? new TextDecoder().decode(buffer) : undefined;
	}

	public readTextAsync(path: string, encoding?: any): Promise<string> {
		return this.readBufferAsync(path).then((buffer) => new TextDecoder().decode(buffer));
	}

	public readSync(path: string, onError?: (error: any) => any): any {
		return this.readBufferSync(path, onError);
	}

	public readAsync(path: string): Promise<any> {
		return this.readBufferAsync(path);
	}

	private _write(path: string, bytes: Uint8Array, mode = O_TRUNC) {
		const file = fs().openSync(path, O_WRONLY | O_CREAT | mode);
		try {
			let offset = 0;
			while (offset < bytes.byteLength) {
				const count = Number(write(file.fd, bytes.subarray(offset) as any, bytes.byteLength - offset));
				if (count <= 0) {
					throw new Error(`Cannot write '${path}'`);
				}
				offset += count;
			}
		} finally {
			fs().closeSync(file);
		}
	}

	public writeBufferSync(path: string, content: ArrayBuffer | ArrayBufferView, onError?: (error: any) => any) {
		try {
			this._write(path, toBytes(content));
		} catch (e) {
			fail(onError, e);
		}
	}

	public writeBufferAsync(path: string, content: ArrayBuffer | ArrayBufferView): Promise<void> {
		return new Promise((resolve, reject) => setTimeout(() => (this.writeBufferSync(path, content, reject), resolve())));
	}

	public writeTextSync(path: string, content: string, onError?: (error: any) => any, _encoding?: any) {
		this.writeBufferSync(path, new TextEncoder().encode(content), onError);
	}

	public writeTextAsync(path: string, content: string, _encoding?: any): Promise<void> {
		return this.writeBufferAsync(path, new TextEncoder().encode(content));
	}

	public writeSync(path: string, content: any, onError?: (error: any) => any) {
		this.writeBufferSync(path, content, onError);
	}

	public writeAsync(path: string, content: any): Promise<void> {
		return this.writeBufferAsync(path, content);
	}

	public appendBufferSync(path: string, content: ArrayBuffer | ArrayBufferView, onError?: (error: any) => any) {
		try {
			this._write(path, toBytes(content), O_APPEND);
		} catch (e) {
			fail(onError, e);
		}
	}

	public appendBufferAsync(path: string, content: ArrayBuffer | ArrayBufferView): Promise<void> {
		return new Promise((resolve, reject) => setTimeout(() => (this.appendBufferSync(path, content, reject), resolve())));
	}

	public appendTextSync(path: string, content: string, onError?: (error: any) => any, _encoding?: any) {
		this.appendBufferSync(path, new TextEncoder().encode(content), onError);
	}

	public appendTextAsync(path: string, content: string, _encoding?: any): Promise<void> {
		return this.appendBufferAsync(path, new TextEncoder().encode(content));
	}

	public appendSync(path: string, content: any, onError?: (error: any) => any) {
		this.appendBufferSync(path, content, onError);
	}

	public appendAsync(path: string, content: any): Promise<void> {
		return this.appendBufferAsync(path, content);
	}

	public copySync(src: string, dest: string, onError?: (error: any) => any): boolean {
		try {
			fs().copyFileSync(src, dest);
			return true;
		} catch (e) {
			fail(onError, e);
			return false;
		}
	}

	public copyAsync(src: string, dest: string): Promise<boolean> {
		return new Promise((resolve, reject) => setTimeout(() => resolve(this.copySync(src, dest, reject))));
	}

	public getPathSeparator(): string {
		return '/';
	}

	public normalizePath(path: string): string {
		const absolute = path.startsWith('/');
		const parts: string[] = [];
		for (const part of path.split('/')) {
			if (part === '..') {
				parts.pop();
			} else if (part && part !== '.') {
				parts.push(part);
			}
		}
		return (absolute ? '/' : '') + parts.join('/');
	}

	public joinPath(left: string, right: string): string {
		return this.normalizePath(`${left}/${right}`);
	}

	public joinPaths(paths: string[]): string {
		return paths && paths.length ? this.normalizePath(paths.join('/')) : '';
	}

	public getDocumentsFolderPath(): string {
		return host.context?.filesDir ?? `${APP_FILES}/files`;
	}

	public getExternalDocumentsFolderPath(): string {
		return this.getDocumentsFolderPath();
	}

	public getTempFolderPath(): string {
		return host.context?.cacheDir ?? `${APP_FILES}/cache`;
	}

	public getCurrentAppPath(): string {
		const entry = (globalThis as any).process?.argv?.[1] ?? '';
		return this.folderExists(entry) ? entry : parentOf(entry);
	}

	public getLogicalRootPath(): string {
		return parentOf(this.getCurrentAppPath());
	}
}

export class FileSystemAccess29 extends FileSystemAccess {}

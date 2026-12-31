import './globals';
import './debugger/webinspector-network';
import './debugger/webinspector-dom';
import './debugger/webinspector-css';
import './debugger/webinspector-overlay';
import { File, knownFolders } from './file-system';
import { TraceMap, originalPositionFor } from '@jridgewell/trace-mapping';

// Parsed maps are tens of MB; drop them once remaps stop.
const TRACE_MAP_TTL_MS = 5000;
let traceMaps: Map<string, TraceMap | null> | undefined;
let lastRemapAt = 0;
let expiryTimer: ReturnType<typeof setTimeout> | undefined;

// Timers hold this callback until it fires; never capture a map here.
function expireTraceMaps() {
	expiryTimer = undefined;
	const remaining = TRACE_MAP_TTL_MS - (Date.now() - lastRemapAt);
	if (remaining > 0 && remaining <= TRACE_MAP_TTL_MS && armExpiry(remaining)) {
		return;
	}
	traceMaps = undefined;
}

function armExpiry(delay: number): boolean {
	try {
		expiryTimer = setTimeout(expireTraceMaps, delay);
		return true;
	} catch (_) {
		expiryTimer = undefined;
		return false;
	}
}

function scheduleExpiry() {
	if (!traceMaps) {
		return;
	}
	lastRemapAt = Date.now();
	if (expiryTimer === undefined && !armExpiry(TRACE_MAP_TTL_MS)) {
		traceMaps = undefined;
	}
}

function createTraceMap(mapPath: string, mapText: string): TraceMap | null {
	try {
		const parsed = JSON.parse(mapText);
		// sourcesContent is most of the map and never needed to trace.
		parsed.sourcesContent = undefined;
		return new TraceMap(parsed);
	} catch (error) {
		// Keep quiet in production-like console; failures just fall back to original stack
		console.debug && console.debug(`TraceMap failed for ${mapPath}:`, error);
		return null;
	}
}

function safeReadText(path: string): string | null {
	try {
		if (File.exists(path)) {
			return File.fromPath(path).readTextSync();
		}
	} catch (_) {}
	return null;
}

function findInlineOrLinkedMapFromJs(jsPath: string): { key: string; text: string } | null {
	const jsText = safeReadText(jsPath);
	if (!jsText) return null;

	// Look for the last sourceMappingURL directive
	// Supports both //# and /*# */ styles; capture up to line end or */
	const re = /[#@]\s*sourceMappingURL=([^\s*]+)(?:\s*\*\/)?/g;
	let match: RegExpExecArray | null = null;
	let last: RegExpExecArray | null = null;
	while ((match = re.exec(jsText))) last = match;
	if (!last) return null;

	const url = last[1];
	if (url.startsWith('data:application/json')) {
		const base64 = url.split(',')[1];
		if (!base64) return null;
		try {
			const text = atob(base64);
			return { key: `inline:${jsPath}`, text };
		} catch (_) {
			return null;
		}
	}

	// Linked .map file (relative)
	const jsDir = jsPath.substring(0, jsPath.lastIndexOf('/'));
	const mapPath = `${jsDir}/${url}`;
	const text = safeReadText(mapPath);
	if (text) {
		return { key: mapPath, text };
	}
	return null;
}

function loadMapText(mapPath: string, fallbackJsPath?: string): string | null {
	if (File.exists(mapPath)) {
		try {
			return File.fromPath(mapPath).readTextSync();
		} catch (error) {
			console.debug && console.debug(`Failed to load source map ${mapPath}:`, error);
			return null;
		}
	}
	// Try fallback: read inline or linked map from the JS file itself
	if (fallbackJsPath) {
		const alt = findInlineOrLinkedMapFromJs(fallbackJsPath);
		if (alt && alt.text) {
			return alt.text;
		}
	}
	return null;
}

function getTraceMap(file: string): TraceMap | null {
	if (!traceMaps) {
		traceMaps = new Map();
	}
	let traceMap = traceMaps.get(file);
	if (traceMap !== undefined) {
		return traceMap;
	}

	// Inline maps are found through the JS file when no .map file sits next to it.
	const appPath = knownFolders.currentApp().path;
	const rel = file.replace('file:///app/', '');
	const jsPath = `${appPath}/${rel}`;
	let mapPath = `${jsPath}.map`;

	// Fallback: if .mjs.map missing, try .js.map
	if (!File.exists(mapPath) && rel.endsWith('.mjs')) {
		const jsMapFallback = `${appPath}/${rel.replace(/\.mjs$/, '.js.map')}`;
		if (File.exists(jsMapFallback)) {
			mapPath = jsMapFallback;
		}
	}

	const mapText = loadMapText(mapPath, jsPath);
	traceMap = mapText ? createTraceMap(mapPath, mapText) : null;
	traceMaps.set(file, traceMap);
	return traceMap;
}

// Stack frames use 1-based lines and columns, in and out.
function remapFrame(file: string, line: number, column: number) {
	const traceMap = getTraceMap(file);
	if (!traceMap) {
		return { source: null, line: 0, column: 0 };
	}

	try {
		// trace-mapping columns are 0-based.
		const orig = originalPositionFor(traceMap, { line, column: Math.max(0, column - 1) });
		if (!orig.source) {
			return { source: null, line: 0, column: 0 };
		}
		return { source: orig.source, line: orig.line, column: orig.column + 1 };
	} catch (error) {
		console.debug && console.debug(`Remap failed for ${file}:${line}:${column}:`, error);
		return { source: null, line: 0, column: 0 };
	}
}

function remapStack(raw: string): string {
	const lines = raw.split('\n');
	const out = lines.map((line) => {
		// 1) Parenthesized frame: at fn (file:...:L:C)
		const m = /\((.+):(\d+):(\d+)\)/.exec(line);
		if (m) {
			try {
				const [_, file, l, c] = m;
				const orig = remapFrame(file, +l, +c);
				if (!orig.source) return line;
				return line.replace(/\(.+\)/, `(${orig.source}:${orig.line}:${orig.column})`);
			} catch (error) {
				console.debug && console.debug('Remap failed for frame:', line, error);
				return line;
			}
		}

		// 2) Bare frame: at file:///app/vendor.js:L:C (no parentheses)
		const bare = /(\s+at\s+)([^\s()]+):(\d+):(\d+)/.exec(line);
		if (bare) {
			try {
				const [, prefix, file, l, c] = bare;
				const orig = remapFrame(file, +l, +c);
				if (!orig.source) return line;
				const replacement = `${prefix}${orig.source}:${orig.line}:${orig.column}`;
				return line.replace(bare[0], replacement);
			} catch (error) {
				console.debug && console.debug('Remap failed for bare frame:', line, error);
				return line;
			}
		}

		return line;
	});
	return out.join('\n');
}

/**
 * Added with 9.0 runtimes.
 * Allows the runtime to remap stack traces before displaying them via in-flight error screens.
 */
(global as any).__ns_remapStack = (rawStack: string) => {
	try {
		return remapStack(rawStack);
	} catch (error) {
		console.debug && console.debug('Remap failed, returning original:', error);
		return rawStack; // fallback to original stack trace
	} finally {
		scheduleExpiry();
	}
};
/**
 * End of source map remapping for stack traces
 */

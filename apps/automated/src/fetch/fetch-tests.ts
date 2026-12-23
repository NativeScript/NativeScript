/* tslint:disable:no-unused-variable */
import * as TKUnit from '../tk-unit';
import * as types from '@nativescript/core/utils/types';

export const test_fetch_defined = function () {
	TKUnit.assert(types.isDefined(fetch), 'Method fetch() should be defined!');
};

export const test_fetch = function (done: (err: Error, res?: string) => void) {
	// >> fetch-response
	fetch('https://http-echo.nativescript.org/get')
		.then(function (r) {
			// Argument (r) is Response!
			// >> (hide)
			TKUnit.assert(r instanceof Response, 'Result from fetch() should be valid Response object! Actual result is: ' + r);
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-response
};

export const test_fetch_text = function (done: (err: Error, res?: string) => void) {
	// >> fetch-string
	fetch('https://http-echo.nativescript.org/get')
		.then((response) => response.text())
		.then(function (r) {
			// Argument (r) is string!
			// >> (hide)
			TKUnit.assert(types.isString(r), 'Result from text() should be string! Actual result is: ' + r);
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-string
};

export const test_fetch_json = function (done: (err: Error, res?: string) => void) {
	// >> fetch-json
	fetch('https://http-echo.nativescript.org/get')
		.then((response) => response.json())
		.then(function (r) {
			// Argument (r) is JSON object!
			// >> (hide)
			TKUnit.assertNotNull(r, 'Result from json() should be JSON object!');
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-json
};

export const test_fetch_formData = function (done: (err: Error, res?: string) => void) {
	// >> fetch-formdata
	fetch('https://http-echo.nativescript.org/get')
		.then((response) => response.formData())
		.then(function (r) {
			// Argument (r) is FormData object!
			// >> (hide)
			TKUnit.assert(r instanceof FormData, 'Result from formData() should be FormData object! Actual result is: ' + r);
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-formdata
};

export const test_fetch_blob = function (done: (err: Error, res?: string) => void) {
	// >> fetch-blob
	fetch('https://http-echo.nativescript.org/get')
		.then((response) => response.blob())
		.then(function (r) {
			// Argument (r) is Blob object!
			// >> (hide)
			TKUnit.assertNotNull(r, 'Result from blob() should be Blob object!');
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-blob
};

export const test_fetch_arraybuffer = function (done: (err: Error, res?: string) => void) {
	// >> fetch-arraybuffer
	fetch('https://http-echo.nativescript.org/get')
		.then((response) => response.arrayBuffer())
		.then(function (r) {
			// Argument (r) is ArrayBuffer object!
			// >> (hide)
			TKUnit.assertNotNull(r, 'Result from arrayBuffer() should be ArrayBuffer object!');
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-arraybuffer
};

export const test_fetch_fail_invalid_url = function (done) {
	let completed: boolean;
	const isReady = function () {
		return completed;
	};

	fetch('hgfttp://http-echo.nativescript.org/get')
		.catch(function (e) {
			completed = true;
			done(null);
		})
		.catch(failOnError(done));
};

// Note: fetch is unable to do url validation
// export var test_fetch_invalid_url_fail_message = function (done) {
//     fetch("hgfttp://http-echo.nativescript.org/get").catch(function (e: TypeError) {
//         TKUnit.assert(e.message.match(/Network request failed:.{2,}/), "Failure message should contain details on the failure. Actual message was: " + e.message);
//         done(null);
//     }).catch(failOnError(done));
// };

export const test_fetch_response_status = function (done) {
	// >> fetch-status-response
	fetch('https://http-echo.nativescript.org/get')
		.then(function (response) {
			// Argument (response) is Response!
			const statusCode = response.status;
			// >> (hide)
			TKUnit.assert(types.isDefined(statusCode), 'response.status should be defined! Actual result is: ' + statusCode);
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-status-response
};

export const test_fetch_response_headers = function (done) {
	// >> fetch-headers-response
	fetch('https://http-echo.nativescript.org/get')
		.then(function (response) {
			// Argument (response) is Response!
			// var all = response.headers.getAll();
			// >> (hide)
			TKUnit.assert(types.isDefined(response.headers), 'response.headers should be defined! Actual result is: ' + response.headers);
			done(null);
			// << (hide)
		})
		.catch(failOnError(done));
	// << fetch-headers-response
};

export const test_fetch_headers_sent = function (done) {
	fetch('https://http-echo.nativescript.org/get', {
		method: 'GET',
		headers: new Headers({ 'Content-Type': 'application/json' }),
	})
		.then(function (response) {
			const result = response.headers;
			TKUnit.assert(result.get('Content-Type') === 'application/json', 'Headers not sent/received properly! Actual result is: ' + result);
			done(null);
		})
		.catch(failOnError(done));
};

export const test_fetch_post_form_data = function (done) {
	const data = new FormData();
	data.append('MyVariableOne', 'ValueOne');
	data.append('MyVariableTwo', 'ValueTwo');

	fetch('https://http-echo.nativescript.org/post', {
		method: 'POST',
		headers: new Headers({ 'Content-Type': 'application/x-www-form-urlencoded' }),
		body: data,
	})
		.then((r) => {
			return r.formData();
		})
		.then(function (r) {
			TKUnit.assert(r instanceof FormData, 'Content not sent/received properly! Actual result is: ' + r);
			done(null);
		})
		.catch(failOnError(done));
};

export const test_fetch_post_json = function (done) {
	// >> fetch-post-json
	fetch('https://http-echo.nativescript.org/post', {
		method: 'POST',
		headers: new Headers({ 'Content-Type': 'application/json' }),
		body: JSON.stringify({ MyVariableOne: 'ValueOne', MyVariableTwo: 'ValueTwo' }),
	})
		.then((r) => r.json())
		.then(function (r) {
			// >> (hide)
			TKUnit.assert(r.json['MyVariableOne'] === 'ValueOne' && r.json['MyVariableTwo'] === 'ValueTwo', 'Content not sent/received properly! Actual result is: ' + r.json);
			done(null);
			// << (hide)
			// console.log(result);
		})
		.catch(failOnError(done));
	// << fetch-post-json
};

const failOnError = function (done: (err: Error, res?: string) => void) {
	return (e) => done(e);
};

function paddedJsonBytes(): Uint8Array<ArrayBuffer> {
	const json = JSON.stringify({ MyVariableOne: 'ValueOne', MyVariableTwo: 'ValueTwo' });
	const padded = new Uint8Array(json.length + 8).fill('x'.charCodeAt(0));
	for (let i = 0; i < json.length; i++) {
		padded[i + 4] = json.charCodeAt(i);
	}

	return padded.subarray(4, 4 + json.length);
}

export const test_fetch_post_typed_array = function (done) {
	fetch('https://http-echo.nativescript.org/post', {
		method: 'POST',
		headers: new Headers({ 'Content-Type': 'application/json' }),
		body: paddedJsonBytes(),
	})
		.then((r) => r.json())
		.then(function (r) {
			TKUnit.assertEqual(r.json?.['MyVariableOne'], 'ValueOne', 'Content not sent properly!');
			TKUnit.assertEqual(r.json?.['MyVariableTwo'], 'ValueTwo', 'Content not sent properly!');
			done(null);
		})
		.catch((e) => done(e));
};

// The runtime has no ReadableStream, and fetch accepts any implementation.
function streamOf(...chunks: Uint8Array[]): any {
	return {
		locked: false,
		getReader: () => ({
			read: () => Promise.resolve(chunks.length ? { done: false, value: chunks.shift() } : { done: true, value: undefined }),
			cancel: () => Promise.resolve(),
		}),
		cancel: () => Promise.resolve(),
	};
}

export const test_fetch_post_stream = function (done) {
	const bytes = paddedJsonBytes();

	fetch('https://http-echo.nativescript.org/post', {
		method: 'POST',
		headers: new Headers({ 'Content-Type': 'application/json', 'Content-Length': String(bytes.length) }),
		body: streamOf(bytes.subarray(0, 10), bytes.subarray(10)),
		duplex: 'half',
	} as RequestInit)
		.then((r) => r.json())
		.then(function (r) {
			TKUnit.assertEqual(r.json?.['MyVariableOne'], 'ValueOne', 'Content not sent properly!');
			TKUnit.assertEqual(r.json?.['MyVariableTwo'], 'ValueTwo', 'Content not sent properly!');
			done(null);
		})
		.catch(failOnError(done));
};

export const test_fetch_abort_stream = function (done) {
	const controller = new AbortController();
	const pendingRead = new Promise(() => {});
	const body: any = { locked: false, getReader: () => ({ read: () => pendingRead, cancel: () => Promise.resolve() }), cancel: () => Promise.resolve() };

	fetch('https://http-echo.nativescript.org/post', { method: 'POST', body, duplex: 'half', signal: controller.signal } as RequestInit)
		.then(() => done(new Error('An aborted request should not resolve!')))
		.catch(function (e) {
			TKUnit.assertEqual(e.name, 'AbortError', 'Unexpected error: ' + e);
			done(null);
		})
		.catch(failOnError(done));
	setTimeout(() => controller.abort(), 100);
};

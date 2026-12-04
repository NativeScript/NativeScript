import type { Connect, ViteDevServer } from 'vite';
import { rewriteDeviceImportsInResponse } from './device-imports.js';
import { recordServedModuleOnFinish } from './served-modules.js';

/** Path prefix of the dev server's own NativeScript endpoints. */
export const NS_DEV_ROUTE_PREFIX = '/__ns_dev__/';

/**
 * What every device request goes through before any other middleware: a
 * JavaScript response's runtime builtins are restored (`device-imports.ts`),
 * and a module response is recorded as served.
 */
export function createDeviceRequestMiddleware(server: Pick<ViteDevServer, 'config' | 'environments'>, beforeNext?: () => Promise<void>): Connect.NextHandleFunction {
	return (req, res, next) => {
		// Per-session answers (the session carries the WebSocket token); the device caches HTTP responses across launches.
		if (req.url?.startsWith(NS_DEV_ROUTE_PREFIX)) res.setHeader('Cache-Control', 'no-store');
		else recordServedModuleOnFinish(server, req, res);
		rewriteDeviceImportsInResponse(req, res, (url) => !!server.environments.client?.depsOptimizer?.isOptimizedDepUrl(url));
		if (!beforeNext) return next();
		beforeNext().then(
			() => next(),
			() => next(),
		);
	};
}

/**
 * Runs `handle` ahead of every middleware already registered, Vite's own and
 * those of `enforce: 'pre'` plugins included.
 */
export function useFirst(middlewares: Connect.Server, handle: Connect.NextHandleFunction): void {
	middlewares.stack.unshift({ route: '', handle });
}

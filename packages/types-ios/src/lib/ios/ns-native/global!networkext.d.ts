/// <reference path="./ns!networkext.d.ts" />
/// <reference path="./global!_DarwinFoundation1.d.ts" />
declare var ne_socket_attribution_t: typeof import("ns:native/ios/networkext").ne_socket_attribution_t;
type ne_socket_attribution_t = import("ns:native/ios/networkext").ne_socket_attribution_t;
declare namespace ne_socket_attribution_t { type NE_SOCKET_ATTRIBUTION_DEVELOPER = import("ns:native/ios/networkext").ne_socket_attribution_t.NE_SOCKET_ATTRIBUTION_DEVELOPER; type NE_SOCKET_ATTRIBUTION_USER = import("ns:native/ios/networkext").ne_socket_attribution_t.NE_SOCKET_ATTRIBUTION_USER; }
declare function ne_socket_set_attribution(...args: Parameters<typeof import("ns:native/ios/networkext").ne_socket_set_attribution>): ReturnType<typeof import("ns:native/ios/networkext").ne_socket_set_attribution>;
declare function ne_socket_set_domains(...args: Parameters<typeof import("ns:native/ios/networkext").ne_socket_set_domains>): ReturnType<typeof import("ns:native/ios/networkext").ne_socket_set_domains>;
declare function ne_socket_set_website_attribution(...args: Parameters<typeof import("ns:native/ios/networkext").ne_socket_set_website_attribution>): ReturnType<typeof import("ns:native/ios/networkext").ne_socket_set_website_attribution>;

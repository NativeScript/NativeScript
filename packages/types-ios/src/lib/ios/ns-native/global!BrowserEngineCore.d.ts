/// <reference path="./ns!BrowserEngineCore.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var BEAudioSession: typeof import("ns:native/ios/BrowserEngineCore").BEAudioSession;
type BEAudioSession = import("ns:native/ios/BrowserEngineCore").BEAudioSession;
declare namespace BEAudioSession { type Initializers = import("ns:native/ios/BrowserEngineCore").BEAudioSession.Initializers; }
declare function be_kevent(...args: Parameters<typeof import("ns:native/ios/BrowserEngineCore").be_kevent>): ReturnType<typeof import("ns:native/ios/BrowserEngineCore").be_kevent>;
declare function be_kevent64(...args: Parameters<typeof import("ns:native/ios/BrowserEngineCore").be_kevent64>): ReturnType<typeof import("ns:native/ios/BrowserEngineCore").be_kevent64>;

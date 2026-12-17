/// <reference path="./ns!MetalPerformanceShaders.d.ts" />
declare var MPSDeviceOptions: typeof import("ns:native/ios/MetalPerformanceShaders").MPSDeviceOptions;
type MPSDeviceOptions = import("ns:native/ios/MetalPerformanceShaders").MPSDeviceOptions;
declare namespace MPSDeviceOptions { type Default = import("ns:native/ios/MetalPerformanceShaders").MPSDeviceOptions.Default; type LowPower = import("ns:native/ios/MetalPerformanceShaders").MPSDeviceOptions.LowPower; type SkipRemovable = import("ns:native/ios/MetalPerformanceShaders").MPSDeviceOptions.SkipRemovable; }
declare function MPSGetPreferredDevice(...args: Parameters<typeof import("ns:native/ios/MetalPerformanceShaders").MPSGetPreferredDevice>): ReturnType<typeof import("ns:native/ios/MetalPerformanceShaders").MPSGetPreferredDevice>;
declare function MPSHintTemporaryMemoryHighWaterMark(...args: Parameters<typeof import("ns:native/ios/MetalPerformanceShaders").MPSHintTemporaryMemoryHighWaterMark>): ReturnType<typeof import("ns:native/ios/MetalPerformanceShaders").MPSHintTemporaryMemoryHighWaterMark>;
declare function MPSSetHeapCacheDuration(...args: Parameters<typeof import("ns:native/ios/MetalPerformanceShaders").MPSSetHeapCacheDuration>): ReturnType<typeof import("ns:native/ios/MetalPerformanceShaders").MPSSetHeapCacheDuration>;
declare function MPSSupportsMTLDevice(...args: Parameters<typeof import("ns:native/ios/MetalPerformanceShaders").MPSSupportsMTLDevice>): ReturnType<typeof import("ns:native/ios/MetalPerformanceShaders").MPSSupportsMTLDevice>;

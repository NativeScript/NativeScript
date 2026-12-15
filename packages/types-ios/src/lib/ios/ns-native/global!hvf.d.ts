/// <reference path="./ns!hvf.d.ts" />
/// <reference path="./global!_DarwinFoundation1.d.ts" />
declare var HVFLibraryVersion: typeof import("ns:native/ios/hvf").HVFLibraryVersion;
type HVFLibraryVersion = import("ns:native/ios/hvf").HVFLibraryVersion;
declare var HVFPartInfo: typeof import("ns:native/ios/hvf").HVFPartInfo;
type HVFPartInfo = import("ns:native/ios/hvf").HVFPartInfo;
declare var HVFPartRenderAction: typeof import("ns:native/ios/hvf").HVFPartRenderAction;
type HVFPartRenderAction = import("ns:native/ios/hvf").HVFPartRenderAction;
declare namespace HVFPartRenderAction { type Continue = import("ns:native/ios/hvf").HVFPartRenderAction.Continue; type Skip = import("ns:native/ios/hvf").HVFPartRenderAction.Skip; type Stop = import("ns:native/ios/hvf").HVFPartRenderAction.Stop; }
declare var HVFPartRenderInstruction: typeof import("ns:native/ios/hvf").HVFPartRenderInstruction;
type HVFPartRenderInstruction = import("ns:native/ios/hvf").HVFPartRenderInstruction;
declare namespace HVFPartRenderInstruction { type BeginPart = import("ns:native/ios/hvf").HVFPartRenderInstruction.BeginPart; type BeginPath = import("ns:native/ios/hvf").HVFPartRenderInstruction.BeginPath; type AddPoint = import("ns:native/ios/hvf").HVFPartRenderInstruction.AddPoint; type AddLine = import("ns:native/ios/hvf").HVFPartRenderInstruction.AddLine; type AddQuad = import("ns:native/ios/hvf").HVFPartRenderInstruction.AddQuad; type AddCubic = import("ns:native/ios/hvf").HVFPartRenderInstruction.AddCubic; type ClosePath = import("ns:native/ios/hvf").HVFPartRenderInstruction.ClosePath; type EndPath = import("ns:native/ios/hvf").HVFPartRenderInstruction.EndPath; type EndPart = import("ns:native/ios/hvf").HVFPartRenderInstruction.EndPart; type Stop = import("ns:native/ios/hvf").HVFPartRenderInstruction.Stop; }
declare var HVFPoint: typeof import("ns:native/ios/hvf").HVFPoint;
type HVFPoint = import("ns:native/ios/hvf").HVFPoint;
declare var HVFTableVersion: typeof import("ns:native/ios/hvf").HVFTableVersion;
type HVFTableVersion = import("ns:native/ios/hvf").HVFTableVersion;
declare var HVFTranslation: typeof import("ns:native/ios/hvf").HVFTranslation;
type HVFTranslation = import("ns:native/ios/hvf").HVFTranslation;
declare function HVF_clear_part_cache(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_clear_part_cache>): ReturnType<typeof import("ns:native/ios/hvf").HVF_clear_part_cache>;
declare function HVF_close_part_renderer(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_close_part_renderer>): ReturnType<typeof import("ns:native/ios/hvf").HVF_close_part_renderer>;
declare function HVF_glyph_count(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_glyph_count>): ReturnType<typeof import("ns:native/ios/hvf").HVF_glyph_count>;
declare function HVF_library_version(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_library_version>): ReturnType<typeof import("ns:native/ios/hvf").HVF_library_version>;
declare function HVF_open_part_renderer(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_open_part_renderer>): ReturnType<typeof import("ns:native/ios/hvf").HVF_open_part_renderer>;
declare function HVF_part_count(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_part_count>): ReturnType<typeof import("ns:native/ios/hvf").HVF_part_count>;
declare function HVF_part_renderer_storage_size(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_part_renderer_storage_size>): ReturnType<typeof import("ns:native/ios/hvf").HVF_part_renderer_storage_size>;
declare function HVF_render_part_axis_count(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_render_part_axis_count>): ReturnType<typeof import("ns:native/ios/hvf").HVF_render_part_axis_count>;
declare function HVF_set_axis_value(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_set_axis_value>): ReturnType<typeof import("ns:native/ios/hvf").HVF_set_axis_value>;
declare function HVF_set_render_part(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_set_render_part>): ReturnType<typeof import("ns:native/ios/hvf").HVF_set_render_part>;
declare function HVF_table_version(...args: Parameters<typeof import("ns:native/ios/hvf").HVF_table_version>): ReturnType<typeof import("ns:native/ios/hvf").HVF_table_version>;

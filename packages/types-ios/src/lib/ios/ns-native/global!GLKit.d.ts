/// <reference path="./ns!GLKit.d.ts" />
/// <reference path="./global!ModelIO.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var GLKBaseEffect: typeof import("ns:native/ios/GLKit").GLKBaseEffect;
type GLKBaseEffect = import("ns:native/ios/GLKit").GLKBaseEffect;
declare namespace GLKBaseEffect { type Initializers = import("ns:native/ios/GLKit").GLKBaseEffect.Initializers; }
declare var GLKEffectProperty: typeof import("ns:native/ios/GLKit").GLKEffectProperty;
type GLKEffectProperty = import("ns:native/ios/GLKit").GLKEffectProperty;
declare namespace GLKEffectProperty { type Initializers = import("ns:native/ios/GLKit").GLKEffectProperty.Initializers; }
declare var GLKEffectPropertyFog: typeof import("ns:native/ios/GLKit").GLKEffectPropertyFog;
type GLKEffectPropertyFog = import("ns:native/ios/GLKit").GLKEffectPropertyFog;
declare namespace GLKEffectPropertyFog { type Initializers = import("ns:native/ios/GLKit").GLKEffectPropertyFog.Initializers; }
declare var GLKEffectPropertyLight: typeof import("ns:native/ios/GLKit").GLKEffectPropertyLight;
type GLKEffectPropertyLight = import("ns:native/ios/GLKit").GLKEffectPropertyLight;
declare namespace GLKEffectPropertyLight { type Initializers = import("ns:native/ios/GLKit").GLKEffectPropertyLight.Initializers; }
declare var GLKEffectPropertyMaterial: typeof import("ns:native/ios/GLKit").GLKEffectPropertyMaterial;
type GLKEffectPropertyMaterial = import("ns:native/ios/GLKit").GLKEffectPropertyMaterial;
declare namespace GLKEffectPropertyMaterial { type Initializers = import("ns:native/ios/GLKit").GLKEffectPropertyMaterial.Initializers; }
declare var GLKEffectPropertyTexture: typeof import("ns:native/ios/GLKit").GLKEffectPropertyTexture;
type GLKEffectPropertyTexture = import("ns:native/ios/GLKit").GLKEffectPropertyTexture;
declare namespace GLKEffectPropertyTexture { type Initializers = import("ns:native/ios/GLKit").GLKEffectPropertyTexture.Initializers; }
declare var GLKEffectPropertyTransform: typeof import("ns:native/ios/GLKit").GLKEffectPropertyTransform;
type GLKEffectPropertyTransform = import("ns:native/ios/GLKit").GLKEffectPropertyTransform;
declare namespace GLKEffectPropertyTransform { type Initializers = import("ns:native/ios/GLKit").GLKEffectPropertyTransform.Initializers; }
declare var GLKFogMode: typeof import("ns:native/ios/GLKit").GLKFogMode;
type GLKFogMode = import("ns:native/ios/GLKit").GLKFogMode;
declare namespace GLKFogMode { type Exp = import("ns:native/ios/GLKit").GLKFogMode.Exp; type Exp2 = import("ns:native/ios/GLKit").GLKFogMode.Exp2; type Linear = import("ns:native/ios/GLKit").GLKFogMode.Linear; }
declare var GLKLightingType: typeof import("ns:native/ios/GLKit").GLKLightingType;
type GLKLightingType = import("ns:native/ios/GLKit").GLKLightingType;
declare namespace GLKLightingType { type PerVertex = import("ns:native/ios/GLKit").GLKLightingType.PerVertex; type PerPixel = import("ns:native/ios/GLKit").GLKLightingType.PerPixel; }
declare function GLKMatrixStackCreate(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackCreate>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackCreate>;
declare function GLKMatrixStackGetTypeID(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackGetTypeID>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackGetTypeID>;
declare function GLKMatrixStackMultiplyMatrixStack(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackMultiplyMatrixStack>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackMultiplyMatrixStack>;
declare function GLKMatrixStackPop(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackPop>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackPop>;
declare function GLKMatrixStackPush(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackPush>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackPush>;
declare function GLKMatrixStackRotate(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotate>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotate>;
declare function GLKMatrixStackRotateX(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateX>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateX>;
declare function GLKMatrixStackRotateY(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateY>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateY>;
declare function GLKMatrixStackRotateZ(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateZ>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackRotateZ>;
declare function GLKMatrixStackScale(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackScale>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackScale>;
declare function GLKMatrixStackSize(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackSize>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackSize>;
declare function GLKMatrixStackTranslate(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKMatrixStackTranslate>): ReturnType<typeof import("ns:native/ios/GLKit").GLKMatrixStackTranslate>;
declare var GLKMesh: typeof import("ns:native/ios/GLKit").GLKMesh;
type GLKMesh = import("ns:native/ios/GLKit").GLKMesh;
declare namespace GLKMesh { type Initializers = import("ns:native/ios/GLKit").GLKMesh.Initializers; }
declare var GLKMeshBuffer: typeof import("ns:native/ios/GLKit").GLKMeshBuffer;
type GLKMeshBuffer = import("ns:native/ios/GLKit").GLKMeshBuffer;
declare namespace GLKMeshBuffer { type Initializers = import("ns:native/ios/GLKit").GLKMeshBuffer.Initializers; }
declare var GLKMeshBufferAllocator: typeof import("ns:native/ios/GLKit").GLKMeshBufferAllocator;
type GLKMeshBufferAllocator = import("ns:native/ios/GLKit").GLKMeshBufferAllocator;
declare namespace GLKMeshBufferAllocator { type Initializers = import("ns:native/ios/GLKit").GLKMeshBufferAllocator.Initializers; }
declare var GLKNamedEffect: typeof import("ns:native/ios/GLKit").GLKNamedEffect;
type GLKNamedEffect = import("ns:native/ios/GLKit").GLKNamedEffect;
declare var GLKReflectionMapEffect: typeof import("ns:native/ios/GLKit").GLKReflectionMapEffect;
type GLKReflectionMapEffect = import("ns:native/ios/GLKit").GLKReflectionMapEffect;
declare namespace GLKReflectionMapEffect { type Initializers = import("ns:native/ios/GLKit").GLKReflectionMapEffect.Initializers; }
declare var GLKSkyboxEffect: typeof import("ns:native/ios/GLKit").GLKSkyboxEffect;
type GLKSkyboxEffect = import("ns:native/ios/GLKit").GLKSkyboxEffect;
declare namespace GLKSkyboxEffect { type Initializers = import("ns:native/ios/GLKit").GLKSkyboxEffect.Initializers; }
declare var GLKSubmesh: typeof import("ns:native/ios/GLKit").GLKSubmesh;
type GLKSubmesh = import("ns:native/ios/GLKit").GLKSubmesh;
declare namespace GLKSubmesh { type Initializers = import("ns:native/ios/GLKit").GLKSubmesh.Initializers; }
declare var GLKTextureEnvMode: typeof import("ns:native/ios/GLKit").GLKTextureEnvMode;
type GLKTextureEnvMode = import("ns:native/ios/GLKit").GLKTextureEnvMode;
declare namespace GLKTextureEnvMode { type Replace = import("ns:native/ios/GLKit").GLKTextureEnvMode.Replace; type Modulate = import("ns:native/ios/GLKit").GLKTextureEnvMode.Modulate; type Decal = import("ns:native/ios/GLKit").GLKTextureEnvMode.Decal; }
declare var GLKTextureInfo: typeof import("ns:native/ios/GLKit").GLKTextureInfo;
type GLKTextureInfo = import("ns:native/ios/GLKit").GLKTextureInfo;
declare namespace GLKTextureInfo { type Initializers = import("ns:native/ios/GLKit").GLKTextureInfo.Initializers; }
declare var GLKTextureInfoAlphaState: typeof import("ns:native/ios/GLKit").GLKTextureInfoAlphaState;
type GLKTextureInfoAlphaState = import("ns:native/ios/GLKit").GLKTextureInfoAlphaState;
declare namespace GLKTextureInfoAlphaState { type None = import("ns:native/ios/GLKit").GLKTextureInfoAlphaState.None; type NonPremultiplied = import("ns:native/ios/GLKit").GLKTextureInfoAlphaState.NonPremultiplied; type Premultiplied = import("ns:native/ios/GLKit").GLKTextureInfoAlphaState.Premultiplied; }
declare var GLKTextureInfoOrigin: typeof import("ns:native/ios/GLKit").GLKTextureInfoOrigin;
type GLKTextureInfoOrigin = import("ns:native/ios/GLKit").GLKTextureInfoOrigin;
declare namespace GLKTextureInfoOrigin { type Unknown = import("ns:native/ios/GLKit").GLKTextureInfoOrigin.Unknown; type TopLeft = import("ns:native/ios/GLKit").GLKTextureInfoOrigin.TopLeft; type BottomLeft = import("ns:native/ios/GLKit").GLKTextureInfoOrigin.BottomLeft; }
declare var GLKTextureLoader: typeof import("ns:native/ios/GLKit").GLKTextureLoader;
type GLKTextureLoader = import("ns:native/ios/GLKit").GLKTextureLoader;
declare namespace GLKTextureLoader { type Initializers = import("ns:native/ios/GLKit").GLKTextureLoader.Initializers; }
declare var GLKTextureLoaderApplyPremultiplication: typeof import("ns:native/ios/GLKit").GLKTextureLoaderApplyPremultiplication;
declare var GLKTextureLoaderError: typeof import("ns:native/ios/GLKit").GLKTextureLoaderError;
type GLKTextureLoaderError = import("ns:native/ios/GLKit").GLKTextureLoaderError;
declare namespace GLKTextureLoaderError { type FileOrURLNotFound = import("ns:native/ios/GLKit").GLKTextureLoaderError.FileOrURLNotFound; type InvalidNSData = import("ns:native/ios/GLKit").GLKTextureLoaderError.InvalidNSData; type InvalidCGImage = import("ns:native/ios/GLKit").GLKTextureLoaderError.InvalidCGImage; type UnknownPathType = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnknownPathType; type UnknownFileType = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnknownFileType; type PVRAtlasUnsupported = import("ns:native/ios/GLKit").GLKTextureLoaderError.PVRAtlasUnsupported; type CubeMapInvalidNumFiles = import("ns:native/ios/GLKit").GLKTextureLoaderError.CubeMapInvalidNumFiles; type CompressedTextureUpload = import("ns:native/ios/GLKit").GLKTextureLoaderError.CompressedTextureUpload; type UncompressedTextureUpload = import("ns:native/ios/GLKit").GLKTextureLoaderError.UncompressedTextureUpload; type UnsupportedCubeMapDimensions = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnsupportedCubeMapDimensions; type UnsupportedBitDepth = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnsupportedBitDepth; type UnsupportedPVRFormat = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnsupportedPVRFormat; type DataPreprocessingFailure = import("ns:native/ios/GLKit").GLKTextureLoaderError.DataPreprocessingFailure; type MipmapUnsupported = import("ns:native/ios/GLKit").GLKTextureLoaderError.MipmapUnsupported; type UnsupportedOrientation = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnsupportedOrientation; type ReorientationFailure = import("ns:native/ios/GLKit").GLKTextureLoaderError.ReorientationFailure; type AlphaPremultiplicationFailure = import("ns:native/ios/GLKit").GLKTextureLoaderError.AlphaPremultiplicationFailure; type InvalidEAGLContext = import("ns:native/ios/GLKit").GLKTextureLoaderError.InvalidEAGLContext; type IncompatibleFormatSRGB = import("ns:native/ios/GLKit").GLKTextureLoaderError.IncompatibleFormatSRGB; type UnsupportedTextureTarget = import("ns:native/ios/GLKit").GLKTextureLoaderError.UnsupportedTextureTarget; }
declare var GLKTextureLoaderErrorDomain: typeof import("ns:native/ios/GLKit").GLKTextureLoaderErrorDomain;
declare var GLKTextureLoaderErrorKey: typeof import("ns:native/ios/GLKit").GLKTextureLoaderErrorKey;
declare var GLKTextureLoaderGLErrorKey: typeof import("ns:native/ios/GLKit").GLKTextureLoaderGLErrorKey;
declare var GLKTextureLoaderGenerateMipmaps: typeof import("ns:native/ios/GLKit").GLKTextureLoaderGenerateMipmaps;
declare var GLKTextureLoaderGrayscaleAsAlpha: typeof import("ns:native/ios/GLKit").GLKTextureLoaderGrayscaleAsAlpha;
declare var GLKTextureLoaderOriginBottomLeft: typeof import("ns:native/ios/GLKit").GLKTextureLoaderOriginBottomLeft;
declare var GLKTextureLoaderSRGB: typeof import("ns:native/ios/GLKit").GLKTextureLoaderSRGB;
declare var GLKTextureTarget: typeof import("ns:native/ios/GLKit").GLKTextureTarget;
type GLKTextureTarget = import("ns:native/ios/GLKit").GLKTextureTarget;
declare namespace GLKTextureTarget { type Target2D = import("ns:native/ios/GLKit").GLKTextureTarget.Target2D; type TargetCubeMap = import("ns:native/ios/GLKit").GLKTextureTarget.TargetCubeMap; type TargetCt = import("ns:native/ios/GLKit").GLKTextureTarget.TargetCt; }
declare var GLKVertexAttrib: typeof import("ns:native/ios/GLKit").GLKVertexAttrib;
type GLKVertexAttrib = import("ns:native/ios/GLKit").GLKVertexAttrib;
declare namespace GLKVertexAttrib { type Position = import("ns:native/ios/GLKit").GLKVertexAttrib.Position; type Normal = import("ns:native/ios/GLKit").GLKVertexAttrib.Normal; type Color = import("ns:native/ios/GLKit").GLKVertexAttrib.Color; type TexCoord0 = import("ns:native/ios/GLKit").GLKVertexAttrib.TexCoord0; type TexCoord1 = import("ns:native/ios/GLKit").GLKVertexAttrib.TexCoord1; }
declare function GLKVertexAttributeParametersFromModelIO(...args: Parameters<typeof import("ns:native/ios/GLKit").GLKVertexAttributeParametersFromModelIO>): ReturnType<typeof import("ns:native/ios/GLKit").GLKVertexAttributeParametersFromModelIO>;
declare var GLKView: typeof import("ns:native/ios/GLKit").GLKView;
type GLKView = import("ns:native/ios/GLKit").GLKView;
declare namespace GLKView { type Initializers = import("ns:native/ios/GLKit").GLKView.Initializers; }
declare var GLKViewController: typeof import("ns:native/ios/GLKit").GLKViewController;
type GLKViewController = import("ns:native/ios/GLKit").GLKViewController;
declare namespace GLKViewController { type Initializers = import("ns:native/ios/GLKit").GLKViewController.Initializers; }
declare var GLKViewControllerDelegate: typeof import("ns:native/ios/GLKit").GLKViewControllerDelegate;
type GLKViewControllerDelegate = import("ns:native/ios/GLKit").GLKViewControllerDelegate;
declare var GLKViewDelegate: typeof import("ns:native/ios/GLKit").GLKViewDelegate;
type GLKViewDelegate = import("ns:native/ios/GLKit").GLKViewDelegate;
declare var GLKViewDrawableColorFormat: typeof import("ns:native/ios/GLKit").GLKViewDrawableColorFormat;
type GLKViewDrawableColorFormat = import("ns:native/ios/GLKit").GLKViewDrawableColorFormat;
declare namespace GLKViewDrawableColorFormat { type RGBA8888 = import("ns:native/ios/GLKit").GLKViewDrawableColorFormat.RGBA8888; type RGB565 = import("ns:native/ios/GLKit").GLKViewDrawableColorFormat.RGB565; type SRGBA8888 = import("ns:native/ios/GLKit").GLKViewDrawableColorFormat.SRGBA8888; }
declare var GLKViewDrawableDepthFormat: typeof import("ns:native/ios/GLKit").GLKViewDrawableDepthFormat;
type GLKViewDrawableDepthFormat = import("ns:native/ios/GLKit").GLKViewDrawableDepthFormat;
declare namespace GLKViewDrawableDepthFormat { type FormatNone = import("ns:native/ios/GLKit").GLKViewDrawableDepthFormat.FormatNone; type Format16 = import("ns:native/ios/GLKit").GLKViewDrawableDepthFormat.Format16; type Format24 = import("ns:native/ios/GLKit").GLKViewDrawableDepthFormat.Format24; }
declare var GLKViewDrawableMultisample: typeof import("ns:native/ios/GLKit").GLKViewDrawableMultisample;
type GLKViewDrawableMultisample = import("ns:native/ios/GLKit").GLKViewDrawableMultisample;
declare namespace GLKViewDrawableMultisample { type MultisampleNone = import("ns:native/ios/GLKit").GLKViewDrawableMultisample.MultisampleNone; type Multisample4X = import("ns:native/ios/GLKit").GLKViewDrawableMultisample.Multisample4X; }
declare var GLKViewDrawableStencilFormat: typeof import("ns:native/ios/GLKit").GLKViewDrawableStencilFormat;
type GLKViewDrawableStencilFormat = import("ns:native/ios/GLKit").GLKViewDrawableStencilFormat;
declare namespace GLKViewDrawableStencilFormat { type FormatNone = import("ns:native/ios/GLKit").GLKViewDrawableStencilFormat.FormatNone; type Format8 = import("ns:native/ios/GLKit").GLKViewDrawableStencilFormat.Format8; }
declare var _GLKVertexAttributeParameters: typeof import("ns:native/ios/GLKit")._GLKVertexAttributeParameters;
type _GLKVertexAttributeParameters = import("ns:native/ios/GLKit")._GLKVertexAttributeParameters;
declare var kGLKModelErrorDomain: typeof import("ns:native/ios/GLKit").kGLKModelErrorDomain;
declare var kGLKModelErrorKey: typeof import("ns:native/ios/GLKit").kGLKModelErrorKey;

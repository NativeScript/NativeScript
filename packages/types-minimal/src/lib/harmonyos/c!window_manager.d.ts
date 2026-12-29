
interface NativeDisplayManager_CutoutInfo {
	boundingRectsLength: number;
	boundingRects: interop.Pointer | interop.Reference<NativeDisplayManager_Rect> | null;
	waterfallDisplayAreaRects: NativeDisplayManager_WaterfallDisplayAreaRects;
}
declare var NativeDisplayManager_CutoutInfo: interop.StructType<NativeDisplayManager_CutoutInfo>;

interface NativeDisplayManager_DisplayColorSpace {
	colorSpaceLength: number;
	colorSpaces: interop.Pointer | interop.Reference<number> | null;
}
declare var NativeDisplayManager_DisplayColorSpace: interop.StructType<NativeDisplayManager_DisplayColorSpace>;

interface NativeDisplayManager_DisplayHdrFormat {
	hdrFormatLength: number;
	hdrFormats: interop.Pointer | interop.Reference<number> | null;
}
declare var NativeDisplayManager_DisplayHdrFormat: interop.StructType<NativeDisplayManager_DisplayHdrFormat>;

interface NativeDisplayManager_DisplayInfo {
	id: number;
	name: number[];
	isAlive: boolean;
	width: number;
	height: number;
	physicalWidth: number;
	physicalHeight: number;
	refreshRate: number;
	availableWidth: number;
	availableHeight: number;
	densityDPI: number;
	densityPixels: number;
	scaledDensity: number;
	xDPI: number;
	yDPI: number;
	rotation: NativeDisplayManager_Rotation;
	state: NativeDisplayManager_DisplayState;
	orientation: NativeDisplayManager_Orientation;
	hdrFormat: interop.Pointer | interop.Reference<NativeDisplayManager_DisplayHdrFormat> | null;
	colorSpace: interop.Pointer | interop.Reference<NativeDisplayManager_DisplayColorSpace> | null;
}
declare var NativeDisplayManager_DisplayInfo: interop.StructType<NativeDisplayManager_DisplayInfo>;

declare const enum NativeDisplayManager_DisplayState {

	UNKNOWN = 0,

	OFF = 1,

	ON = 2,

	DOZE = 3,

	DOZE_SUSPEND = 4,

	VR = 5,

	ON_SUSPEND = 6
}

interface NativeDisplayManager_DisplaysInfo {
	displaysLength: number;
	displaysInfo: interop.Pointer | interop.Reference<NativeDisplayManager_DisplayInfo> | null;
}
declare var NativeDisplayManager_DisplaysInfo: interop.StructType<NativeDisplayManager_DisplaysInfo>;

declare const enum NativeDisplayManager_ErrorCode {

	OK = 0,

	ERROR_NO_PERMISSION = 201,

	ERROR_NOT_SYSTEM_APP = 202,

	ERROR_INVALID_PARAM = 401,

	ERROR_DEVICE_NOT_SUPPORTED = 801,

	ERROR_INVALID_SCREEN = 1400001,

	ERROR_INVALID_CALL = 1400002,

	ERROR_SYSTEM_ABNORMAL = 1400003,

	ERROR_ILLEGAL_PARAM = 1400004
}

declare const enum NativeDisplayManager_FoldDisplayMode {

	UNKNOWN = 0,

	FULL = 1,

	MAIN = 2,

	SUB = 3,

	COORDINATION = 4
}

declare const enum NativeDisplayManager_Orientation {

	PORTRAIT = 0,

	LANDSCAPE = 1,

	PORTRAIT_INVERTED = 2,

	LANDSCAPE_INVERTED = 3,

	UNKNOWN = 4
}

interface NativeDisplayManager_Rect {
	left: number;
	top: number;
	width: number;
	height: number;
}
declare var NativeDisplayManager_Rect: interop.StructType<NativeDisplayManager_Rect>;

declare const enum NativeDisplayManager_Rotation {

	ROTATION_0 = 0,

	ROTATION_90 = 1,

	ROTATION_180 = 2,

	ROTATION_270 = 3
}

declare const enum NativeDisplayManager_SourceMode {

	NONE = 0,

	MAIN = 1,

	MIRROR = 2,

	EXTEND = 3,

	ALONE = 4
}

interface NativeDisplayManager_WaterfallDisplayAreaRects {
	left: NativeDisplayManager_Rect;
	top: NativeDisplayManager_Rect;
	right: NativeDisplayManager_Rect;
	bottom: NativeDisplayManager_Rect;
}
declare var NativeDisplayManager_WaterfallDisplayAreaRects: interop.StructType<NativeDisplayManager_WaterfallDisplayAreaRects>;

declare const OH_DISPLAY_NAME_LENGTH: number;

declare function OH_NativeDisplayManager_CaptureScreenPixelmap(displayId: number, pixelMap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_CreateAllDisplays(allDisplays: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<NativeDisplayManager_DisplaysInfo> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_CreateAvailableArea(displayId: number, availableArea: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<NativeDisplayManager_Rect> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_CreateDefaultDisplayCutoutInfo(cutoutInfo: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<NativeDisplayManager_CutoutInfo> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_CreateDisplayById(displayId: number, displayInfo: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<NativeDisplayManager_DisplayInfo> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_CreatePrimaryDisplay(displayInfo: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<NativeDisplayManager_DisplayInfo> | null> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_DestroyAllDisplays(allDisplays: interop.Pointer | interop.Reference<NativeDisplayManager_DisplaysInfo> | ArrayBufferLike | ArrayBufferView | NativeDisplayManager_DisplaysInfo | null): void;

declare function OH_NativeDisplayManager_DestroyAvailableArea(availableArea: interop.Pointer | interop.Reference<NativeDisplayManager_Rect> | ArrayBufferLike | ArrayBufferView | NativeDisplayManager_Rect | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_DestroyDefaultDisplayCutoutInfo(cutoutInfo: interop.Pointer | interop.Reference<NativeDisplayManager_CutoutInfo> | ArrayBufferLike | ArrayBufferView | NativeDisplayManager_CutoutInfo | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_DestroyDisplay(displayInfo: interop.Pointer | interop.Reference<NativeDisplayManager_DisplayInfo> | ArrayBufferLike | ArrayBufferView | NativeDisplayManager_DisplayInfo | null): void;

declare function OH_NativeDisplayManager_GetDefaultDisplayDensityDpi(densityDpi: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayDensityPixels(densityPixels: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayDensityXdpi(xDpi: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayDensityYdpi(yDpi: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayHeight(displayHeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayId(displayId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayOrientation(displayOrientation: interop.Pointer | interop.Reference<NativeDisplayManager_Orientation> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayRefreshRate(refreshRate: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayRotation(displayRotation: interop.Pointer | interop.Reference<NativeDisplayManager_Rotation> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayScaledDensity(scaledDensity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayVirtualPixelRatio(virtualPixels: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDefaultDisplayWidth(displayWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDisplayPosition(displayId: number, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetDisplaySourceMode(displayId: number, sourceMode: interop.Pointer | interop.Reference<NativeDisplayManager_SourceMode> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_GetFoldDisplayMode(displayMode: interop.Pointer | interop.Reference<NativeDisplayManager_FoldDisplayMode> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_IsFoldable(): boolean;

declare function OH_NativeDisplayManager_RegisterAvailableAreaChangeListener(availableAreaChangeCallback: interop.FunctionReference<(p1: number) => void>, listenerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_RegisterDisplayAddListener(displayAddCallback: interop.FunctionReference<(p1: number) => void>, listenerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_RegisterDisplayChangeListener(displayChangeCallback: interop.FunctionReference<(p1: number) => void>, listenerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_RegisterDisplayRemoveListener(displayRemoveCallback: interop.FunctionReference<(p1: number) => void>, listenerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_RegisterFoldDisplayModeChangeListener(displayModeChangeCallback: interop.FunctionReference<(p1: NativeDisplayManager_FoldDisplayMode) => void>, listenerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_UnregisterAvailableAreaChangeListener(listenerIndex: number): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_UnregisterDisplayAddListener(listenerIndex: number): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_UnregisterDisplayChangeListener(listenerIndex: number): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_UnregisterDisplayRemoveListener(listenerIndex: number): NativeDisplayManager_ErrorCode;

declare function OH_NativeDisplayManager_UnregisterFoldDisplayModeChangeListener(listenerIndex: number): NativeDisplayManager_ErrorCode;

declare function OH_NativeWindowManager_RegisterKeyEventFilter(windowId: number, keyEventFilter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<Input_KeyEvent> | null) => boolean>): WindowManager_ErrorCode;

declare function OH_NativeWindowManager_RegisterMouseEventFilter(windowId: number, mouseEventFilter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<Input_MouseEvent> | null) => boolean>): WindowManager_ErrorCode;

declare function OH_NativeWindowManager_RegisterTouchEventFilter(windowId: number, touchEventFilter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<Input_TouchEvent> | null) => boolean>): WindowManager_ErrorCode;

declare function OH_NativeWindowManager_UnregisterKeyEventFilter(windowId: number): WindowManager_ErrorCode;

declare function OH_NativeWindowManager_UnregisterMouseEventFilter(windowId: number): WindowManager_ErrorCode;

declare function OH_NativeWindowManager_UnregisterTouchEventFilter(windowId: number): WindowManager_ErrorCode;

declare function OH_PictureInPicture_CreatePip(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, controllerId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PictureInPicture_CreatePipConfig(pipConfig: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PictureInPicture_DeletePip(controllerId: number): number;

declare function OH_PictureInPicture_DestroyPipConfig(pipConfig: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PictureInPicture_RegisterControlEventListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: PictureInPicture_PipControlType, p3: PictureInPicture_PipControlStatus) => void>): number;

declare function OH_PictureInPicture_RegisterLifecycleListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: PictureInPicture_PipState, p3: number) => void>): number;

declare function OH_PictureInPicture_RegisterResizeListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: number) => void>): number;

declare function OH_PictureInPicture_RegisterStartPipCallback(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: number, p3: number) => void>): number;

declare function OH_PictureInPicture_SetParentWindowId(controllerId: number, windowId: number): number;

declare function OH_PictureInPicture_SetPipControlEnabled(controllerId: number, controlType: PictureInPicture_PipControlType, enabled: boolean): number;

declare function OH_PictureInPicture_SetPipControlGroup(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, controlGroup: interop.Pointer | interop.Reference<PictureInPicture_PipControlGroup> | ArrayBufferLike | ArrayBufferView | null, controlGroupLength: number): number;

declare function OH_PictureInPicture_SetPipInitialSurfaceRect(controllerId: number, positionX: number, positionY: number, width: number, height: number): number;

declare function OH_PictureInPicture_SetPipMainWindowId(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, mainWindowId: number): number;

declare function OH_PictureInPicture_SetPipNapiEnv(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, env: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PictureInPicture_SetPipRect(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, width: number, height: number): number;

declare function OH_PictureInPicture_SetPipTemplateType(pipConfig: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pipTemplateType: PictureInPicture_PipTemplateType): number;

declare function OH_PictureInPicture_StartPip(controllerId: number): number;

declare function OH_PictureInPicture_StopPip(controllerId: number): number;

declare function OH_PictureInPicture_UnregisterAllControlEventListeners(controllerId: number): number;

declare function OH_PictureInPicture_UnregisterAllLifecycleListeners(controllerId: number): number;

declare function OH_PictureInPicture_UnregisterAllResizeListeners(controllerId: number): number;

declare function OH_PictureInPicture_UnregisterAllStartPipCallbacks(controllerId: number): number;

declare function OH_PictureInPicture_UnregisterControlEventListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: PictureInPicture_PipControlType, p3: PictureInPicture_PipControlStatus) => void>): number;

declare function OH_PictureInPicture_UnregisterLifecycleListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: PictureInPicture_PipState, p3: number) => void>): number;

declare function OH_PictureInPicture_UnregisterResizeListener(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: number) => void>): number;

declare function OH_PictureInPicture_UnregisterStartPipCallback(controllerId: number, callback: interop.FunctionReference<(p1: number, p2: number, p3: number) => void>): number;

declare function OH_PictureInPicture_UnsetPipInitialSurfaceRect(controllerId: number): number;

declare function OH_PictureInPicture_UpdatePipContentSize(controllerId: number, width: number, height: number): number;

declare function OH_PictureInPicture_UpdatePipControlStatus(controllerId: number, controlType: PictureInPicture_PipControlType, status: PictureInPicture_PipControlStatus): number;

interface OH_WindowManager_DensityInfo {
}
declare var OH_WindowManager_DensityInfo: interop.StructType<OH_WindowManager_DensityInfo>;

declare function OH_WindowManager_DensityInfo_GetCustomDensity(info: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | ArrayBufferLike | ArrayBufferView | OH_WindowManager_DensityInfo | null, density: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_DensityInfo_GetDefaultDensity(info: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | ArrayBufferLike | ArrayBufferView | OH_WindowManager_DensityInfo | null, density: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_DensityInfo_GetSystemDensity(info: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | ArrayBufferLike | ArrayBufferView | OH_WindowManager_DensityInfo | null, density: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_DensityInfo_Release(info: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | ArrayBufferLike | ArrayBufferView | OH_WindowManager_DensityInfo | null): number;

declare function OH_WindowManager_GetAllMainWindowInfo(infoList: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<WindowManager_MainWindowInfo> | null> | ArrayBufferLike | ArrayBufferView | null, mainWindowInfoSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_GetAllWindowLayoutInfoList(displayId: number, windowLayoutInfoList: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<WindowManager_Rect> | null> | ArrayBufferLike | ArrayBufferView | null, windowLayoutInfoSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_GetDensityInfoCopy(windowId: number, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_GetMainWindowSnapshot(windowIdList: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, windowIdListSize: number, config: WindowManager_WindowSnapshotConfig, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | null, p2: number) => void>): number;

declare function OH_WindowManager_GetWindowAvoidArea(windowId: number, type: WindowManager_AvoidAreaType, avoidArea: interop.Pointer | interop.Reference<WindowManager_AvoidArea> | ArrayBufferLike | ArrayBufferView | WindowManager_AvoidArea | null): number;

declare function OH_WindowManager_GetWindowProperties(windowId: number, windowProperties: interop.Pointer | interop.Reference<WindowManager_WindowProperties> | ArrayBufferLike | ArrayBufferView | WindowManager_WindowProperties | null): number;

declare function OH_WindowManager_InjectTouchEvent(windowId: number, touchEvent: interop.Pointer | interop.Reference<Input_TouchEvent> | ArrayBufferLike | ArrayBufferView | Input_TouchEvent | null, windowX: number, windowY: number): number;

declare function OH_WindowManager_IsWindowShown(windowId: number, isShow: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_LockCursor(windowId: number, isCursorFollowMovement: boolean): number;

declare function OH_WindowManager_RegisterDensityInfoChangeCallback(windowId: number, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | null) => void>): number;

declare function OH_WindowManager_ReleaseAllMainWindowInfo(infoList: interop.Pointer | interop.Reference<WindowManager_MainWindowInfo> | ArrayBufferLike | ArrayBufferView | WindowManager_MainWindowInfo | null): void;

declare function OH_WindowManager_ReleaseAllWindowLayoutInfoList(windowLayoutInfoList: interop.Pointer | interop.Reference<WindowManager_Rect> | ArrayBufferLike | ArrayBufferView | WindowManager_Rect | null): void;

declare function OH_WindowManager_ReleaseMainWindowSnapshot(snapshotPixelMapList: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): void;

declare function OH_WindowManager_SetWindowBackgroundColor(windowId: number, color: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_WindowManager_SetWindowBrightness(windowId: number, brightness: number): number;

declare function OH_WindowManager_SetWindowFocusable(windowId: number, isFocusable: boolean): number;

declare function OH_WindowManager_SetWindowKeepScreenOn(windowId: number, isKeepScreenOn: boolean): number;

declare function OH_WindowManager_SetWindowNavigationBarEnabled(windowId: number, enabled: boolean, enableAnimation: boolean): number;

declare function OH_WindowManager_SetWindowPrivacyMode(windowId: number, isPrivacy: boolean): number;

declare function OH_WindowManager_SetWindowStatusBarColor(windowId: number, color: number): number;

declare function OH_WindowManager_SetWindowStatusBarEnabled(windowId: number, enabled: boolean, enableAnimation: boolean): number;

declare function OH_WindowManager_SetWindowTouchable(windowId: number, isTouchable: boolean): number;

declare function OH_WindowManager_ShowWindow(windowId: number): number;

declare function OH_WindowManager_Snapshot(windowId: number, pixelMap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): number;

declare function OH_WindowManager_UnlockCursor(windowId: number): number;

declare function OH_WindowManager_UnregisterDensityInfoChangeCallback(windowId: number, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<OH_WindowManager_DensityInfo> | null) => void>): number;

declare const enum PictureInPicture_PipControlGroup {

	PLAY_VIDEO_PREVIOUS_NEXT = 101,

	PLAY_FAST_FORWARD_BACKWARD = 102,

	CALL_MICROPHONE_SWITCH = 201,

	CALL_HANG_UP_BUTTON = 202,

	CALL_CAMERA_SWITCH = 203,

	CALL_MUTE_SWITCH = 204,

	MEETING_HANG_UP_BUTTON = 301,

	MEETING_CAMERA_SWITCH = 302,

	MEETING_MUTE_SWITCH = 303,

	MEETING_MICROPHONE_SWITCH = 304,

	LIVE_VIDEO_PLAY_PAUSE = 401,

	LIVE_MUTE_SWITCH = 402
}

declare const enum PictureInPicture_PipControlStatus {

	PLAY = 1,

	PAUSE = 0,

	OPEN = 1,

	CLOSE = 0
}

declare const enum PictureInPicture_PipControlType {

	VIDEO_PLAY_PAUSE = 0,

	VIDEO_PREVIOUS = 1,

	VIDEO_NEXT = 2,

	FAST_FORWARD = 3,

	FAST_BACKWARD = 4,

	HANG_UP_BUTTON = 5,

	MICROPHONE_SWITCH = 6,

	CAMERA_SWITCH = 7,

	MUTE_SWITCH = 8
}

declare const enum PictureInPicture_PipState {

	ABOUT_TO_START = 1,

	STARTED = 2,

	ABOUT_TO_STOP = 3,

	STOPPED = 4,

	ABOUT_TO_RESTORE = 5,

	ERROR = 6
}

declare const enum PictureInPicture_PipTemplateType {

	PLAY = 0,

	CALL = 1,

	MEETING = 2,

	LIVE = 3
}

interface WindowManager_AvoidArea {
	topRect: WindowManager_Rect;
	leftRect: WindowManager_Rect;
	rightRect: WindowManager_Rect;
	bottomRect: WindowManager_Rect;
}
declare var WindowManager_AvoidArea: interop.StructType<WindowManager_AvoidArea>;

declare const enum WindowManager_AvoidAreaType {

	SYSTEM = 0,

	CUTOUT = 1,

	SYSTEM_GESTURE = 2,

	KEYBOARD = 3,

	NAVIGATION_INDICATOR = 4
}

declare const enum WindowManager_ErrorCode {

	OK = 0,

	WINDOW_MANAGER_ERRORCODE_NO_PERMISSION = 201,

	WINDOW_MANAGER_ERRORCODE_INVALID_PARAM = 401,

	WINDOW_MANAGER_ERRORCODE_DEVICE_NOT_SUPPORTED = 801,

	INVAILD_WINDOW_ID = 1000,

	SERVICE_ERROR = 2000,

	WINDOW_MANAGER_ERRORCODE_STATE_ABNORMAL = 1300002,

	WINDOW_MANAGER_ERRORCODE_SYSTEM_ABNORMAL = 1300003,

	WINDOW_MANAGER_ERRORCODE_PIP_DESTROY_FAILED = 1300011,

	WINDOW_MANAGER_ERRORCODE_PIP_STATE_ABNORMAL = 1300012,

	WINDOW_MANAGER_ERRORCODE_PIP_CREATE_FAILED = 1300013,

	WINDOW_MANAGER_ERRORCODE_PIP_INTERNAL_ERROR = 1300014,

	WINDOW_MANAGER_ERRORCODE_PIP_REPEATED_OPERATION = 1300015,

	WINDOW_MANAGER_ERRORCODE_INCORRECT_PARAM = 1300016
}

interface WindowManager_MainWindowInfo {
	displayId: number;
	windowId: number;
	showing: boolean;
	label: string | null;
}
declare var WindowManager_MainWindowInfo: interop.StructType<WindowManager_MainWindowInfo>;

interface WindowManager_Rect {
	posX: number;
	posY: number;
	width: number;
	height: number;
}
declare var WindowManager_Rect: interop.StructType<WindowManager_Rect>;

interface WindowManager_WindowProperties {
	windowRect: WindowManager_Rect;
	drawableRect: WindowManager_Rect;
	type: WindowManager_WindowType;
	isFullScreen: boolean;
	isLayoutFullScreen: boolean;
	focusable: boolean;
	touchable: boolean;
	brightness: number;
	isKeepScreenOn: boolean;
	isPrivacyMode: boolean;
	isTransparent: boolean;
	id: number;
	displayId: number;
}
declare var WindowManager_WindowProperties: interop.StructType<WindowManager_WindowProperties>;

interface WindowManager_WindowSnapshotConfig {
	useCache: boolean;
}
declare var WindowManager_WindowSnapshotConfig: interop.StructType<WindowManager_WindowSnapshotConfig>;

declare const enum WindowManager_WindowType {

	APP = 0,

	MAIN = 1,

	FLOAT = 8,

	DIALOG = 16
}

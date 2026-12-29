/**
 * Modules of the NativeScript HarmonyOS runtime. Its `interop` additions are the Linux runtime's.
 */
declare module 'ns:arkts' {
	/** What the app's ArkTS exposed. Empty in workers. */
	interface Host {
		/** The UIAbility. */
		ability: any;
		/** The ability's UIAbilityContext. */
		context: any;
		/** window.WindowStage, from `windowStageCreate`. */
		windowStage: any;
		/** The page's UIContext, from `content`. */
		uiContext: any;
		/** The page's NodeContent, from `content`. */
		content: any;
		[name: string]: any;
	}

	const host: Host;

	interface Events {
		launch: (want: any, launchParam: any) => void;
		newWant: (want: any, launchParam: any) => void;
		windowStageCreate: (stage: any) => void;
		windowStageDestroy: () => void;
		/** The page is there to add nodes to. */
		content: (content: any) => void;
		foreground: () => void;
		background: () => void;
		/** Return true to handle it. */
		back: () => boolean | void;
		configuration: (config: any) => void;
		exit: () => void;
	}

	/** Listens to an event of the ability. An event waits for its first listener. */
	function on<K extends keyof Events>(event: K, listener: Events[K]): void;
	function on(event: string, listener: (...args: any[]) => any): void;
	function off(event: string, listener: Function): void;

	/** Loads an ArkTS module: a system one, a package, or a file of the app like `ets/Some`. */
	function load(name: string): any;

	/** Lets a JavaScript instance of an ArkTS class that ArkTS was given be collected. */
	function release(object: object): void;

	/** Calls `f` with the napi_env and napi_value pointers of `value`. */
	function withHandle<T>(value: any, f: (env: interop.Pointer, value: interop.Pointer) => T): T;

	/** The ArkUI_NodeContentHandle of an ArkTS NodeContent, by default the page's. */
	function nodeContent(content?: any): interop.Pointer;
}

declare module '@kit.*';
declare module '@ohos.*';
declare module '@hms.*';
declare module '@system.*';
declare module '@arkts.*';

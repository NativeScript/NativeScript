/**
 * The global `interop` the Android runtime keeps so existing code keeps
 * working: its two members are the modules' own objects. New code should
 * import from the modules.
 */
declare namespace interop {
	var escapeException: typeof import('ns:runtime').escapeException;
	var initializer: typeof import('ns:interop').initializer;
}

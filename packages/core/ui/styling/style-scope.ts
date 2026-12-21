import { getNativeScriptGlobals } from '../../globals/global-utils';
import { ViewBase } from '../core/view-base';
import { View } from '../core/view';
import { _evaluateCssVariableExpression, _evaluateCssExpressions as evaluateCssExpressions, _expandPendingCssShorthand, _isCssPendingSubstitution, _isCssValueStillApplied, _reevaluateLocalCssExpressions, _setLocalCssShorthandValue, _substituteCssShorthand, _SubstitutedCssShorthand, CssPendingSubstitution, isCssVariable, isCssVariableExpression, isCssCalcExpression } from '../core/properties';
import { unsetValue } from '../core/properties/property-shared';
import * as ReworkCSS from '../../css';

import { RuleSet, StyleSheetSelectorScope, SelectorCore, SelectorTier, SelectorsMatch, ChangeMap, Changes, fromAstNode, Node, matchMediaQueryString, matchSelectorCandidates } from './css-selector';
import { Trace } from './styling-shared';
import { isEvaluableMediaQuery } from '../../css-mediaquery';
import { File, knownFolders, path } from '../../file-system';
import { Application, CssChangedEventData, LoadAppCSSEventData } from '../../application';
import { profile } from './styling-profile';

import { Keyframes, KeyframeAnimationInfo, KeyframeAnimation, KeyframeInfo } from '../animation/keyframe-animation';

import { CssAnimationParser } from './css-animation-parser';
import { sanitizeModuleName } from '../../utils/common';
import { appRelativePath } from '../../utils/file-url';
import { resolveModuleName } from '../../module-name-resolver';
import { compareLayerRanks, parseLayerImport, parseLayerNames, rankLayers, type LayerDeclaration, type LayerPath } from '../../css/cascade-layer';
import { cssTreeParse } from '../../css/css-tree-parser';
import { CSS3Parser } from '../../css/CSS3Parser';
import { CSSNativeScript } from '../../css/CSSNativeScript';
import { parse as parseCss } from '../../css/lib/parse';
// @ts-ignore apps resolve this at runtime with path alias in project bundlers
import appConfig from '~/package.json';

let parser: 'rework' | 'nativescript' | 'css-tree' = 'css-tree';
try {
	if (appConfig) {
		if (appConfig.cssParser === 'rework') {
			parser = 'rework';
		} else if (appConfig.cssParser === 'nativescript') {
			parser = 'nativescript';
		}
	}
} catch (e) {
	//
}

type KeyframesMap = Map<string, Keyframes[]>;

let applicationCssLayers: LayerDeclaration[] = [];
interface AdditionalStylesheet {
	selectors: RuleSet[];
	keyframes: Keyframes[];
	layers: LayerDeclaration[];
	tag?: string | number;
	scopedTag?: string;
}
const applicationAdditionalStylesheets: AdditionalStylesheet[] = [];

let mergedApplicationCssSelectors: RuleSet[] = [];
let applicationCssSelectors: RuleSet[] = [];
let mergedApplicationCssSelectorsInvalid = false;

let mergedApplicationCssKeyframes: Keyframes[] = [];
let applicationCssKeyframes: Keyframes[] = [];
let mergedApplicationCssKeyframesInvalid = false;

let applicationCssSelectorVersion = 0;

/**
 * Shared index over the application stylesheets, built once for all style scopes.
 * Tagged rules stay in it and are filtered out at match time - see `matchSelectorCandidates`.
 */
let applicationSelectorScope: StyleSheetSelectorScope<any> = null;
let applicationSelectorScopeVersion = -1;
let applicationSelectorScopeRuleCount = 0;
let applicationSelectorsHaveScopedTags = false;
/** Bumped when the application rules change in a way an append cannot express. */
let applicationSelectorsResetVersion = 0;
let applicationSelectorScopeResetVersion = -1;

const tagToScopeTag: Map<string | number, string> = new Map();
let currentScopeTag: string = null;

const animationsSymbol = Symbol('animations');
const animationVariablesSymbol = Symbol('animationVariables');
const keyframeVariablesSymbol = Symbol('keyframeVariables');

function isAnimationDeclaration(declaration: { property: string }): boolean {
	return declaration.property.startsWith('animation');
}

function keyframesUseVariables(keyframes: Keyframes): boolean {
	return keyframes.keyframes.some((keyframe) => keyframe.declarations.some((declaration) => typeof declaration.value === 'string' && isCssVariableExpression(declaration.value)));
}

function keyframesArrayFromCSS(keyframes: Keyframes, view?: ViewBase): KeyframeInfo[] | null {
	let unparsed = keyframes.keyframes;
	if (view) {
		unparsed = unparsed.map((keyframe) => ({
			values: keyframe.values,
			declarations: keyframe.declarations.map(({ property, value }) => ({ property, value: _evaluateCssVariableExpression(view, property, value) })),
		}));
	}

	try {
		return CssAnimationParser.keyframesArrayFromCSS(unparsed);
	} catch (e) {
		Trace.write(`Failed to parse keyframes [${keyframes.name}]${view ? ` for ${view}` : ''}. ${e}`, Trace.categories.Animation, Trace.messageType.warn);

		return null;
	}
}
const kebabCasePattern = /-([a-z])/g;
const kebabCaseReplacementFunc = (g: string) => g[1].toUpperCase();

function evaluateCssVariable(view: ViewBase, name: string, value: string): string | null {
	const evaluated = evaluateCssExpressions(view, name, value);

	return evaluated === unsetValue ? null : evaluated;
}

function settleCssVariables(view: ViewBase, cssExpsProperties: Record<string, string>) {
	let names: string[];
	for (const property in cssExpsProperties) {
		if (isCssVariable(property)) {
			if (!names) {
				names = [];
			}
			names.push(property);
			view.style.setScopedCssVariable(property, evaluateCssVariable(view, property, cssExpsProperties[property]));
		}
	}
	if (!names || names.length < 2 || !hasForwardCssVariableReference(names, cssExpsProperties)) {
		return;
	}

	for (let pass = 1; pass < names.length; pass++) {
		let changed = false;
		for (const name of names) {
			const value = evaluateCssVariable(view, name, cssExpsProperties[name]);
			if (value !== view.style.getCssVariable(name)) {
				view.style.setScopedCssVariable(name, value);
				changed = true;
			}
		}
		if (!changed) {
			return;
		}
	}
}

function hasForwardCssVariableReference(names: string[], values: Record<string, string>): boolean {
	for (let i = 0; i < names.length; i++) {
		const value = values[names[i]];
		for (let j = i + 1; j < names.length; j++) {
			const ref = `var(${names[j]}`;
			let at = value.indexOf(ref);
			while (at !== -1) {
				const next = value[at + ref.length];
				if (next === ')' || next === ',' || next === ' ' || next === undefined) {
					return true;
				}
				at = value.indexOf(ref, at + 1);
			}
		}
	}

	return false;
}

/**
 * Only marks the merged list dirty - it is rebuilt on next read, since frameworks
 * register stylesheets one call at a time.
 */
export function mergeCssSelectors(): void {
	mergedApplicationCssSelectorsInvalid = true;
}

export function mergeCssKeyframes(): void {
	mergedApplicationCssKeyframesInvalid = true;
}

function getMergedApplicationCssSelectors(): RuleSet[] {
	if (mergedApplicationCssSelectorsInvalid) {
		mergedApplicationCssSelectorsInvalid = false;
		mergedApplicationCssSelectors = mergeAdditionalCss(applicationCssSelectors, (stylesheet) => stylesheet.selectors);
	}

	return mergedApplicationCssSelectors;
}

function getMergedApplicationCssKeyframes(): Keyframes[] {
	if (mergedApplicationCssKeyframesInvalid) {
		mergedApplicationCssKeyframesInvalid = false;
		mergedApplicationCssKeyframes = mergeAdditionalCss(applicationCssKeyframes, (stylesheet) => stylesheet.keyframes);
	}

	return mergedApplicationCssKeyframes;
}

function getApplicationSelectorScope(): StyleSheetSelectorScope<any> {
	if (applicationSelectorScopeVersion === applicationCssSelectorVersion) {
		return applicationSelectorScope;
	}

	const rulesets = getMergedApplicationCssSelectors();
	const canAppend = applicationSelectorScope && applicationSelectorScopeResetVersion === applicationSelectorsResetVersion && rulesets.length >= applicationSelectorScopeRuleCount;

	if (canAppend) {
		applicationSelectorScope.appendRulesets(rulesets, applicationSelectorScopeRuleCount);
	} else {
		applicationSelectorScope = rulesets.length > 0 ? new StyleSheetSelectorScope(rulesets, SelectorTier.Application) : null;
		applicationSelectorsHaveScopedTags = false;
		applicationSelectorScopeRuleCount = 0;
	}

	for (let i = applicationSelectorScopeRuleCount, length = rulesets.length; i < length; i++) {
		if (rulesets[i].scopedTag) {
			applicationSelectorsHaveScopedTags = true;
			break;
		}
	}

	applicationSelectorScopeRuleCount = rulesets.length;
	applicationSelectorScopeVersion = applicationCssSelectorVersion;
	applicationSelectorScopeResetVersion = applicationSelectorsResetVersion;

	return applicationSelectorScope;
}

function mergeAdditionalCss<T>(base: T[], select: (stylesheet: AdditionalStylesheet) => T[]): T[] {
	const merged = base.slice();
	for (const stylesheet of applicationAdditionalStylesheets) {
		for (const item of select(stylesheet)) {
			merged.push(item);
		}
	}
	return merged;
}

class CSSSource {
	private _selectors: RuleSet[] = [];
	private _keyframes: Keyframes[] = [];
	public readonly layers: LayerDeclaration[] = [];

	private constructor(
		private _ast: ReworkCSS.SyntaxTree,
		private _url: string,
		private _file: string,
		private _source: string,
		private _layer?: LayerPath,
	) {
		this.parse();
	}

	public static fromDetect(cssOrAst: any, fileName?: string, layer?: LayerPath): CSSSource {
		if (typeof cssOrAst === 'string') {
			// raw-loader
			return CSSSource.fromSource(cssOrAst, fileName, layer);
		} else if (typeof cssOrAst === 'object') {
			if (cssOrAst.default) {
				cssOrAst = cssOrAst.default;
			}

			if (cssOrAst.type === 'stylesheet' && cssOrAst.stylesheet && cssOrAst.stylesheet.rules) {
				// css-loader
				return CSSSource.fromAST(cssOrAst, fileName, layer);
			}
		}

		// css2json-loader
		return CSSSource.fromSource(cssOrAst.toString(), fileName, layer);
	}

	public static fromURI(uri: string, layer?: LayerPath): CSSSource {
		// webpack modules require all file paths to be relative to /app folder
		const appRelativeUri = CSSSource.pathRelativeToApp(uri);
		const sanitizedModuleName = sanitizeModuleName(appRelativeUri);
		const resolvedModuleName = resolveModuleName(sanitizedModuleName, 'css');

		try {
			const cssOrAst = global.loadModule(resolvedModuleName, true);
			if (cssOrAst) {
				return CSSSource.fromDetect(cssOrAst, resolvedModuleName, layer);
			}
		} catch (e) {
			if (Trace.isEnabled()) {
				Trace.write(`Could not load CSS from ${uri}: ${e}`, Trace.categories.Error, Trace.messageType.warn);
			}
		}

		return CSSSource.fromFile(appRelativeUri, layer);
	}

	private static pathRelativeToApp(uri: string): string {
		if (!uri.startsWith('/')) {
			return uri;
		}

		const appPath = knownFolders.currentApp().path;
		if (!uri.startsWith(appPath)) {
			Trace.write(`${uri} does not start with ${appPath}`, Trace.categories.Error, Trace.messageType.error);

			return uri;
		}

		const relativeUri = `.${uri.substring(appPath.length)}`;

		return relativeUri;
	}

	public static fromFile(url: string, layer?: LayerPath): CSSSource {
		// .scss, .sass, etc. css files in vanilla app are usually compiled to .css so we will try to load a compiled file first.
		const cssFileUrl = url.replace(/\..\w+$/, '.css');
		if (cssFileUrl !== url) {
			const cssFile = CSSSource.resolveCSSPathFromURL(cssFileUrl);
			if (cssFile) {
				return new CSSSource(undefined, url, cssFile, undefined, layer);
			}
		}

		const file = CSSSource.resolveCSSPathFromURL(url);

		return new CSSSource(undefined, url, file, undefined, layer);
	}

	public static fromFileImport(url: string, importSource: string, layer?: LayerPath): CSSSource {
		const file = CSSSource.resolveCSSPathFromURL(url, importSource);

		return new CSSSource(undefined, url, file, undefined, layer);
	}

	@profile
	public static resolveCSSPathFromURL(url: string, importSource?: string): string {
		const app = knownFolders.currentApp().path;
		const file = resolveFileNameFromUrl(url, app, File.exists, importSource);

		return file;
	}

	public static fromSource(source: string, url?: string, layer?: LayerPath): CSSSource {
		return new CSSSource(undefined, url, undefined, source, layer);
	}

	public static fromAST(ast: ReworkCSS.SyntaxTree, url?: string, layer?: LayerPath): CSSSource {
		return new CSSSource(ast, url, undefined, undefined, layer);
	}

	get selectors(): RuleSet[] {
		return this._selectors;
	}

	get keyframes(): Keyframes[] {
		return this._keyframes;
	}

	get source(): string {
		return this._source;
	}

	@profile
	private load(): void {
		// The resolved CSS path may not exist on disk, e.g. on Windows app.css is bundled into the
		// JS (applied via addTaggedAdditionalCSS) and never deployed as a standalone file, so
		// resolveFileNameFromUrl falls back to a non-existent candidate path. Calling readTextSync()
		// on a missing file aborts the runtime (a native panic that bypasses JS try/catch) rather than
		// throwing a catchable error, so guard with File.exists() before reading.
		if (!this._file || !File.exists(this._file)) {
			return;
		}
		const file = File.fromPath(this._file);
		this._source = file.readTextSync();
	}

	@profile
	private parse(): void {
		try {
			if (!this._ast) {
				if (!this._source && this._file) {
					this.load();
				}
				// [object Object] check guards against empty app.css file
				if (this._source && this.source !== '[object Object]') {
					this.parseCSSAst();
				}
			}
			if (this._ast) {
				this.createSelectorsAndKeyframes();
			} else {
				this._selectors = [];
			}
		} catch (e) {
			if (Trace.isEnabled()) {
				Trace.write('Css styling failed: ' + e, Trace.categories.Style, Trace.messageType.error);
			}
			this._selectors = [];
		}
	}

	@profile
	private parseCSSAst(): void {
		if (this._source) {
			if (__CSS_PARSER__ === 'css-tree') {
				this._ast = cssTreeParse(this._source, this._file);
			} else if (__CSS_PARSER__ === 'nativescript') {
				const cssparser = new CSS3Parser(this._source);
				const stylesheet = cssparser.parseAStylesheet();
				const cssNS = new CSSNativeScript();
				this._ast = cssNS.parseStylesheet(stylesheet);
			} else if (__CSS_PARSER__ === 'rework') {
				this._ast = parseCss(this._source, { source: this._file });
			}
		}
	}

	@profile
	private createSelectorsAndKeyframes() {
		if (this._ast) {
			const nodes = this._ast.stylesheet.rules;

			const rulesets: RuleSet[] = [];
			const keyframes: Keyframes[] = [];

			_populateRules(nodes, rulesets, keyframes, undefined, this._layer, this.layers);

			if (rulesets && rulesets.length) {
				rulesets.forEach((rule) => {
					rule[animationsSymbol] = CssAnimationParser.keyframeAnimationsFromCSSDeclarations(rule.declarations);
					if (rule[animationsSymbol] && rule.declarations.some((declaration) => isAnimationDeclaration(declaration) && isCssVariableExpression(declaration.value))) {
						rule[animationVariablesSymbol] = true;
					}
				});
			}

			this._selectors = rulesets;
			this._keyframes = keyframes;
		}
	}

	toString(): string {
		return this._file || this._url || '(in-memory)';
	}
}

export function _populateRules(nodes: ReworkCSS.Node[], rulesets: RuleSet[], keyframes: Keyframes[], mediaQueryString?: string | string[], layerPath?: LayerPath, layers: LayerDeclaration[] = [], topLevel = true): void {
	for (const node of nodes) {
		if (!node) {
			continue;
		}
		if (node.type === 'import' && topLevel) {
			const imported = parseLayerImport((node as ReworkCSS.Import).import);
			if (!imported?.url) {
				continue;
			}

			const childPath = imported.layer ? [...(layerPath ?? []), ...imported.layer] : layerPath;
			if (imported.layer) {
				layers.push({ path: childPath, mediaQuery: mediaQueryString });
			}
			const source = (node as ReworkCSS.Import).position?.source;
			const sheet = source ? CSSSource.fromFileImport(imported.url, source, childPath) : CSSSource.fromURI(imported.url, childPath);
			rulesets.push(...sheet.selectors);
			keyframes.push(...sheet.keyframes);
			layers.push(...sheet.layers);
		} else if (isKeyframe(node)) {
			const keyframeRule: Keyframes = {
				name: node.name,
				keyframes: node.keyframes,
				mediaQueryString,
				layerPath,
			};

			keyframes.push(keyframeRule);
		} else if (isMedia(node)) {
			// A query the runtime cannot evaluate never matches, so its rules are dead weight
			if (!isEvaluableMediaQuery(node.media)) {
				Trace.write(`Dropping '@media ${node.media}': the runtime cannot evaluate it`, Trace.categories.MediaQuery, Trace.messageType.warn);
				continue;
			}

			const compositeMediaQuery = mediaQueryString ? [...(Array.isArray(mediaQueryString) ? mediaQueryString : [mediaQueryString]), node.media] : node.media;
			_populateRules(node.rules, rulesets, keyframes, compositeMediaQuery, layerPath, layers, false);
		} else if (isLayer(node)) {
			const names = parseLayerNames(node.layer ?? '');
			if (!names || (node.rules && names.length > 1)) {
				continue;
			}

			if (node.rules) {
				const childPath = [...(layerPath ?? []), ...(names[0] ?? [Symbol()])];
				layers.push({ path: childPath, mediaQuery: mediaQueryString });
				_populateRules(node.rules, rulesets, keyframes, mediaQueryString, childPath, layers, false);
			} else {
				for (const name of names) {
					layers.push({ path: [...(layerPath ?? []), ...name], mediaQuery: mediaQueryString });
				}
			}
		} else if (isRule(node)) {
			const ruleset = fromAstNode(node);
			ruleset.mediaQueryString = mediaQueryString;
			if (layerPath?.length) {
				ruleset.layerPath = layerPath;
			}

			rulesets.push(ruleset);
		}
	}
}

function removeTaggedStylesheets(tag: string | number): number {
	let index = -1;
	for (let i = applicationAdditionalStylesheets.length - 1; i >= 0; i--) {
		if (applicationAdditionalStylesheets[i].tag === tag) {
			applicationAdditionalStylesheets.splice(i, 1);
			index = i;
		}
	}
	return index;
}

function invalidateAdditionalCss(reset: boolean): void {
	if (reset) {
		applicationSelectorsResetVersion++;
	}
	mergeCssSelectors();
	mergeCssKeyframes();
	applicationCssSelectorVersion++;
}

export function removeTaggedAdditionalCSS(tag: string | number): boolean {
	const removed = removeTaggedStylesheets(tag) !== -1;
	if (removed) {
		invalidateAdditionalCss(true);
	}
	return removed;
}

function registerAdditionalStylesheet(sheet: CSSSource, tag?: string | number, replace = false): boolean {
	const { selectors, keyframes, layers } = sheet;
	const index = replace ? removeTaggedStylesheets(tag) : -1;
	const hasContent = selectors.length > 0 || keyframes.length > 0 || layers.length > 0;
	if (hasContent) {
		const scopedTag = currentScopeTag || tagToScopeTag.get(tag);
		if (scopedTag && tag != null) {
			tagToScopeTag.set(tag, scopedTag);
		}
		for (const entry of selectors) {
			entry.tag = tag;
			entry.scopedTag = scopedTag;
		}
		for (const entry of keyframes) {
			entry.tag = tag;
			entry.scopedTag = scopedTag;
		}
		const stylesheet = { selectors, keyframes, layers, tag, scopedTag };
		applicationAdditionalStylesheets.splice(index === -1 ? applicationAdditionalStylesheets.length : index, 0, stylesheet);
	}
	if (hasContent || index !== -1) {
		invalidateAdditionalCss(index !== -1);
		return true;
	}
	return false;
}

export function addTaggedAdditionalCSS(cssText: string, tag?: string | number): boolean {
	return registerAdditionalStylesheet(CSSSource.fromDetect(cssText), tag);
}

/** Replace a tagged stylesheet at its existing cascade position. */
export function replaceTaggedAdditionalCSS(css: string | ReworkCSS.SyntaxTree, tag: string | number): boolean {
	return registerAdditionalStylesheet(CSSSource.fromDetect(css), tag, true);
}

const onCssChanged = profile('"style-scope".onCssChanged', (args: CssChangedEventData) => {
	if (args.cssText) {
		registerAdditionalStylesheet(CSSSource.fromSource(args.cssText, args.cssFile));
	} else if (args.cssFile) {
		loadCss(args.cssFile, null, null);
	}
});

function onLiveSync(args: CssChangedEventData): void {
	loadCss(Application.getCssFileName(), null, null);
}

const loadCss = profile(`"style-scope".loadCss`, (cssModule: string): void => {
	if (!cssModule) {
		return;
	}

	// safely remove "./" as global CSS should be resolved relative to app folder
	if (cssModule.startsWith('./')) {
		cssModule = cssModule.substring(2);
	}

	const { selectors, keyframes, layers } = CSSSource.fromURI(cssModule);
	let updated = false;

	// Check for existing application css selectors too in case the app is undergoing a live-sync
	if (selectors.length > 0 || applicationCssSelectors.length > 0) {
		// The base stylesheet is replaced rather than appended to.
		applicationSelectorsResetVersion++;
		applicationCssSelectors = selectors;
		mergeCssSelectors();
		updated = true;
	}

	// Check for existing application css keyframes too in case the app is undergoing a live-sync
	if (keyframes.length > 0 || applicationCssKeyframes.length > 0) {
		applicationCssKeyframes = keyframes;
		mergeCssKeyframes();
		updated = true;
	}

	if (layers.length || applicationCssLayers.length) {
		applicationCssLayers = layers;
		updated = true;
	}

	if (updated) {
		applicationCssSelectorVersion++;
	}
});

getNativeScriptGlobals().events.on('cssChanged', <any>onCssChanged);
getNativeScriptGlobals().events.on('livesync', onLiveSync);

// Call to this method is injected in the application in:
//  - no-snapshot - code injected in app.ts by [bundle-config-loader](https://github.com/NativeScript/nativescript-dev-webpack/blob/9b1e34d8ef838006c9b575285c42d2304f5f02b5/bundle-config-loader.ts#L85-L92)
//  - with-snapshot - code injected in snapshot bundle by [NativeScriptSnapshotPlugin](https://github.com/NativeScript/nativescript-dev-webpack/blob/48b26f412fd70c19dc0b9c7763e08e9505a0ae11/plugins/NativeScriptSnapshotPlugin/index.js#L48-L56)
// Having the app.css loaded in snapshot provides significant boost in startup (when using the ns-theme ~150 ms). However, because app.css is resolved at build-time,
// when the snapshot is created - there is no way to use file qualifiers or change the name of on app.css
export const loadAppCSS = profile('"style-scope".loadAppCSS', (args: LoadAppCSSEventData) => {
	loadCss(args.cssFile, null, null);
	getNativeScriptGlobals().events.off('loadAppCss', loadAppCSS);
});

if (Application.hasLaunched()) {
	loadAppCSS(
		{
			eventName: 'loadAppCss',
			object: Application,
			cssFile: Application.getCssFileName(),
		},
		null,
		null,
	);
} else {
	getNativeScriptGlobals().events.on('loadAppCss', loadAppCSS);
}

function trackedNamesEqual(a: Set<string> | undefined, b: Set<string> | undefined): boolean {
	if (a === b) {
		return true;
	}

	if (!a || !b || a.size !== b.size) {
		return false;
	}

	for (const name of a) {
		if (!b.has(name)) {
			return false;
		}
	}

	return true;
}

/** Two empty maps compare equal even when they are different objects. */
function changeMapsEqual(applied: Readonly<ChangeMap<ViewBase>>, current: ChangeMap<ViewBase>): boolean {
	if (applied === current) {
		return true;
	}

	if (applied.size !== current.size) {
		return false;
	}

	for (const [view, changes] of applied) {
		const currentChanges: Changes = current.get(view);
		if (!currentChanges || !trackedNamesEqual(changes.attributes, currentChanges.attributes) || !trackedNamesEqual(changes.pseudoClasses, currentChanges.pseudoClasses)) {
			return false;
		}
	}

	return true;
}

export class CssState {
	static emptyChangeMap: Readonly<ChangeMap<ViewBase>> = Object.freeze(new Map());
	static emptyPropertyBag: Record<string, unknown> = {};
	static emptyAnimationArray: ReadonlyArray<KeyframeAnimation> = Object.freeze([]);
	static emptyMatch: Readonly<SelectorsMatch<ViewBase>> = {
		selectors: [],
		changeMap: new Map(),
		addAttribute: () => {},
		addPseudoClass: () => {},
		properties: null,
	};

	_onDynamicStateChangeHandler: () => void;
	_appliedChangeMap: Readonly<ChangeMap<ViewBase>>;
	private _appliedPropertyValues: Record<string, unknown> = CssState.emptyPropertyBag;
	private _appliedLocalValueVersion = -1;
	_appliedAnimations: ReadonlyArray<KeyframeAnimation>;
	_appliedSelectorsVersion: number;

	_match: SelectorsMatch<ViewBase>;
	_matchInvalid: boolean;
	_playsKeyframeAnimations: boolean;

	constructor(private viewRef: WeakRef<ViewBase>) {
		this._onDynamicStateChangeHandler = () => this.updateDynamicState();
	}

	/**
	 * Called when a change had occurred that may invalidate the statically matching selectors (class, id, ancestor selectors).
	 * As a result, at some point in time, the selectors matched have to be requerried from the style scope and applied to the view.
	 */
	public onChange(): void {
		const view = this.viewRef.get();
		if (view && view.isLoaded) {
			// Matching does not read the subscriptions, so re-subscribe only when the
			// dependencies actually changed - they are usually identical.
			this.updateMatch();

			if (!changeMapsEqual(this._appliedChangeMap, this._match.changeMap)) {
				this.unsubscribeFromDynamicUpdates();
				this.subscribeForDynamicUpdates();
			}

			this.updateDynamicState();
		} else {
			this._matchInvalid = true;
		}
	}

	/**
	 * Checks whether style scope and CSS state selectors are in sync.
	 */
	public isSelectorsLatestVersionApplied(): boolean {
		const view = this.viewRef.get();
		if (!view) {
			Trace.write(`isSelectorsLatestVersionApplied returns default value "false" because "this.viewRef" cleared.`, Trace.categories.Style, Trace.messageType.warn);

			return false;
		}

		return this.viewRef.get()._styleScope.getSelectorsVersion() === this._appliedSelectorsVersion;
	}

	/**
	 * The value the cascade last resolved for a longhand, `undefined` if it resolved none.
	 * Recorded even while a local value suppresses the write.
	 */
	public _getAppliedPropertyValue(property: string): unknown {
		return this._appliedPropertyValues[property];
	}

	public onLoaded(): void {
		if (this._matchInvalid) {
			this.updateMatch();
		}
		this.subscribeForDynamicUpdates();
		this.updateDynamicState();
	}

	public onUnloaded(): void {
		this.unsubscribeFromDynamicUpdates();
		this.stopKeyframeAnimations();
	}

	@profile
	private updateMatch() {
		const view = this.viewRef.get();
		if (view && view._styleScope) {
			this._match = view._styleScope.matchSelectors(view) ?? CssState.emptyMatch;
			this._appliedSelectorsVersion = view._styleScope.getSelectorsVersion();
		} else {
			this._match = CssState.emptyMatch;
		}

		this._matchInvalid = false;
	}

	@profile
	private updateDynamicState(): void {
		const view = this.viewRef.get();
		if (!view) {
			Trace.write(`updateDynamicState not executed to view because ".viewRef" is cleared`, Trace.categories.Style, Trace.messageType.warn);

			return;
		}

		const selectors = this._match.selectors;
		const matchingSelectors: SelectorCore[] = [];
		for (let i = 0, length = selectors.length; i < length; i++) {
			const sel = selectors[i];
			if (!sel.dynamic || sel.match(view)) {
				matchingSelectors.push(sel);
			}
		}

		// Ideally we should return here if there are no matching selectors, however
		// if there are property removals, returning here would not remove them
		// this is seen in STYLE test in automated.
		// if (!matchingSelectors || matchingSelectors.length === 0) {
		// 		return;
		// }

		view._batchUpdate(() => {
			this.stopKeyframeAnimations();
			this.setPropertyValues(matchingSelectors);
			this.playKeyframeAnimations(matchingSelectors);
		});
	}

	private playKeyframeAnimations(matchingSelectors: SelectorCore[]): void {
		const animations: KeyframeAnimation[] = [];

		matchingSelectors.forEach((selector) => {
			const ruleset = selector.ruleset;
			let ruleAnimations: KeyframeAnimationInfo[] = ruleset?.[animationsSymbol];
			if (ruleAnimations && ruleset[animationVariablesSymbol]) {
				ruleAnimations = this.resolveAnimationVariables(ruleset);
			}
			if (ruleAnimations) {
				for (let animationInfo of ruleAnimations) {
					if (animationInfo[keyframeVariablesSymbol]) {
						animationInfo = this.resolveKeyframeVariables(animationInfo);
					}
					const animation = KeyframeAnimation.keyframeAnimationFromInfo(animationInfo);
					if (animation) {
						animations.push(animation);
					}
				}
			}
		});

		if ((this._playsKeyframeAnimations = animations.length > 0)) {
			const view = this.viewRef.get();
			if (!view) {
				Trace.write(`KeyframeAnimations cannot play because ".viewRef" is cleared`, Trace.categories.Animation, Trace.messageType.warn);

				return;
			}

			animations.map((animation) => animation.play(<View>view));
			Object.freeze(animations);
			this._appliedAnimations = animations;
		}
	}

	private resolveAnimationVariables(ruleset: RuleSet): KeyframeAnimationInfo[] {
		const view = this.viewRef.get();
		const scope = view?._styleScope;
		if (!scope) {
			return null;
		}

		const declarations = ruleset.declarations.filter(isAnimationDeclaration).map(({ property, value }) => ({ property, value: _evaluateCssVariableExpression(view, property, value) }));
		const animations = CssAnimationParser.keyframeAnimationsFromCSSDeclarations(declarations);
		if (animations) {
			for (const animation of animations) {
				scope._applyKeyframes(animation);
			}
		}

		return animations;
	}

	private resolveKeyframeVariables(animation: KeyframeAnimationInfo): KeyframeAnimationInfo {
		const view = this.viewRef.get();
		const resolved = Object.assign(new KeyframeAnimationInfo(), animation);
		resolved.keyframes = view ? keyframesArrayFromCSS(animation[keyframeVariablesSymbol], view) : null;

		return resolved;
	}

	private stopKeyframeAnimations(): void {
		if (!this._playsKeyframeAnimations) {
			return;
		}

		this._appliedAnimations.filter((animation) => animation.isPlaying).forEach((animation) => animation.cancel());
		this._appliedAnimations = CssState.emptyAnimationArray;

		const view = this.viewRef.get();
		if (view) {
			view.style['keyframe:rotate'] = unsetValue;
			view.style['keyframe:rotateX'] = unsetValue;
			view.style['keyframe:rotateY'] = unsetValue;
			view.style['keyframe:scaleX'] = unsetValue;
			view.style['keyframe:scaleY'] = unsetValue;
			view.style['keyframe:translateX'] = unsetValue;
			view.style['keyframe:translateY'] = unsetValue;
			view.style['keyframe:backgroundColor'] = unsetValue;
			view.style['keyframe:opacity'] = unsetValue;
		} else {
			Trace.write(`KeyframeAnimations cannot be stopped because ".viewRef" is cleared`, Trace.categories.Animation, Trace.messageType.warn);
		}

		this._playsKeyframeAnimations = false;
	}

	/**
	 * Calculate the difference between the previously applied property values,
	 * and the new set of property values that have to be applied for the provided selectors.
	 * Apply the values and ensure each property setter is called at most once to avoid excessive change notifications.
	 * @param matchingSelectors
	 */
	private setPropertyValues(matchingSelectors: SelectorCore[]): void {
		const view = this.viewRef.get();
		if (!view) {
			Trace.write(`${matchingSelectors} not set to view's property because ".viewRef" is cleared`, Trace.categories.Style, Trace.messageType.warn);
			return;
		}

		const newPropertyValues = new view.style.PropertyBag();
		for (let i = 0, length = matchingSelectors.length; i < length; i++) {
			const ruleset = matchingSelectors[i].ruleset;
			ruleset.expandLateShorthands();
			const declarations = ruleset.declarations;
			for (let j = 0, count = declarations.length; j < count; j++) {
				newPropertyValues[declarations[j].property] = declarations[j].value;
			}
		}

		const oldProperties = this._appliedPropertyValues;
		// A local write is the only thing that can drop a value the cascade already
		// applied, so the recorded values only have to be verified after one.
		const localValueVersion = view.style._localValueVersion;
		const verifyApplied = localValueVersion !== this._appliedLocalValueVersion;

		// Update values for the scope's css-variables
		view.style.resetScopedCssVariables();

		let valuesToApply: Record<string, unknown>;
		let cssExpsProperties: Record<string, string>;
		let pendingProperties: Record<string, CssPendingSubstitution>;

		for (const property in newPropertyValues) {
			const value = newPropertyValues[property];

			if (_isCssPendingSubstitution(value)) {
				// Resolvable only after the css variables below are up to date.
				if (!pendingProperties) {
					pendingProperties = {};
				}
				pendingProperties[property] = value;
				continue;
			}

			// Expanded shorthand values are already converted and may not be strings.
			const isCssExp = typeof value === 'string' && (isCssVariableExpression(value) || isCssCalcExpression(value));

			if (isCssExp) {
				// we handle css exp separately because css vars must be evaluated first
				if (!cssExpsProperties) {
					cssExpsProperties = {};
				}
				cssExpsProperties[property] = value;
				continue;
			}

			// Whatever is left in oldProperties after these loops was removed and gets unset.
			const hadOldValue = property in oldProperties;
			const unchanged = hadOldValue && oldProperties[property] === value && (!verifyApplied || _isCssValueStillApplied(view.style, property, value));
			if (hadOldValue) {
				delete oldProperties[property];
			}

			if (isCssVariable(property)) {
				// The scoped css-variables were just reset, so they always have to be re-registered.
				view.style.setScopedCssVariable(property, value);
				delete newPropertyValues[property];
				continue;
			}

			if (unchanged) {
				continue;
			}

			if (!valuesToApply) {
				valuesToApply = {};
			}
			valuesToApply[property] = value;
		}
		//we need to parse CSS vars first before evaluating css expressions
		if (cssExpsProperties) {
			settleCssVariables(view, cssExpsProperties);
		}
		for (const property in cssExpsProperties) {
			const hadOldValue = property in oldProperties;
			const oldValue = hadOldValue ? oldProperties[property] : undefined;
			if (hadOldValue) {
				delete oldProperties[property];
			}

			if (isCssVariable(property)) {
				delete newPropertyValues[property];
				continue;
			}

			const value = evaluateCssExpressions(view, property, cssExpsProperties[property]);

			if (value === unsetValue) {
				delete newPropertyValues[property];
			} else {
				// Record the evaluated value - the next diff compares against it.
				newPropertyValues[property] = value;
			}

			if (hadOldValue && oldValue === value && (!verifyApplied || _isCssValueStillApplied(view.style, property, value))) {
				continue;
			}

			if (!valuesToApply) {
				valuesToApply = {};
			}
			valuesToApply[property] = value;
		}
		// Each shorthand is resolved once, however many longhands point at it.
		let resolvedShorthands: Map<CssPendingSubstitution, Record<string, unknown>>;
		for (const property in pendingProperties) {
			const pending = pendingProperties[property];

			if (!resolvedShorthands) {
				resolvedShorthands = new Map();
			}

			let resolved = resolvedShorthands.get(pending);
			if (!resolved) {
				resolved = _expandPendingCssShorthand(view, pending);
				resolvedShorthands.set(pending, resolved);
			}

			const value = property in resolved ? resolved[property] : unsetValue;

			const hadOldValue = property in oldProperties;
			const oldValue = hadOldValue ? oldProperties[property] : undefined;
			if (hadOldValue) {
				delete oldProperties[property];
			}

			if (value === unsetValue) {
				delete newPropertyValues[property];
			} else {
				newPropertyValues[property] = value;
			}

			if (hadOldValue && oldValue === value && (!verifyApplied || _isCssValueStillApplied(view.style, property, value))) {
				continue;
			}

			if (!valuesToApply) {
				valuesToApply = {};
			}
			valuesToApply[property] = value;
		}

		// Unset removed values - the bag is keyed by longhands only, so unsetting
		// one entry cannot clear a value another one set.
		for (const property in oldProperties) {
			if (property in view.style) {
				view.style[`css:${property}`] = unsetValue;
			} else {
				const camelCasedProperty = property.replace(kebabCasePattern, kebabCaseReplacementFunc);
				view[camelCasedProperty] = unsetValue;
			}
		}
		// Set new values to the style
		for (const property in valuesToApply) {
			const value = valuesToApply[property];
			const inStyle = property in view.style;
			const camelCasedProperty = inStyle ? undefined : property.replace(kebabCasePattern, kebabCaseReplacementFunc);
			try {
				if (inStyle) {
					view.style[`css:${property}`] = value;
				} else {
					view[camelCasedProperty] = value;
				}
			} catch (e) {
				Trace.write(`Failed to apply property [${property}] with value [${value}] to ${view}. ${e.stack}`, Trace.categories.Error, Trace.messageType.error);
				delete newPropertyValues[property];
				try {
					if (inStyle) {
						view.style[`css:${property}`] = unsetValue;
					} else {
						view[camelCasedProperty] = unsetValue;
					}
				} catch (e) {
					Trace.write(`Failed to unset property [${property}] on ${view}. ${e.stack}`, Trace.categories.Error, Trace.messageType.error);
				}
			}
		}

		this._appliedPropertyValues = newPropertyValues;
		this._appliedLocalValueVersion = view.style._localValueVersion;

		// Local expressions resolved to unset fall back to the values recorded above.
		if (view.style._localCssExpressions) {
			_reevaluateLocalCssExpressions(view);
		}
	}

	private subscribeForDynamicUpdates(): void {
		const changeMap = this._match.changeMap;
		changeMap.forEach((changes, view) => {
			if (changes.attributes) {
				changes.attributes.forEach((attribute) => {
					view.addEventListener(attribute + 'Change', this._onDynamicStateChangeHandler);
				});
			}
			if (changes.pseudoClasses) {
				changes.pseudoClasses.forEach((pseudoClass) => {
					const eventName = ':' + pseudoClass;
					view.addEventListener(':' + pseudoClass, this._onDynamicStateChangeHandler);
					if (view[eventName]) {
						view[eventName](true);
					}
				});
			}
		});
		this._appliedChangeMap = changeMap;
	}

	private unsubscribeFromDynamicUpdates(): void {
		this._appliedChangeMap.forEach((changes, view) => {
			if (changes.attributes) {
				changes.attributes.forEach((attribute) => {
					view.removeEventListener(attribute + 'Change', this._onDynamicStateChangeHandler);
				});
			}
			if (changes.pseudoClasses) {
				changes.pseudoClasses.forEach((pseudoClass) => {
					const eventName = ':' + pseudoClass;
					view.removeEventListener(eventName, this._onDynamicStateChangeHandler);
					if (view[eventName]) {
						view[eventName](false);
					}
				});
			}
		});
		this._appliedChangeMap = CssState.emptyChangeMap;
	}

	toString(): string {
		const view = this.viewRef.get();
		if (!view) {
			Trace.write(`toString() of CssState cannot execute correctly because ".viewRef" is cleared`, Trace.categories.Animation, Trace.messageType.warn);

			return '';
		}

		return `${view}._cssState`;
	}
}
CssState.prototype._appliedChangeMap = CssState.emptyChangeMap;
CssState.prototype._appliedAnimations = CssState.emptyAnimationArray;
CssState.prototype._matchInvalid = true;

export class StyleScope {
	private _localSelectorScope: StyleSheetSelectorScope<any>;
	private _css = '';

	private _hasSelectors = false;
	private _mergedCssKeyframes: Keyframes[];

	private _localCssSelectors: RuleSet[] = [];
	private _localCssKeyframes: Keyframes[] = [];
	private _localCssLayers: LayerDeclaration[] = [];
	private _conditionalCssLayers: LayerDeclaration[];
	private _layerRanks: Map<LayerPath, number[]>;
	private _localCssSelectorVersion = 0;

	private _localCssSelectorsAppliedVersion = 0;
	private _applicationCssSelectorsAppliedVersion = 0;
	private _cssFiles = new Set<string>();

	get css(): string {
		return this._css;
	}

	set css(value: string) {
		this.setCss(value);
	}

	public addCss(cssString: string, cssFileName?: string): void {
		this.appendCss(cssString, cssFileName);
	}

	public addCssFile(cssFileName: string): void {
		this.appendCss(null, cssFileName);
	}

	public changeCssFile(cssFileName: string): void {
		if (!cssFileName) {
			return;
		}
		this._cssFiles.add(cssFileName);
		currentScopeTag = cssFileName;

		const cssFile = CSSSource.fromURI(cssFileName);

		currentScopeTag = null;
		this._css = cssFile.source;
		this._localCssSelectors = cssFile.selectors;
		this._localCssKeyframes = cssFile.keyframes;
		this._localCssLayers = cssFile.layers;
		this._localCssSelectorVersion++;
		this.ensureSelectors();
	}

	@profile
	private setCss(cssString: string, cssFileName?): void {
		this._css = cssString;

		const cssFile = CSSSource.fromSource(cssString, cssFileName);
		this._localCssSelectors = cssFile.selectors;
		this._localCssKeyframes = cssFile.keyframes;
		this._localCssLayers = cssFile.layers;
		this._localCssSelectorVersion++;
		this.ensureSelectors();
	}

	@profile
	private appendCss(cssString: string, cssFileName?): void {
		if (!cssString && !cssFileName) {
			return;
		}
		if (cssFileName) {
			this._cssFiles.add(cssFileName);
			currentScopeTag = cssFileName;
		}

		const cssFile = cssString ? CSSSource.fromSource(cssString, cssFileName) : CSSSource.fromURI(cssFileName);

		currentScopeTag = null;
		this._css = this._css + cssFile.source;
		this._localCssSelectors.push(...cssFile.selectors);
		this._localCssKeyframes.push(...cssFile.keyframes);
		this._localCssLayers.push(...cssFile.layers);
		this._localCssSelectorVersion++;
		this.ensureSelectors();
	}

	public getKeyframeAnimationWithName(animationName: string): KeyframeAnimationInfo {
		this.ensureSelectors();
		if (!this._mergedCssKeyframes) {
			return null;
		}

		const keyframeRule = this.findKeyframeRule(animationName);

		const animation = new KeyframeAnimationInfo();
		animation.keyframes = keyframeRule ? keyframesArrayFromCSS(keyframeRule) : null;

		return animation;
	}

	public ensureSelectors(): number {
		if (!this.isApplicationCssSelectorsLatestVersionApplied() || !this.isLocalCssSelectorsLatestVersionApplied()) {
			this._createSelectors();
		}

		return this.getSelectorsVersion();
	}

	/**
	 * True when any selector in the scope contains an adjacent sibling ('+') combinator.
	 */
	get hasAdjacentCombinatorSelectors(): boolean {
		this.ensureSelectors();

		return !!applicationSelectorScope?.hasAdjacentCombinatorSelectors || !!this._localSelectorScope?.hasAdjacentCombinatorSelectors;
	}

	/**
	 * True when any selector in the scope contains a general sibling ('~') combinator.
	 */
	get hasSiblingCombinatorSelectors(): boolean {
		this.ensureSelectors();

		return !!applicationSelectorScope?.hasSiblingCombinatorSelectors || !!this._localSelectorScope?.hasSiblingCombinatorSelectors;
	}

	/**
	 * Increase the application CSS selector version.
	 */
	public _increaseApplicationCssSelectorVersion(): void {
		applicationCssSelectorVersion++;
	}

	public isApplicationCssSelectorsLatestVersionApplied(): boolean {
		return this._applicationCssSelectorsAppliedVersion === applicationCssSelectorVersion;
	}

	public isLocalCssSelectorsLatestVersionApplied(): boolean {
		return this._localCssSelectorsAppliedVersion === this._localCssSelectorVersion;
	}

	@profile
	private _createSelectors() {
		const cssFiles = this._cssFiles;
		const applicationScope = getApplicationSelectorScope();
		this._applicationCssSelectorsAppliedVersion = applicationCssSelectorVersion;

		if (!this.isLocalCssSelectorsLatestVersionApplied() || (!this._localSelectorScope && this._localCssSelectors.length > 0)) {
			this._localSelectorScope = this._localCssSelectors.length > 0 ? new StyleSheetSelectorScope(this._localCssSelectors, SelectorTier.Local) : null;
		}

		this._localCssSelectorsAppliedVersion = this._localCssSelectorVersion;
		this._hasSelectors = !!applicationScope || !!this._localSelectorScope;

		const toMergeKeyframes: Keyframes[] = [];
		const applicationKeyframes = getMergedApplicationCssKeyframes();
		for (let i = 0, length = applicationKeyframes.length; i < length; i++) {
			const keyframe = applicationKeyframes[i];
			if (!keyframe.scopedTag || cssFiles.has(keyframe.scopedTag)) {
				toMergeKeyframes.push(keyframe);
			}
		}

		const localKeyframes = this._localCssKeyframes;
		for (let i = 0, length = localKeyframes.length; i < length; i++) {
			toMergeKeyframes.push(localKeyframes[i]);
		}

		this._mergedCssKeyframes = toMergeKeyframes.length > 0 ? toMergeKeyframes : null;

		const declarations = [...applicationCssLayers];
		for (const source of applicationAdditionalStylesheets) {
			if (!source.scopedTag || cssFiles.has(source.scopedTag)) {
				declarations.push(...source.layers);
			}
		}
		declarations.push(...this._localCssLayers);
		this._conditionalCssLayers = declarations.some((declaration) => declaration.mediaQuery) ? declarations : undefined;
		this._layerRanks = declarations.length && !this._conditionalCssLayers ? rankLayers(declarations) : undefined;
	}

	private getLayerRanks(): Map<LayerPath, number[]> | undefined {
		if (!this._conditionalCssLayers) {
			return this._layerRanks;
		}

		const matchedQueries: string[] = [];
		return rankLayers(this._conditionalCssLayers, (query) => matchMediaQueryString(query, matchedQueries));
	}

	// HACK: This @profile decorator creates a circular dependency
	// HACK: because the function parameter type is evaluated with 'typeof'
	@profile
	public matchSelectors(view): SelectorsMatch<ViewBase> {
		// should be (view: ViewBase): SelectorsMatch<ViewBase>
		this.ensureSelectors();

		if (!this._hasSelectors) {
			return null;
		}

		// The cascade has to see the application and local candidates as a single ordered set.
		const candidates: SelectorCore[] = [];
		applicationSelectorScope?.collectCandidates(view, candidates);
		this._localSelectorScope?.collectCandidates(view, candidates);

		const match = matchSelectorCandidates<ViewBase>(view, candidates, applicationSelectorsHaveScopedTags ? this._cssFiles : undefined, this.getLayerRanks());

		// Make sure to re-apply keyframes to matching selectors as a media query keyframe might be applicable at this point
		this._applyKeyframesToSelectors(match.selectors);

		return match;
	}

	public query(node: Node): SelectorCore[] {
		this.ensureSelectors();

		const match = this.matchSelectors(node);
		return match ? match.selectors : [];
	}

	getSelectorsVersion() {
		// The counters can only go up. So we can return just appVersion + localVersion
		// The 100000 * appVersion is just for easier debugging
		return 100000 * this._applicationCssSelectorsAppliedVersion + this._localCssSelectorsAppliedVersion;
	}

	private _applyKeyframesToSelectors(selectors: SelectorCore[]) {
		if (!selectors?.length) {
			return;
		}

		for (let i = selectors.length - 1; i >= 0; i--) {
			const ruleset = selectors[i].ruleset;
			const animations: KeyframeAnimationInfo[] = ruleset[animationsSymbol];

			if (animations != null && animations.length) {
				for (const animation of animations) {
					this._applyKeyframes(animation);
				}
			}
		}
	}

	public _applyKeyframes(animation: KeyframeAnimationInfo): void {
		const keyframeRule = this.findKeyframeRule(animation.name);
		if (keyframeRule && keyframesUseVariables(keyframeRule)) {
			animation[keyframeVariablesSymbol] = keyframeRule;
			animation.keyframes = null;
		} else {
			animation[keyframeVariablesSymbol] = undefined;
			animation.keyframes = keyframeRule ? keyframesArrayFromCSS(keyframeRule) : null;
		}
	}

	public getAnimations(ruleset: RuleSet): KeyframeAnimationInfo[] {
		return ruleset[animationsSymbol];
	}

	private findKeyframeRule(animationName: string): Keyframes {
		if (!this._mergedCssKeyframes) {
			return null;
		}

		const matchedQueries: string[] = [];
		const ranks = this.getLayerRanks();
		let winner: Keyframes = null;
		for (let i = this._mergedCssKeyframes.length - 1; i >= 0; i--) {
			const rule = this._mergedCssKeyframes[i];
			if (rule.name !== animationName || (rule.mediaQueryString && !matchMediaQueryString(rule.mediaQueryString, matchedQueries))) {
				continue;
			}
			if (!rule.layerPath) {
				return rule;
			}
			if (!winner || compareLayerRanks(ranks?.get(rule.layerPath), ranks?.get(winner.layerPath)) > 0) {
				winner = rule;
			}
		}
		return winner;
	}
}

export function resolveFileNameFromUrl(url: string, appDirectory: string, fileExists: (name: string) => boolean, importSource?: string): string {
	let fileName: string = typeof url === 'string' ? url.trim() : '';
	fileName = appRelativePath(fileName) ?? fileName;

	const isAbsolutePath = fileName.indexOf('/') === 0;
	const absolutePath = isAbsolutePath ? fileName : path.join(appDirectory, fileName);
	if (fileExists(absolutePath)) {
		return absolutePath;
	}

	if (!isAbsolutePath) {
		if (fileName[0] === '~' && fileName[1] !== '/' && fileName[1] !== '"') {
			fileName = fileName.substring(1);
		}

		if (importSource) {
			const importFile = resolveFilePathFromImport(importSource, fileName);
			if (fileExists(importFile)) {
				return importFile;
			}
		}

		const external = path.join(appDirectory, 'tns_modules', fileName);
		if (fileExists(external)) {
			return external;
		}
	}

	return null;
}

function resolveFilePathFromImport(importSource: string, fileName: string): string {
	const importSourceParts = importSource.split(path.separator);
	const fileNameParts = fileName
		.split(path.separator)
		// exclude the dot-segment for current directory
		.filter((p) => !isCurrentDirectory(p));

	// remove current file name
	importSourceParts.pop();
	// remove element in case of dot-segment for parent directory or add file name
	fileNameParts.forEach((p) => (isParentDirectory(p) ? importSourceParts.pop() : importSourceParts.push(p)));

	return importSourceParts.join(path.separator);
}

// Names the inline style applied: longhands, view properties, unexpanded shorthands.
const inlineStyleProperties = new WeakMap<ViewBase, Set<string>>();

function setInlineValue(view: ViewBase, property: string, value: unknown): void {
	if (property in view.style) {
		view.style[property] = value;
	} else {
		view[property] = value;
	}
}

function unsetInlineValue(view: ViewBase, property: string): void {
	try {
		setInlineValue(view, property, unsetValue);
	} catch (e) {
		Trace.write(`Failed to unset property [${property}] on ${view}. ${e}`, Trace.categories.Error, Trace.messageType.error);
	}
}

export const applyInlineStyle = profile('applyInlineStyle', function applyInlineStyle(view: ViewBase, styleStr: string) {
	const localStyle = `local { ${styleStr} }`;
	const inlineRuleSet = CSSSource.fromSource(localStyle).selectors;
	const declarations = inlineRuleSet[0].declarations;

	// Reset unscoped css-variables
	view.style.resetUnscopedCssVariables();

	let declared: Set<string>;
	// Set all the css-variables first, so we can be sure they are up-to-date
	declarations.forEach((d) => {
		// Use the actual property name so that a local value is set.
		const property = d.property;
		if (isCssVariable(property)) {
			view.style.setUnscopedCssVariable(property, d.value);
		} else {
			if (!declared) {
				declared = new Set();
			}
			declared.add(property);
		}
	});

	// Like the web's cssText, a new string replaces every previous inline declaration.
	const previous = inlineStyleProperties.get(view);
	if (previous) {
		previous.forEach((property) => {
			if (!declared?.has(property)) {
				unsetInlineValue(view, property);
			}
		});
	}

	// Pending-substitution longhands share one placeholder - resolve it once.
	let resolvedShorthands: Map<CssPendingSubstitution, _SubstitutedCssShorthand>;
	let applied: Set<string>;

	declarations.forEach((d) => {
		// Use the actual property name so that a local value is set.
		const property = d.property;
		try {
			if (isCssVariable(property)) {
				// Skip css-variables, they have been handled
				return;
			}

			if (_isCssPendingSubstitution(d.value)) {
				if (!resolvedShorthands) {
					resolvedShorthands = new Map();
				}

				let resolved = resolvedShorthands.get(d.value);
				if (!resolved) {
					resolved = _substituteCssShorthand(view, d.value);
					resolvedShorthands.set(d.value, resolved);
				}

				_setLocalCssShorthandValue(view.style, property, d.value, resolved);
			} else if (property in view.style) {
				// The style setter substitutes var()/calc() and keeps them current.
				view.style[property] = d.value;
			} else {
				view[property] = evaluateCssExpressions(view, property, d.value);
			}

			if (!applied) {
				applied = new Set();
			}
			applied.add(property);
		} catch (e) {
			Trace.write(`Failed to apply property [${d.property}] with value [${d.value}] to ${view}. ${e}`, Trace.categories.Error, Trace.messageType.error);
		}
	});

	// A property whose every declaration was invalid counts as not declared.
	declared?.forEach((property) => {
		if (!applied?.has(property) && previous?.has(property)) {
			unsetInlineValue(view, property);
		}
	});

	// A change handler may have reassigned the inline style; track both.
	const current = inlineStyleProperties.get(view);
	let tracked = applied;
	if (current !== previous && current) {
		tracked = new Set(current);
		applied?.forEach((property) => tracked.add(property));
	}
	if (tracked) {
		inlineStyleProperties.set(view, tracked);
	} else {
		inlineStyleProperties.delete(view);
	}

	// This is needed in case of changes to css-variable or css-calc expressions.
	view._onCssStateChange();
});

function isCurrentDirectory(uriPart: string): boolean {
	return uriPart === '.';
}

function isParentDirectory(uriPart: string): boolean {
	return uriPart === '..';
}

function isMedia(node: ReworkCSS.Node): node is ReworkCSS.Media {
	return node.type === 'media';
}

function isKeyframe(node: ReworkCSS.Node): node is ReworkCSS.Keyframes {
	return node.type === 'keyframes';
}

function isLayer(node: ReworkCSS.Node): node is ReworkCSS.Layer {
	return node.type === 'layer';
}

function isRule(node: ReworkCSS.Node): node is ReworkCSS.Rule {
	return node.type === 'rule';
}

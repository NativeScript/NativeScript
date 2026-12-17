/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/libxml2" {
import type * as interop from "ns:interop";
import { FILE } from "ns:native/ios/_DarwinFoundation2";

export function UTF8ToHtml(out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, _in: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function UTF8Toisolat1(out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, _in: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function __docbDefaultSAXHandler(): interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | null;

export function __htmlDefaultSAXHandler(): interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | null;

export function __oldXMLWDcompatibility(): interop.Pointer | interop.Reference<number> | null;

export function __xmlBufferAllocScheme(): interop.Pointer | interop.Reference<xmlBufferAllocationScheme> | null;

export function __xmlDefaultBufferSize(): interop.Pointer | interop.Reference<number> | null;

export function __xmlDefaultSAXHandler(): interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | null;

export function __xmlDefaultSAXLocator(): interop.Pointer | interop.Reference<_xmlSAXLocator> | null;

export function __xmlDeregisterNodeDefaultValue(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>> | null;

export function __xmlDoValidityCheckingDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlGenericError(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | null;

export function __xmlGenericErrorContext(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

export function __xmlGetWarningsDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlIndentTreeOutput(): interop.Pointer | interop.Reference<number> | null;

export function __xmlKeepBlanksDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlLastError(): interop.Pointer | interop.Reference<_xmlError> | null;

export function __xmlLineNumbersDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlLoadExtDtdDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlOutputBufferCreateFilename(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function __xmlOutputBufferCreateFilenameValue(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>> | null;

export function __xmlParserDebugEntities(): interop.Pointer | interop.Reference<number> | null;

export function __xmlParserInputBufferCreateFilename(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function __xmlParserInputBufferCreateFilenameValue(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>> | null;

export function __xmlParserVersion(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

export function __xmlPedanticParserDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlRegisterNodeDefaultValue(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>> | null;

export function __xmlSaveNoEmptyTags(): interop.Pointer | interop.Reference<number> | null;

export function __xmlStructuredError(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>> | null;

export function __xmlStructuredErrorContext(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

export function __xmlSubstituteEntitiesDefaultValue(): interop.Pointer | interop.Reference<number> | null;

export function __xmlTreeIndentString(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

export interface _htmlElemDesc {
	name: interop.Pointer | interop.Reference<any> | null;
	startTag: number;
	endTag: number;
	saveEndTag: number;
	empty: number;
	depr: number;
	dtd: number;
	isinline: number;
	desc: interop.Pointer | interop.Reference<any> | null;
	subelts: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	defaultsubelt: interop.Pointer | interop.Reference<any> | null;
	attrs_opt: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	attrs_depr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	attrs_req: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
}
export var _htmlElemDesc: interop.StructType<_htmlElemDesc>;

export interface _htmlEntityDesc {
	value: number;
	name: interop.Pointer | interop.Reference<any> | null;
	desc: interop.Pointer | interop.Reference<any> | null;
}
export var _htmlEntityDesc: interop.StructType<_htmlEntityDesc>;

export interface _uconv_t {
	uconv: interop.Pointer | interop.Reference<any> | null;
	utf8: interop.Pointer | interop.Reference<any> | null;
	pivot_buf: interop.Reference<number>;
	pivot_source: interop.Pointer | interop.Reference<number> | null;
	pivot_target: interop.Pointer | interop.Reference<number> | null;
}
export var _uconv_t: interop.StructType<_uconv_t>;

export interface _xlinkHandler {
	simple: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>;
	extended: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p6: number, p7: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p8: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p9: interop.Pointer | interop.Reference<xlinkShow> | null, p10: interop.Pointer | interop.Reference<xlinkActuate> | null, p11: number, p12: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p13: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void>;
	set: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p6: number, p7: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p8: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void>;
}
export var _xlinkHandler: interop.StructType<_xlinkHandler>;

export interface _xmlAttr {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlNode> | null;
	next: interop.Pointer | interop.Reference<_xmlAttr> | null;
	prev: interop.Pointer | interop.Reference<_xmlAttr> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	ns: interop.Pointer | interop.Reference<_xmlNs> | null;
	atype: xmlAttributeType;
	psvi: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlAttr: interop.StructType<_xmlAttr>;

export interface _xmlAttribute {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlDtd> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	nexth: interop.Pointer | interop.Reference<_xmlAttribute> | null;
	atype: xmlAttributeType;
	def: xmlAttributeDefault;
	defaultValue: interop.Pointer | interop.Reference<any> | null;
	tree: interop.Pointer | interop.Reference<_xmlEnumeration> | null;
	prefix: interop.Pointer | interop.Reference<any> | null;
	elem: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlAttribute: interop.StructType<_xmlAttribute>;

export interface _xmlBuffer {
	content: interop.Pointer | interop.Reference<any> | null;
	use: number;
	size: number;
	alloc: xmlBufferAllocationScheme;
	contentIO: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlBuffer: interop.StructType<_xmlBuffer>;

export interface _xmlChLRange {
	low: number;
	high: number;
}
export var _xmlChLRange: interop.StructType<_xmlChLRange>;

export interface _xmlChRangeGroup {
	nbShortRange: number;
	nbLongRange: number;
	shortRange: interop.Pointer | interop.Reference<_xmlChSRange> | null;
	longRange: interop.Pointer | interop.Reference<_xmlChLRange> | null;
}
export var _xmlChRangeGroup: interop.StructType<_xmlChRangeGroup>;

export interface _xmlChSRange {
	low: number;
	high: number;
}
export var _xmlChSRange: interop.StructType<_xmlChSRange>;

export interface _xmlCharEncodingHandler {
	name: interop.Pointer | interop.Reference<any> | null;
	input: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>;
	output: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>;
	uconv_in: interop.Pointer | interop.Reference<_uconv_t> | null;
	uconv_out: interop.Pointer | interop.Reference<_uconv_t> | null;
}
export var _xmlCharEncodingHandler: interop.StructType<_xmlCharEncodingHandler>;

export interface _xmlDOMWrapCtxt {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: number;
	namespaceMap: interop.Pointer | interop.Reference<any> | null;
	getNsForNodeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlNs> | null>;
}
export var _xmlDOMWrapCtxt: interop.StructType<_xmlDOMWrapCtxt>;

export interface _xmlDoc {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlNode> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	compression: number;
	standalone: number;
	intSubset: interop.Pointer | interop.Reference<_xmlDtd> | null;
	extSubset: interop.Pointer | interop.Reference<_xmlDtd> | null;
	oldNs: interop.Pointer | interop.Reference<_xmlNs> | null;
	version: interop.Pointer | interop.Reference<any> | null;
	encoding: interop.Pointer | interop.Reference<any> | null;
	ids: interop.Pointer | interop.Reference<any> | null;
	refs: interop.Pointer | interop.Reference<any> | null;
	URL: interop.Pointer | interop.Reference<any> | null;
	charset: number;
	dict: interop.Pointer | interop.Reference<any> | null;
	psvi: interop.Pointer | interop.Reference<any> | null;
	parseFlags: number;
	properties: number;
}
export var _xmlDoc: interop.StructType<_xmlDoc>;

export interface _xmlDtd {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlDoc> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	notations: interop.Pointer | interop.Reference<any> | null;
	elements: interop.Pointer | interop.Reference<any> | null;
	attributes: interop.Pointer | interop.Reference<any> | null;
	entities: interop.Pointer | interop.Reference<any> | null;
	ExternalID: interop.Pointer | interop.Reference<any> | null;
	SystemID: interop.Pointer | interop.Reference<any> | null;
	pentities: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlDtd: interop.StructType<_xmlDtd>;

export interface _xmlElement {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlDtd> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	etype: xmlElementTypeVal;
	content: interop.Pointer | interop.Reference<_xmlElementContent> | null;
	attributes: interop.Pointer | interop.Reference<_xmlAttribute> | null;
	prefix: interop.Pointer | interop.Reference<any> | null;
	contModel: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlElement: interop.StructType<_xmlElement>;

export interface _xmlElementContent {
	type: xmlElementContentType;
	ocur: xmlElementContentOccur;
	name: interop.Pointer | interop.Reference<any> | null;
	c1: interop.Pointer | interop.Reference<_xmlElementContent> | null;
	c2: interop.Pointer | interop.Reference<_xmlElementContent> | null;
	parent: interop.Pointer | interop.Reference<_xmlElementContent> | null;
	prefix: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlElementContent: interop.StructType<_xmlElementContent>;

export interface _xmlEntity {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlDtd> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	orig: interop.Pointer | interop.Reference<any> | null;
	content: interop.Pointer | interop.Reference<any> | null;
	length: number;
	etype: xmlEntityType;
	ExternalID: interop.Pointer | interop.Reference<any> | null;
	SystemID: interop.Pointer | interop.Reference<any> | null;
	nexte: interop.Pointer | interop.Reference<_xmlEntity> | null;
	URI: interop.Pointer | interop.Reference<any> | null;
	owner: number;
	checked: number;
}
export var _xmlEntity: interop.StructType<_xmlEntity>;

export interface _xmlEnumeration {
	next: interop.Pointer | interop.Reference<_xmlEnumeration> | null;
	name: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlEnumeration: interop.StructType<_xmlEnumeration>;

export interface _xmlError {
	domain: number;
	code: number;
	message: interop.Pointer | interop.Reference<any> | null;
	level: xmlErrorLevel;
	file: interop.Pointer | interop.Reference<any> | null;
	line: number;
	str1: interop.Pointer | interop.Reference<any> | null;
	str2: interop.Pointer | interop.Reference<any> | null;
	str3: interop.Pointer | interop.Reference<any> | null;
	int1: number;
	int2: number;
	ctxt: interop.Pointer | interop.Reference<any> | null;
	node: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlError: interop.StructType<_xmlError>;

export interface _xmlGlobalState {
	xmlParserVersion: interop.Pointer | interop.Reference<any> | null;
	xmlDefaultSAXLocator: _xmlSAXLocator;
	xmlDefaultSAXHandler: _xmlSAXHandlerV1;
	docbDefaultSAXHandler: _xmlSAXHandlerV1;
	htmlDefaultSAXHandler: _xmlSAXHandlerV1;
	xmlFree: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	xmlMalloc: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>;
	xmlMemStrdup: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	xmlRealloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>;
	xmlGenericError: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	xmlStructuredError: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>;
	xmlGenericErrorContext: interop.Pointer | interop.Reference<any> | null;
	oldXMLWDcompatibility: number;
	xmlBufferAllocScheme: xmlBufferAllocationScheme;
	xmlDefaultBufferSize: number;
	xmlSubstituteEntitiesDefaultValue: number;
	xmlDoValidityCheckingDefaultValue: number;
	xmlGetWarningsDefaultValue: number;
	xmlKeepBlanksDefaultValue: number;
	xmlLineNumbersDefaultValue: number;
	xmlLoadExtDtdDefaultValue: number;
	xmlParserDebugEntities: number;
	xmlPedanticParserDefaultValue: number;
	xmlSaveNoEmptyTags: number;
	xmlIndentTreeOutput: number;
	xmlTreeIndentString: interop.Pointer | interop.Reference<any> | null;
	xmlRegisterNodeDefaultValue: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;
	xmlDeregisterNodeDefaultValue: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;
	xmlMallocAtomic: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>;
	xmlLastError: _xmlError;
	xmlParserInputBufferCreateFilenameValue: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>;
	xmlOutputBufferCreateFilenameValue: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>;
	xmlStructuredErrorContext: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlGlobalState: interop.StructType<_xmlGlobalState>;

export interface _xmlID {
	next: interop.Pointer | interop.Reference<_xmlID> | null;
	value: interop.Pointer | interop.Reference<any> | null;
	attr: interop.Pointer | interop.Reference<_xmlAttr> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	lineno: number;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
}
export var _xmlID: interop.StructType<_xmlID>;

export interface _xmlLocationSet {
	locNr: number;
	locMax: number;
	locTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlXPathObject> | null> | null;
}
export var _xmlLocationSet: interop.StructType<_xmlLocationSet>;

export interface _xmlNode {
	_private: interop.Pointer | interop.Reference<any> | null;
	type: xmlElementType;
	name: interop.Pointer | interop.Reference<any> | null;
	children: interop.Pointer | interop.Reference<_xmlNode> | null;
	last: interop.Pointer | interop.Reference<_xmlNode> | null;
	parent: interop.Pointer | interop.Reference<_xmlNode> | null;
	next: interop.Pointer | interop.Reference<_xmlNode> | null;
	prev: interop.Pointer | interop.Reference<_xmlNode> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	ns: interop.Pointer | interop.Reference<_xmlNs> | null;
	content: interop.Pointer | interop.Reference<any> | null;
	properties: interop.Pointer | interop.Reference<_xmlAttr> | null;
	nsDef: interop.Pointer | interop.Reference<_xmlNs> | null;
	psvi: interop.Pointer | interop.Reference<any> | null;
	line: number;
	extra: number;
}
export var _xmlNode: interop.StructType<_xmlNode>;

export interface _xmlNodeSet {
	nodeNr: number;
	nodeMax: number;
	nodeTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | null;
}
export var _xmlNodeSet: interop.StructType<_xmlNodeSet>;

export interface _xmlNotation {
	name: interop.Pointer | interop.Reference<any> | null;
	PublicID: interop.Pointer | interop.Reference<any> | null;
	SystemID: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlNotation: interop.StructType<_xmlNotation>;

export interface _xmlNs {
	next: interop.Pointer | interop.Reference<_xmlNs> | null;
	type: xmlElementType;
	href: interop.Pointer | interop.Reference<any> | null;
	prefix: interop.Pointer | interop.Reference<any> | null;
	_private: interop.Pointer | interop.Reference<any> | null;
	context: interop.Pointer | interop.Reference<_xmlDoc> | null;
}
export var _xmlNs: interop.StructType<_xmlNs>;

export interface _xmlOutputBuffer {
	context: interop.Pointer | interop.Reference<any> | null;
	writecallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>;
	closecallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null;
	buffer: interop.Pointer | interop.Reference<any> | null;
	conv: interop.Pointer | interop.Reference<any> | null;
	written: number;
	error: number;
}
export var _xmlOutputBuffer: interop.StructType<_xmlOutputBuffer>;

export interface _xmlParserCtxt {
	sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | null;
	userData: interop.Pointer | interop.Reference<any> | null;
	myDoc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	wellFormed: number;
	replaceEntities: number;
	version: interop.Pointer | interop.Reference<any> | null;
	encoding: interop.Pointer | interop.Reference<any> | null;
	standalone: number;
	html: number;
	input: interop.Pointer | interop.Reference<_xmlParserInput> | null;
	inputNr: number;
	inputMax: number;
	inputTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlParserInput> | null> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	nodeNr: number;
	nodeMax: number;
	nodeTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | null;
	record_info: number;
	node_seq: _xmlParserNodeInfoSeq;
	errNo: number;
	hasExternalSubset: number;
	hasPErefs: number;
	external: number;
	valid: number;
	validate: number;
	vctxt: _xmlValidCtxt;
	instate: xmlParserInputState;
	token: number;
	directory: interop.Pointer | interop.Reference<any> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	nameNr: number;
	nameMax: number;
	nameTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	nbChars: number;
	checkIndex: number;
	keepBlanks: number;
	disableSAX: number;
	inSubset: number;
	intSubName: interop.Pointer | interop.Reference<any> | null;
	extSubURI: interop.Pointer | interop.Reference<any> | null;
	extSubSystem: interop.Pointer | interop.Reference<any> | null;
	space: interop.Pointer | interop.Reference<number> | null;
	spaceNr: number;
	spaceMax: number;
	spaceTab: interop.Pointer | interop.Reference<number> | null;
	depth: number;
	entity: interop.Pointer | interop.Reference<_xmlParserInput> | null;
	charset: number;
	nodelen: number;
	nodemem: number;
	pedantic: number;
	_private: interop.Pointer | interop.Reference<any> | null;
	loadsubset: number;
	linenumbers: number;
	catalogs: interop.Pointer | interop.Reference<any> | null;
	recovery: number;
	progressive: number;
	dict: interop.Pointer | interop.Reference<any> | null;
	atts: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	maxatts: number;
	docdict: number;
	str_xml: interop.Pointer | interop.Reference<any> | null;
	str_xmlns: interop.Pointer | interop.Reference<any> | null;
	str_xml_ns: interop.Pointer | interop.Reference<any> | null;
	sax2: number;
	nsNr: number;
	nsMax: number;
	nsTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	attallocs: interop.Pointer | interop.Reference<number> | null;
	pushTab: interop.Pointer | interop.Reference<any> | null;
	attsDefault: interop.Pointer | interop.Reference<any> | null;
	attsSpecial: interop.Pointer | interop.Reference<any> | null;
	nsWellFormed: number;
	options: number;
	dictNames: number;
	freeElemsNr: number;
	freeElems: interop.Pointer | interop.Reference<_xmlNode> | null;
	freeAttrsNr: number;
	freeAttrs: interop.Pointer | interop.Reference<_xmlAttr> | null;
	lastError: _xmlError;
	parseMode: xmlParserMode;
	nbentities: number;
	sizeentities: number;
	nodeInfo: interop.Pointer | interop.Reference<_xmlParserNodeInfo> | null;
	nodeInfoNr: number;
	nodeInfoMax: number;
	nodeInfoTab: interop.Pointer | interop.Reference<_xmlParserNodeInfo> | null;
	input_id: number;
	sizeentcopy: number;
}
export var _xmlParserCtxt: interop.StructType<_xmlParserCtxt>;

export interface _xmlParserInput {
	buf: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;
	filename: interop.Pointer | interop.Reference<any> | null;
	directory: interop.Pointer | interop.Reference<any> | null;
	base: interop.Pointer | interop.Reference<any> | null;
	cur: interop.Pointer | interop.Reference<any> | null;
	end: interop.Pointer | interop.Reference<any> | null;
	length: number;
	line: number;
	col: number;
	consumed: number;
	free: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	encoding: interop.Pointer | interop.Reference<any> | null;
	version: interop.Pointer | interop.Reference<any> | null;
	standalone: number;
	id: number;
}
export var _xmlParserInput: interop.StructType<_xmlParserInput>;

export interface _xmlParserInputBuffer {
	context: interop.Pointer | interop.Reference<any> | null;
	readcallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>;
	closecallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null;
	buffer: interop.Pointer | interop.Reference<any> | null;
	raw: interop.Pointer | interop.Reference<any> | null;
	compressed: number;
	error: number;
	rawconsumed: number;
}
export var _xmlParserInputBuffer: interop.StructType<_xmlParserInputBuffer>;

export interface _xmlParserNodeInfo {
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	begin_pos: number;
	begin_line: number;
	end_pos: number;
	end_line: number;
}
export var _xmlParserNodeInfo: interop.StructType<_xmlParserNodeInfo>;

export interface _xmlParserNodeInfoSeq {
	maximum: number;
	length: number;
	buffer: interop.Pointer | interop.Reference<_xmlParserNodeInfo> | null;
}
export var _xmlParserNodeInfoSeq: interop.StructType<_xmlParserNodeInfoSeq>;

export interface _xmlRef {
	next: interop.Pointer | interop.Reference<_xmlRef> | null;
	value: interop.Pointer | interop.Reference<any> | null;
	attr: interop.Pointer | interop.Reference<_xmlAttr> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	lineno: number;
}
export var _xmlRef: interop.StructType<_xmlRef>;

export interface _xmlSAXHandler {
	internalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	isStandalone: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	hasInternalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	hasExternalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	resolveEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlParserInput> | null>;
	getEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlEntity> | null>;
	entityDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null) => void>;
	notationDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	attributeDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<any> | null, p7: interop.Pointer | interop.Reference<_xmlEnumeration> | null) => void>;
	elementDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<_xmlElementContent> | null) => void>;
	unparsedEntityDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>;
	setDocumentLocator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlSAXLocator> | null) => void>;
	startDocument: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	endDocument: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	startElement: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void>;
	endElement: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	reference: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	characters: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	ignorableWhitespace: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	processingInstruction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>;
	comment: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	warning: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	error: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	fatalError: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	getParameterEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlEntity> | null>;
	cdataBlock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	externalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	initialized: number;
	_private: interop.Pointer | interop.Reference<any> | null;
	startElementNs: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: number, p6: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p7: number, p8: number, p9: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void>;
	endElementNs: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>;
}
export var _xmlSAXHandler: interop.StructType<_xmlSAXHandler>;

export interface _xmlSAXHandlerV1 {
	internalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	isStandalone: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	hasInternalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	hasExternalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	resolveEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlParserInput> | null>;
	getEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlEntity> | null>;
	entityDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null, p6: interop.Pointer | interop.Reference<any> | null) => void>;
	notationDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	attributeDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: number, p6: interop.Pointer | interop.Reference<any> | null, p7: interop.Pointer | interop.Reference<_xmlEnumeration> | null) => void>;
	elementDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<_xmlElementContent> | null) => void>;
	unparsedEntityDecl: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>;
	setDocumentLocator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlSAXLocator> | null) => void>;
	startDocument: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	endDocument: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	startElement: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void>;
	endElement: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	reference: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	characters: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	ignorableWhitespace: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	processingInstruction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>;
	comment: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	warning: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	error: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	fatalError: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	getParameterEntity: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlEntity> | null>;
	cdataBlock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	externalSubset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	initialized: number;
}
export var _xmlSAXHandlerV1: interop.StructType<_xmlSAXHandlerV1>;

export interface _xmlSAXLocator {
	getPublicId: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	getSystemId: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	getLineNumber: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	getColumnNumber: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var _xmlSAXLocator: interop.StructType<_xmlSAXLocator>;

export interface _xmlSchema {
	name: interop.Pointer | interop.Reference<any> | null;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
	version: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	flags: number;
	typeDecl: interop.Pointer | interop.Reference<any> | null;
	attrDecl: interop.Pointer | interop.Reference<any> | null;
	attrgrpDecl: interop.Pointer | interop.Reference<any> | null;
	elemDecl: interop.Pointer | interop.Reference<any> | null;
	notaDecl: interop.Pointer | interop.Reference<any> | null;
	schemasImports: interop.Pointer | interop.Reference<any> | null;
	_private: interop.Pointer | interop.Reference<any> | null;
	groupDecl: interop.Pointer | interop.Reference<any> | null;
	dict: interop.Pointer | interop.Reference<any> | null;
	includes: interop.Pointer | interop.Reference<any> | null;
	preserve: number;
	counter: number;
	idcDef: interop.Pointer | interop.Reference<any> | null;
	volatiles: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchema: interop.StructType<_xmlSchema>;

export interface _xmlSchemaAnnot {
	next: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	content: interop.Pointer | interop.Reference<_xmlNode> | null;
}
export var _xmlSchemaAnnot: interop.StructType<_xmlSchemaAnnot>;

export interface _xmlSchemaAttribute {
	type: xmlSchemaTypeType;
	next: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	ref: interop.Pointer | interop.Reference<any> | null;
	refNs: interop.Pointer | interop.Reference<any> | null;
	typeName: interop.Pointer | interop.Reference<any> | null;
	typeNs: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	base: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	occurs: number;
	defValue: interop.Pointer | interop.Reference<any> | null;
	subtypes: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
	flags: number;
	refPrefix: interop.Pointer | interop.Reference<any> | null;
	defVal: interop.Pointer | interop.Reference<any> | null;
	refDecl: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
}
export var _xmlSchemaAttribute: interop.StructType<_xmlSchemaAttribute>;

export interface _xmlSchemaAttributeGroup {
	type: xmlSchemaTypeType;
	next: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	ref: interop.Pointer | interop.Reference<any> | null;
	refNs: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	attributes: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	flags: number;
	attributeWildcard: interop.Pointer | interop.Reference<_xmlSchemaWildcard> | null;
	refPrefix: interop.Pointer | interop.Reference<any> | null;
	refItem: interop.Pointer | interop.Reference<_xmlSchemaAttributeGroup> | null;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
	attrUses: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaAttributeGroup: interop.StructType<_xmlSchemaAttributeGroup>;

export interface _xmlSchemaAttributeLink {
	next: interop.Pointer | interop.Reference<_xmlSchemaAttributeLink> | null;
	attr: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
}
export var _xmlSchemaAttributeLink: interop.StructType<_xmlSchemaAttributeLink>;

export interface _xmlSchemaElement {
	type: xmlSchemaTypeType;
	next: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	ref: interop.Pointer | interop.Reference<any> | null;
	refNs: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	subtypes: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	attributes: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	minOccurs: number;
	maxOccurs: number;
	flags: number;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
	namedType: interop.Pointer | interop.Reference<any> | null;
	namedTypeNs: interop.Pointer | interop.Reference<any> | null;
	substGroup: interop.Pointer | interop.Reference<any> | null;
	substGroupNs: interop.Pointer | interop.Reference<any> | null;
	scope: interop.Pointer | interop.Reference<any> | null;
	value: interop.Pointer | interop.Reference<any> | null;
	refDecl: interop.Pointer | interop.Reference<_xmlSchemaElement> | null;
	contModel: interop.Pointer | interop.Reference<any> | null;
	contentType: xmlSchemaContentType;
	refPrefix: interop.Pointer | interop.Reference<any> | null;
	defVal: interop.Pointer | interop.Reference<any> | null;
	idcs: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaElement: interop.StructType<_xmlSchemaElement>;

export interface _xmlSchemaFacet {
	type: xmlSchemaTypeType;
	next: interop.Pointer | interop.Reference<_xmlSchemaFacet> | null;
	value: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	fixed: number;
	whitespace: number;
	val: interop.Pointer | interop.Reference<any> | null;
	regexp: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaFacet: interop.StructType<_xmlSchemaFacet>;

export interface _xmlSchemaFacetLink {
	next: interop.Pointer | interop.Reference<_xmlSchemaFacetLink> | null;
	facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | null;
}
export var _xmlSchemaFacetLink: interop.StructType<_xmlSchemaFacetLink>;

export interface _xmlSchemaNotation {
	type: xmlSchemaTypeType;
	name: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	identifier: interop.Pointer | interop.Reference<any> | null;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaNotation: interop.StructType<_xmlSchemaNotation>;

export interface _xmlSchemaType {
	type: xmlSchemaTypeType;
	next: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	name: interop.Pointer | interop.Reference<any> | null;
	id: interop.Pointer | interop.Reference<any> | null;
	ref: interop.Pointer | interop.Reference<any> | null;
	refNs: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	subtypes: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	attributes: interop.Pointer | interop.Reference<_xmlSchemaAttribute> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	minOccurs: number;
	maxOccurs: number;
	flags: number;
	contentType: xmlSchemaContentType;
	base: interop.Pointer | interop.Reference<any> | null;
	baseNs: interop.Pointer | interop.Reference<any> | null;
	baseType: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	facets: interop.Pointer | interop.Reference<_xmlSchemaFacet> | null;
	redef: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	recurse: number;
	attributeUses: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlSchemaAttributeLink> | null> | null;
	attributeWildcard: interop.Pointer | interop.Reference<_xmlSchemaWildcard> | null;
	builtInType: number;
	memberTypes: interop.Pointer | interop.Reference<_xmlSchemaTypeLink> | null;
	facetSet: interop.Pointer | interop.Reference<_xmlSchemaFacetLink> | null;
	refPrefix: interop.Pointer | interop.Reference<any> | null;
	contentTypeDef: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
	contModel: interop.Pointer | interop.Reference<any> | null;
	targetNamespace: interop.Pointer | interop.Reference<any> | null;
	attrUses: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaType: interop.StructType<_xmlSchemaType>;

export interface _xmlSchemaTypeLink {
	next: interop.Pointer | interop.Reference<_xmlSchemaTypeLink> | null;
	type: interop.Pointer | interop.Reference<_xmlSchemaType> | null;
}
export var _xmlSchemaTypeLink: interop.StructType<_xmlSchemaTypeLink>;

export interface _xmlSchemaWildcard {
	type: xmlSchemaTypeType;
	id: interop.Pointer | interop.Reference<any> | null;
	annot: interop.Pointer | interop.Reference<_xmlSchemaAnnot> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	minOccurs: number;
	maxOccurs: number;
	processContents: number;
	any: number;
	nsSet: interop.Pointer | interop.Reference<_xmlSchemaWildcardNs> | null;
	negNsSet: interop.Pointer | interop.Reference<_xmlSchemaWildcardNs> | null;
	flags: number;
}
export var _xmlSchemaWildcard: interop.StructType<_xmlSchemaWildcard>;

export interface _xmlSchemaWildcardNs {
	next: interop.Pointer | interop.Reference<_xmlSchemaWildcardNs> | null;
	value: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlSchemaWildcardNs: interop.StructType<_xmlSchemaWildcardNs>;

export interface _xmlShellCtxt {
	filename: interop.Pointer | interop.Reference<any> | null;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	pctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | null;
	loaded: number;
	output: interop.Pointer | interop.Reference<FILE> | null;
	input: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
}
export var _xmlShellCtxt: interop.StructType<_xmlShellCtxt>;

export interface _xmlURI {
	scheme: interop.Pointer | interop.Reference<any> | null;
	opaque: interop.Pointer | interop.Reference<any> | null;
	authority: interop.Pointer | interop.Reference<any> | null;
	server: interop.Pointer | interop.Reference<any> | null;
	user: interop.Pointer | interop.Reference<any> | null;
	port: number;
	path: interop.Pointer | interop.Reference<any> | null;
	query: interop.Pointer | interop.Reference<any> | null;
	fragment: interop.Pointer | interop.Reference<any> | null;
	cleanup: number;
	query_raw: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlURI: interop.StructType<_xmlURI>;

export interface _xmlValidCtxt {
	userData: interop.Pointer | interop.Reference<any> | null;
	error: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	warning: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	nodeNr: number;
	nodeMax: number;
	nodeTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | null;
	finishDtd: number;
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	valid: number;
	vstate: interop.Pointer | interop.Reference<any> | null;
	vstateNr: number;
	vstateMax: number;
	vstateTab: interop.Pointer | interop.Reference<any> | null;
	am: interop.Pointer | interop.Reference<any> | null;
	state: interop.Pointer | interop.Reference<any> | null;
}
export var _xmlValidCtxt: interop.StructType<_xmlValidCtxt>;

export interface _xmlXPathAxis {
	name: interop.Pointer | interop.Reference<any> | null;
	func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: interop.Pointer | interop.Reference<_xmlXPathObject> | null) => interop.Pointer | interop.Reference<_xmlXPathObject> | null>;
}
export var _xmlXPathAxis: interop.StructType<_xmlXPathAxis>;

export interface _xmlXPathContext {
	doc: interop.Pointer | interop.Reference<_xmlDoc> | null;
	node: interop.Pointer | interop.Reference<_xmlNode> | null;
	nb_variables_unused: number;
	max_variables_unused: number;
	varHash: interop.Pointer | interop.Reference<any> | null;
	nb_types: number;
	max_types: number;
	types: interop.Pointer | interop.Reference<_xmlXPathType> | null;
	nb_funcs_unused: number;
	max_funcs_unused: number;
	funcHash: interop.Pointer | interop.Reference<any> | null;
	nb_axis: number;
	max_axis: number;
	axis: interop.Pointer | interop.Reference<_xmlXPathAxis> | null;
	namespaces: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNs> | null> | null;
	nsNr: number;
	user: interop.Pointer | interop.Reference<any> | null;
	contextSize: number;
	proximityPosition: number;
	xptr: number;
	here: interop.Pointer | interop.Reference<_xmlNode> | null;
	origin: interop.Pointer | interop.Reference<_xmlNode> | null;
	nsHash: interop.Pointer | interop.Reference<any> | null;
	varLookupFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlXPathObject> | null>;
	varLookupData: interop.Pointer | interop.Reference<any> | null;
	extra: interop.Pointer | interop.Reference<any> | null;
	function: interop.Pointer | interop.Reference<any> | null;
	functionURI: interop.Pointer | interop.Reference<any> | null;
	funcLookupFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>>;
	funcLookupData: interop.Pointer | interop.Reference<any> | null;
	tmpNsList: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNs> | null> | null;
	tmpNsNr: number;
	userData: interop.Pointer | interop.Reference<any> | null;
	error: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>;
	lastError: _xmlError;
	debugNode: interop.Pointer | interop.Reference<_xmlNode> | null;
	dict: interop.Pointer | interop.Reference<any> | null;
	flags: number;
	cache: interop.Pointer | interop.Reference<any> | null;
	opLimit: number;
	opCount: number;
	depth: number;
}
export var _xmlXPathContext: interop.StructType<_xmlXPathContext>;

export interface _xmlXPathFunct {
	name: interop.Pointer | interop.Reference<any> | null;
	func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>;
}
export var _xmlXPathFunct: interop.StructType<_xmlXPathFunct>;

export interface _xmlXPathObject {
	type: xmlXPathObjectType;
	nodesetval: interop.Pointer | interop.Reference<_xmlNodeSet> | null;
	boolval: number;
	floatval: number;
	stringval: interop.Pointer | interop.Reference<any> | null;
	user: interop.Pointer | interop.Reference<any> | null;
	index: number;
	user2: interop.Pointer | interop.Reference<any> | null;
	index2: number;
}
export var _xmlXPathObject: interop.StructType<_xmlXPathObject>;

export interface _xmlXPathParserContext {
	cur: interop.Pointer | interop.Reference<any> | null;
	base: interop.Pointer | interop.Reference<any> | null;
	error: number;
	context: interop.Pointer | interop.Reference<_xmlXPathContext> | null;
	value: interop.Pointer | interop.Reference<_xmlXPathObject> | null;
	valueNr: number;
	valueMax: number;
	valueTab: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlXPathObject> | null> | null;
	comp: interop.Pointer | interop.Reference<any> | null;
	xptr: number;
	ancestor: interop.Pointer | interop.Reference<_xmlNode> | null;
	valueFrame: number;
}
export var _xmlXPathParserContext: interop.StructType<_xmlXPathParserContext>;

export interface _xmlXPathType {
	name: interop.Pointer | interop.Reference<any> | null;
	func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathObject> | null, p2: number) => number>;
}
export var _xmlXPathType: interop.StructType<_xmlXPathType>;

export interface _xmlXPathVariable {
	name: interop.Pointer | interop.Reference<any> | null;
	value: interop.Pointer | interop.Reference<_xmlXPathObject> | null;
}
export var _xmlXPathVariable: interop.StructType<_xmlXPathVariable>;

export function attribute(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function attributeDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, elem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, def: number, defaultValue: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlEnumeration> | ArrayBufferLike | ArrayBufferView | null): void;

export function cdataBlock(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function characters(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ch: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function checkNamespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nameSpace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function comment(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function docbDefaultSAXHandlerInit(): void;

export function elementDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): void;

export function endDocument(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function endElement(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function entityDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function externalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function getColumnNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function getEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function getLineNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function getNamespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function getParameterEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function getPublicId(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function getSystemId(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function globalNamespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, href: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function hasExternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function hasInternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlAttrAllowed(p1: interop.Pointer | interop.Reference<_htmlElemDesc> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): htmlStatus;

export function htmlAutoCloseTag(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlCreateFileParserCtxt(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function htmlCreateMemoryParserCtxt(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function htmlCreatePushParserCtxt(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, chunk: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function htmlCtxtReadDoc(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlCtxtReadFd(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlCtxtReadFile(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlCtxtReadIO(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlCtxtReadMemory(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlCtxtReset(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlCtxtUseOptions(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function htmlDefaultSAXHandlerInit(): void;

export function htmlDocContentDumpFormatOutput(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): void;

export function htmlDocContentDumpOutput(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlDocDump(f: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlDocDumpMemory(cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, mem: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlDocDumpMemoryFormat(cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, mem: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, format: number): void;

export function htmlElementAllowedHere(p1: interop.Pointer | interop.Reference<_htmlElemDesc> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlElementStatusHere(p1: interop.Pointer | interop.Reference<_htmlElemDesc> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<_htmlElemDesc> | ArrayBufferLike | ArrayBufferView | null): htmlStatus;

export function htmlEncodeEntities(out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, _in: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, quoteChar: number): number;

export function htmlEntityLookup(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_htmlEntityDesc> | null;

export function htmlEntityValueLookup(value: number): interop.Pointer | interop.Reference<_htmlEntityDesc> | null;

export function htmlFreeParserCtxt(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlGetMetaEncoding(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function htmlHandleOmittedElem(val: number): number;

export function htmlInitAutoClose(): void;

export function htmlIsAutoClosed(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlIsBooleanAttr(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlIsScriptAttribute(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlNewDoc(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlNewDocNoDtD(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlNewParserCtxt(): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function htmlNodeDump(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlNodeDumpFile(out: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlNodeDumpFileFormat(out: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export function htmlNodeDumpFormatOutput(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): void;

export function htmlNodeDumpOutput(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlNodeStatus(p1: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, p2: number): htmlStatus;

export function htmlParseCharRef(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlParseChunk(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, chunk: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, terminate: number): number;

export function htmlParseDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlParseDocument(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlParseElement(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function htmlParseEntityRef(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, str: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_htmlEntityDesc> | null;

export function htmlParseFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export const enum htmlParserOption {

	HTML_PARSE_RECOVER = 1,

	HTML_PARSE_NODEFDTD = 4,

	HTML_PARSE_NOERROR = 32,

	HTML_PARSE_NOWARNING = 64,

	HTML_PARSE_PEDANTIC = 128,

	HTML_PARSE_NOBLANKS = 256,

	HTML_PARSE_NONET = 2048,

	HTML_PARSE_NOIMPLIED = 8192,

	HTML_PARSE_COMPACT = 65536,

	HTML_PARSE_IGNORE_ENC = 2097152
}

export function htmlReadDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlReadFd(fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlReadFile(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlReadIO(ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlReadMemory(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlSAXParseDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlSAXParseFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function htmlSaveFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlSaveFileEnc(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function htmlSaveFileFormat(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export function htmlSetMetaEncoding(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum htmlStatus {

	HTML_NA = 0,

	HTML_INVALID = 1,

	HTML_DEPRECATED = 2,

	HTML_VALID = 4,

	HTML_REQUIRED = 12
}

export function htmlTagLookup(tag: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_htmlElemDesc> | null;

export function ignorableWhitespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ch: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function initGenericErrorDefaultFunc(handler: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null): void;

export function initdocbDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | ArrayBufferLike | ArrayBufferView | null): void;

export function inithtmlDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | ArrayBufferLike | ArrayBufferView | null): void;

export function initxmlDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandlerV1> | ArrayBufferLike | ArrayBufferView | null, warning: number): void;

export function inputPop(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function inputPush(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): number;

export function internalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function isStandalone(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function isolat1ToUTF8(out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, _in: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inlen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function namePop(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function namePush(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function namespaceDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, href: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function nodePop(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function nodePush(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function notationDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function processingInstruction(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, target: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function reference(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function resolveEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function setDocumentLocator(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, loc: interop.Pointer | interop.Reference<_xmlSAXLocator> | ArrayBufferLike | ArrayBufferView | null): void;

export function setNamespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function startDocument(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function startElement(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, atts: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function unparsedEntityDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, notationName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function valuePop(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function valuePush(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xlinkActuate {

	XLINK_ACTUATE_NONE = 0,

	XLINK_ACTUATE_AUTO = 1,

	XLINK_ACTUATE_ONREQUEST = 2
}

export function xlinkGetDefaultDetect(): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;

export function xlinkGetDefaultHandler(): interop.Pointer | interop.Reference<_xlinkHandler> | null;

export function xlinkIsLink(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): xlinkType;

export function xlinkSetDefaultDetect(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): void;

export function xlinkSetDefaultHandler(handler: interop.Pointer | interop.Reference<_xlinkHandler> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xlinkShow {

	XLINK_SHOW_NONE = 0,

	XLINK_SHOW_NEW = 1,

	XLINK_SHOW_EMBED = 2,

	XLINK_SHOW_REPLACE = 3
}

export const enum xlinkType {

	XLINK_TYPE_NONE = 0,

	XLINK_TYPE_SIMPLE = 1,

	XLINK_TYPE_EXTENDED = 2,

	XLINK_TYPE_EXTENDED_SET = 3
}

export function xmlACatalogAdd(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, orig: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, replace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlACatalogDump(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, out: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlACatalogRemove(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlACatalogResolve(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlACatalogResolvePublic(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlACatalogResolveSystem(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlACatalogResolveURI(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAddAttributeDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, elem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: xmlAttributeType, def: xmlAttributeDefault, defaultValue: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlEnumeration> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttribute> | null;

export function xmlAddChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlAddChildList(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlAddDocEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlAddDtdEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlAddElementDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: xmlElementTypeVal, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlElement> | null;

export function xmlAddEncodingAlias(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alias: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlAddID(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlID> | null;

export function xmlAddNextSibling(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlAddNotationDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, PublicID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNotation> | null;

export function xmlAddPrevSibling(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlAddRef(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlRef> | null;

export function xmlAddSibling(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlAllocOutputBuffer(encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlAllocParserInputBuffer(enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlAttrSerializeTxtContent(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlAttributeDefault {

	XML_ATTRIBUTE_NONE = 1,

	XML_ATTRIBUTE_REQUIRED = 2,

	XML_ATTRIBUTE_IMPLIED = 3,

	XML_ATTRIBUTE_FIXED = 4
}

export const enum xmlAttributeType {

	XML_ATTRIBUTE_CDATA = 1,

	XML_ATTRIBUTE_ID = 2,

	XML_ATTRIBUTE_IDREF = 3,

	XML_ATTRIBUTE_IDREFS = 4,

	XML_ATTRIBUTE_ENTITY = 5,

	XML_ATTRIBUTE_ENTITIES = 6,

	XML_ATTRIBUTE_NMTOKEN = 7,

	XML_ATTRIBUTE_NMTOKENS = 8,

	XML_ATTRIBUTE_ENUMERATION = 9,

	XML_ATTRIBUTE_NOTATION = 10
}

export function xmlAutomataCompile(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataGetInitState(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataIsDeterminist(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlAutomataNewAllTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, lax: number): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewCountTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, min: number, max: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewCountTrans2(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, min: number, max: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewCountedTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, counter: number): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewCounter(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, min: number, max: number): number;

export function xmlAutomataNewCounterTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, counter: number): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewEpsilon(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewNegTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewOnceTrans(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, min: number, max: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewOnceTrans2(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, min: number, max: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewState(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewTransition(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataNewTransition2(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, from: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlAutomataSetFinalState(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBoolToText(boolval: number): interop.Pointer | interop.Reference<any> | null;

export function xmlBufContent(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlBufEnd(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlBufGetNodeContent(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufNodeDump(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, level: number, format: number): number;

export function xmlBufShrink(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlBufUse(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufferAdd(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlBufferAddHead(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export const enum xmlBufferAllocationScheme {

	XML_BUFFER_ALLOC_DOUBLEIT = 0,

	XML_BUFFER_ALLOC_EXACT = 1,

	XML_BUFFER_ALLOC_IMMUTABLE = 2,

	XML_BUFFER_ALLOC_IO = 3,

	XML_BUFFER_ALLOC_HYBRID = 4,

	XML_BUFFER_ALLOC_BOUNDED = 5
}

export function xmlBufferCCat(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufferCat(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufferContent(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlBufferCreate(): interop.Pointer | interop.Reference<_xmlBuffer> | null;

export function xmlBufferCreateSize(size: number): interop.Pointer | interop.Reference<_xmlBuffer> | null;

export function xmlBufferCreateStatic(mem: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<_xmlBuffer> | null;

export function xmlBufferDetach(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlBufferDump(file: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufferEmpty(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlBufferFree(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlBufferGrow(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlBufferLength(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlBufferResize(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

export function xmlBufferSetAllocationScheme(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, scheme: xmlBufferAllocationScheme): void;

export function xmlBufferShrink(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlBufferWriteCHAR(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlBufferWriteChar(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlBufferWriteQuotedString(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlBuildQName(ncname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, memory: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlBuildRelativeURI(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlBuildURI(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlByteConsumed(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlC14NDocDumpMemory(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, mode: number, inclusive_ns_prefixes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, with_comments: number, doc_txt_ptr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlC14NDocSave(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, mode: number, inclusive_ns_prefixes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, with_comments: number, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, compression: number): number;

export function xmlC14NDocSaveTo(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, mode: number, inclusive_ns_prefixes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, with_comments: number, buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlC14NExecute(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, is_visible_callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: interop.Pointer | interop.Reference<_xmlNode> | null) => number>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, mode: number, inclusive_ns_prefixes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, with_comments: number, buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xmlC14NMode {

	XML_C14N_1_0 = 0,

	XML_C14N_EXCLUSIVE_1_0 = 1,

	XML_C14N_1_1 = 2
}

export function xmlCanonicPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogAdd(type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, orig: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, replace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCatalogAddLocal(catalogs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlCatalogAllow {

	XML_CATA_ALLOW_NONE = 0,

	XML_CATA_ALLOW_GLOBAL = 1,

	XML_CATA_ALLOW_DOCUMENT = 2,

	XML_CATA_ALLOW_ALL = 3
}

export function xmlCatalogCleanup(): void;

export function xmlCatalogConvert(): number;

export function xmlCatalogDump(out: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlCatalogFreeLocal(catalogs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlCatalogGetDefaults(): xmlCatalogAllow;

export function xmlCatalogGetPublic(pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogGetSystem(sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogIsEmpty(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCatalogLocalResolve(catalogs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogLocalResolveURI(catalogs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlCatalogPrefer {

	XML_CATA_PREFER_NONE = 0,

	XML_CATA_PREFER_PUBLIC = 1,

	XML_CATA_PREFER_SYSTEM = 2
}

export function xmlCatalogRemove(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCatalogResolve(pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogResolvePublic(pubID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogResolveSystem(sysID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogResolveURI(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCatalogSetDebug(level: number): number;

export function xmlCatalogSetDefaultPrefer(prefer: xmlCatalogPrefer): xmlCatalogPrefer;

export function xmlCatalogSetDefaults(allow: xmlCatalogAllow): void;

export function xmlCharEncCloseFunc(handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCharEncFirstLine(handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null, out: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, _in: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCharEncInFunc(handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null, out: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, _in: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCharEncOutFunc(handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null, out: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, _in: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xmlCharEncoding {

	XML_CHAR_ENCODING_ERROR = -1,

	XML_CHAR_ENCODING_NONE = 0,

	XML_CHAR_ENCODING_UTF8 = 1,

	XML_CHAR_ENCODING_UTF16LE = 2,

	XML_CHAR_ENCODING_UTF16BE = 3,

	XML_CHAR_ENCODING_UCS4LE = 4,

	XML_CHAR_ENCODING_UCS4BE = 5,

	XML_CHAR_ENCODING_EBCDIC = 6,

	XML_CHAR_ENCODING_UCS4_2143 = 7,

	XML_CHAR_ENCODING_UCS4_3412 = 8,

	XML_CHAR_ENCODING_UCS2 = 9,

	XML_CHAR_ENCODING_8859_1 = 10,

	XML_CHAR_ENCODING_8859_2 = 11,

	XML_CHAR_ENCODING_8859_3 = 12,

	XML_CHAR_ENCODING_8859_4 = 13,

	XML_CHAR_ENCODING_8859_5 = 14,

	XML_CHAR_ENCODING_8859_6 = 15,

	XML_CHAR_ENCODING_8859_7 = 16,

	XML_CHAR_ENCODING_8859_8 = 17,

	XML_CHAR_ENCODING_8859_9 = 18,

	XML_CHAR_ENCODING_2022_JP = 19,

	XML_CHAR_ENCODING_SHIFT_JIS = 20,

	XML_CHAR_ENCODING_EUC_JP = 21,

	XML_CHAR_ENCODING_ASCII = 22
}

export function xmlCharInRange(val: number, group: interop.Pointer | interop.Reference<_xmlChRangeGroup> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCharStrdup(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCharStrndup(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlCheckFilename(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCheckHTTPInput(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, ret: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlCheckLanguageID(lang: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCheckUTF8(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCheckVersion(version: number): void;

export function xmlChildElementCount(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCleanupCharEncodingHandlers(): void;

export function xmlCleanupEncodingAliases(): void;

export function xmlCleanupGlobals(): void;

export function xmlCleanupInputCallbacks(): void;

export function xmlCleanupMemory(): void;

export function xmlCleanupOutputCallbacks(): void;

export function xmlCleanupParser(): void;

export function xmlCleanupPredefinedEntities(): void;

export function xmlCleanupThreads(): void;

export function xmlClearNodeInfoSeq(seq: interop.Pointer | interop.Reference<_xmlParserNodeInfoSeq> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlClearParserCtxt(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlConvertSGMLCatalog(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCopyAttributeTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCopyChar(len: number, out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: number): number;

export function xmlCopyCharMultiByte(out: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: number): number;

export function xmlCopyDoc(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, recursive: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCopyDocElementContent(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlCopyDtd(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlCopyElementContent(content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlCopyElementTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCopyEntitiesTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCopyEnumeration(cur: interop.Pointer | interop.Reference<_xmlEnumeration> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEnumeration> | null;

export function xmlCopyError(from: interop.Pointer | interop.Reference<_xmlError> | ArrayBufferLike | ArrayBufferView | null, to: interop.Pointer | interop.Reference<_xmlError> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCopyNamespace(cur: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlCopyNamespaceList(cur: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlCopyNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, recursive: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlCopyNodeList(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlCopyNotationTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlCopyProp(target: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlCopyPropList(target: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlCreateDocParserCtxt(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreateEntitiesTable(): interop.Pointer | interop.Reference<any> | null;

export function xmlCreateEntityParserCtxt(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreateEnumeration(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEnumeration> | null;

export function xmlCreateFileParserCtxt(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreateIOParserCtxt(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreateIntSubset(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlCreateMemoryParserCtxt(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreatePushParserCtxt(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, chunk: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCreateURI(): interop.Pointer | interop.Reference<_xmlURI> | null;

export function xmlCreateURLParserCtxt(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlCtxtGetLastError(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlError> | null;

export function xmlCtxtReadDoc(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCtxtReadFd(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCtxtReadFile(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCtxtReadIO(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCtxtReadMemory(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlCtxtReset(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlCtxtResetLastError(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlCtxtResetPush(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, chunk: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlCtxtUseOptions(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlCurrentChar(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDOMWrapAdoptNode(ctxt: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | ArrayBufferLike | ArrayBufferView | null, sourceDoc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, destDoc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, destParent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlDOMWrapCloneNode(ctxt: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | ArrayBufferLike | ArrayBufferView | null, sourceDoc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, clonedNode: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null, destDoc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, destParent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, deep: number, options: number): number;

export function xmlDOMWrapFreeCtxt(ctxt: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDOMWrapNewCtxt(): interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | null;

export function xmlDOMWrapReconcileNamespaces(ctxt: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlDOMWrapRemoveNode(ctxt: interop.Pointer | interop.Reference<_xmlDOMWrapCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlDebugCheckDocument(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDebugDumpAttr(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlDebugDumpAttrList(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlDebugDumpDTD(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDebugDumpDocument(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDebugDumpDocumentHead(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDebugDumpEntities(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDebugDumpNode(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlDebugDumpNodeList(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlDebugDumpOneNode(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlDebugDumpString(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDecodeEntities(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, len: number, what: number, end: number, end2: number, end3: number): interop.Pointer | interop.Reference<any> | null;

export function xmlDefaultSAXHandlerInit(): void;

export function xmlDelEncodingAlias(alias: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDeregisterNodeDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;

export function xmlDetectCharEncoding(_in: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): xmlCharEncoding;

export function xmlDictCleanup(): void;

export function xmlDictCreate(): interop.Pointer | interop.Reference<any> | null;

export function xmlDictCreateSub(sub: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlDictExists(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlDictFree(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDictGetUsage(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDictLookup(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlDictOwns(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDictQLookup(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlDictReference(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDictSetLimit(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, limit: number): number;

export function xmlDictSize(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDocCopyNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, recursive: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlDocCopyNodeList(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlDocDump(f: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlDocDumpFormatMemory(cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, mem: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, format: number): void;

export function xmlDocDumpFormatMemoryEnc(out_doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, doc_txt_ptr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, doc_txt_len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, txt_encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): void;

export function xmlDocDumpMemory(cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, mem: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDocDumpMemoryEnc(out_doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, doc_txt_ptr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, doc_txt_len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, txt_encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDocFormatDump(f: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export function xmlDocGetRootElement(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export const enum xmlDocProperties {

	XML_DOC_WELLFORMED = 1,

	XML_DOC_NSVALID = 2,

	XML_DOC_OLD10 = 4,

	XML_DOC_DTDVALID = 8,

	XML_DOC_XINCLUDE = 16,

	XML_DOC_USERBUILT = 32,

	XML_DOC_INTERNAL = 64,

	XML_DOC_HTML = 128
}

export function xmlDocSetRootElement(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, root: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlDumpAttributeDecl(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttribute> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpAttributeTable(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpElementDecl(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlElement> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpElementTable(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpEntitiesTable(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpEntityDecl(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, ent: interop.Pointer | interop.Reference<_xmlEntity> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpNotationDecl(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, nota: interop.Pointer | interop.Reference<_xmlNotation> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlDumpNotationTable(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlElemDump(f: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlElementContentOccur {

	XML_ELEMENT_CONTENT_ONCE = 1,

	XML_ELEMENT_CONTENT_OPT = 2,

	XML_ELEMENT_CONTENT_MULT = 3,

	XML_ELEMENT_CONTENT_PLUS = 4
}

export const enum xmlElementContentType {

	XML_ELEMENT_CONTENT_PCDATA = 1,

	XML_ELEMENT_CONTENT_ELEMENT = 2,

	XML_ELEMENT_CONTENT_SEQ = 3,

	XML_ELEMENT_CONTENT_OR = 4
}

export const enum xmlElementType {

	XML_ELEMENT_NODE = 1,

	XML_ATTRIBUTE_NODE = 2,

	XML_TEXT_NODE = 3,

	XML_CDATA_SECTION_NODE = 4,

	XML_ENTITY_REF_NODE = 5,

	XML_ENTITY_NODE = 6,

	XML_PI_NODE = 7,

	XML_COMMENT_NODE = 8,

	XML_DOCUMENT_NODE = 9,

	XML_DOCUMENT_TYPE_NODE = 10,

	XML_DOCUMENT_FRAG_NODE = 11,

	XML_NOTATION_NODE = 12,

	XML_HTML_DOCUMENT_NODE = 13,

	XML_DTD_NODE = 14,

	XML_ELEMENT_DECL = 15,

	XML_ATTRIBUTE_DECL = 16,

	XML_ENTITY_DECL = 17,

	XML_NAMESPACE_DECL = 18,

	XML_XINCLUDE_START = 19,

	XML_XINCLUDE_END = 20,

	XML_DOCB_DOCUMENT_NODE = 21
}

export const enum xmlElementTypeVal {

	XML_ELEMENT_TYPE_UNDEFINED = 0,

	XML_ELEMENT_TYPE_EMPTY = 1,

	XML_ELEMENT_TYPE_ANY = 2,

	XML_ELEMENT_TYPE_MIXED = 3,

	XML_ELEMENT_TYPE_ELEMENT = 4
}

export function xmlEncodeEntities(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, input: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlEncodeEntitiesReentrant(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, input: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlEncodeSpecialChars(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, input: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlEntityType {

	XML_INTERNAL_GENERAL_ENTITY = 1,

	XML_EXTERNAL_GENERAL_PARSED_ENTITY = 2,

	XML_EXTERNAL_GENERAL_UNPARSED_ENTITY = 3,

	XML_INTERNAL_PARAMETER_ENTITY = 4,

	XML_EXTERNAL_PARAMETER_ENTITY = 5,

	XML_INTERNAL_PREDEFINED_ENTITY = 6
}

/**
 * @since 26.0
 */
export function xmlErrMemory(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, extra: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlErrorDomain {

	XML_FROM_NONE = 0,

	XML_FROM_PARSER = 1,

	XML_FROM_TREE = 2,

	XML_FROM_NAMESPACE = 3,

	XML_FROM_DTD = 4,

	XML_FROM_HTML = 5,

	XML_FROM_MEMORY = 6,

	XML_FROM_OUTPUT = 7,

	XML_FROM_IO = 8,

	XML_FROM_FTP = 9,

	XML_FROM_HTTP = 10,

	XML_FROM_XINCLUDE = 11,

	XML_FROM_XPATH = 12,

	XML_FROM_XPOINTER = 13,

	XML_FROM_REGEXP = 14,

	XML_FROM_DATATYPE = 15,

	XML_FROM_SCHEMASP = 16,

	XML_FROM_SCHEMASV = 17,

	XML_FROM_RELAXNGP = 18,

	XML_FROM_RELAXNGV = 19,

	XML_FROM_CATALOG = 20,

	XML_FROM_C14N = 21,

	XML_FROM_XSLT = 22,

	XML_FROM_VALID = 23,

	XML_FROM_CHECK = 24,

	XML_FROM_WRITER = 25,

	XML_FROM_MODULE = 26,

	XML_FROM_I18N = 27,

	XML_FROM_SCHEMATRONV = 28,

	XML_FROM_BUFFER = 29,

	XML_FROM_URI = 30
}

export const enum xmlErrorLevel {

	XML_ERR_NONE = 0,

	XML_ERR_WARNING = 1,

	XML_ERR_ERROR = 2,

	XML_ERR_FATAL = 3
}

export const enum xmlFeature {

	XML_WITH_THREAD = 1,

	XML_WITH_TREE = 2,

	XML_WITH_OUTPUT = 3,

	XML_WITH_PUSH = 4,

	XML_WITH_READER = 5,

	XML_WITH_PATTERN = 6,

	XML_WITH_WRITER = 7,

	XML_WITH_SAX1 = 8,

	XML_WITH_FTP = 9,

	XML_WITH_HTTP = 10,

	XML_WITH_VALID = 11,

	XML_WITH_HTML = 12,

	XML_WITH_LEGACY = 13,

	XML_WITH_C14N = 14,

	XML_WITH_CATALOG = 15,

	XML_WITH_XPATH = 16,

	XML_WITH_XPTR = 17,

	XML_WITH_XINCLUDE = 18,

	XML_WITH_ICONV = 19,

	XML_WITH_ISO8859X = 20,

	XML_WITH_UNICODE = 21,

	XML_WITH_REGEXP = 22,

	XML_WITH_AUTOMATA = 23,

	XML_WITH_EXPR = 24,

	XML_WITH_SCHEMAS = 25,

	XML_WITH_SCHEMATRON = 26,

	XML_WITH_MODULES = 27,

	XML_WITH_DEBUG = 28,

	XML_WITH_DEBUG_MEM = 29,

	XML_WITH_DEBUG_RUN = 30,

	XML_WITH_ZLIB = 31,

	XML_WITH_ICU = 32,

	XML_WITH_LZMA = 33,

	XML_WITH_NONE = 99999
}

export function xmlFileClose(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlFileMatch(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlFileOpen(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlFileRead(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlFindCharEncodingHandler(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null;

export function xmlFirstElementChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export var xmlFree: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;

export function xmlFreeAttributeTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeAutomata(am: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeCatalog(catal: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeDoc(cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeDocElementContent(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeDtd(cur: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeElementContent(cur: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeElementTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeEntitiesTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeEnumeration(cur: interop.Pointer | interop.Reference<_xmlEnumeration> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeIDTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeInputStream(input: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeMutex(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeNode(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeNodeList(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeNotationTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeNs(cur: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeNsList(cur: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeParserCtxt(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeParserInputBuffer(_in: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreePattern(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreePatternList(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeProp(cur: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreePropList(cur: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeRMutex(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeRefTable(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeStreamCtxt(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeTextReader(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeTextWriter(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeURI(uri: interop.Pointer | interop.Reference<_xmlURI> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlFreeValidCtxt(p1: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 18.4
 */
export function xmlGcMemGet(freeFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, mallocFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null, mallocAtomicFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null, reallocFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null, strdupFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @deprecated 18.4
 */
export function xmlGcMemSetup(freeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, mallocFunc: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>, mallocAtomicFunc: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>, reallocFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>, strdupFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>): number;

export function xmlGetBufferAllocationScheme(): xmlBufferAllocationScheme;

export function xmlGetCharEncodingHandler(enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null;

export function xmlGetCharEncodingName(enc: xmlCharEncoding): interop.Pointer | interop.Reference<any> | null;

export function xmlGetCompressMode(): number;

export function xmlGetDocCompressMode(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlGetDocEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlGetDtdAttrDesc(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, elem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttribute> | null;

export function xmlGetDtdElementDesc(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlElement> | null;

export function xmlGetDtdEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlGetDtdNotationDesc(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNotation> | null;

export function xmlGetDtdQAttrDesc(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, elem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttribute> | null;

export function xmlGetDtdQElementDesc(dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlElement> | null;

export function xmlGetEncodingAlias(alias: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetExternalEntityLoader(): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<_xmlParserCtxt> | null) => interop.Pointer | interop.Reference<_xmlParserInput> | null>;

export function xmlGetFeature(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, result: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlGetFeaturesList(len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, result: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlGetGlobalState(): interop.Pointer | interop.Reference<_xmlGlobalState> | null;

export function xmlGetID(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlGetIntSubset(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlGetLastChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlGetLastError(): interop.Pointer | interop.Reference<_xmlError> | null;

export function xmlGetLineNo(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlGetNoNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetNodePath(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetNsList(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNs> | null> | null;

export function xmlGetNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nameSpace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetParameterEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlGetPredefinedEntity(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlGetProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetRefs(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlGetThreadId(): number;

export function xmlGetUTF8Char(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlHandleEntity(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, entity: interop.Pointer | interop.Reference<_xmlEntity> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHasFeature(feature: xmlFeature): number;

export function xmlHasNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nameSpace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlHasProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlHashAddEntry(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlHashAddEntry2(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlHashAddEntry3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlHashCopy(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>): interop.Pointer | interop.Reference<any> | null;

export function xmlHashCreate(size: number): interop.Pointer | interop.Reference<any> | null;

export function xmlHashCreateDict(size: number, dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.0
 */
export function xmlHashDefaultDeallocator(entry: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHashFree(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

export function xmlHashLookup(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashLookup2(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashLookup3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashQLookup(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashQLookup2(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashQLookup3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlHashRemoveEntry(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlHashRemoveEntry2(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlHashRemoveEntry3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlHashScan(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHashScan3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHashScanFull(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHashScanFull3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlHashSize(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlHashUpdateEntry(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlHashUpdateEntry2(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlHashUpdateEntry3(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userdata: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

export function xmlIOFTPClose(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIOFTPMatch(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIOFTPOpen(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlIOFTPRead(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlIOHTTPClose(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIOHTTPMatch(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIOHTTPOpen(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlIOHTTPOpenW(post_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlIOHTTPRead(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlIOParseDTD(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlInitCharEncodingHandlers(): void;

export function xmlInitGlobals(): void;

export function xmlInitMemory(): number;

export function xmlInitNodeInfoSeq(seq: interop.Pointer | interop.Reference<_xmlParserNodeInfoSeq> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlInitParser(): void;

export function xmlInitParserCtxt(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlInitThreads(): void;

export function xmlInitializeCatalog(): void;

export function xmlInitializeDict(): number;

export function xmlInitializeGlobalState(gs: interop.Pointer | interop.Reference<_xmlGlobalState> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlInitializePredefinedEntities(): void;

export function xmlIsBaseChar(ch: number): number;

export var xmlIsBaseCharGroup: _xmlChRangeGroup;

export function xmlIsBlank(ch: number): number;

export function xmlIsBlankNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIsChar(ch: number): number;

export var xmlIsCharGroup: _xmlChRangeGroup;

export function xmlIsCombining(ch: number): number;

export var xmlIsCombiningGroup: _xmlChRangeGroup;

export function xmlIsDigit(ch: number): number;

export var xmlIsDigitGroup: _xmlChRangeGroup;

export function xmlIsExtender(ch: number): number;

export var xmlIsExtenderGroup: _xmlChRangeGroup;

export function xmlIsID(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIsIdeographic(ch: number): number;

export var xmlIsIdeographicGroup: _xmlChRangeGroup;

export function xmlIsLetter(c: number): number;

export function xmlIsMainThread(): number;

export function xmlIsMixedElement(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIsPubidChar(ch: number): number;

export var xmlIsPubidChar_tab: interop.Reference<number>;

export function xmlIsRef(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlIsXHTML(systemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlKeepBlanksDefault(val: number): number;

export function xmlLastElementChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlLineNumbersDefault(val: number): number;

export function xmlLinkGetData(lk: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListAppend(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListClear(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListCopy(cur: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, old: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListCreate(deallocator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, compare: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export function xmlListDelete(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListDup(old: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListEmpty(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListEnd(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListFront(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListInsert(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListMerge(l1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, l2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListPopBack(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListPopFront(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListPushBack(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListPushFront(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListRemoveAll(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListRemoveFirst(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListRemoveLast(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListReverse(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListReverseSearch(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListReverseWalk(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, walker: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>, user: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListSearch(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlListSize(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlListSort(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlListWalk(l: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, walker: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>, user: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlLoadACatalog(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlLoadCatalog(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlLoadCatalogs(paths: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlLoadExternalEntity(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlLoadSGMLSuperCatalog(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlLockLibrary(): void;

export function xmlLsCountNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlLsOneNode(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 18.4
 */
export var xmlMalloc: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>;

/**
 * @deprecated 18.4
 */
export var xmlMallocAtomic: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>;

/**
 * @deprecated 18.4
 */
export function xmlMallocAtomicLoc(size: number, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @deprecated 18.4
 */
export function xmlMallocLoc(size: number, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line: number): interop.Pointer | interop.Reference<any> | null;

export function xmlMemBlocks(): number;

export function xmlMemDisplay(fp: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlMemDisplayLast(fp: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, nbBytes: number): void;

/**
 * @deprecated 18.4
 */
export function xmlMemFree(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 18.4
 */
export function xmlMemGet(freeFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, mallocFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null, reallocFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null, strdupFunc: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @deprecated 18.4
 */
export function xmlMemMalloc(size: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @deprecated 18.4
 */
export function xmlMemRealloc(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @deprecated 18.4
 */
export function xmlMemSetup(freeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, mallocFunc: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<any> | null>, reallocFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>, strdupFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>): number;

export function xmlMemShow(fp: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, nr: number): void;

/**
 * @since 17.0
 */
export function xmlMemSize(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @deprecated 18.4
 */
export var xmlMemStrdup: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;

/**
 * @deprecated 18.4
 */
export function xmlMemStrdupLoc(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line: number): interop.Pointer | interop.Reference<any> | null;

export function xmlMemUsed(): number;

export function xmlMemoryDump(): void;

/**
 * @deprecated 18.4
 */
export function xmlMemoryStrdup(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlModuleClose(module: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlModuleFree(module: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlModuleOpen(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export const enum xmlModuleOption {

	XML_MODULE_LAZY = 1,

	XML_MODULE_LOCAL = 2
}

export function xmlModuleSymbol(module: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, result: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlMutexLock(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlMutexUnlock(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNamespaceParseNCName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNamespaceParseNSDef(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNamespaceParseQName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, prefix: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoFTPCheckResponse(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPCleanup(): void;

export function xmlNanoFTPClose(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPCloseConnection(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPConnect(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPConnectTo(server: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, port: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoFTPCwd(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, directory: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPDele(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPFreeCtxt(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNanoFTPGet(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPGetConnection(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPGetResponse(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPGetSocket(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPInit(): void;

export function xmlNanoFTPList(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null, p6: number, p7: number, p8: number, p9: interop.Pointer | interop.Reference<any> | null, p10: number, p11: number, p12: number) => void>, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPNewCtxt(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoFTPOpen(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoFTPProxy(host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, port: number, user: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, passwd: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number): void;

export function xmlNanoFTPQuit(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoFTPRead(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dest: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlNanoFTPScanProxy(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNanoFTPUpdateURL(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoHTTPAuthHeader(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPCleanup(): void;

export function xmlNanoHTTPClose(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNanoHTTPContentLength(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoHTTPEncoding(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPFetch(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentType: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoHTTPInit(): void;

export function xmlNanoHTTPMethod(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentType: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, headers: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ilen: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPMethodRedir(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentType: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, redir: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, headers: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ilen: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPMimeType(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPOpen(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentType: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPOpenRedir(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentType: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, redir: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPRead(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dest: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlNanoHTTPRedir(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNanoHTTPReturnCode(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoHTTPSave(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNanoHTTPScanProxy(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNewAutomata(): interop.Pointer | interop.Reference<any> | null;

export function xmlNewCDataBlock(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewCatalog(sgml: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewCharEncodingHandler(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>, output: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>): interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null;

export function xmlNewCharRef(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewComment(content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDoc(version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlNewDocComment(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocElementContent(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: xmlElementContentType): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlNewDocFragment(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocNode(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocNodeEatName(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocPI(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocProp(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlNewDocRawNode(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocText(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDocTextLen(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewDtd(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlNewElementContent(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: xmlElementContentType): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlNewEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlNewEntityInputStream(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, entity: interop.Pointer | interop.Reference<_xmlEntity> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNewGlobalNs(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, href: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlNewIOInputStream(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNewInputFromFile(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNewInputStream(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNewMutex(): interop.Pointer | interop.Reference<any> | null;

export function xmlNewNode(ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewNodeEatName(ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewNs(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, href: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlNewNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlNewNsPropEatName(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlNewPI(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewParserCtxt(): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export function xmlNewProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlNewRMutex(): interop.Pointer | interop.Reference<any> | null;

export function xmlNewReference(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewStringInputStream(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNewText(content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewTextChild(parent: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewTextLen(content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNewTextReader(input: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextReaderFilename(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriter(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriterDoc(doc: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlDoc> | null> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriterFilename(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriterMemory(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriterPushParser(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewTextWriterTree(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNewValidCtxt(): interop.Pointer | interop.Reference<_xmlValidCtxt> | null;

export function xmlNextChar(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNextElementSibling(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlNoNetExternalEntityLoader(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlNodeAddContent(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeAddContentLen(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function xmlNodeBufGetContent(buffer: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNodeDump(buf: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, level: number, format: number): number;

export function xmlNodeDumpOutput(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, level: number, format: number, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeGetBase(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNodeGetContent(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNodeGetLang(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlNodeGetSpacePreserve(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNodeIsText(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNodeListGetRawString(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, list: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, inLine: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNodeListGetString(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, list: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, inLine: number): interop.Pointer | interop.Reference<any> | null;

export function xmlNodeSetBase(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeSetContent(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeSetContentLen(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function xmlNodeSetLang(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, lang: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeSetName(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlNodeSetSpacePreserve(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, val: number): void;

export function xmlNormalizeURIPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlNormalizeWindowsPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlOutputBufferClose(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlOutputBufferCreateBuffer(buffer: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlOutputBufferCreateFd(fd: number, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlOutputBufferCreateFile(file: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlOutputBufferCreateFilename(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null, compression: number): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlOutputBufferCreateFilenameDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>;

export function xmlOutputBufferCreateIO(iowrite: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoder: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlOutputBuffer> | null;

export function xmlOutputBufferFlush(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlOutputBufferGetContent(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlOutputBufferGetSize(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlOutputBufferWrite(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlOutputBufferWriteEscape(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, escaping: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>): number;

export function xmlOutputBufferWriteString(out: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseAttValue(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseAttribute(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseAttributeListDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseAttributeType(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlEnumeration> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseBalancedChunkMemory(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, depth: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, lst: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseBalancedChunkMemoryRecover(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, depth: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, lst: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null, recover: number): number;

export function xmlParseCDSect(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseCatalogFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlParseCharData(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, cdata: number): void;

export function xmlParseCharEncoding(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): xmlCharEncoding;

export function xmlParseCharRef(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseChunk(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, chunk: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, terminate: number): number;

export function xmlParseComment(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseContent(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseCtxtExternalEntity(ctx: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, lst: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseDTD(ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlParseDefaultDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlParseDocTypeDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseDocument(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseElement(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseElementChildrenContentDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, inputchk: number): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlParseElementContentDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, result: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlElementContent> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseElementDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseElementMixedContentDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, inputchk: number): interop.Pointer | interop.Reference<_xmlElementContent> | null;

export function xmlParseEncName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseEncodingDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseEndTag(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseEntity(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlParseEntityDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseEntityRef(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlParseEntityValue(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, orig: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseEnumeratedType(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlEnumeration> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseEnumerationType(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEnumeration> | null;

export function xmlParseExtParsedEnt(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseExternalEntity(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, depth: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, lst: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseExternalID(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, publicID: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, strict: number): interop.Pointer | interop.Reference<any> | null;

export function xmlParseExternalSubset(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlParseInNodeContext(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, datalen: number, options: number, lst: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlNode> | null> | ArrayBufferLike | ArrayBufferView | null): xmlParserErrors;

export function xmlParseMarkupDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseMemory(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlParseMisc(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseNamespace(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseNmtoken(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseNotationDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseNotationType(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEnumeration> | null;

export function xmlParsePEReference(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParsePI(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParsePITarget(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParsePubidLiteral(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseQuotedString(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseReference(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseSDDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseStartTag(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseSystemLiteral(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseTextDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParseURI(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlURI> | null;

export function xmlParseURIRaw(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, raw: number): interop.Pointer | interop.Reference<_xmlURI> | null;

export function xmlParseURIReference(uri: interop.Pointer | interop.Reference<_xmlURI> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParseVersionInfo(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseVersionNum(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParseXMLDecl(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParserAddNodeInfo(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<_xmlParserNodeInfo> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlParserErrors {

	XML_ERR_OK = 0,

	XML_ERR_INTERNAL_ERROR = 1,

	XML_ERR_NO_MEMORY = 2,

	XML_ERR_DOCUMENT_START = 3,

	XML_ERR_DOCUMENT_EMPTY = 4,

	XML_ERR_DOCUMENT_END = 5,

	XML_ERR_INVALID_HEX_CHARREF = 6,

	XML_ERR_INVALID_DEC_CHARREF = 7,

	XML_ERR_INVALID_CHARREF = 8,

	XML_ERR_INVALID_CHAR = 9,

	XML_ERR_CHARREF_AT_EOF = 10,

	XML_ERR_CHARREF_IN_PROLOG = 11,

	XML_ERR_CHARREF_IN_EPILOG = 12,

	XML_ERR_CHARREF_IN_DTD = 13,

	XML_ERR_ENTITYREF_AT_EOF = 14,

	XML_ERR_ENTITYREF_IN_PROLOG = 15,

	XML_ERR_ENTITYREF_IN_EPILOG = 16,

	XML_ERR_ENTITYREF_IN_DTD = 17,

	XML_ERR_PEREF_AT_EOF = 18,

	XML_ERR_PEREF_IN_PROLOG = 19,

	XML_ERR_PEREF_IN_EPILOG = 20,

	XML_ERR_PEREF_IN_INT_SUBSET = 21,

	XML_ERR_ENTITYREF_NO_NAME = 22,

	XML_ERR_ENTITYREF_SEMICOL_MISSING = 23,

	XML_ERR_PEREF_NO_NAME = 24,

	XML_ERR_PEREF_SEMICOL_MISSING = 25,

	XML_ERR_UNDECLARED_ENTITY = 26,

	XML_WAR_UNDECLARED_ENTITY = 27,

	XML_ERR_UNPARSED_ENTITY = 28,

	XML_ERR_ENTITY_IS_EXTERNAL = 29,

	XML_ERR_ENTITY_IS_PARAMETER = 30,

	XML_ERR_UNKNOWN_ENCODING = 31,

	XML_ERR_UNSUPPORTED_ENCODING = 32,

	XML_ERR_STRING_NOT_STARTED = 33,

	XML_ERR_STRING_NOT_CLOSED = 34,

	XML_ERR_NS_DECL_ERROR = 35,

	XML_ERR_ENTITY_NOT_STARTED = 36,

	XML_ERR_ENTITY_NOT_FINISHED = 37,

	XML_ERR_LT_IN_ATTRIBUTE = 38,

	XML_ERR_ATTRIBUTE_NOT_STARTED = 39,

	XML_ERR_ATTRIBUTE_NOT_FINISHED = 40,

	XML_ERR_ATTRIBUTE_WITHOUT_VALUE = 41,

	XML_ERR_ATTRIBUTE_REDEFINED = 42,

	XML_ERR_LITERAL_NOT_STARTED = 43,

	XML_ERR_LITERAL_NOT_FINISHED = 44,

	XML_ERR_COMMENT_NOT_FINISHED = 45,

	XML_ERR_PI_NOT_STARTED = 46,

	XML_ERR_PI_NOT_FINISHED = 47,

	XML_ERR_NOTATION_NOT_STARTED = 48,

	XML_ERR_NOTATION_NOT_FINISHED = 49,

	XML_ERR_ATTLIST_NOT_STARTED = 50,

	XML_ERR_ATTLIST_NOT_FINISHED = 51,

	XML_ERR_MIXED_NOT_STARTED = 52,

	XML_ERR_MIXED_NOT_FINISHED = 53,

	XML_ERR_ELEMCONTENT_NOT_STARTED = 54,

	XML_ERR_ELEMCONTENT_NOT_FINISHED = 55,

	XML_ERR_XMLDECL_NOT_STARTED = 56,

	XML_ERR_XMLDECL_NOT_FINISHED = 57,

	XML_ERR_CONDSEC_NOT_STARTED = 58,

	XML_ERR_CONDSEC_NOT_FINISHED = 59,

	XML_ERR_EXT_SUBSET_NOT_FINISHED = 60,

	XML_ERR_DOCTYPE_NOT_FINISHED = 61,

	XML_ERR_MISPLACED_CDATA_END = 62,

	XML_ERR_CDATA_NOT_FINISHED = 63,

	XML_ERR_RESERVED_XML_NAME = 64,

	XML_ERR_SPACE_REQUIRED = 65,

	XML_ERR_SEPARATOR_REQUIRED = 66,

	XML_ERR_NMTOKEN_REQUIRED = 67,

	XML_ERR_NAME_REQUIRED = 68,

	XML_ERR_PCDATA_REQUIRED = 69,

	XML_ERR_URI_REQUIRED = 70,

	XML_ERR_PUBID_REQUIRED = 71,

	XML_ERR_LT_REQUIRED = 72,

	XML_ERR_GT_REQUIRED = 73,

	XML_ERR_LTSLASH_REQUIRED = 74,

	XML_ERR_EQUAL_REQUIRED = 75,

	XML_ERR_TAG_NAME_MISMATCH = 76,

	XML_ERR_TAG_NOT_FINISHED = 77,

	XML_ERR_STANDALONE_VALUE = 78,

	XML_ERR_ENCODING_NAME = 79,

	XML_ERR_HYPHEN_IN_COMMENT = 80,

	XML_ERR_INVALID_ENCODING = 81,

	XML_ERR_EXT_ENTITY_STANDALONE = 82,

	XML_ERR_CONDSEC_INVALID = 83,

	XML_ERR_VALUE_REQUIRED = 84,

	XML_ERR_NOT_WELL_BALANCED = 85,

	XML_ERR_EXTRA_CONTENT = 86,

	XML_ERR_ENTITY_CHAR_ERROR = 87,

	XML_ERR_ENTITY_PE_INTERNAL = 88,

	XML_ERR_ENTITY_LOOP = 89,

	XML_ERR_ENTITY_BOUNDARY = 90,

	XML_ERR_INVALID_URI = 91,

	XML_ERR_URI_FRAGMENT = 92,

	XML_WAR_CATALOG_PI = 93,

	XML_ERR_NO_DTD = 94,

	XML_ERR_CONDSEC_INVALID_KEYWORD = 95,

	XML_ERR_VERSION_MISSING = 96,

	XML_WAR_UNKNOWN_VERSION = 97,

	XML_WAR_LANG_VALUE = 98,

	XML_WAR_NS_URI = 99,

	XML_WAR_NS_URI_RELATIVE = 100,

	XML_ERR_MISSING_ENCODING = 101,

	XML_WAR_SPACE_VALUE = 102,

	XML_ERR_NOT_STANDALONE = 103,

	XML_ERR_ENTITY_PROCESSING = 104,

	XML_ERR_NOTATION_PROCESSING = 105,

	XML_WAR_NS_COLUMN = 106,

	XML_WAR_ENTITY_REDEFINED = 107,

	XML_ERR_UNKNOWN_VERSION = 108,

	XML_ERR_VERSION_MISMATCH = 109,

	XML_ERR_NAME_TOO_LONG = 110,

	XML_ERR_USER_STOP = 111,

	XML_NS_ERR_XML_NAMESPACE = 200,

	XML_NS_ERR_UNDEFINED_NAMESPACE = 201,

	XML_NS_ERR_QNAME = 202,

	XML_NS_ERR_ATTRIBUTE_REDEFINED = 203,

	XML_NS_ERR_EMPTY = 204,

	XML_NS_ERR_COLON = 205,

	XML_DTD_ATTRIBUTE_DEFAULT = 500,

	XML_DTD_ATTRIBUTE_REDEFINED = 501,

	XML_DTD_ATTRIBUTE_VALUE = 502,

	XML_DTD_CONTENT_ERROR = 503,

	XML_DTD_CONTENT_MODEL = 504,

	XML_DTD_CONTENT_NOT_DETERMINIST = 505,

	XML_DTD_DIFFERENT_PREFIX = 506,

	XML_DTD_ELEM_DEFAULT_NAMESPACE = 507,

	XML_DTD_ELEM_NAMESPACE = 508,

	XML_DTD_ELEM_REDEFINED = 509,

	XML_DTD_EMPTY_NOTATION = 510,

	XML_DTD_ENTITY_TYPE = 511,

	XML_DTD_ID_FIXED = 512,

	XML_DTD_ID_REDEFINED = 513,

	XML_DTD_ID_SUBSET = 514,

	XML_DTD_INVALID_CHILD = 515,

	XML_DTD_INVALID_DEFAULT = 516,

	XML_DTD_LOAD_ERROR = 517,

	XML_DTD_MISSING_ATTRIBUTE = 518,

	XML_DTD_MIXED_CORRUPT = 519,

	XML_DTD_MULTIPLE_ID = 520,

	XML_DTD_NO_DOC = 521,

	XML_DTD_NO_DTD = 522,

	XML_DTD_NO_ELEM_NAME = 523,

	XML_DTD_NO_PREFIX = 524,

	XML_DTD_NO_ROOT = 525,

	XML_DTD_NOTATION_REDEFINED = 526,

	XML_DTD_NOTATION_VALUE = 527,

	XML_DTD_NOT_EMPTY = 528,

	XML_DTD_NOT_PCDATA = 529,

	XML_DTD_NOT_STANDALONE = 530,

	XML_DTD_ROOT_NAME = 531,

	XML_DTD_STANDALONE_WHITE_SPACE = 532,

	XML_DTD_UNKNOWN_ATTRIBUTE = 533,

	XML_DTD_UNKNOWN_ELEM = 534,

	XML_DTD_UNKNOWN_ENTITY = 535,

	XML_DTD_UNKNOWN_ID = 536,

	XML_DTD_UNKNOWN_NOTATION = 537,

	XML_DTD_STANDALONE_DEFAULTED = 538,

	XML_DTD_XMLID_VALUE = 539,

	XML_DTD_XMLID_TYPE = 540,

	XML_DTD_DUP_TOKEN = 541,

	XML_HTML_STRUCURE_ERROR = 800,

	XML_HTML_UNKNOWN_TAG = 801,

	XML_RNGP_ANYNAME_ATTR_ANCESTOR = 1000,

	XML_RNGP_ATTR_CONFLICT = 1001,

	XML_RNGP_ATTRIBUTE_CHILDREN = 1002,

	XML_RNGP_ATTRIBUTE_CONTENT = 1003,

	XML_RNGP_ATTRIBUTE_EMPTY = 1004,

	XML_RNGP_ATTRIBUTE_NOOP = 1005,

	XML_RNGP_CHOICE_CONTENT = 1006,

	XML_RNGP_CHOICE_EMPTY = 1007,

	XML_RNGP_CREATE_FAILURE = 1008,

	XML_RNGP_DATA_CONTENT = 1009,

	XML_RNGP_DEF_CHOICE_AND_INTERLEAVE = 1010,

	XML_RNGP_DEFINE_CREATE_FAILED = 1011,

	XML_RNGP_DEFINE_EMPTY = 1012,

	XML_RNGP_DEFINE_MISSING = 1013,

	XML_RNGP_DEFINE_NAME_MISSING = 1014,

	XML_RNGP_ELEM_CONTENT_EMPTY = 1015,

	XML_RNGP_ELEM_CONTENT_ERROR = 1016,

	XML_RNGP_ELEMENT_EMPTY = 1017,

	XML_RNGP_ELEMENT_CONTENT = 1018,

	XML_RNGP_ELEMENT_NAME = 1019,

	XML_RNGP_ELEMENT_NO_CONTENT = 1020,

	XML_RNGP_ELEM_TEXT_CONFLICT = 1021,

	XML_RNGP_EMPTY = 1022,

	XML_RNGP_EMPTY_CONSTRUCT = 1023,

	XML_RNGP_EMPTY_CONTENT = 1024,

	XML_RNGP_EMPTY_NOT_EMPTY = 1025,

	XML_RNGP_ERROR_TYPE_LIB = 1026,

	XML_RNGP_EXCEPT_EMPTY = 1027,

	XML_RNGP_EXCEPT_MISSING = 1028,

	XML_RNGP_EXCEPT_MULTIPLE = 1029,

	XML_RNGP_EXCEPT_NO_CONTENT = 1030,

	XML_RNGP_EXTERNALREF_EMTPY = 1031,

	XML_RNGP_EXTERNAL_REF_FAILURE = 1032,

	XML_RNGP_EXTERNALREF_RECURSE = 1033,

	XML_RNGP_FORBIDDEN_ATTRIBUTE = 1034,

	XML_RNGP_FOREIGN_ELEMENT = 1035,

	XML_RNGP_GRAMMAR_CONTENT = 1036,

	XML_RNGP_GRAMMAR_EMPTY = 1037,

	XML_RNGP_GRAMMAR_MISSING = 1038,

	XML_RNGP_GRAMMAR_NO_START = 1039,

	XML_RNGP_GROUP_ATTR_CONFLICT = 1040,

	XML_RNGP_HREF_ERROR = 1041,

	XML_RNGP_INCLUDE_EMPTY = 1042,

	XML_RNGP_INCLUDE_FAILURE = 1043,

	XML_RNGP_INCLUDE_RECURSE = 1044,

	XML_RNGP_INTERLEAVE_ADD = 1045,

	XML_RNGP_INTERLEAVE_CREATE_FAILED = 1046,

	XML_RNGP_INTERLEAVE_EMPTY = 1047,

	XML_RNGP_INTERLEAVE_NO_CONTENT = 1048,

	XML_RNGP_INVALID_DEFINE_NAME = 1049,

	XML_RNGP_INVALID_URI = 1050,

	XML_RNGP_INVALID_VALUE = 1051,

	XML_RNGP_MISSING_HREF = 1052,

	XML_RNGP_NAME_MISSING = 1053,

	XML_RNGP_NEED_COMBINE = 1054,

	XML_RNGP_NOTALLOWED_NOT_EMPTY = 1055,

	XML_RNGP_NSNAME_ATTR_ANCESTOR = 1056,

	XML_RNGP_NSNAME_NO_NS = 1057,

	XML_RNGP_PARAM_FORBIDDEN = 1058,

	XML_RNGP_PARAM_NAME_MISSING = 1059,

	XML_RNGP_PARENTREF_CREATE_FAILED = 1060,

	XML_RNGP_PARENTREF_NAME_INVALID = 1061,

	XML_RNGP_PARENTREF_NO_NAME = 1062,

	XML_RNGP_PARENTREF_NO_PARENT = 1063,

	XML_RNGP_PARENTREF_NOT_EMPTY = 1064,

	XML_RNGP_PARSE_ERROR = 1065,

	XML_RNGP_PAT_ANYNAME_EXCEPT_ANYNAME = 1066,

	XML_RNGP_PAT_ATTR_ATTR = 1067,

	XML_RNGP_PAT_ATTR_ELEM = 1068,

	XML_RNGP_PAT_DATA_EXCEPT_ATTR = 1069,

	XML_RNGP_PAT_DATA_EXCEPT_ELEM = 1070,

	XML_RNGP_PAT_DATA_EXCEPT_EMPTY = 1071,

	XML_RNGP_PAT_DATA_EXCEPT_GROUP = 1072,

	XML_RNGP_PAT_DATA_EXCEPT_INTERLEAVE = 1073,

	XML_RNGP_PAT_DATA_EXCEPT_LIST = 1074,

	XML_RNGP_PAT_DATA_EXCEPT_ONEMORE = 1075,

	XML_RNGP_PAT_DATA_EXCEPT_REF = 1076,

	XML_RNGP_PAT_DATA_EXCEPT_TEXT = 1077,

	XML_RNGP_PAT_LIST_ATTR = 1078,

	XML_RNGP_PAT_LIST_ELEM = 1079,

	XML_RNGP_PAT_LIST_INTERLEAVE = 1080,

	XML_RNGP_PAT_LIST_LIST = 1081,

	XML_RNGP_PAT_LIST_REF = 1082,

	XML_RNGP_PAT_LIST_TEXT = 1083,

	XML_RNGP_PAT_NSNAME_EXCEPT_ANYNAME = 1084,

	XML_RNGP_PAT_NSNAME_EXCEPT_NSNAME = 1085,

	XML_RNGP_PAT_ONEMORE_GROUP_ATTR = 1086,

	XML_RNGP_PAT_ONEMORE_INTERLEAVE_ATTR = 1087,

	XML_RNGP_PAT_START_ATTR = 1088,

	XML_RNGP_PAT_START_DATA = 1089,

	XML_RNGP_PAT_START_EMPTY = 1090,

	XML_RNGP_PAT_START_GROUP = 1091,

	XML_RNGP_PAT_START_INTERLEAVE = 1092,

	XML_RNGP_PAT_START_LIST = 1093,

	XML_RNGP_PAT_START_ONEMORE = 1094,

	XML_RNGP_PAT_START_TEXT = 1095,

	XML_RNGP_PAT_START_VALUE = 1096,

	XML_RNGP_PREFIX_UNDEFINED = 1097,

	XML_RNGP_REF_CREATE_FAILED = 1098,

	XML_RNGP_REF_CYCLE = 1099,

	XML_RNGP_REF_NAME_INVALID = 1100,

	XML_RNGP_REF_NO_DEF = 1101,

	XML_RNGP_REF_NO_NAME = 1102,

	XML_RNGP_REF_NOT_EMPTY = 1103,

	XML_RNGP_START_CHOICE_AND_INTERLEAVE = 1104,

	XML_RNGP_START_CONTENT = 1105,

	XML_RNGP_START_EMPTY = 1106,

	XML_RNGP_START_MISSING = 1107,

	XML_RNGP_TEXT_EXPECTED = 1108,

	XML_RNGP_TEXT_HAS_CHILD = 1109,

	XML_RNGP_TYPE_MISSING = 1110,

	XML_RNGP_TYPE_NOT_FOUND = 1111,

	XML_RNGP_TYPE_VALUE = 1112,

	XML_RNGP_UNKNOWN_ATTRIBUTE = 1113,

	XML_RNGP_UNKNOWN_COMBINE = 1114,

	XML_RNGP_UNKNOWN_CONSTRUCT = 1115,

	XML_RNGP_UNKNOWN_TYPE_LIB = 1116,

	XML_RNGP_URI_FRAGMENT = 1117,

	XML_RNGP_URI_NOT_ABSOLUTE = 1118,

	XML_RNGP_VALUE_EMPTY = 1119,

	XML_RNGP_VALUE_NO_CONTENT = 1120,

	XML_RNGP_XMLNS_NAME = 1121,

	XML_RNGP_XML_NS = 1122,

	XML_XPATH_EXPRESSION_OK = 1200,

	XML_XPATH_NUMBER_ERROR = 1201,

	XML_XPATH_UNFINISHED_LITERAL_ERROR = 1202,

	XML_XPATH_START_LITERAL_ERROR = 1203,

	XML_XPATH_VARIABLE_REF_ERROR = 1204,

	XML_XPATH_UNDEF_VARIABLE_ERROR = 1205,

	XML_XPATH_INVALID_PREDICATE_ERROR = 1206,

	XML_XPATH_EXPR_ERROR = 1207,

	XML_XPATH_UNCLOSED_ERROR = 1208,

	XML_XPATH_UNKNOWN_FUNC_ERROR = 1209,

	XML_XPATH_INVALID_OPERAND = 1210,

	XML_XPATH_INVALID_TYPE = 1211,

	XML_XPATH_INVALID_ARITY = 1212,

	XML_XPATH_INVALID_CTXT_SIZE = 1213,

	XML_XPATH_INVALID_CTXT_POSITION = 1214,

	XML_XPATH_MEMORY_ERROR = 1215,

	XML_XPTR_SYNTAX_ERROR = 1216,

	XML_XPTR_RESOURCE_ERROR = 1217,

	XML_XPTR_SUB_RESOURCE_ERROR = 1218,

	XML_XPATH_UNDEF_PREFIX_ERROR = 1219,

	XML_XPATH_ENCODING_ERROR = 1220,

	XML_XPATH_INVALID_CHAR_ERROR = 1221,

	XML_TREE_INVALID_HEX = 1300,

	XML_TREE_INVALID_DEC = 1301,

	XML_TREE_UNTERMINATED_ENTITY = 1302,

	XML_TREE_NOT_UTF8 = 1303,

	XML_SAVE_NOT_UTF8 = 1400,

	XML_SAVE_CHAR_INVALID = 1401,

	XML_SAVE_NO_DOCTYPE = 1402,

	XML_SAVE_UNKNOWN_ENCODING = 1403,

	XML_REGEXP_COMPILE_ERROR = 1450,

	XML_IO_UNKNOWN = 1500,

	XML_IO_EACCES = 1501,

	XML_IO_EAGAIN = 1502,

	XML_IO_EBADF = 1503,

	XML_IO_EBADMSG = 1504,

	XML_IO_EBUSY = 1505,

	XML_IO_ECANCELED = 1506,

	XML_IO_ECHILD = 1507,

	XML_IO_EDEADLK = 1508,

	XML_IO_EDOM = 1509,

	XML_IO_EEXIST = 1510,

	XML_IO_EFAULT = 1511,

	XML_IO_EFBIG = 1512,

	XML_IO_EINPROGRESS = 1513,

	XML_IO_EINTR = 1514,

	XML_IO_EINVAL = 1515,

	XML_IO_EIO = 1516,

	XML_IO_EISDIR = 1517,

	XML_IO_EMFILE = 1518,

	XML_IO_EMLINK = 1519,

	XML_IO_EMSGSIZE = 1520,

	XML_IO_ENAMETOOLONG = 1521,

	XML_IO_ENFILE = 1522,

	XML_IO_ENODEV = 1523,

	XML_IO_ENOENT = 1524,

	XML_IO_ENOEXEC = 1525,

	XML_IO_ENOLCK = 1526,

	XML_IO_ENOMEM = 1527,

	XML_IO_ENOSPC = 1528,

	XML_IO_ENOSYS = 1529,

	XML_IO_ENOTDIR = 1530,

	XML_IO_ENOTEMPTY = 1531,

	XML_IO_ENOTSUP = 1532,

	XML_IO_ENOTTY = 1533,

	XML_IO_ENXIO = 1534,

	XML_IO_EPERM = 1535,

	XML_IO_EPIPE = 1536,

	XML_IO_ERANGE = 1537,

	XML_IO_EROFS = 1538,

	XML_IO_ESPIPE = 1539,

	XML_IO_ESRCH = 1540,

	XML_IO_ETIMEDOUT = 1541,

	XML_IO_EXDEV = 1542,

	XML_IO_NETWORK_ATTEMPT = 1543,

	XML_IO_ENCODER = 1544,

	XML_IO_FLUSH = 1545,

	XML_IO_WRITE = 1546,

	XML_IO_NO_INPUT = 1547,

	XML_IO_BUFFER_FULL = 1548,

	XML_IO_LOAD_ERROR = 1549,

	XML_IO_ENOTSOCK = 1550,

	XML_IO_EISCONN = 1551,

	XML_IO_ECONNREFUSED = 1552,

	XML_IO_ENETUNREACH = 1553,

	XML_IO_EADDRINUSE = 1554,

	XML_IO_EALREADY = 1555,

	XML_IO_EAFNOSUPPORT = 1556,

	XML_XINCLUDE_RECURSION = 1600,

	XML_XINCLUDE_PARSE_VALUE = 1601,

	XML_XINCLUDE_ENTITY_DEF_MISMATCH = 1602,

	XML_XINCLUDE_NO_HREF = 1603,

	XML_XINCLUDE_NO_FALLBACK = 1604,

	XML_XINCLUDE_HREF_URI = 1605,

	XML_XINCLUDE_TEXT_FRAGMENT = 1606,

	XML_XINCLUDE_TEXT_DOCUMENT = 1607,

	XML_XINCLUDE_INVALID_CHAR = 1608,

	XML_XINCLUDE_BUILD_FAILED = 1609,

	XML_XINCLUDE_UNKNOWN_ENCODING = 1610,

	XML_XINCLUDE_MULTIPLE_ROOT = 1611,

	XML_XINCLUDE_XPTR_FAILED = 1612,

	XML_XINCLUDE_XPTR_RESULT = 1613,

	XML_XINCLUDE_INCLUDE_IN_INCLUDE = 1614,

	XML_XINCLUDE_FALLBACKS_IN_INCLUDE = 1615,

	XML_XINCLUDE_FALLBACK_NOT_IN_INCLUDE = 1616,

	XML_XINCLUDE_DEPRECATED_NS = 1617,

	XML_XINCLUDE_FRAGMENT_ID = 1618,

	XML_CATALOG_MISSING_ATTR = 1650,

	XML_CATALOG_ENTRY_BROKEN = 1651,

	XML_CATALOG_PREFER_VALUE = 1652,

	XML_CATALOG_NOT_CATALOG = 1653,

	XML_CATALOG_RECURSION = 1654,

	XML_SCHEMAP_PREFIX_UNDEFINED = 1700,

	XML_SCHEMAP_ATTRFORMDEFAULT_VALUE = 1701,

	XML_SCHEMAP_ATTRGRP_NONAME_NOREF = 1702,

	XML_SCHEMAP_ATTR_NONAME_NOREF = 1703,

	XML_SCHEMAP_COMPLEXTYPE_NONAME_NOREF = 1704,

	XML_SCHEMAP_ELEMFORMDEFAULT_VALUE = 1705,

	XML_SCHEMAP_ELEM_NONAME_NOREF = 1706,

	XML_SCHEMAP_EXTENSION_NO_BASE = 1707,

	XML_SCHEMAP_FACET_NO_VALUE = 1708,

	XML_SCHEMAP_FAILED_BUILD_IMPORT = 1709,

	XML_SCHEMAP_GROUP_NONAME_NOREF = 1710,

	XML_SCHEMAP_IMPORT_NAMESPACE_NOT_URI = 1711,

	XML_SCHEMAP_IMPORT_REDEFINE_NSNAME = 1712,

	XML_SCHEMAP_IMPORT_SCHEMA_NOT_URI = 1713,

	XML_SCHEMAP_INVALID_BOOLEAN = 1714,

	XML_SCHEMAP_INVALID_ENUM = 1715,

	XML_SCHEMAP_INVALID_FACET = 1716,

	XML_SCHEMAP_INVALID_FACET_VALUE = 1717,

	XML_SCHEMAP_INVALID_MAXOCCURS = 1718,

	XML_SCHEMAP_INVALID_MINOCCURS = 1719,

	XML_SCHEMAP_INVALID_REF_AND_SUBTYPE = 1720,

	XML_SCHEMAP_INVALID_WHITE_SPACE = 1721,

	XML_SCHEMAP_NOATTR_NOREF = 1722,

	XML_SCHEMAP_NOTATION_NO_NAME = 1723,

	XML_SCHEMAP_NOTYPE_NOREF = 1724,

	XML_SCHEMAP_REF_AND_SUBTYPE = 1725,

	XML_SCHEMAP_RESTRICTION_NONAME_NOREF = 1726,

	XML_SCHEMAP_SIMPLETYPE_NONAME = 1727,

	XML_SCHEMAP_TYPE_AND_SUBTYPE = 1728,

	XML_SCHEMAP_UNKNOWN_ALL_CHILD = 1729,

	XML_SCHEMAP_UNKNOWN_ANYATTRIBUTE_CHILD = 1730,

	XML_SCHEMAP_UNKNOWN_ATTR_CHILD = 1731,

	XML_SCHEMAP_UNKNOWN_ATTRGRP_CHILD = 1732,

	XML_SCHEMAP_UNKNOWN_ATTRIBUTE_GROUP = 1733,

	XML_SCHEMAP_UNKNOWN_BASE_TYPE = 1734,

	XML_SCHEMAP_UNKNOWN_CHOICE_CHILD = 1735,

	XML_SCHEMAP_UNKNOWN_COMPLEXCONTENT_CHILD = 1736,

	XML_SCHEMAP_UNKNOWN_COMPLEXTYPE_CHILD = 1737,

	XML_SCHEMAP_UNKNOWN_ELEM_CHILD = 1738,

	XML_SCHEMAP_UNKNOWN_EXTENSION_CHILD = 1739,

	XML_SCHEMAP_UNKNOWN_FACET_CHILD = 1740,

	XML_SCHEMAP_UNKNOWN_FACET_TYPE = 1741,

	XML_SCHEMAP_UNKNOWN_GROUP_CHILD = 1742,

	XML_SCHEMAP_UNKNOWN_IMPORT_CHILD = 1743,

	XML_SCHEMAP_UNKNOWN_LIST_CHILD = 1744,

	XML_SCHEMAP_UNKNOWN_NOTATION_CHILD = 1745,

	XML_SCHEMAP_UNKNOWN_PROCESSCONTENT_CHILD = 1746,

	XML_SCHEMAP_UNKNOWN_REF = 1747,

	XML_SCHEMAP_UNKNOWN_RESTRICTION_CHILD = 1748,

	XML_SCHEMAP_UNKNOWN_SCHEMAS_CHILD = 1749,

	XML_SCHEMAP_UNKNOWN_SEQUENCE_CHILD = 1750,

	XML_SCHEMAP_UNKNOWN_SIMPLECONTENT_CHILD = 1751,

	XML_SCHEMAP_UNKNOWN_SIMPLETYPE_CHILD = 1752,

	XML_SCHEMAP_UNKNOWN_TYPE = 1753,

	XML_SCHEMAP_UNKNOWN_UNION_CHILD = 1754,

	XML_SCHEMAP_ELEM_DEFAULT_FIXED = 1755,

	XML_SCHEMAP_REGEXP_INVALID = 1756,

	XML_SCHEMAP_FAILED_LOAD = 1757,

	XML_SCHEMAP_NOTHING_TO_PARSE = 1758,

	XML_SCHEMAP_NOROOT = 1759,

	XML_SCHEMAP_REDEFINED_GROUP = 1760,

	XML_SCHEMAP_REDEFINED_TYPE = 1761,

	XML_SCHEMAP_REDEFINED_ELEMENT = 1762,

	XML_SCHEMAP_REDEFINED_ATTRGROUP = 1763,

	XML_SCHEMAP_REDEFINED_ATTR = 1764,

	XML_SCHEMAP_REDEFINED_NOTATION = 1765,

	XML_SCHEMAP_FAILED_PARSE = 1766,

	XML_SCHEMAP_UNKNOWN_PREFIX = 1767,

	XML_SCHEMAP_DEF_AND_PREFIX = 1768,

	XML_SCHEMAP_UNKNOWN_INCLUDE_CHILD = 1769,

	XML_SCHEMAP_INCLUDE_SCHEMA_NOT_URI = 1770,

	XML_SCHEMAP_INCLUDE_SCHEMA_NO_URI = 1771,

	XML_SCHEMAP_NOT_SCHEMA = 1772,

	XML_SCHEMAP_UNKNOWN_MEMBER_TYPE = 1773,

	XML_SCHEMAP_INVALID_ATTR_USE = 1774,

	XML_SCHEMAP_RECURSIVE = 1775,

	XML_SCHEMAP_SUPERNUMEROUS_LIST_ITEM_TYPE = 1776,

	XML_SCHEMAP_INVALID_ATTR_COMBINATION = 1777,

	XML_SCHEMAP_INVALID_ATTR_INLINE_COMBINATION = 1778,

	XML_SCHEMAP_MISSING_SIMPLETYPE_CHILD = 1779,

	XML_SCHEMAP_INVALID_ATTR_NAME = 1780,

	XML_SCHEMAP_REF_AND_CONTENT = 1781,

	XML_SCHEMAP_CT_PROPS_CORRECT_1 = 1782,

	XML_SCHEMAP_CT_PROPS_CORRECT_2 = 1783,

	XML_SCHEMAP_CT_PROPS_CORRECT_3 = 1784,

	XML_SCHEMAP_CT_PROPS_CORRECT_4 = 1785,

	XML_SCHEMAP_CT_PROPS_CORRECT_5 = 1786,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_1 = 1787,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_2_1_1 = 1788,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_2_1_2 = 1789,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_2_2 = 1790,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_3 = 1791,

	XML_SCHEMAP_WILDCARD_INVALID_NS_MEMBER = 1792,

	XML_SCHEMAP_INTERSECTION_NOT_EXPRESSIBLE = 1793,

	XML_SCHEMAP_UNION_NOT_EXPRESSIBLE = 1794,

	XML_SCHEMAP_SRC_IMPORT_3_1 = 1795,

	XML_SCHEMAP_SRC_IMPORT_3_2 = 1796,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_4_1 = 1797,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_4_2 = 1798,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_4_3 = 1799,

	XML_SCHEMAP_COS_CT_EXTENDS_1_3 = 1800,

	XML_SCHEMAV_NOROOT = 1801,

	XML_SCHEMAV_UNDECLAREDELEM = 1802,

	XML_SCHEMAV_NOTTOPLEVEL = 1803,

	XML_SCHEMAV_MISSING = 1804,

	XML_SCHEMAV_WRONGELEM = 1805,

	XML_SCHEMAV_NOTYPE = 1806,

	XML_SCHEMAV_NOROLLBACK = 1807,

	XML_SCHEMAV_ISABSTRACT = 1808,

	XML_SCHEMAV_NOTEMPTY = 1809,

	XML_SCHEMAV_ELEMCONT = 1810,

	XML_SCHEMAV_HAVEDEFAULT = 1811,

	XML_SCHEMAV_NOTNILLABLE = 1812,

	XML_SCHEMAV_EXTRACONTENT = 1813,

	XML_SCHEMAV_INVALIDATTR = 1814,

	XML_SCHEMAV_INVALIDELEM = 1815,

	XML_SCHEMAV_NOTDETERMINIST = 1816,

	XML_SCHEMAV_CONSTRUCT = 1817,

	XML_SCHEMAV_INTERNAL = 1818,

	XML_SCHEMAV_NOTSIMPLE = 1819,

	XML_SCHEMAV_ATTRUNKNOWN = 1820,

	XML_SCHEMAV_ATTRINVALID = 1821,

	XML_SCHEMAV_VALUE = 1822,

	XML_SCHEMAV_FACET = 1823,

	XML_SCHEMAV_CVC_DATATYPE_VALID_1_2_1 = 1824,

	XML_SCHEMAV_CVC_DATATYPE_VALID_1_2_2 = 1825,

	XML_SCHEMAV_CVC_DATATYPE_VALID_1_2_3 = 1826,

	XML_SCHEMAV_CVC_TYPE_3_1_1 = 1827,

	XML_SCHEMAV_CVC_TYPE_3_1_2 = 1828,

	XML_SCHEMAV_CVC_FACET_VALID = 1829,

	XML_SCHEMAV_CVC_LENGTH_VALID = 1830,

	XML_SCHEMAV_CVC_MINLENGTH_VALID = 1831,

	XML_SCHEMAV_CVC_MAXLENGTH_VALID = 1832,

	XML_SCHEMAV_CVC_MININCLUSIVE_VALID = 1833,

	XML_SCHEMAV_CVC_MAXINCLUSIVE_VALID = 1834,

	XML_SCHEMAV_CVC_MINEXCLUSIVE_VALID = 1835,

	XML_SCHEMAV_CVC_MAXEXCLUSIVE_VALID = 1836,

	XML_SCHEMAV_CVC_TOTALDIGITS_VALID = 1837,

	XML_SCHEMAV_CVC_FRACTIONDIGITS_VALID = 1838,

	XML_SCHEMAV_CVC_PATTERN_VALID = 1839,

	XML_SCHEMAV_CVC_ENUMERATION_VALID = 1840,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_2_1 = 1841,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_2_2 = 1842,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_2_3 = 1843,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_2_4 = 1844,

	XML_SCHEMAV_CVC_ELT_1 = 1845,

	XML_SCHEMAV_CVC_ELT_2 = 1846,

	XML_SCHEMAV_CVC_ELT_3_1 = 1847,

	XML_SCHEMAV_CVC_ELT_3_2_1 = 1848,

	XML_SCHEMAV_CVC_ELT_3_2_2 = 1849,

	XML_SCHEMAV_CVC_ELT_4_1 = 1850,

	XML_SCHEMAV_CVC_ELT_4_2 = 1851,

	XML_SCHEMAV_CVC_ELT_4_3 = 1852,

	XML_SCHEMAV_CVC_ELT_5_1_1 = 1853,

	XML_SCHEMAV_CVC_ELT_5_1_2 = 1854,

	XML_SCHEMAV_CVC_ELT_5_2_1 = 1855,

	XML_SCHEMAV_CVC_ELT_5_2_2_1 = 1856,

	XML_SCHEMAV_CVC_ELT_5_2_2_2_1 = 1857,

	XML_SCHEMAV_CVC_ELT_5_2_2_2_2 = 1858,

	XML_SCHEMAV_CVC_ELT_6 = 1859,

	XML_SCHEMAV_CVC_ELT_7 = 1860,

	XML_SCHEMAV_CVC_ATTRIBUTE_1 = 1861,

	XML_SCHEMAV_CVC_ATTRIBUTE_2 = 1862,

	XML_SCHEMAV_CVC_ATTRIBUTE_3 = 1863,

	XML_SCHEMAV_CVC_ATTRIBUTE_4 = 1864,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_3_1 = 1865,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_3_2_1 = 1866,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_3_2_2 = 1867,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_4 = 1868,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_5_1 = 1869,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_5_2 = 1870,

	XML_SCHEMAV_ELEMENT_CONTENT = 1871,

	XML_SCHEMAV_DOCUMENT_ELEMENT_MISSING = 1872,

	XML_SCHEMAV_CVC_COMPLEX_TYPE_1 = 1873,

	XML_SCHEMAV_CVC_AU = 1874,

	XML_SCHEMAV_CVC_TYPE_1 = 1875,

	XML_SCHEMAV_CVC_TYPE_2 = 1876,

	XML_SCHEMAV_CVC_IDC = 1877,

	XML_SCHEMAV_CVC_WILDCARD = 1878,

	XML_SCHEMAV_MISC = 1879,

	XML_XPTR_UNKNOWN_SCHEME = 1900,

	XML_XPTR_CHILDSEQ_START = 1901,

	XML_XPTR_EVAL_FAILED = 1902,

	XML_XPTR_EXTRA_OBJECTS = 1903,

	XML_C14N_CREATE_CTXT = 1950,

	XML_C14N_REQUIRES_UTF8 = 1951,

	XML_C14N_CREATE_STACK = 1952,

	XML_C14N_INVALID_NODE = 1953,

	XML_C14N_UNKNOW_NODE = 1954,

	XML_C14N_RELATIVE_NAMESPACE = 1955,

	XML_FTP_PASV_ANSWER = 2000,

	XML_FTP_EPSV_ANSWER = 2001,

	XML_FTP_ACCNT = 2002,

	XML_FTP_URL_SYNTAX = 2003,

	XML_HTTP_URL_SYNTAX = 2020,

	XML_HTTP_USE_IP = 2021,

	XML_HTTP_UNKNOWN_HOST = 2022,

	XML_SCHEMAP_SRC_SIMPLE_TYPE_1 = 3000,

	XML_SCHEMAP_SRC_SIMPLE_TYPE_2 = 3001,

	XML_SCHEMAP_SRC_SIMPLE_TYPE_3 = 3002,

	XML_SCHEMAP_SRC_SIMPLE_TYPE_4 = 3003,

	XML_SCHEMAP_SRC_RESOLVE = 3004,

	XML_SCHEMAP_SRC_RESTRICTION_BASE_OR_SIMPLETYPE = 3005,

	XML_SCHEMAP_SRC_LIST_ITEMTYPE_OR_SIMPLETYPE = 3006,

	XML_SCHEMAP_SRC_UNION_MEMBERTYPES_OR_SIMPLETYPES = 3007,

	XML_SCHEMAP_ST_PROPS_CORRECT_1 = 3008,

	XML_SCHEMAP_ST_PROPS_CORRECT_2 = 3009,

	XML_SCHEMAP_ST_PROPS_CORRECT_3 = 3010,

	XML_SCHEMAP_COS_ST_RESTRICTS_1_1 = 3011,

	XML_SCHEMAP_COS_ST_RESTRICTS_1_2 = 3012,

	XML_SCHEMAP_COS_ST_RESTRICTS_1_3_1 = 3013,

	XML_SCHEMAP_COS_ST_RESTRICTS_1_3_2 = 3014,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_1 = 3015,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_1_1 = 3016,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_1_2 = 3017,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_2_1 = 3018,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_2_2 = 3019,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_2_3 = 3020,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_2_4 = 3021,

	XML_SCHEMAP_COS_ST_RESTRICTS_2_3_2_5 = 3022,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_1 = 3023,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_1 = 3024,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_1_2 = 3025,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_2_2 = 3026,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_2_1 = 3027,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_2_3 = 3028,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_2_4 = 3029,

	XML_SCHEMAP_COS_ST_RESTRICTS_3_3_2_5 = 3030,

	XML_SCHEMAP_COS_ST_DERIVED_OK_2_1 = 3031,

	XML_SCHEMAP_COS_ST_DERIVED_OK_2_2 = 3032,

	XML_SCHEMAP_S4S_ELEM_NOT_ALLOWED = 3033,

	XML_SCHEMAP_S4S_ELEM_MISSING = 3034,

	XML_SCHEMAP_S4S_ATTR_NOT_ALLOWED = 3035,

	XML_SCHEMAP_S4S_ATTR_MISSING = 3036,

	XML_SCHEMAP_S4S_ATTR_INVALID_VALUE = 3037,

	XML_SCHEMAP_SRC_ELEMENT_1 = 3038,

	XML_SCHEMAP_SRC_ELEMENT_2_1 = 3039,

	XML_SCHEMAP_SRC_ELEMENT_2_2 = 3040,

	XML_SCHEMAP_SRC_ELEMENT_3 = 3041,

	XML_SCHEMAP_P_PROPS_CORRECT_1 = 3042,

	XML_SCHEMAP_P_PROPS_CORRECT_2_1 = 3043,

	XML_SCHEMAP_P_PROPS_CORRECT_2_2 = 3044,

	XML_SCHEMAP_E_PROPS_CORRECT_2 = 3045,

	XML_SCHEMAP_E_PROPS_CORRECT_3 = 3046,

	XML_SCHEMAP_E_PROPS_CORRECT_4 = 3047,

	XML_SCHEMAP_E_PROPS_CORRECT_5 = 3048,

	XML_SCHEMAP_E_PROPS_CORRECT_6 = 3049,

	XML_SCHEMAP_SRC_INCLUDE = 3050,

	XML_SCHEMAP_SRC_ATTRIBUTE_1 = 3051,

	XML_SCHEMAP_SRC_ATTRIBUTE_2 = 3052,

	XML_SCHEMAP_SRC_ATTRIBUTE_3_1 = 3053,

	XML_SCHEMAP_SRC_ATTRIBUTE_3_2 = 3054,

	XML_SCHEMAP_SRC_ATTRIBUTE_4 = 3055,

	XML_SCHEMAP_NO_XMLNS = 3056,

	XML_SCHEMAP_NO_XSI = 3057,

	XML_SCHEMAP_COS_VALID_DEFAULT_1 = 3058,

	XML_SCHEMAP_COS_VALID_DEFAULT_2_1 = 3059,

	XML_SCHEMAP_COS_VALID_DEFAULT_2_2_1 = 3060,

	XML_SCHEMAP_COS_VALID_DEFAULT_2_2_2 = 3061,

	XML_SCHEMAP_CVC_SIMPLE_TYPE = 3062,

	XML_SCHEMAP_COS_CT_EXTENDS_1_1 = 3063,

	XML_SCHEMAP_SRC_IMPORT_1_1 = 3064,

	XML_SCHEMAP_SRC_IMPORT_1_2 = 3065,

	XML_SCHEMAP_SRC_IMPORT_2 = 3066,

	XML_SCHEMAP_SRC_IMPORT_2_1 = 3067,

	XML_SCHEMAP_SRC_IMPORT_2_2 = 3068,

	XML_SCHEMAP_INTERNAL = 3069,

	XML_SCHEMAP_NOT_DETERMINISTIC = 3070,

	XML_SCHEMAP_SRC_ATTRIBUTE_GROUP_1 = 3071,

	XML_SCHEMAP_SRC_ATTRIBUTE_GROUP_2 = 3072,

	XML_SCHEMAP_SRC_ATTRIBUTE_GROUP_3 = 3073,

	XML_SCHEMAP_MG_PROPS_CORRECT_1 = 3074,

	XML_SCHEMAP_MG_PROPS_CORRECT_2 = 3075,

	XML_SCHEMAP_SRC_CT_1 = 3076,

	XML_SCHEMAP_DERIVATION_OK_RESTRICTION_2_1_3 = 3077,

	XML_SCHEMAP_AU_PROPS_CORRECT_2 = 3078,

	XML_SCHEMAP_A_PROPS_CORRECT_2 = 3079,

	XML_SCHEMAP_C_PROPS_CORRECT = 3080,

	XML_SCHEMAP_SRC_REDEFINE = 3081,

	XML_SCHEMAP_SRC_IMPORT = 3082,

	XML_SCHEMAP_WARN_SKIP_SCHEMA = 3083,

	XML_SCHEMAP_WARN_UNLOCATED_SCHEMA = 3084,

	XML_SCHEMAP_WARN_ATTR_REDECL_PROH = 3085,

	XML_SCHEMAP_WARN_ATTR_POINTLESS_PROH = 3086,

	XML_SCHEMAP_AG_PROPS_CORRECT = 3087,

	XML_SCHEMAP_COS_CT_EXTENDS_1_2 = 3088,

	XML_SCHEMAP_AU_PROPS_CORRECT = 3089,

	XML_SCHEMAP_A_PROPS_CORRECT_3 = 3090,

	XML_SCHEMAP_COS_ALL_LIMITED = 3091,

	XML_SCHEMATRONV_ASSERT = 4000,

	XML_SCHEMATRONV_REPORT = 4001,

	XML_MODULE_OPEN = 4900,

	XML_MODULE_CLOSE = 4901,

	XML_CHECK_FOUND_ELEMENT = 5000,

	XML_CHECK_FOUND_ATTRIBUTE = 5001,

	XML_CHECK_FOUND_TEXT = 5002,

	XML_CHECK_FOUND_CDATA = 5003,

	XML_CHECK_FOUND_ENTITYREF = 5004,

	XML_CHECK_FOUND_ENTITY = 5005,

	XML_CHECK_FOUND_PI = 5006,

	XML_CHECK_FOUND_COMMENT = 5007,

	XML_CHECK_FOUND_DOCTYPE = 5008,

	XML_CHECK_FOUND_FRAGMENT = 5009,

	XML_CHECK_FOUND_NOTATION = 5010,

	XML_CHECK_UNKNOWN_NODE = 5011,

	XML_CHECK_ENTITY_TYPE = 5012,

	XML_CHECK_NO_PARENT = 5013,

	XML_CHECK_NO_DOC = 5014,

	XML_CHECK_NO_NAME = 5015,

	XML_CHECK_NO_ELEM = 5016,

	XML_CHECK_WRONG_DOC = 5017,

	XML_CHECK_NO_PREV = 5018,

	XML_CHECK_WRONG_PREV = 5019,

	XML_CHECK_NO_NEXT = 5020,

	XML_CHECK_WRONG_NEXT = 5021,

	XML_CHECK_NOT_DTD = 5022,

	XML_CHECK_NOT_ATTR = 5023,

	XML_CHECK_NOT_ATTR_DECL = 5024,

	XML_CHECK_NOT_ELEM_DECL = 5025,

	XML_CHECK_NOT_ENTITY_DECL = 5026,

	XML_CHECK_NOT_NS_DECL = 5027,

	XML_CHECK_NO_HREF = 5028,

	XML_CHECK_WRONG_PARENT = 5029,

	XML_CHECK_NS_SCOPE = 5030,

	XML_CHECK_NS_ANCESTOR = 5031,

	XML_CHECK_NOT_UTF8 = 5032,

	XML_CHECK_NO_DICT = 5033,

	XML_CHECK_NOT_NCNAME = 5034,

	XML_CHECK_OUTSIDE_DICT = 5035,

	XML_CHECK_WRONG_NAME = 5036,

	XML_CHECK_NAME_NOT_NULL = 5037,

	XML_I18N_NO_NAME = 6000,

	XML_I18N_NO_HANDLER = 6001,

	XML_I18N_EXCESS_HANDLER = 6002,

	XML_I18N_CONV_FAILED = 6003,

	XML_I18N_NO_OUTPUT = 6004,

	XML_BUF_OVERFLOW = 7000
}

export function xmlParserFindNodeInfo(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserNodeInfo> | null;

export function xmlParserFindNodeInfoIndex(seq: interop.Pointer | interop.Reference<_xmlParserNodeInfoSeq> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParserGetDirectory(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlParserHandlePEReference(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParserHandleReference(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParserInputBufferCreateFd(fd: number, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferCreateFile(file: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferCreateFilename(URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferCreateFilenameDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>;

export function xmlParserInputBufferCreateIO(ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferCreateMem(mem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferCreateStatic(mem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, enc: xmlCharEncoding): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlParserInputBufferGrow(_in: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlParserInputBufferPush(_in: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlParserInputBufferRead(_in: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlParserInputGrow(_in: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlParserInputRead(_in: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlParserInputShrink(_in: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlParserInputState {

	XML_PARSER_EOF = -1,

	XML_PARSER_START = 0,

	XML_PARSER_MISC = 1,

	XML_PARSER_PI = 2,

	XML_PARSER_DTD = 3,

	XML_PARSER_PROLOG = 4,

	XML_PARSER_COMMENT = 5,

	XML_PARSER_START_TAG = 6,

	XML_PARSER_CONTENT = 7,

	XML_PARSER_CDATA_SECTION = 8,

	XML_PARSER_END_TAG = 9,

	XML_PARSER_ENTITY_DECL = 10,

	XML_PARSER_ENTITY_VALUE = 11,

	XML_PARSER_ATTRIBUTE_VALUE = 12,

	XML_PARSER_SYSTEM_LITERAL = 13,

	XML_PARSER_EPILOG = 14,

	XML_PARSER_IGNORE = 15,

	XML_PARSER_PUBLIC_LITERAL = 16
}

export var xmlParserMaxDepth: number;

export const enum xmlParserMode {

	XML_PARSE_UNKNOWN = 0,

	XML_PARSE_DOM = 1,

	XML_PARSE_SAX = 2,

	XML_PARSE_PUSH_DOM = 3,

	XML_PARSE_PUSH_SAX = 4,

	XML_PARSE_READER = 5
}

export const enum xmlParserOption {

	XML_PARSE_RECOVER = 1,

	XML_PARSE_NOENT = 2,

	XML_PARSE_DTDLOAD = 4,

	XML_PARSE_DTDATTR = 8,

	XML_PARSE_DTDVALID = 16,

	XML_PARSE_NOERROR = 32,

	XML_PARSE_NOWARNING = 64,

	XML_PARSE_PEDANTIC = 128,

	XML_PARSE_NOBLANKS = 256,

	XML_PARSE_SAX1 = 512,

	XML_PARSE_XINCLUDE = 1024,

	XML_PARSE_NONET = 2048,

	XML_PARSE_NODICT = 4096,

	XML_PARSE_NSCLEAN = 8192,

	XML_PARSE_NOCDATA = 16384,

	XML_PARSE_NOXINCNODE = 32768,

	XML_PARSE_COMPACT = 65536,

	XML_PARSE_OLD10 = 131072,

	XML_PARSE_NOBASEFIX = 262144,

	XML_PARSE_HUGE = 524288,

	XML_PARSE_OLDSAX = 1048576,

	XML_PARSE_IGNORE_ENC = 2097152,

	XML_PARSE_BIG_LINES = 4194304
}

export function xmlParserPrintFileContext(input: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlParserPrintFileInfo(input: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlParserProperties {

	XML_PARSER_LOADDTD = 1,

	XML_PARSER_DEFAULTATTRS = 2,

	XML_PARSER_VALIDATE = 3,

	XML_PARSER_SUBST_ENTITIES = 4
}

export const enum xmlParserSeverities {

	XML_PARSER_SEVERITY_VALIDITY_WARNING = 1,

	XML_PARSER_SEVERITY_VALIDITY_ERROR = 2,

	XML_PARSER_SEVERITY_WARNING = 3,

	XML_PARSER_SEVERITY_ERROR = 4
}

export function xmlPathToURI(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlPatternFlags {

	XML_PATTERN_DEFAULT = 0,

	XML_PATTERN_XPATH = 1,

	XML_PATTERN_XSSEL = 2,

	XML_PATTERN_XSFIELD = 4
}

export function xmlPatternFromRoot(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPatternGetStreamCtxt(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlPatternMatch(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPatternMaxDepth(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPatternMinDepth(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPatternStreamable(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPatterncompile(pattern: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, namespaces: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlPedanticParserDefault(val: number): number;

export function xmlPopInput(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlPopInputCallbacks(): number;

/**
 * @since 16.0
 */
export function xmlPopOutputCallbacks(): number;

export function xmlPreviousElementSibling(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlPrintURI(stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, uri: interop.Pointer | interop.Reference<_xmlURI> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlPushInput(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRMutexLock(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRMutexUnlock(tok: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlReadDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlReadFd(fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlReadFile(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlReadIO(ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlReadMemory(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlReaderForDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReaderForFd(fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReaderForFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReaderForIO(ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReaderForMemory(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReaderNewDoc(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlReaderNewFd(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fd: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlReaderNewFile(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlReaderNewIO(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ioread: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlReaderNewMemory(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlReaderNewWalker(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xmlReaderTypes {

	XML_READER_TYPE_NONE = 0,

	XML_READER_TYPE_ELEMENT = 1,

	XML_READER_TYPE_ATTRIBUTE = 2,

	XML_READER_TYPE_TEXT = 3,

	XML_READER_TYPE_CDATA = 4,

	XML_READER_TYPE_ENTITY_REFERENCE = 5,

	XML_READER_TYPE_ENTITY = 6,

	XML_READER_TYPE_PROCESSING_INSTRUCTION = 7,

	XML_READER_TYPE_COMMENT = 8,

	XML_READER_TYPE_DOCUMENT = 9,

	XML_READER_TYPE_DOCUMENT_TYPE = 10,

	XML_READER_TYPE_DOCUMENT_FRAGMENT = 11,

	XML_READER_TYPE_NOTATION = 12,

	XML_READER_TYPE_WHITESPACE = 13,

	XML_READER_TYPE_SIGNIFICANT_WHITESPACE = 14,

	XML_READER_TYPE_END_ELEMENT = 15,

	XML_READER_TYPE_END_ENTITY = 16,

	XML_READER_TYPE_XML_DECLARATION = 17
}

export function xmlReaderWalker(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @deprecated 18.4
 */
export var xmlRealloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>;

/**
 * @deprecated 18.4
 */
export function xmlReallocLoc(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line: number): interop.Pointer | interop.Reference<any> | null;

export function xmlReconciliateNs(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRecoverDoc(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlRecoverFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlRecoverMemory(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlRegExecErrInfo(exec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, string: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, nbval: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nbneg: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, terminal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegExecNextValues(exec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nbval: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nbneg: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, terminal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegExecPushString(exec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegExecPushString2(exec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegFreeExecCtxt(exec: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRegFreeRegexp(regexp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRegNewExecCtxt(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlRegexpCompile(regexp: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlRegexpExec(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegexpIsDeterminist(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRegexpPrint(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, regexp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRegisterCharEncodingHandler(handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRegisterDefaultInputCallbacks(): void;

export function xmlRegisterDefaultOutputCallbacks(): void;

export function xmlRegisterHTTPPostCallbacks(): void;

export function xmlRegisterInputCallbacks(matchFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, openFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>, readFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, closeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>): number;

export function xmlRegisterNodeDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;

export function xmlRegisterOutputCallbacks(matchFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, openFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>, writeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, closeFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>): number;

export function xmlRelaxNGCleanupTypes(): void;

export function xmlRelaxNGDump(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGDumpTree(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGFree(schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGFreeParserCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGFreeValidCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGGetParserErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, warn: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxNGGetValidErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, warn: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxNGInitTypes(): number;

export function xmlRelaxNGNewDocParserCtxt(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlRelaxNGNewMemParserCtxt(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function xmlRelaxNGNewParserCtxt(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlRelaxNGNewValidCtxt(schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlRelaxNGParse(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlRelaxNGParserFlag {

	XML_RELAXNGP_NONE = 0,

	XML_RELAXNGP_FREE_DOC = 1,

	XML_RELAXNGP_CRNG = 2
}

export function xmlRelaxNGSetParserErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, warn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGSetParserStructuredErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGSetValidErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, warn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlRelaxNGSetValidStructuredErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlRelaxNGValidErr {

	XML_RELAXNG_OK = 0,

	XML_RELAXNG_ERR_MEMORY = 1,

	XML_RELAXNG_ERR_TYPE = 2,

	XML_RELAXNG_ERR_TYPEVAL = 3,

	XML_RELAXNG_ERR_DUPID = 4,

	XML_RELAXNG_ERR_TYPECMP = 5,

	XML_RELAXNG_ERR_NOSTATE = 6,

	XML_RELAXNG_ERR_NODEFINE = 7,

	XML_RELAXNG_ERR_LISTEXTRA = 8,

	XML_RELAXNG_ERR_LISTEMPTY = 9,

	XML_RELAXNG_ERR_INTERNODATA = 10,

	XML_RELAXNG_ERR_INTERSEQ = 11,

	XML_RELAXNG_ERR_INTEREXTRA = 12,

	XML_RELAXNG_ERR_ELEMNAME = 13,

	XML_RELAXNG_ERR_ATTRNAME = 14,

	XML_RELAXNG_ERR_ELEMNONS = 15,

	XML_RELAXNG_ERR_ATTRNONS = 16,

	XML_RELAXNG_ERR_ELEMWRONGNS = 17,

	XML_RELAXNG_ERR_ATTRWRONGNS = 18,

	XML_RELAXNG_ERR_ELEMEXTRANS = 19,

	XML_RELAXNG_ERR_ATTREXTRANS = 20,

	XML_RELAXNG_ERR_ELEMNOTEMPTY = 21,

	XML_RELAXNG_ERR_NOELEM = 22,

	XML_RELAXNG_ERR_NOTELEM = 23,

	XML_RELAXNG_ERR_ATTRVALID = 24,

	XML_RELAXNG_ERR_CONTENTVALID = 25,

	XML_RELAXNG_ERR_EXTRACONTENT = 26,

	XML_RELAXNG_ERR_INVALIDATTR = 27,

	XML_RELAXNG_ERR_DATAELEM = 28,

	XML_RELAXNG_ERR_VALELEM = 29,

	XML_RELAXNG_ERR_LISTELEM = 30,

	XML_RELAXNG_ERR_DATATYPE = 31,

	XML_RELAXNG_ERR_VALUE = 32,

	XML_RELAXNG_ERR_LIST = 33,

	XML_RELAXNG_ERR_NOGRAMMAR = 34,

	XML_RELAXNG_ERR_EXTRADATA = 35,

	XML_RELAXNG_ERR_LACKDATA = 36,

	XML_RELAXNG_ERR_INTERNAL = 37,

	XML_RELAXNG_ERR_ELEMWRONG = 38,

	XML_RELAXNG_ERR_TEXTWRONG = 39
}

export function xmlRelaxNGValidateDoc(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxNGValidateFullElement(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxNGValidatePopElement(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxNGValidatePushCData(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlRelaxNGValidatePushElement(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRelaxParserSetFlag(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: number): number;

export function xmlRemoveID(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRemoveProp(cur: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlRemoveRef(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlReplaceNode(old: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlResetError(err: interop.Pointer | interop.Reference<_xmlError> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlResetLastError(): void;

export function xmlSAX2AttributeDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, elem: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, def: number, defaultValue: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlEnumeration> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2CDataBlock(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function xmlSAX2Characters(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ch: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function xmlSAX2Comment(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2ElementDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2EndDocument(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2EndElement(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2EndElementNs(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, localname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2EntityDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: number, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2ExternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2GetColumnNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAX2GetEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlSAX2GetLineNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAX2GetParameterEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlEntity> | null;

export function xmlSAX2GetPublicId(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSAX2GetSystemId(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSAX2HasExternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAX2HasInternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAX2IgnorableWhitespace(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ch: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): void;

export function xmlSAX2InitDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, warning: number): void;

export function xmlSAX2InitDocbDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2InitHtmlDefaultSAXHandler(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2InternalSubset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2IsStandalone(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAX2NotationDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2ProcessingInstruction(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, target: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2Reference(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2ResolveEntity(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInput> | null;

export function xmlSAX2SetDocumentLocator(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, loc: interop.Pointer | interop.Reference<_xmlSAXLocator> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2StartDocument(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2StartElement(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fullname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, atts: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2StartElementNs(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, localname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, URI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nb_namespaces: number, namespaces: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, nb_attributes: number, nb_defaulted: number, attributes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAX2UnparsedEntityDecl(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, publicId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, systemId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, notationName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSAXDefaultVersion(version: number): number;

export function xmlSAXParseDTD(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, ExternalID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, SystemID: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDtd> | null;

export function xmlSAXParseDoc(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recovery: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXParseEntity(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXParseFile(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recovery: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXParseFileWithData(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recovery: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXParseMemory(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, recovery: number): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXParseMemoryWithData(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, recovery: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlSAXUserParseFile(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSAXUserParseMemory(sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

export function xmlSAXVersion(hdlr: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, version: number): number;

export function xmlSaveClose(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveDoc(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveFileEnc(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveFileTo(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveFlush(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveFormatFile(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export function xmlSaveFormatFileEnc(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export function xmlSaveFormatFileTo(buf: interop.Pointer | interop.Reference<_xmlOutputBuffer> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: number): number;

export const enum xmlSaveOption {

	XML_SAVE_FORMAT = 1,

	XML_SAVE_NO_DECL = 2,

	XML_SAVE_NO_EMPTY = 4,

	XML_SAVE_NO_XHTML = 8,

	XML_SAVE_XHTML = 16,

	XML_SAVE_AS_XML = 32,

	XML_SAVE_AS_HTML = 64,

	XML_SAVE_WSNONSIG = 128
}

export function xmlSaveSetAttrEscape(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, escape: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>): number;

export function xmlSaveSetEscape(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, escape: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<number> | null) => number>): number;

export function xmlSaveToBuffer(buffer: interop.Pointer | interop.Reference<_xmlBuffer> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSaveToFd(fd: number, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSaveToFilename(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSaveToIO(iowrite: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, ioclose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>, ioctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSaveTree(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSaveUri(uri: interop.Pointer | interop.Reference<_xmlURI> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlScanName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaCheckFacet(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, typeDecl: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaCleanupTypes(): void;

export function xmlSchemaCollapseString(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaCompareValues(x: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaCompareValuesWhtsp(x: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, xws: xmlSchemaWhitespaceValueType, y: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, yws: xmlSchemaWhitespaceValueType): number;

export const enum xmlSchemaContentType {

	XML_SCHEMA_CONTENT_UNKNOWN = 0,

	XML_SCHEMA_CONTENT_EMPTY = 1,

	XML_SCHEMA_CONTENT_ELEMENTS = 2,

	XML_SCHEMA_CONTENT_MIXED = 3,

	XML_SCHEMA_CONTENT_SIMPLE = 4,

	XML_SCHEMA_CONTENT_MIXED_OR_ELEMENTS = 5,

	XML_SCHEMA_CONTENT_BASIC = 6,

	XML_SCHEMA_CONTENT_ANY = 7
}

export function xmlSchemaCopyValue(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaDump(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, schema: interop.Pointer | interop.Reference<_xmlSchema> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFree(schema: interop.Pointer | interop.Reference<_xmlSchema> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeFacet(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeParserCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeType(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeValidCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeValue(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaFreeWildcard(wildcard: interop.Pointer | interop.Reference<_xmlSchemaWildcard> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaGetBuiltInListSimpleTypeItemType(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlSchemaType> | null;

export function xmlSchemaGetBuiltInType(type: xmlSchemaValType): interop.Pointer | interop.Reference<_xmlSchemaType> | null;

export function xmlSchemaGetCanonValue(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, retValue: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaGetCanonValueWhtsp(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, retValue: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, ws: xmlSchemaWhitespaceValueType): number;

export function xmlSchemaGetFacetValueAsULong(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaGetParserErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, warn: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaGetPredefinedType(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlSchemaType> | null;

export function xmlSchemaGetValType(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): xmlSchemaValType;

export function xmlSchemaGetValidErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, warn: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaInitTypes(): void;

export function xmlSchemaIsBuiltInTypeFacet(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, facetType: number): number;

export function xmlSchemaIsValid(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaNewDocParserCtxt(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewFacet(): interop.Pointer | interop.Reference<_xmlSchemaFacet> | null;

export function xmlSchemaNewMemParserCtxt(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewNOTATIONValue(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewParserCtxt(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewQNameValue(namespaceName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, localName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewStringValue(type: xmlSchemaValType, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaNewValidCtxt(schema: interop.Pointer | interop.Reference<_xmlSchema> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaParse(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlSchema> | null;

export function xmlSchemaSAXPlug(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sax: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_xmlSAXHandler> | null> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaSAXUnplug(plug: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaSetParserErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, warn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaSetParserStructuredErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaSetValidErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, err: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, warn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaSetValidOptions(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlSchemaSetValidStructuredErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlSchemaTypeType {

	XML_SCHEMA_TYPE_BASIC = 1,

	XML_SCHEMA_TYPE_ANY = 2,

	XML_SCHEMA_TYPE_FACET = 3,

	XML_SCHEMA_TYPE_SIMPLE = 4,

	XML_SCHEMA_TYPE_COMPLEX = 5,

	XML_SCHEMA_TYPE_SEQUENCE = 6,

	XML_SCHEMA_TYPE_CHOICE = 7,

	XML_SCHEMA_TYPE_ALL = 8,

	XML_SCHEMA_TYPE_SIMPLE_CONTENT = 9,

	XML_SCHEMA_TYPE_COMPLEX_CONTENT = 10,

	XML_SCHEMA_TYPE_UR = 11,

	XML_SCHEMA_TYPE_RESTRICTION = 12,

	XML_SCHEMA_TYPE_EXTENSION = 13,

	XML_SCHEMA_TYPE_ELEMENT = 14,

	XML_SCHEMA_TYPE_ATTRIBUTE = 15,

	XML_SCHEMA_TYPE_ATTRIBUTEGROUP = 16,

	XML_SCHEMA_TYPE_GROUP = 17,

	XML_SCHEMA_TYPE_NOTATION = 18,

	XML_SCHEMA_TYPE_LIST = 19,

	XML_SCHEMA_TYPE_UNION = 20,

	XML_SCHEMA_TYPE_ANY_ATTRIBUTE = 21,

	XML_SCHEMA_TYPE_IDC_UNIQUE = 22,

	XML_SCHEMA_TYPE_IDC_KEY = 23,

	XML_SCHEMA_TYPE_IDC_KEYREF = 24,

	XML_SCHEMA_TYPE_PARTICLE = 25,

	XML_SCHEMA_TYPE_ATTRIBUTE_USE = 26,

	XML_SCHEMA_FACET_MININCLUSIVE = 1000,

	XML_SCHEMA_FACET_MINEXCLUSIVE = 1001,

	XML_SCHEMA_FACET_MAXINCLUSIVE = 1002,

	XML_SCHEMA_FACET_MAXEXCLUSIVE = 1003,

	XML_SCHEMA_FACET_TOTALDIGITS = 1004,

	XML_SCHEMA_FACET_FRACTIONDIGITS = 1005,

	XML_SCHEMA_FACET_PATTERN = 1006,

	XML_SCHEMA_FACET_ENUMERATION = 1007,

	XML_SCHEMA_FACET_WHITESPACE = 1008,

	XML_SCHEMA_FACET_LENGTH = 1009,

	XML_SCHEMA_FACET_MAXLENGTH = 1010,

	XML_SCHEMA_FACET_MINLENGTH = 1011,

	XML_SCHEMA_EXTRA_QNAMEREF = 2000,

	XML_SCHEMA_EXTRA_ATTR_USE_PROHIB = 2001
}

export function xmlSchemaValPredefTypeNode(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValPredefTypeNodeNoNorm(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xmlSchemaValType {

	XML_SCHEMAS_UNKNOWN = 0,

	XML_SCHEMAS_STRING = 1,

	XML_SCHEMAS_NORMSTRING = 2,

	XML_SCHEMAS_DECIMAL = 3,

	XML_SCHEMAS_TIME = 4,

	XML_SCHEMAS_GDAY = 5,

	XML_SCHEMAS_GMONTH = 6,

	XML_SCHEMAS_GMONTHDAY = 7,

	XML_SCHEMAS_GYEAR = 8,

	XML_SCHEMAS_GYEARMONTH = 9,

	XML_SCHEMAS_DATE = 10,

	XML_SCHEMAS_DATETIME = 11,

	XML_SCHEMAS_DURATION = 12,

	XML_SCHEMAS_FLOAT = 13,

	XML_SCHEMAS_DOUBLE = 14,

	XML_SCHEMAS_BOOLEAN = 15,

	XML_SCHEMAS_TOKEN = 16,

	XML_SCHEMAS_LANGUAGE = 17,

	XML_SCHEMAS_NMTOKEN = 18,

	XML_SCHEMAS_NMTOKENS = 19,

	XML_SCHEMAS_NAME = 20,

	XML_SCHEMAS_QNAME = 21,

	XML_SCHEMAS_NCNAME = 22,

	XML_SCHEMAS_ID = 23,

	XML_SCHEMAS_IDREF = 24,

	XML_SCHEMAS_IDREFS = 25,

	XML_SCHEMAS_ENTITY = 26,

	XML_SCHEMAS_ENTITIES = 27,

	XML_SCHEMAS_NOTATION = 28,

	XML_SCHEMAS_ANYURI = 29,

	XML_SCHEMAS_INTEGER = 30,

	XML_SCHEMAS_NPINTEGER = 31,

	XML_SCHEMAS_NINTEGER = 32,

	XML_SCHEMAS_NNINTEGER = 33,

	XML_SCHEMAS_PINTEGER = 34,

	XML_SCHEMAS_INT = 35,

	XML_SCHEMAS_UINT = 36,

	XML_SCHEMAS_LONG = 37,

	XML_SCHEMAS_ULONG = 38,

	XML_SCHEMAS_SHORT = 39,

	XML_SCHEMAS_USHORT = 40,

	XML_SCHEMAS_BYTE = 41,

	XML_SCHEMAS_UBYTE = 42,

	XML_SCHEMAS_HEXBINARY = 43,

	XML_SCHEMAS_BASE64BINARY = 44,

	XML_SCHEMAS_ANYTYPE = 45,

	XML_SCHEMAS_ANYSIMPLETYPE = 46
}

export function xmlSchemaValidCtxtGetOptions(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidCtxtGetParserCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserCtxt> | null;

export const enum xmlSchemaValidError {

	XML_SCHEMAS_ERR_OK = 0,

	XML_SCHEMAS_ERR_NOROOT = 1,

	XML_SCHEMAS_ERR_UNDECLAREDELEM = 2,

	XML_SCHEMAS_ERR_NOTTOPLEVEL = 3,

	XML_SCHEMAS_ERR_MISSING = 4,

	XML_SCHEMAS_ERR_WRONGELEM = 5,

	XML_SCHEMAS_ERR_NOTYPE = 6,

	XML_SCHEMAS_ERR_NOROLLBACK = 7,

	XML_SCHEMAS_ERR_ISABSTRACT = 8,

	XML_SCHEMAS_ERR_NOTEMPTY = 9,

	XML_SCHEMAS_ERR_ELEMCONT = 10,

	XML_SCHEMAS_ERR_HAVEDEFAULT = 11,

	XML_SCHEMAS_ERR_NOTNILLABLE = 12,

	XML_SCHEMAS_ERR_EXTRACONTENT = 13,

	XML_SCHEMAS_ERR_INVALIDATTR = 14,

	XML_SCHEMAS_ERR_INVALIDELEM = 15,

	XML_SCHEMAS_ERR_NOTDETERMINIST = 16,

	XML_SCHEMAS_ERR_CONSTRUCT = 17,

	XML_SCHEMAS_ERR_INTERNAL = 18,

	XML_SCHEMAS_ERR_NOTSIMPLE = 19,

	XML_SCHEMAS_ERR_ATTRUNKNOWN = 20,

	XML_SCHEMAS_ERR_ATTRINVALID = 21,

	XML_SCHEMAS_ERR_VALUE = 22,

	XML_SCHEMAS_ERR_FACET = 23,

	XML_SCHEMAS_ERR_ = 24,

	XML_SCHEMAS_ERR_XXX = 25
}

export const enum xmlSchemaValidOption {

	XML_SCHEMA_VAL_VC_I_CREATE = 1
}

export function xmlSchemaValidateDoc(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, instance: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidateFacet(base: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidateFacetWhtsp(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, fws: xmlSchemaWhitespaceValueType, valType: xmlSchemaValType, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ws: xmlSchemaWhitespaceValueType): number;

export function xmlSchemaValidateFile(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlSchemaValidateLengthFacet(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidateLengthFacetWhtsp(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, valType: xmlSchemaValType, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, ws: xmlSchemaWhitespaceValueType): number;

export function xmlSchemaValidateListSimpleTypeFacet(facet: interop.Pointer | interop.Reference<_xmlSchemaFacet> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, actualLen: number, expectedLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidateOneElement(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidatePredefinedType(type: interop.Pointer | interop.Reference<_xmlSchemaType> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValidateSetFilename(vctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaValidateSetLocator(vctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p3: interop.Pointer | interop.Reference<number> | null) => number>, ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchemaValidateStream(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding, sax: interop.Pointer | interop.Reference<_xmlSAXHandler> | ArrayBufferLike | ArrayBufferView | null, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValueAppend(prev: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValueGetAsBoolean(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSchemaValueGetAsString(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaValueGetNext(cur: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchemaWhiteSpaceReplace(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlSchemaWhitespaceValueType {

	XML_SCHEMA_WHITESPACE_UNKNOWN = 0,

	XML_SCHEMA_WHITESPACE_PRESERVE = 1,

	XML_SCHEMA_WHITESPACE_REPLACE = 2,

	XML_SCHEMA_WHITESPACE_COLLAPSE = 3
}

export function xmlSchematronFree(schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchematronFreeParserCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchematronFreeValidCtxt(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSchematronNewDocParserCtxt(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchematronNewMemParserCtxt(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSchematronNewParserCtxt(URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchematronNewValidCtxt(schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSchematronParse(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSchematronSetValidStructuredErrors(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, serror: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xmlSchematronValidOptions {

	XML_SCHEMATRON_OUT_QUIET = 1,

	XML_SCHEMATRON_OUT_TEXT = 2,

	XML_SCHEMATRON_OUT_XML = 4,

	XML_SCHEMATRON_OUT_ERROR = 8,

	XML_SCHEMATRON_OUT_FILE = 256,

	XML_SCHEMATRON_OUT_BUFFER = 512,

	XML_SCHEMATRON_OUT_IO = 1024
}

export function xmlSchematronValidateDoc(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, instance: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSearchNs(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, nameSpace: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlSearchNsByHref(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, href: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNs> | null;

export function xmlSetBufferAllocationScheme(scheme: xmlBufferAllocationScheme): void;

export function xmlSetCompressMode(mode: number): void;

export function xmlSetDocCompressMode(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, mode: number): void;

export function xmlSetEntityReferenceFunc(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlEntity> | null, p2: interop.Pointer | interop.Reference<_xmlNode> | null, p3: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): void;

export function xmlSetExternalEntityLoader(f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<_xmlParserCtxt> | null) => interop.Pointer | interop.Reference<_xmlParserInput> | null>): void;

export function xmlSetFeature(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSetGenericErrorFunc(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, handler: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

export function xmlSetListDoc(list: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSetNs(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSetNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlSetProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlAttr> | null;

export function xmlSetStructuredErrorFunc(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, handler: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>): void;

export function xmlSetTreeDoc(tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlSetupParserForBuffer(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlShell(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>, output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlShellBase(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellCat(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellDir(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellDu(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellList(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellLoad(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellPrintNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlShellPrintXPathError(errorType: number, arg: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlShellPrintXPathResult(list: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlShellPwd(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellSave(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellValidate(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, dtd: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlShellWrite(ctxt: interop.Pointer | interop.Reference<_xmlShellCtxt> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSkipBlankChars(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSnprintfElementContent(buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null, englob: number): void;

export function xmlSplitQName(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSplitQName2(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSplitQName3(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlSprintfElementContent(buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null, englob: number): void;

export function xmlStopParser(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlStrEqual(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStrQEqual(pref: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStrcasecmp(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStrcasestr(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlStrcat(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, add: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlStrchr(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStrcmp(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStrdup(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlStreamPop(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStreamPush(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStreamPushAttr(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStreamPushNode(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nodeType: number): number;

export function xmlStreamWantsAnyNode(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export var xmlStringComment: interop.Reference<number>;

export function xmlStringCurrentChar(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStringDecodeEntities(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, what: number, end: number, end2: number, end3: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStringGetNodeList(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlStringLenDecodeEntities(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, what: number, end: number, end2: number, end3: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStringLenGetNodeList(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<_xmlNode> | null;

export var xmlStringText: interop.Reference<number>;

export var xmlStringTextNoenc: interop.Reference<number>;

export function xmlStrlen(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlStrncasecmp(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlStrncat(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, add: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStrncatNew(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStrncmp(str1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlStrndup(cur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlStrstr(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlStrsub(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, start: number, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlSubstituteEntitiesDefault(val: number): number;

export function xmlSwitchEncoding(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, enc: xmlCharEncoding): number;

export function xmlSwitchInputEncoding(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInput> | ArrayBufferLike | ArrayBufferView | null, handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlSwitchToEncoding(ctxt: interop.Pointer | interop.Reference<_xmlParserCtxt> | ArrayBufferLike | ArrayBufferView | null, handler: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextConcat(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlTextMerge(first: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, second: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlTextReaderAttributeCount(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderBaseUri(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderByteConsumed(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderClose(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderConstBaseUri(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstEncoding(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstLocalName(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstName(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstNamespaceUri(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstPrefix(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstString(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstValue(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstXmlLang(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderConstXmlVersion(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderCurrentDoc(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlDoc> | null;

export function xmlTextReaderCurrentNode(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlTextReaderDepth(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderExpand(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlTextReaderGetAttribute(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderGetAttributeNo(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, no: number): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderGetAttributeNs(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, localName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderGetErrorHandler(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: xmlParserSeverities, p4: interop.Pointer | interop.Reference<any> | null) => void>> | ArrayBufferLike | ArrayBufferView | null, arg: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlTextReaderGetParserColumnNumber(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderGetParserLineNumber(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderGetParserProp(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prop: number): number;

export function xmlTextReaderGetRemainder(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null;

export function xmlTextReaderHasAttributes(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderHasValue(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderIsDefault(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderIsEmptyElement(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderIsNamespaceDecl(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderIsValid(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderLocalName(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderLocatorBaseURI(locator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderLocatorLineNumber(locator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderLookupNamespace(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum xmlTextReaderMode {

	XML_TEXTREADER_MODE_INITIAL = 0,

	XML_TEXTREADER_MODE_INTERACTIVE = 1,

	XML_TEXTREADER_MODE_ERROR = 2,

	XML_TEXTREADER_MODE_EOF = 3,

	XML_TEXTREADER_MODE_CLOSED = 4,

	XML_TEXTREADER_MODE_READING = 5
}

export function xmlTextReaderMoveToAttribute(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderMoveToAttributeNo(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, no: number): number;

export function xmlTextReaderMoveToAttributeNs(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, localName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderMoveToElement(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderMoveToFirstAttribute(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderMoveToNextAttribute(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderName(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderNamespaceUri(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderNext(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderNextSibling(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderNodeType(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderNormalization(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderPrefix(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderPreserve(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlTextReaderPreservePattern(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pattern: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaces: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderQuoteChar(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderRead(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderReadAttributeValue(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderReadInnerXml(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderReadOuterXml(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderReadState(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderReadString(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderRelaxNGSetSchema(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, schema: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderRelaxNGValidate(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rng: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderRelaxNGValidateCtxt(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlTextReaderSchemaValidate(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, xsd: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderSchemaValidateCtxt(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlTextReaderSetErrorHandler(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: xmlParserSeverities, p4: interop.Pointer | interop.Reference<any> | null) => void>, arg: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlTextReaderSetParserProp(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prop: number, value: number): number;

export function xmlTextReaderSetSchema(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, schema: interop.Pointer | interop.Reference<_xmlSchema> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderSetStructuredErrorHandler(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>, arg: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlTextReaderSetup(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, input: interop.Pointer | interop.Reference<_xmlParserInputBuffer> | ArrayBufferLike | ArrayBufferView | null, URL: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function xmlTextReaderStandalone(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextReaderValue(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextReaderXmlLang(reader: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlTextWriterEndAttribute(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndCDATA(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndComment(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndDTD(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndDTDAttlist(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndDTDElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndDTDEntity(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndDocument(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterEndPI(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterFlush(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterFullEndElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterSetIndent(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, indent: number): number;

export function xmlTextWriterSetIndentString(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterSetQuoteChar(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, quotechar: number): number;

export function xmlTextWriterStartAttribute(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartAttributeNS(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartCDATA(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartComment(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartDTD(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartDTDAttlist(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartDTDElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartDTDEntity(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pe: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartDocument(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, standalone: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartElementNS(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterStartPI(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, target: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteAttribute(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteAttributeNS(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteBase64(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, start: number, len: number): number;

export function xmlTextWriterWriteBinHex(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, start: number, len: number): number;

export function xmlTextWriterWriteCDATA(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteComment(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTD(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, subset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDAttlist(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDEntity(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pe: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ndataid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDExternalEntity(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pe: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ndataid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDExternalEntityContents(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ndataid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDInternalEntity(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pe: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteDTDNotation(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pubid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sysid: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteElement(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteElementNS(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namespaceURI: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWritePI(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, target: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteRaw(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlTextWriterWriteRawLen(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlTextWriterWriteString(writer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlThrDefBufferAllocScheme(v: xmlBufferAllocationScheme): xmlBufferAllocationScheme;

export function xmlThrDefDefaultBufferSize(v: number): number;

export function xmlThrDefDeregisterNodeDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;

export function xmlThrDefDoValidityCheckingDefaultValue(v: number): number;

export function xmlThrDefGetWarningsDefaultValue(v: number): number;

export function xmlThrDefIndentTreeOutput(v: number): number;

export function xmlThrDefKeepBlanksDefaultValue(v: number): number;

export function xmlThrDefLineNumbersDefaultValue(v: number): number;

export function xmlThrDefLoadExtDtdDefaultValue(v: number): number;

export function xmlThrDefOutputBufferCreateFilenameDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlCharEncodingHandler> | null, p3: number) => interop.Pointer | interop.Reference<_xmlOutputBuffer> | null>;

export function xmlThrDefParserDebugEntities(v: number): number;

export function xmlThrDefParserInputBufferCreateFilenameDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: xmlCharEncoding) => interop.Pointer | interop.Reference<_xmlParserInputBuffer> | null>;

export function xmlThrDefPedanticParserDefaultValue(v: number): number;

export function xmlThrDefRegisterNodeDefault(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlNode> | null) => void>;

export function xmlThrDefSaveNoEmptyTags(v: number): number;

export function xmlThrDefSetGenericErrorFunc(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, handler: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

export function xmlThrDefSetStructuredErrorFunc(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, handler: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<_xmlError> | null) => void>): void;

export function xmlThrDefSubstituteEntitiesDefaultValue(v: number): number;

export function xmlThrDefTreeIndentString(v: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlUCSIsAegeanNumbers(code: number): number;

export function xmlUCSIsAlphabeticPresentationForms(code: number): number;

export function xmlUCSIsArabic(code: number): number;

export function xmlUCSIsArabicPresentationFormsA(code: number): number;

export function xmlUCSIsArabicPresentationFormsB(code: number): number;

export function xmlUCSIsArmenian(code: number): number;

export function xmlUCSIsArrows(code: number): number;

export function xmlUCSIsBasicLatin(code: number): number;

export function xmlUCSIsBengali(code: number): number;

export function xmlUCSIsBlock(code: number, block: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUCSIsBlockElements(code: number): number;

export function xmlUCSIsBopomofo(code: number): number;

export function xmlUCSIsBopomofoExtended(code: number): number;

export function xmlUCSIsBoxDrawing(code: number): number;

export function xmlUCSIsBraillePatterns(code: number): number;

export function xmlUCSIsBuhid(code: number): number;

export function xmlUCSIsByzantineMusicalSymbols(code: number): number;

export function xmlUCSIsCJKCompatibility(code: number): number;

export function xmlUCSIsCJKCompatibilityForms(code: number): number;

export function xmlUCSIsCJKCompatibilityIdeographs(code: number): number;

export function xmlUCSIsCJKCompatibilityIdeographsSupplement(code: number): number;

export function xmlUCSIsCJKRadicalsSupplement(code: number): number;

export function xmlUCSIsCJKSymbolsandPunctuation(code: number): number;

export function xmlUCSIsCJKUnifiedIdeographs(code: number): number;

export function xmlUCSIsCJKUnifiedIdeographsExtensionA(code: number): number;

export function xmlUCSIsCJKUnifiedIdeographsExtensionB(code: number): number;

export function xmlUCSIsCat(code: number, cat: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUCSIsCatC(code: number): number;

export function xmlUCSIsCatCc(code: number): number;

export function xmlUCSIsCatCf(code: number): number;

export function xmlUCSIsCatCo(code: number): number;

export function xmlUCSIsCatCs(code: number): number;

export function xmlUCSIsCatL(code: number): number;

export function xmlUCSIsCatLl(code: number): number;

export function xmlUCSIsCatLm(code: number): number;

export function xmlUCSIsCatLo(code: number): number;

export function xmlUCSIsCatLt(code: number): number;

export function xmlUCSIsCatLu(code: number): number;

export function xmlUCSIsCatM(code: number): number;

export function xmlUCSIsCatMc(code: number): number;

export function xmlUCSIsCatMe(code: number): number;

export function xmlUCSIsCatMn(code: number): number;

export function xmlUCSIsCatN(code: number): number;

export function xmlUCSIsCatNd(code: number): number;

export function xmlUCSIsCatNl(code: number): number;

export function xmlUCSIsCatNo(code: number): number;

export function xmlUCSIsCatP(code: number): number;

export function xmlUCSIsCatPc(code: number): number;

export function xmlUCSIsCatPd(code: number): number;

export function xmlUCSIsCatPe(code: number): number;

export function xmlUCSIsCatPf(code: number): number;

export function xmlUCSIsCatPi(code: number): number;

export function xmlUCSIsCatPo(code: number): number;

export function xmlUCSIsCatPs(code: number): number;

export function xmlUCSIsCatS(code: number): number;

export function xmlUCSIsCatSc(code: number): number;

export function xmlUCSIsCatSk(code: number): number;

export function xmlUCSIsCatSm(code: number): number;

export function xmlUCSIsCatSo(code: number): number;

export function xmlUCSIsCatZ(code: number): number;

export function xmlUCSIsCatZl(code: number): number;

export function xmlUCSIsCatZp(code: number): number;

export function xmlUCSIsCatZs(code: number): number;

export function xmlUCSIsCherokee(code: number): number;

export function xmlUCSIsCombiningDiacriticalMarks(code: number): number;

export function xmlUCSIsCombiningDiacriticalMarksforSymbols(code: number): number;

export function xmlUCSIsCombiningHalfMarks(code: number): number;

export function xmlUCSIsCombiningMarksforSymbols(code: number): number;

export function xmlUCSIsControlPictures(code: number): number;

export function xmlUCSIsCurrencySymbols(code: number): number;

export function xmlUCSIsCypriotSyllabary(code: number): number;

export function xmlUCSIsCyrillic(code: number): number;

export function xmlUCSIsCyrillicSupplement(code: number): number;

export function xmlUCSIsDeseret(code: number): number;

export function xmlUCSIsDevanagari(code: number): number;

export function xmlUCSIsDingbats(code: number): number;

export function xmlUCSIsEnclosedAlphanumerics(code: number): number;

export function xmlUCSIsEnclosedCJKLettersandMonths(code: number): number;

export function xmlUCSIsEthiopic(code: number): number;

export function xmlUCSIsGeneralPunctuation(code: number): number;

export function xmlUCSIsGeometricShapes(code: number): number;

export function xmlUCSIsGeorgian(code: number): number;

export function xmlUCSIsGothic(code: number): number;

export function xmlUCSIsGreek(code: number): number;

export function xmlUCSIsGreekExtended(code: number): number;

export function xmlUCSIsGreekandCoptic(code: number): number;

export function xmlUCSIsGujarati(code: number): number;

export function xmlUCSIsGurmukhi(code: number): number;

export function xmlUCSIsHalfwidthandFullwidthForms(code: number): number;

export function xmlUCSIsHangulCompatibilityJamo(code: number): number;

export function xmlUCSIsHangulJamo(code: number): number;

export function xmlUCSIsHangulSyllables(code: number): number;

export function xmlUCSIsHanunoo(code: number): number;

export function xmlUCSIsHebrew(code: number): number;

export function xmlUCSIsHighPrivateUseSurrogates(code: number): number;

export function xmlUCSIsHighSurrogates(code: number): number;

export function xmlUCSIsHiragana(code: number): number;

export function xmlUCSIsIPAExtensions(code: number): number;

export function xmlUCSIsIdeographicDescriptionCharacters(code: number): number;

export function xmlUCSIsKanbun(code: number): number;

export function xmlUCSIsKangxiRadicals(code: number): number;

export function xmlUCSIsKannada(code: number): number;

export function xmlUCSIsKatakana(code: number): number;

export function xmlUCSIsKatakanaPhoneticExtensions(code: number): number;

export function xmlUCSIsKhmer(code: number): number;

export function xmlUCSIsKhmerSymbols(code: number): number;

export function xmlUCSIsLao(code: number): number;

export function xmlUCSIsLatin1Supplement(code: number): number;

export function xmlUCSIsLatinExtendedA(code: number): number;

export function xmlUCSIsLatinExtendedAdditional(code: number): number;

export function xmlUCSIsLatinExtendedB(code: number): number;

export function xmlUCSIsLetterlikeSymbols(code: number): number;

export function xmlUCSIsLimbu(code: number): number;

export function xmlUCSIsLinearBIdeograms(code: number): number;

export function xmlUCSIsLinearBSyllabary(code: number): number;

export function xmlUCSIsLowSurrogates(code: number): number;

export function xmlUCSIsMalayalam(code: number): number;

export function xmlUCSIsMathematicalAlphanumericSymbols(code: number): number;

export function xmlUCSIsMathematicalOperators(code: number): number;

export function xmlUCSIsMiscellaneousMathematicalSymbolsA(code: number): number;

export function xmlUCSIsMiscellaneousMathematicalSymbolsB(code: number): number;

export function xmlUCSIsMiscellaneousSymbols(code: number): number;

export function xmlUCSIsMiscellaneousSymbolsandArrows(code: number): number;

export function xmlUCSIsMiscellaneousTechnical(code: number): number;

export function xmlUCSIsMongolian(code: number): number;

export function xmlUCSIsMusicalSymbols(code: number): number;

export function xmlUCSIsMyanmar(code: number): number;

export function xmlUCSIsNumberForms(code: number): number;

export function xmlUCSIsOgham(code: number): number;

export function xmlUCSIsOldItalic(code: number): number;

export function xmlUCSIsOpticalCharacterRecognition(code: number): number;

export function xmlUCSIsOriya(code: number): number;

export function xmlUCSIsOsmanya(code: number): number;

export function xmlUCSIsPhoneticExtensions(code: number): number;

export function xmlUCSIsPrivateUse(code: number): number;

export function xmlUCSIsPrivateUseArea(code: number): number;

export function xmlUCSIsRunic(code: number): number;

export function xmlUCSIsShavian(code: number): number;

export function xmlUCSIsSinhala(code: number): number;

export function xmlUCSIsSmallFormVariants(code: number): number;

export function xmlUCSIsSpacingModifierLetters(code: number): number;

export function xmlUCSIsSpecials(code: number): number;

export function xmlUCSIsSuperscriptsandSubscripts(code: number): number;

export function xmlUCSIsSupplementalArrowsA(code: number): number;

export function xmlUCSIsSupplementalArrowsB(code: number): number;

export function xmlUCSIsSupplementalMathematicalOperators(code: number): number;

export function xmlUCSIsSupplementaryPrivateUseAreaA(code: number): number;

export function xmlUCSIsSupplementaryPrivateUseAreaB(code: number): number;

export function xmlUCSIsSyriac(code: number): number;

export function xmlUCSIsTagalog(code: number): number;

export function xmlUCSIsTagbanwa(code: number): number;

export function xmlUCSIsTags(code: number): number;

export function xmlUCSIsTaiLe(code: number): number;

export function xmlUCSIsTaiXuanJingSymbols(code: number): number;

export function xmlUCSIsTamil(code: number): number;

export function xmlUCSIsTelugu(code: number): number;

export function xmlUCSIsThaana(code: number): number;

export function xmlUCSIsThai(code: number): number;

export function xmlUCSIsTibetan(code: number): number;

export function xmlUCSIsUgaritic(code: number): number;

export function xmlUCSIsUnifiedCanadianAboriginalSyllabics(code: number): number;

export function xmlUCSIsVariationSelectors(code: number): number;

export function xmlUCSIsVariationSelectorsSupplement(code: number): number;

export function xmlUCSIsYiRadicals(code: number): number;

export function xmlUCSIsYiSyllables(code: number): number;

export function xmlUCSIsYijingHexagramSymbols(code: number): number;

export function xmlURIEscape(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlURIEscapeStr(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, list: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlURIUnescapeString(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, target: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlUTF8Charcmp(utf1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, utf2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUTF8Size(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUTF8Strlen(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUTF8Strloc(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, utfchar: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUTF8Strndup(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlUTF8Strpos(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pos: number): interop.Pointer | interop.Reference<any> | null;

export function xmlUTF8Strsize(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlUTF8Strsub(utf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, start: number, len: number): interop.Pointer | interop.Reference<any> | null;

export function xmlUnlinkNode(cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlUnlockLibrary(): void;

export function xmlUnsetNsProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlUnsetProp(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidBuildContentModel(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlElement> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidCtxtNormalizeAttributeValue(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlValidGetPotentialChildren(ctree: interop.Pointer | interop.Reference<_xmlElementContent> | ArrayBufferLike | ArrayBufferView | null, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, max: number): number;

export function xmlValidGetValidElements(prev: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, next: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, max: number): number;

export function xmlValidNormalizeAttributeValue(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlValidateAttributeDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttribute> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateAttributeValue(type: xmlAttributeType, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateDocument(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateDocumentFinal(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateDtd(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, dtd: interop.Pointer | interop.Reference<_xmlDtd> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateDtdFinal(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateElement(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateElementDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlElement> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNCName(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, space: number): number;

export function xmlValidateNMToken(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, space: number): number;

export function xmlValidateName(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, space: number): number;

export function xmlValidateNameValue(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNamesValue(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNmtokenValue(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNmtokensValue(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNotationDecl(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, nota: interop.Pointer | interop.Reference<_xmlNotation> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateNotationUse(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, notationName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateOneAttribute(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, attr: interop.Pointer | interop.Reference<_xmlAttr> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateOneElement(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateOneNamespace(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidatePopElement(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, qname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidatePushCData(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function xmlValidatePushElement(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, elem: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, qname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlValidateQName(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, space: number): number;

export function xmlValidateRoot(ctxt: interop.Pointer | interop.Reference<_xmlValidCtxt> | ArrayBufferLike | ArrayBufferView | null, doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeFreeContext(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXIncludeNewContext(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXIncludeProcess(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeProcessFlags(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function xmlXIncludeProcessFlagsData(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, flags: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeProcessNode(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeProcessTree(tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeProcessTreeFlags(tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function xmlXIncludeProcessTreeFlagsData(tree: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, flags: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXIncludeSetFlags(ctxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function xmlXPathAddValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathBooleanFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathCastBooleanToNumber(val: number): number;

export function xmlXPathCastBooleanToString(val: number): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCastNodeSetToBoolean(ns: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastNodeSetToNumber(ns: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastNodeSetToString(ns: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCastNodeToNumber(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastNodeToString(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCastNumberToBoolean(val: number): number;

export function xmlXPathCastNumberToString(val: number): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCastStringToBoolean(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastStringToNumber(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastToBoolean(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastToNumber(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCastToString(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCeilingFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathCmpNodes(node1: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, node2: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathCompareValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, inf: number, strict: number): number;

export function xmlXPathCompile(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathCompiledEval(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathCompiledEvalToBoolean(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathConcatFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathContainsFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathContextSetCache(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, active: number, value: number, options: number): number;

export function xmlXPathConvertBoolean(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathConvertNumber(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathConvertString(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathCountFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathCtxtCompile(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathDebugDumpCompExpr(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlXPathDebugDumpObject(output: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null, depth: number): void;

export function xmlXPathDifference(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathDistinct(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathDistinctSorted(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathDivValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathEqualValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathErr(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, error: number): void;

export const enum xmlXPathError {

	XPATH_EXPRESSION_OK = 0,

	XPATH_NUMBER_ERROR = 1,

	XPATH_UNFINISHED_LITERAL_ERROR = 2,

	XPATH_START_LITERAL_ERROR = 3,

	XPATH_VARIABLE_REF_ERROR = 4,

	XPATH_UNDEF_VARIABLE_ERROR = 5,

	XPATH_INVALID_PREDICATE_ERROR = 6,

	XPATH_EXPR_ERROR = 7,

	XPATH_UNCLOSED_ERROR = 8,

	XPATH_UNKNOWN_FUNC_ERROR = 9,

	XPATH_INVALID_OPERAND = 10,

	XPATH_INVALID_TYPE = 11,

	XPATH_INVALID_ARITY = 12,

	XPATH_INVALID_CTXT_SIZE = 13,

	XPATH_INVALID_CTXT_POSITION = 14,

	XPATH_MEMORY_ERROR = 15,

	XPTR_SYNTAX_ERROR = 16,

	XPTR_RESOURCE_ERROR = 17,

	XPTR_SUB_RESOURCE_ERROR = 18,

	XPATH_UNDEF_PREFIX_ERROR = 19,

	XPATH_ENCODING_ERROR = 20,

	XPATH_INVALID_CHAR_ERROR = 21,

	XPATH_INVALID_CTXT = 22,

	XPATH_STACK_ERROR = 23,

	XPATH_FORBID_VARIABLE_ERROR = 24,

	XPATH_OP_LIMIT_EXCEEDED = 25,

	XPATH_RECURSION_LIMIT_EXCEEDED = 26
}

export function xmlXPathEval(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathEvalExpr(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathEvalExpression(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathEvalPredicate(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, res: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathEvaluatePredicateResult(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, res: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathFalseFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathFloorFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathFreeCompExpr(comp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFreeContext(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFreeNodeSet(obj: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFreeNodeSetList(obj: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFreeObject(obj: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFreeParserContext(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathFunctionLookup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>;

export function xmlXPathFunctionLookupNS(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>;

export function xmlXPathHasSameNodes(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathIdFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathInit(): void;

export function xmlXPathIntersection(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathIsInf(val: number): number;

export function xmlXPathIsNaN(val: number): number;

export function xmlXPathIsNodeType(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathLangFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathLastFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathLeading(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathLeadingSorted(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathLocalNameFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathModValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathMultValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export var xmlXPathNAN: number;

export var xmlXPathNINF: number;

export function xmlXPathNamespaceURIFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathNewBoolean(val: number): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewCString(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewContext(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathContext> | null;

export function xmlXPathNewFloat(val: number): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewNodeSet(val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewNodeSetList(val: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewParserContext(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathParserContext> | null;

export function xmlXPathNewString(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNewValueTree(val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNextAncestor(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextAncestorOrSelf(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextAttribute(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextChild(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextDescendant(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextDescendantOrSelf(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextFollowing(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextFollowingSibling(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextNamespace(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextParent(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextPreceding(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextPrecedingSibling(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNextSelf(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, cur: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPathNodeEval(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathNodeLeading(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNodeLeadingSorted(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNodeSetAdd(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathNodeSetAddNs(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathNodeSetAddUnique(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathNodeSetContains(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathNodeSetCreate(val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNodeSetDel(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathNodeSetFreeNs(ns: interop.Pointer | interop.Reference<_xmlNs> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathNodeSetMerge(val1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNodeSetRemove(cur: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, val: number): void;

export function xmlXPathNodeSetSort(set: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathNodeTrailing(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNodeTrailingSorted(nodes: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathNormalizeFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathNotEqualValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathNotFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathNsLookup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathNumberFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathObjectCopy(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export const enum xmlXPathObjectType {

	XPATH_UNDEFINED = 0,

	XPATH_NODESET = 1,

	XPATH_BOOLEAN = 2,

	XPATH_NUMBER = 3,

	XPATH_STRING = 4,

	XPATH_POINT = 5,

	XPATH_RANGE = 6,

	XPATH_LOCATIONSET = 7,

	XPATH_USERS = 8,

	XPATH_XSLT_TREE = 9
}

export function xmlXPathOrderDocElems(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null): number;

export var xmlXPathPINF: number;

export function xmlXPathParseNCName(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathParseName(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathPopBoolean(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathPopExternal(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathPopNodeSet(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathPopNumber(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathPopString(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function xmlXPathPositionFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathRegisterAllFunctions(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRegisterFunc(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>): number;

export function xmlXPathRegisterFuncLookup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>>, funcCtxt: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRegisterFuncNS(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<_xmlXPathParserContext> | null, p2: number) => void>): number;

export function xmlXPathRegisterNs(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathRegisterVariable(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathRegisterVariableLookup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, f: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<_xmlXPathObject> | null>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRegisterVariableNS(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathRegisteredFuncsCleanup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRegisteredNsCleanup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRegisteredVariablesCleanup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRoot(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathRoundFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathSetContextNode(node: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathStartsWithFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathStringEvalNumber(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xmlXPathStringFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathStringLengthFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathSubValues(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathSubstringAfterFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathSubstringBeforeFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathSubstringFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathSumFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathTrailing(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathTrailingSorted(nodes1: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null, nodes2: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNodeSet> | null;

export function xmlXPathTranslateFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathTrueFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

export function xmlXPathValueFlipSign(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function xmlXPathVariableLookup(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathVariableLookupNS(ctxt: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ns_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathWrapCString(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathWrapExternal(val: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathWrapNodeSet(val: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPathWrapString(val: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPatherror(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, file: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line: number, no: number): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrBuildNodeList(obj: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlNode> | null;

export function xmlXPtrEval(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ctx: interop.Pointer | interop.Reference<_xmlXPathContext> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrEvalRangePredicate(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrFreeLocationSet(obj: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrLocationSetAdd(cur: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrLocationSetCreate(val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlLocationSet> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrLocationSetDel(cur: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null, val: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrLocationSetMerge(val1: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null, val2: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlLocationSet> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrLocationSetRemove(cur: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null, val: number): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewCollapsedRange(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

export function xmlXPtrNewContext(doc: interop.Pointer | interop.Reference<_xmlDoc> | ArrayBufferLike | ArrayBufferView | null, here: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, origin: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathContext> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewLocationSetNodeSet(set: interop.Pointer | interop.Reference<_xmlNodeSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewLocationSetNodes(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRange(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, startindex: number, end: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, endindex: number): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRangeNodeObject(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRangeNodePoint(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRangeNodes(start: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRangePointNode(start: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlNode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrNewRangePoints(start: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<_xmlXPathObject> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;

/**
 * @deprecated 16.0
 */
export function xmlXPtrRangeToFunction(ctxt: interop.Pointer | interop.Reference<_xmlXPathParserContext> | ArrayBufferLike | ArrayBufferView | null, nargs: number): void;

/**
 * @deprecated 16.0
 */
export function xmlXPtrWrapLocationSet(val: interop.Pointer | interop.Reference<_xmlLocationSet> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<_xmlXPathObject> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/libxml2": typeof import("ns:native/ios/libxml2");
	}
}

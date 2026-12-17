const MIN_WH = 'minWH';
const MIN_W = 'minW';
const MIN_H = 'minH';
const PRIORITY_STEP = 10000;

/**
 * Used with qualifier matchers and module resolution
 */
export interface PlatformContext {
	width: number;
	height: number;
	os: string;
	deviceType: string;
}

interface QualifierSpec {
	isMatch(path: string): boolean;
	getMatchOccurences(path: string): Array<string>;
	getMatchValue(value: string, context: PlatformContext): number;
}

const minWidthHeightQualifier: QualifierSpec = {
	isMatch: function (path: string): boolean {
		return new RegExp(`.${MIN_WH}\\d+`).test(path);
	},
	getMatchOccurences: function (path: string): Array<string> {
		return path.match(new RegExp(`.${MIN_WH}\\d+`, 'g'));
	},
	getMatchValue(value: string, context: PlatformContext): number {
		const numVal = parseInt(value.substring(MIN_WH.length + 1));
		if (isNaN(numVal)) {
			return -1;
		}

		const actualLength = Math.min(context.width, context.height);
		if (actualLength < numVal) {
			return -1;
		}

		return PRIORITY_STEP - (actualLength - numVal);
	},
};

const minWidthQualifier: QualifierSpec = {
	isMatch: function (path: string): boolean {
		return new RegExp(`.${MIN_W}\\d+`).test(path) && !new RegExp(`.${MIN_WH}\\d+`).test(path);
	},
	getMatchOccurences: function (path: string): Array<string> {
		return path.match(new RegExp(`.${MIN_W}\\d+`, 'g'));
	},
	getMatchValue(value: string, context: PlatformContext): number {
		const numVal = parseInt(value.substring(MIN_W.length + 1));
		if (isNaN(numVal)) {
			return -1;
		}

		const actualWidth = context.width;
		if (actualWidth < numVal) {
			return -1;
		}

		return PRIORITY_STEP - (actualWidth - numVal);
	},
};

const minHeightQualifier: QualifierSpec = {
	isMatch: function (path: string): boolean {
		return new RegExp(`.${MIN_H}\\d+`).test(path) && !new RegExp(`.${MIN_WH}\\d+`).test(path);
	},
	getMatchOccurences: function (path: string): Array<string> {
		return path.match(new RegExp(`.${MIN_H}\\d+`, 'g'));
	},
	getMatchValue(value: string, context: PlatformContext): number {
		const numVal = parseInt(value.substring(MIN_H.length + 1));
		if (isNaN(numVal)) {
			return -1;
		}

		const actualHeight = context.height;
		if (actualHeight < numVal) {
			return -1;
		}

		return PRIORITY_STEP - (actualHeight - numVal);
	},
};

// `.tvos` must end at a segment boundary so names such as `my.tvoshow` keep resolving
// on iOS and Android as plain files.
const TVOS_QUALIFIER = '\\.tvos(?![\\w-])';

const platformQualifier: QualifierSpec = {
	isMatch: function (path: string): boolean {
		return path.includes('.android') || path.includes('.ios') || new RegExp(TVOS_QUALIFIER).test(path);
	},
	getMatchOccurences: function (path: string): Array<string> {
		return path.match(new RegExp(`\\.android|\\.ios|${TVOS_QUALIFIER}`, 'g'));
	},
	getMatchValue(value: string, context: PlatformContext): number {
		const val = value.substring(1);
		const os = context.os.toLowerCase();
		if (val === os) {
			// exact platform: .tvos on tvOS, .ios on iOS, .android on Android
			return 2;
		}
		if (val === 'ios' && os === 'tvos') {
			// tvOS falls back to .ios files, below an explicit .tvos candidate
			return 1;
		}

		return -1;
	},
};

const orientationQualifier: QualifierSpec = {
	isMatch: function (path: string): boolean {
		return path.includes('.land') || path.includes('.port');
	},
	getMatchOccurences: function (path: string): Array<string> {
		return path.match(new RegExp('\\.land|\\.port', 'g'));
	},
	getMatchValue(value: string, context: PlatformContext): number {
		const val = value.substring(1);
		const isLandscape: number = context.width > context.height ? 1 : -1;

		return val === 'land' ? isLandscape : -isLandscape;
	},
};

// List of supported qualifiers ordered by priority
const supportedQualifiers: Array<QualifierSpec> = [minWidthHeightQualifier, minWidthQualifier, minHeightQualifier, orientationQualifier, platformQualifier];

function checkQualifiers(path: string, context: PlatformContext): number {
	let result = 0;
	let value: number;
	for (let i = 0; i < supportedQualifiers.length; i++) {
		const qualifier = supportedQualifiers[i];
		if (qualifier.isMatch(path)) {
			const occurences = qualifier.getMatchOccurences(path);
			// Always get the last qualifier among identical occurences
			value = qualifier.getMatchValue(occurences[occurences.length - 1], context);
			if (value < 0) {
				// Non of the supported qualifiers matched this or the match was not satisfied
				return -1;
			}

			if (value > 0) {
				result += value + (supportedQualifiers.length - i) * PRIORITY_STEP;
			}
		}
	}

	return result;
}

export function stripQualifiers(path: string): string {
	// Strip qualifiers from path if any
	for (let i = 0; i < supportedQualifiers.length; i++) {
		const qualifier = supportedQualifiers[i];
		if (qualifier.isMatch(path)) {
			const occurences = qualifier.getMatchOccurences(path);
			for (let j = 0; j < occurences.length; j++) {
				path = path.replace(occurences[j], '');
			}
		}
	}

	return path;
}

export function findMatch(path: string, ext: string, candidates: Array<string>, context: PlatformContext): string {
	const fullPath: string = ext ? path + ext : path;
	let bestValue = -1;
	let result: string = null;

	for (let i = 0; i < candidates.length; i++) {
		const filePath = candidates[i];

		// Check if candidate is correct for given path
		const cleanFilePath: string = stripQualifiers(filePath);
		if (cleanFilePath !== fullPath) {
			continue;
		}

		const value = checkQualifiers(filePath, context);

		if (value >= 0 && value > bestValue) {
			bestValue = value;
			result = candidates[i];
		}
	}

	return result;
}

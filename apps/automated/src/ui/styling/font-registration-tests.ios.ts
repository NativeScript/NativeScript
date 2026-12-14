import { File, knownFolders, path } from '@nativescript/core';
import { ios as fontIOS } from '@nativescript/core/ui/styling/font';
import * as TKUnit from '../../tk-unit';

// registerFont only accepts paths relative to the app's fonts folder (or the app folder).
function relativeToAppFonts(target: string): string {
	const from = path.join(knownFolders.currentApp().path, 'fonts').split('/').filter(Boolean);
	const to = target.split('/').filter(Boolean);
	let common = 0;
	while (common < from.length && common < to.length && from[common] === to[common]) {
		common++;
	}
	return [...from.slice(common).map(() => '..'), ...to.slice(common)].join('/');
}

export function test_registerFont_throws_for_missing_file() {
	TKUnit.assertThrows(() => fontIOS.registerFont('does-not-exist.ttf'), 'missing font file should throw', 'Could not load font from: does-not-exist.ttf');
}

export function test_registerFont_throws_for_invalid_font_data() {
	const bogus = File.fromPath(path.join(knownFolders.temp().path, 'not-a-font.ttf'));
	bogus.writeTextSync('this is not a font');
	try {
		const relative = relativeToAppFonts(bogus.path);
		TKUnit.assert(File.exists(path.join(knownFolders.currentApp().path, 'fonts', relative)), 'relative path should reach the bogus file: ' + relative);
		TKUnit.assertThrows(() => fontIOS.registerFont(relative), 'invalid font data should throw', 'Could not load font from: ' + relative);
	} finally {
		bogus.removeSync();
	}
}

export function test_registerFont_tolerates_already_registered_font() {
	fontIOS.registerFont('SNPro.ttf');
	fontIOS.registerFont('SNPro.ttf');
	TKUnit.assert(UIFont.fontNamesForFamilyName('SN Pro').count > 0, 'SN Pro should stay registered');
}

export function test_registered_variable_font_exposes_named_instances() {
	const names: string[] = [];
	const fontNames = UIFont.fontNamesForFamilyName('SN Pro');
	for (let index = 0; index < fontNames.count; index++) {
		names.push(fontNames.objectAtIndex(index));
	}
	TKUnit.assert(names.length > 1, 'expected named instances, got: ' + names.join(', '));
}

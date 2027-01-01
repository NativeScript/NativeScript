export * from './segmented-bar-common';

import { SegmentedBarItemBase, SegmentedBarBase } from './segmented-bar-common';

export class SegmentedBarItem extends SegmentedBarItemBase {
	_update(): void {}
}

// TODO: show a NUI control; until then it's an empty view
export class SegmentedBar extends SegmentedBarBase {}

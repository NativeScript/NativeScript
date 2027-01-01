export * from './tab-view-common';

import { TabViewBase, TabViewItemBase } from './tab-view-common';

export class TabViewItem extends TabViewItemBase {
	_update(): void {}
}

// TODO: show a NUI control; until then it's an empty view
export class TabView extends TabViewBase {}

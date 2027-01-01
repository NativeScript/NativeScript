export * from './search-bar-common';

import { SearchBarBase } from './search-bar-common';

// TODO: show a NUI control; until then it's an empty view
export class SearchBar extends SearchBarBase {
	public dismissSoftInput(): void {}
}

import { Page } from '@nativescript/core/ui/page';
import { ItemEventData, ListView } from '@nativescript/core/ui/list-view';
import { Item } from './main-view-model';

export function pageLoaded(args) {
	const page = <Page>args.object;
	page.bindingContext = {
		sections: createSections(),
	};
}

function createSections() {
	const sections = [];
	let id = 0;
	for (let s = 0; s < 10; s++) {
		const items: Item[] = [];
		for (let i = 0; i < 8; i++) {
			items.push(new Item('Item', id++, i));
		}
		sections.push({ title: `Section ${s + 1}`, items });
	}

	return sections;
}

export function onItemTap(args: ItemEventData) {
	const item = args.view?.bindingContext;
	if (!(item instanceof Item)) {
		return;
	}

	item.age = item.age + 1;
	(<ListView>args.object).refresh();
}

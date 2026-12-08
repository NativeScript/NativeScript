import * as TKUnit from '../../tk-unit';
import * as helper from '../../ui-helper';
import { UITest } from '../../ui-test';
import { isAndroid, Page, View, KeyedTemplate, Utils, Observable, EventData, ObservableArray, Label, Application, ListView, ItemEventData, StackLayout, Builder } from '@nativescript/core';
import { MyButton, MyStackLayout } from '../layouts/layout-helper';

// >> article-item-tap
export function listViewItemTap(args) {
	const itemIndex = args.index;
	// >> (hide)
	console.log(itemIndex);
	// << (hide)
}
// << article-item-tap

// >> article-load-items
function listViewLoadMoreItems(args) {
	// Expand your collection bound to the ListView with more items here!
}
// << article-load-items
listViewLoadMoreItems('test');
// export function loaded(args) {
//   args.object.bindingContext = { items: [1,2,3,4,5] };
// }

const FEW_ITEMS = [0, 1, 2];
const MANY_ITEMS = new Array<number>(100);
for (let i = 0; i < 100; i++) {
	MANY_ITEMS.push(i);
}

// Sectioned template resolution is internal, so the public typings do not declare it.
type ListViewInternal = ListView & {
	_getItemTemplateInSection(section: number, index: number): KeyedTemplate;
};

export class ListViewTest extends UITest<ListView> {
	public create(): ListView {
		return new ListView();
	}

	public test_recycling() {
		helper.nativeView_recycling_test(() => new ListView());
	}

	public test_default_TNS_values() {
		// >> article-create-listview
		const listView = new ListView();
		// << article-create-listview

		TKUnit.assert(Utils.isUndefined(listView.items), 'Default listView.items should be undefined');
		TKUnit.assertEqual(listView.iosScrollEdgeEffect, 'automatic', 'Default listView.iosScrollEdgeEffect');
	}

	public test_set_items_to_array_loads_all_items(done) {
		const listView = this.testView;

		const indexes = {};
		// >> article-listview-array
		const colors = ['red', 'green', 'blue'];
		listView.items = colors;
		listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
			if (!args.view) {
				// Create label if it is not already created.
				args.view = new Label();
			}
			(<Label>args.view).text = colors[args.index];

			// >> (hide)
			indexes[args.index] = true;
			if (args.index === colors.length - 1) {
				try {
					if (isAndroid) {
						TKUnit.assert(listView.android instanceof android.widget.ListView, 'android property is android.widget.ListView');
					} else if (__APPLE__) {
						TKUnit.assert(listView.ios instanceof UITableView, 'ios property is UITableView');
					}

					TKUnit.assert(indexes[0], 'itemLoading not called for index 0');
					TKUnit.assert(indexes[1], 'itemLoading not called for index 1');
					TKUnit.assert(indexes[2], 'itemLoading not called for index 2');
					done(null);
				} catch (e) {
					done(e);
				}
			}
			// << (hide)
		});
		// << article-listview-array
	}

	public test_layout_is_done_on_items_when_requested() {
		const listView = this.testView;

		const colors = ['red', 'green', 'blue'];
		const templateViews = Array<MyButton>();
		listView.items = colors;
		listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
			if (!args.view) {
				const res = new MyStackLayout();
				const btn = new MyButton();
				btn.text = 'item at ' + args.index;
				res.addChild(btn);
				templateViews[args.index] = btn;
				args.view = res;
			}
		});

		TKUnit.waitUntilReady(() => templateViews.length === 3);
		TKUnit.waitUntilReady(() => templateViews.every((btn) => btn.isLayoutValid));

		// All buttons measured once
		TKUnit.assertEqual(templateViews[0].measureCount, 1, 'templateViews[0].measureCount');
		TKUnit.assertEqual(templateViews[0].arrangeCount, 1, 'templateViews[0].arrangeCount');

		TKUnit.assertEqual(templateViews[1].measureCount, 1, 'templateViews[1].measureCount');
		TKUnit.assertEqual(templateViews[1].arrangeCount, 1, 'templateViews[1].arrangeCount');

		TKUnit.assertEqual(templateViews[2].measureCount, 1, 'templateViews[2].measureCount');
		TKUnit.assertEqual(templateViews[2].arrangeCount, 1, 'templateViews[2].arrangeCount');

		// Request measure of second item
		templateViews[1].requestLayout();
		TKUnit.waitUntilReady(() => templateViews.every((btn) => btn.isLayoutValid));

		// Second item measured once more
		TKUnit.assertEqual(templateViews[0].measureCount, 1, 'templateViews[0].measureCount');
		TKUnit.assertEqual(templateViews[0].arrangeCount, 1, 'templateViews[0].arrangeCount');

		TKUnit.assertEqual(templateViews[1].measureCount, 2, 'templateViews[1].measureCount');
		TKUnit.assertEqual(templateViews[1].arrangeCount, 2, 'templateViews[1].arrangeCount');

		TKUnit.assertEqual(templateViews[2].measureCount, 1, 'templateViews[2].measureCount');
		TKUnit.assertEqual(templateViews[2].arrangeCount, 1, 'templateViews[2].arrangeCount');
	}

	public test_set_native_item_exposed() {
		const listView = this.testView;

		const indexes = [];
		const colors = ['red', 'green', 'blue'];
		listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
			indexes[args.index] = __APPLE__ ? args.ios : args.android;
		});
		listView.items = colors;
		TKUnit.waitUntilReady(() => indexes.length === 3);

		for (const item in indexes) {
			if (__APPLE__) {
				TKUnit.assertTrue(indexes[item] instanceof UITableViewCell, 'itemLoading not called for index ' + item);
			} else if (isAndroid) {
				TKUnit.assertTrue(indexes[item] instanceof android.view.ViewGroup, 'itemLoading not called for index ' + item);
			}
		}
	}

	public test_cell_selection_ios() {
		if (__APPLE__) {
			const listView = this.testView;

			const indexes = [];
			const colors = ['red', 'green', 'blue'];
			listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
				indexes[args.index] = __APPLE__ ? args.ios : args.android;
			});
			listView.items = colors;
			TKUnit.waitUntilReady(() => indexes.length === 3);

			const index = 1;
			this.performNativeItemTap(listView, index);
			const uiTableView = <UITableView>listView.ios;
			const cellIndexPath = NSIndexPath.indexPathForItemInSection(index, 0);
			const cell = uiTableView.cellForRowAtIndexPath(cellIndexPath);
			uiTableView.selectRowAtIndexPathAnimatedScrollPosition(cellIndexPath, false, 0);

			TKUnit.assertTrue(cell.selected, 'cell is selected');
		}
	}

	// UIKit can take a cell out of the table and display it again without asking for it in
	// tableView:cellForRowAtIndexPath: (constantly while an accessibility client disables cell reuse).
	public test_cell_displayed_again_after_teardown_gets_new_content_ios() {
		if (__APPLE__) {
			const listView = this.testView;
			listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);
			listView.items = FEW_ITEMS;
			this.waitUntilListViewReady();

			const tableView = <UITableView>listView.ios;
			const indexPath = NSIndexPath.indexPathForRowInSection(1, 0);
			const cell = <any>tableView.cellForRowAtIndexPath(indexPath);
			const tableContent = cell.superview;
			const tornDownView = cell.view;
			TKUnit.assertNotNull(tornDownView, 'cell has an item view');

			cell.removeFromSuperview();
			TKUnit.assertEqual(cell.contentView.subviews.count, 0, 'the torn-down item view is detached from the cell');
			TKUnit.assertNull(cell.view, 'the cell no longer refers to the torn-down item view');

			tableView.delegate.tableViewWillDisplayCellForRowAtIndexPath(tableView, cell, indexPath);
			TKUnit.assertNull(cell.view, 'a cell outside the table is not prepared');

			tableContent.addSubview(cell);
			TKUnit.assertEqual(cell.contentView.subviews.count, 1, 'the cell has exactly one item view again');
			TKUnit.assertNotEqual(cell.view, tornDownView, 'the torn-down item view is not re-attached');
			TKUnit.assertEqual(cell.view.parent, listView, 'the new item view is a child of the ListView');
			TKUnit.assertEqual((<Label>cell.view).text, 'item 1', 'the new item view shows the row');
		}
	}

	public test_set_items_to_array_creates_native_views() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);
		listView.items = FEW_ITEMS;
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), FEW_ITEMS.length, 'Native views count.');
	}

	public test_refresh_after_adding_items_to_array_loads_new_items() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		const colors = ['red', 'green', 'blue'];
		listView.items = colors;
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), colors.length, 'Native views count.');

		// >> article-change-refresh-listview
		colors.push('yellow');
		// Manually trigger the update so that the new color is shown.
		listView.refresh();
		// << article-change-refresh-listview
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), colors.length, 'Native views count.');
	}

	public test_refresh_reloads_all_items() {
		const listView = this.testView;
		const indexes = {};
		let completed = false;
		listView.items = FEW_ITEMS;
		listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
			if (!args.view) {
				args.view = new Label();
			}
			(<Label>args.view).text = 'item ' + args.index;

			indexes[args.index] = indexes[args.index] ? indexes[args.index] + 1 : 1;
			completed = args.index === listView.items.length - 1;
		});

		let expected = 1;
		TKUnit.waitUntilReady(() => completed);
		TKUnit.assertEqual(indexes[0], expected, 'itemLoading called more than once');
		TKUnit.assertEqual(indexes[1], expected, 'itemLoading called more than once');
		TKUnit.assertEqual(indexes[2], expected, 'itemLoading called more than once');

		completed = false;
		listView.refresh();

		// again calling refresh will generate itemLoading twice per item.
		expected += expected;
		TKUnit.waitUntilReady(() => completed);
		TKUnit.assertEqual(indexes[0], expected, 'itemLoading not called for index 0');
		TKUnit.assertEqual(indexes[1], expected, 'itemLoading not called for index 1');
		TKUnit.assertEqual(indexes[2], expected, 'itemLoading not called for index 2');
	}

	public test_set_itmes_to_null_clears_native_items() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		listView.items = FEW_ITEMS;
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), FEW_ITEMS.length, 'Native views count.');

		listView.items = null;
		TKUnit.waitUntilReady(() => this.getNativeViewCount(listView) === 0);
		TKUnit.assertEqual(this.getNativeViewCount(listView), 0, 'Native views count.');
	}

	public test_set_itmes_to_undefiend_clears_native_items() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		listView.items = FEW_ITEMS;
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), FEW_ITEMS.length, 'Native views count.');

		listView.items = undefined;
		TKUnit.waitUntilReady(() => this.getNativeViewCount(listView) === 0);
		TKUnit.assertEqual(this.getNativeViewCount(listView), 0, 'Native views count.');
	}

	public test_set_itmes_to_different_source_loads_new_items() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		listView.items = [1, 2, 3];
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 3, 'Native views count.');

		listView.items = ['a', 'b', 'c', 'd'];
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 4, 'Native views count.');
	}

	public test_set_items_to_observable_array_loads_all_items() {
		const listView = this.testView;

		const indexes = {};
		// >> article-listview-observablearray
		const colors = new ObservableArray(['red', 'green', 'blue']);
		listView.items = colors;
		listView.on(ListView.itemLoadingEvent, function (args: ItemEventData) {
			if (!args.view) {
				// Create label if it is not already created.
				args.view = new Label();
			}
			(<Label>args.view).text = colors.getItem(args.index);

			indexes[args.index] = true;
		});
		// << article-listview-observablearray

		this.waitUntilListViewReady();
		TKUnit.assert(indexes[0], 'itemLoading not called for index 0');
		TKUnit.assert(indexes[1], 'itemLoading not called for index 1');
		TKUnit.assert(indexes[2], 'itemLoading not called for index 2');
	}

	public test_add_to_observable_array_refreshes_the_listview() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		const colors = new ObservableArray(['red', 'green', 'blue']);
		listView.items = colors;

		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 3, 'getNativeViewCount');

		// >> article-push-in-observablearray
		colors.push('yellow');
		// The ListView will be updated automatically.
		// << article-push-in-observablearray
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 4, 'getNativeViewCount');
	}

	public test_remove_from_observable_array_refreshes_the_listview() {
		const listView = this.testView;
		const data = new ObservableArray([1, 2, 3]);

		listView.items = data;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 3, 'getNativeViewCount');

		data.pop();
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 2, 'getNativeViewCount');
	}

	public test_splice_observable_array_refreshes_the_listview() {
		const listView = this.testView;
		const data = new ObservableArray(['a', 'b', 'c']);

		listView.items = data;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 3, 'getNativeViewCount');

		// Remove the first 2 elements and add
		data.splice(0, 2, 'd', 'e', 'f');
		this.waitUntilListViewReady();
		TKUnit.assertEqual(this.getNativeViewCount(listView), 4, 'getNativeViewCount');
	}

	public test_nativeTap_is_raised() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);
		listView.items = FEW_ITEMS;

		let nativeTapRaised = false;
		let itemIndex = -1;
		/* tslint:disable:no-unused-variable */
		// >> article-itemtap-event
		listView.on(ListView.itemTapEvent, function (args: ItemEventData) {
			const tappedItemIndex = args.index;
			const tappedItemView = args.view;
			// Do someting
			// >> (hide)
			nativeTapRaised = true;
			itemIndex = args.index;
			// << (hide)
		});
		// << article-itemtap-event
		/* tslint:enable:no-unused-variable */
		this.waitUntilListViewReady();
		this.performNativeItemTap(listView, 1);

		TKUnit.assert(nativeTapRaised, 'itemTap not raised.');
		TKUnit.assertEqual(itemIndex, 1, 'tappedItemIndex');
	}

	public test_loadMoreItems_raised_when_showing_few_items() {
		this.setUp();
		const listView = this.testView;

		let loadMoreItemsCount = 0;
		listView.items = FEW_ITEMS;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);
		// >> article-loadmoreitems-event
		listView.on(ListView.loadMoreItemsEvent, function (data: EventData) {
			// Do something.
			// >> (hide)
			loadMoreItemsCount++;
			// << (hide)
		});
		// ```
		// << article-loadmoreitems-event
		this.waitUntilListViewReady();
		TKUnit.assertEqual(loadMoreItemsCount, 1, 'loadMoreItemsCount');
	}

	public test_loadMoreItems_not_raised_when_showing_many_items() {
		if (__APPLE__) {
			return;
		}
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		let loadMoreItemsCount = 0;
		listView.items = MANY_ITEMS;
		listView.on(ListView.loadMoreItemsEvent, function (data: EventData) {
			loadMoreItemsCount++;
		});

		// We can't use waitUntilReady because we don't know what to wait for.
		if (isAndroid) {
			this.waitUntilTestElementLayoutIsValid();
		} else {
			TKUnit.wait(0.2);
		}

		TKUnit.assertEqual(loadMoreItemsCount, 0, 'loadMoreItemsCount');
	}

	public test_loadMoreItems_is_raised_when_scroll_to_last_item() {
		const listView = this.testView;
		listView.on(ListView.itemLoadingEvent, this.loadViewWithItemNumber);

		let loadMoreItemsCount = 0;
		listView.items = MANY_ITEMS;
		listView.on(ListView.loadMoreItemsEvent, function (data: EventData) {
			loadMoreItemsCount++;
		});

		listView.scrollToIndex(MANY_ITEMS.length - 1);

		// We can't use waitUntilReady because we don't know what to wait for.
		if (isAndroid) {
			this.waitUntilTestElementLayoutIsValid();
		} else {
			TKUnit.wait(0.2);
		}

		TKUnit.assert(loadMoreItemsCount > 0, 'loadMoreItemsCount');
	}

	public test_usingAppLevelConvertersInListViewItems() {
		const listView = this.testView;

		const dateConverter = {
			toView: function (value, format) {
				let result = format;
				const day = value.getDate();
				result = result.replace('DD', day < 10 ? '0' + day : day);
				const month = value.getMonth() + 1;
				result = result.replace('MM', month < 10 ? '0' + month : month);
				result = result.replace('YYYY', value.getFullYear());

				return result;
			},
		};

		Application.getResources()['dateConverter'] = dateConverter;

		const data = new ObservableArray();
		data.push({ date: new Date(2020, 2, 7) });

		listView.itemTemplate = '<Label id="testLabel" text="{{ date, date | dateConverter(\'DD.MM.YYYY\') }}" />';
		listView.items = data;

		this.waitUntilListViewReady();
		const nativeElementText = this.getTextFromNativeElementAt(listView, 0);

		TKUnit.assertEqual(nativeElementText, '07.03.2020', 'native element text');
	}

	public test_BindingListViewToASimpleArray() {
		const listView = this.testView;

		listView.itemTemplate = '<Label id="testLabel" text="{{ $value }}" />';
		listView.items = [1, 2, 3];

		this.waitUntilListViewReady();
		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);
		const thirdNativeElementText = this.getTextFromNativeElementAt(listView, 2);

		TKUnit.assertEqual(firstNativeElementText, '1', 'first element text');
		TKUnit.assertEqual(secondNativeElementText, '2', 'second element text');
		TKUnit.assertEqual(thirdNativeElementText, '3', 'third element text');
	}

	public test_ItemTemplateFactoryFunction() {
		const listView = this.testView;

		listView.itemTemplate = () => {
			const label = new Label();
			label.id = 'testLabel';
			label.bind({ sourceProperty: '$value', targetProperty: 'text', twoWay: false });

			return label;
		};
		listView.items = [1, 2, 3];

		this.waitUntilListViewReady();

		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);
		const thirdNativeElementText = this.getTextFromNativeElementAt(listView, 2);

		TKUnit.assertEqual(firstNativeElementText, '1', 'first element text');
		TKUnit.assertEqual(secondNativeElementText, '2', 'second element text');
		TKUnit.assertEqual(thirdNativeElementText, '3', 'third element text');
	}

	public test_BindingListViewToASimpleArrayWithExpression() {
		const listView = this.testView;

		listView.itemTemplate = '<Label id="testLabel" text="{{ $value, $value + \' some static text\' }}" />';
		listView.items = [1, 2, 3];

		this.waitUntilListViewReady();

		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);
		const thirdNativeElementText = this.getTextFromNativeElementAt(listView, 2);

		TKUnit.assertEqual(firstNativeElementText, '1 some static text', 'first element text');
		TKUnit.assertEqual(secondNativeElementText, '2 some static text', 'second element text');
		TKUnit.assertEqual(thirdNativeElementText, '3 some static text', 'third element text');
	}

	public test_bindingToParentObject() {
		const listView = this.testView;
		const expectedValue = 'parentTestValue';

		const listViewModel = new Observable();
		listViewModel.set('items', [1, 2, 3]);
		listViewModel.set('parentTestProp', expectedValue);
		listView.bindingContext = listViewModel;
		listView.bind({ sourceProperty: 'items', targetProperty: 'items' });
		listView.itemTemplate = '<Label id="testLabel" text="{{ $parents[ListView].parentTestProp }}" />';

		this.waitUntilListViewReady();

		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);
		const thirdNativeElementText = this.getTextFromNativeElementAt(listView, 2);

		TKUnit.assertEqual(firstNativeElementText, expectedValue, 'first element text');
		TKUnit.assertEqual(secondNativeElementText, expectedValue, 'second element text');
		TKUnit.assertEqual(thirdNativeElementText, expectedValue, 'third element text');
	}

	public test_bindingToParentObjectWithSpacesInIndexer() {
		const listView = this.testView;
		const expectedValue = 'parentTestValue';

		const listViewModel = new Observable();
		listViewModel.set('items', [1, 2, 3]);
		listViewModel.set('parentTestProp', expectedValue);
		listView.bindingContext = listViewModel;
		listView.bind({ sourceProperty: 'items', targetProperty: 'items' });
		listView.itemTemplate = '<Label id="testLabel" text="{{ $parents[ ListView ].parentTestProp }}" />';

		this.waitUntilListViewReady();
		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);
		const thirdNativeElementText = this.getTextFromNativeElementAt(listView, 2);

		TKUnit.assertEqual(firstNativeElementText, expectedValue, 'first element text');
		TKUnit.assertEqual(secondNativeElementText, expectedValue, 'second element text');
		TKUnit.assertEqual(thirdNativeElementText, expectedValue, 'third element text');
	}

	public test_ConverterIsCalledJustOnce_onAddingItemsToListView() {
		const listView = this.testView;
		let converterCalledCounter = 0;

		const testConverter = {
			toView: function (value) {
				converterCalledCounter++;

				return value;
			},
		};

		Application.getResources()['testConverter'] = testConverter;

		const listViewModel = new Observable();
		listViewModel.set('items', [1, 2, 3]);
		listView.bindingContext = listViewModel;

		listView.bind({ sourceProperty: 'items', targetProperty: 'items' });
		listView.itemTemplate = '<Label id="testLabel" text="{{ $value, $value | testConverter() }}" />';

		this.waitUntilListViewReady();

		TKUnit.assertEqual(converterCalledCounter, listViewModel.get('items').length, 'Converter should be called once for every item.');
	}

	public test_RemovingChildViewsBeforeListView() {
		const listView = this.testView;
		let converterCalledCounter = 0;

		const testConverter = {
			toView: function (value) {
				converterCalledCounter++;

				return value;
			},
		};

		Application.getResources()['testConverter'] = testConverter;

		const listViewModel = new Observable();
		listViewModel.set('items', [1, 2, 3]);
		listView.bindingContext = listViewModel;

		listView.bind({ sourceProperty: 'items', targetProperty: 'items' });
		listView.itemTemplate = '<StackLayout><Label id="testLabel" text="{{ $value, $value | testConverter() }}" /></StackLayout>';

		this.waitUntilListViewReady();

		if (isAndroid) {
			// simulates Angular way of removing views
			(<any>listView)._realizedItems.forEach(({ view }, nativeView, map) => {
				//console.log("view: " + view);
				listView._removeView(view);
			});
			this.tearDown();
			// should not crash
			TKUnit.assertTrue(true);
		}
	}

	public test_no_memory_leak_when_items_is_regular_array() {
		const weakRef = new WeakRef<ListView>(this.testView);
		weakRef.get().items = FEW_ITEMS;
		this.waitUntilTestElementIsLoaded();
		TKUnit.assertTrue(weakRef.get().isLoaded, 'ListView should be loaded here');
		this.assertNoMemoryLeak(weakRef);
	}

	public test_no_memory_leak_when_items_is_observable_array() {
		// Keep the reference to the observable array to test the weakEventListener
		const colors = new ObservableArray(['red', 'green', 'blue']);

		const weakRef = new WeakRef<ListView>(this.testView);
		weakRef.get().items = colors;
		this.waitUntilTestElementIsLoaded();
		TKUnit.assertTrue(weakRef.get().isLoaded, 'ListView should be loaded here');
		this.assertNoMemoryLeak(weakRef);
	}

	public test_call_refresh_when_items_is_simple_array_is_respcted_in_the_UI() {
		const source = [{ text: '0' }, { text: '1' }, { text: '2' }];
		const listView = this.testView;
		listView.itemTemplate = "<Label text='{{ text }}' />";
		listView.items = source;
		this.waitUntilListViewReady();

		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 0), '0', 'first text');
		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 1), '1', 'second text');
		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 2), '2', 'third text');

		source[0].text = '4';
		source[1] = { text: '5' };
		listView.refresh();

		TKUnit.waitUntilReady(() => this.getTextFromNativeElementAt(listView, 1) === '5');

		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 0), '4', 'first text after refresh');
		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 1), '5', 'second text after refresh');
		TKUnit.assertEqual(this.getTextFromNativeElementAt(listView, 2), '2', 'third text after refresh');
	}

	public test_LoadedUnloaded() {
		const listView = this.testView;
		const count = 10;

		const items = new ObservableArray<Item>();
		for (let i = 0; i < count; i++) {
			items.push({
				text: 'Item ' + i,
				age: i,
				loadedCount: 0,
				unloadedCount: 0,
				onViewLoaded: function onViewLoaded(args) {
					this.loadedCount++;
				},
				onViewUnloaded: function onViewUnloaded(args) {
					this.unloadedCount++;
				},
			});
		}

		listView.itemTemplate = "<Label text='{{ text }}' loaded='{{ onViewLoaded }}' unloaded='{{ onViewUnloaded }}'/>";
		listView.items = items;
		this.waitUntilListViewReady();

		helper.navigateWithHistory(() => new Page());
		for (let i = 0; i < count; i++) {
			TKUnit.assertEqual(items.getItem(i).loadedCount, 1, 'Loaded Count');
			TKUnit.assertEqual(items.getItem(i).unloadedCount, 1, 'Unloaded Count');
		}

		helper.goBack();

		for (let i = 0; i < count; i++) {
			TKUnit.assertEqual(items.getItem(i).loadedCount, 2, 'Loaded Count');
			TKUnit.assertEqual(items.getItem(i).unloadedCount, 1, 'Unloaded Count');
		}
	}

	public test_view_in_itemLoading_is_not_collected_prematurely() {
		let weakRef: WeakRef<Label>;

		const handler = function (args: ItemEventData) {
			const lbl = new Label();
			lbl.text = args.index.toString();
			weakRef = new WeakRef(lbl);
			args.view = lbl;
			const listView: ListView = <ListView>args.object;
			listView.off('itemLoading', handler);
		};

		this.testView.on('itemLoading', handler);
		this.testView.items = [1];
		this.waitUntilListViewReady();

		if (__APPLE__) {
			//Could cause GC on the next call.
			//    NOTE: Don't replace this with forceGC();
			const array = new ArrayBuffer(4 * 1024 * 1024);
			if (!array) {
				///
			}
		}

		Utils.GC();
		TKUnit.assert(weakRef.get(), weakRef.get() + ' died prematurely!');
	}

	public test_check_if_item_at_index_is_visible() {
		const listView = this.testView;

		listView.itemTemplate = "<Label text='default' minHeight='100' maxHeight='100'/>";
		listView.items = ListViewTest.generateItemsForMultipleTemplatesTests(40);
		TKUnit.wait(0.1);

		const firstNativeElementVisible = this.checkItemVisibleAtIndex(listView, 0);
		const secondNativeElementVisible = this.checkItemVisibleAtIndex(listView, 1);
		const lastNativeElementVisible = this.checkItemVisibleAtIndex(listView, 39);

		TKUnit.assertEqual(firstNativeElementVisible, true, 'first element is visible');
		TKUnit.assertEqual(secondNativeElementVisible, true, 'second element is visible');
		TKUnit.assertEqual(lastNativeElementVisible, false, 'Last element is not visible');
	}

	public test_scrollToIndex_should_not_throw_if_items_not_set() {
		const listView = this.testView;
		listView.scrollToIndex(10000);
	}

	// Sticky header sanity tests
	public test_stickyHeader_iOS_sectioned_headers_basic() {
		if (!__APPLE__) {
			return;
		}

		this.setUp();

		const listView = this.testView;
		listView.sectioned = true;
		listView.stickyHeader = true;
		listView.stickyHeaderTemplate = "<Label id='headerLabel' text='{{ title }}' />";

		const items = [
			{ title: 'Section A', items: [1, 2, 3] },
			{ title: 'Section B', items: [4, 5] },
		];
		listView.items = items;

		// Ensure layout
		this.waitUntilTestElementIsLoaded();
		this.waitUntilTestElementLayoutIsValid();

		const table = <UITableView>listView.ios;
		TKUnit.assertEqual(table.numberOfSections, 2, 'iOS sticky headers should use sections');

		// Default auto height is ~44; ensure > 0
		const rect0 = table.rectForHeaderInSection(0);
		TKUnit.assert(rect0.size.height > 0, 'header height > 0');

		// Template binding sanity: force-create header view via delegate and read label text
		const header0 = (<any>table.delegate).tableViewViewForHeaderInSection(table, 0);
		const headerText0 = this.getTextFromNativeHeaderForSection(listView, header0);
		TKUnit.assertEqual(headerText0, 'Section A', 'iOS header 0 text');

		// Respect explicit stickyHeaderHeight
		listView.stickyHeaderHeight = 60;
		listView.refresh();
		TKUnit.wait(0.05);
		const rect0b = table.rectForHeaderInSection(0);
		// iOS reports in points; allow small variance
		TKUnit.assert(Math.abs(rect0b.size.height - 60) <= 1, 'explicit header height ~60');
	}

	public test_stickyHeader_Android_header_updates_and_padding() {
		if (!isAndroid) {
			return;
		}

		this.setUp();

		const listView = this.testView;
		listView.sectioned = true;
		listView.stickyHeader = true;
		listView.stickyHeaderTemplate = "<Label id='headerLabel' text='{{ title }}' />";
		listView.items = [
			{ title: 'First', items: ['a', 'b', 'c'] },
			{ title: 'Second', items: ['d', 'e'] },
		];

		this.waitUntilTestElementIsLoaded();
		this.waitUntilTestElementLayoutIsValid();
		TKUnit.waitUntilReady(() => !!(<any>listView)._stickyHeaderView);

		// Sticky header view exists and binds
		const sticky = (<any>listView)._stickyHeaderView;
		TKUnit.assert(!!sticky, 'sticky header view exists');
		const text0 = this.getStickyHeaderTextAndroid(listView);
		TKUnit.assertEqual(text0, 'First', 'Android sticky header initial text');

		// ListView should have top padding to avoid content under header
		const topPad = (<android.widget.ListView>listView.android).getPaddingTop();
		TKUnit.assert(topPad > 0, 'ListView has top padding for sticky header');

		// Update header to next section (simulate scroll)
		if ((<any>listView)._updateStickyHeader) {
			(<any>listView)._updateStickyHeader(1);
			TKUnit.wait(0.05);
			const text1 = this.getStickyHeaderTextAndroid(listView);
			TKUnit.assertEqual(text1, 'Second', 'Android sticky header updated text');
		}
	}

	public test_stickyHeaderTemplate_xml_element_form_is_a_template() {
		const listView = <ListView>Builder.parse(`<ListView><ListView.stickyHeaderTemplate><Label text="{{ title }}" /></ListView.stickyHeaderTemplate></ListView>`);

		TKUnit.assert(Utils.isFunction(listView.stickyHeaderTemplate), 'stickyHeaderTemplate element form should produce a template function');
	}

	public test_stickyHeader_function_template_binds_section() {
		this.setUp();

		const listView = this.testView;
		listView.sectioned = true;
		listView.stickyHeader = true;
		listView.stickyHeaderTemplate = () => {
			const lbl = new Label();
			lbl.bind({ sourceProperty: 'title', targetProperty: 'text' });

			return lbl;
		};
		listView.items = [
			{ title: 'First', items: ['a', 'b'] },
			{ title: 'Second', items: ['c'] },
		];

		this.waitUntilTestElementIsLoaded();
		this.waitUntilTestElementLayoutIsValid();

		let text: string;
		if (isAndroid) {
			TKUnit.waitUntilReady(() => !!(<any>listView)._stickyHeaderView);
			text = this.getStickyHeaderTextAndroid(listView);
		} else {
			const table = <UITableView>listView.ios;
			const header = (<any>table.delegate).tableViewViewForHeaderInSection(table, 0);
			text = this.getTextFromNativeHeaderForSection(listView, header);
		}

		TKUnit.assertEqual(text, 'First', 'sticky header built from a function template binds section data');
	}

	public test_stickyHeader_Android_padding_after_garbage_collection() {
		if (!isAndroid) {
			return;
		}

		this.setUp();

		const listView = this.testView;
		listView.sectioned = true;
		listView.stickyHeader = true;
		listView.stickyHeaderTemplate = "<Label id='headerLabel' text='{{ title }}' />";
		listView.items = [
			{ title: 'First', items: ['a', 'b', 'c'] },
			{ title: 'Second', items: ['d', 'e'] },
		];

		this.waitUntilTestElementIsLoaded();
		this.waitUntilTestElementLayoutIsValid();
		TKUnit.waitUntilReady(() => !!(<any>listView)._stickyHeaderView);

		const header = <android.view.View>(<any>listView)._stickyHeaderView.nativeViewProtected;
		const nativeListView = <android.widget.ListView>listView.android;

		// Registers a new layout listener, which has to survive the collections before it runs.
		(<any>listView)._addListViewPadding();
		for (let i = 0; i < 3; i++) {
			Utils.GC();
			java.lang.System.gc();
			java.lang.System.runFinalization();
			TKUnit.wait(0.05);
		}
		header.requestLayout();

		TKUnit.waitUntilReady(() => nativeListView.getPaddingTop() === header.getMeasuredHeight() + 4);
	}

	private checkItemVisibleAtIndex(listView: ListView, index: number): boolean {
		return listView.isItemAtIndexVisible(index);
	}

	private getTextFromNativeHeaderForSection(listView: ListView, headerView: any): string {
		if (__APPLE__ && headerView && headerView.contentView && headerView.contentView.subviews) {
			// subviews can be function or array-like depending on runtime bridge
			try {
				if (Utils.isFunction(headerView.contentView.subviews)) {
					const sv = headerView.contentView.subviews();
					return sv && sv.length ? sv[0].text + '' : '';
				} else {
					return headerView.contentView.subviews[0].text + '';
				}
			} catch (e) {
				return '';
			}
		}

		return '';
	}

	private getStickyHeaderTextAndroid(listView: ListView): string {
		if (isAndroid) {
			const headerView = (<any>listView)._stickyHeaderView as StackLayout;
			if (!headerView) {
				return '';
			}
			if (headerView instanceof Label) {
				return headerView.text + '';
			}
			if (headerView.getChildAt) {
				const child = headerView.getChildAt(0) as StackLayout;
				if (child instanceof Label) {
					return child.text + '';
				}
				if (child?.getChildAt) {
					const gchild = child.getChildAt(0);
					if (gchild instanceof Label) {
						return gchild.text + '';
					}
				}
			}
		}
		return '';
	}

	private assertNoMemoryLeak(weakRef: WeakRef<ListView>) {
		this.tearDown();
		//
		// commented out because with latest engines we use the built-in v8 WeakRef implementation
		// which does not guarantee releases after a GC pass.
		//
		// TKUnit.waitUntilReady(() => {
		// 	if (__APPLE__) {
		// 		/* tslint:disable:no-unused-expression */
		// 		// Could cause GC on the next call.
		// 		// NOTE: Don't replace this with forceGC();
		// 		new ArrayBuffer(4 * 1024 * 1024);
		// 	}
		// 	Utils.GC();
		//
		// 	return !weakRef.get();
		// });

		// TKUnit.assert(!weakRef.get(), weakRef.get() + ' leaked!');
	}

	private loadViewWithItemNumber(args: ItemEventData) {
		if (!args.view) {
			args.view = new Label();
		}
		(<Label>args.view).text = 'item ' + args.index;
	}

	private getTextFromNativeElementAt(listView: ListView, index: number): string {
		if (listView.android) {
			const nativeElement = listView.android.getChildAt(index);
			if (nativeElement instanceof android.view.ViewGroup) {
				return (<android.widget.TextView>(<any>nativeElement).getChildAt(0)).getText() + '';
			}

			return (<android.widget.TextView>nativeElement).getText() + '';
		} else if (listView.ios) {
			if (Utils.isFunction(listView.ios.visibleCells)) {
				return listView.ios.visibleCells()[index].contentView.subviews[0].text + '';
			} else {
				return listView.ios.visibleCells[index].contentView.subviews[0].text + '';
			}
		}
	}

	private getNativeViewCount(listView: ListView): number {
		if (listView.android) {
			return listView.android.getChildCount();
		} else if (listView.ios) {
			if (Utils.isFunction(listView.ios.visibleCells)) {
				return listView.ios.visibleCells().count;
			} else {
				return (<any>listView.ios.visibleCells).count;
			}
		} else {
			throw new Error('Cannot get native view count');
		}
	}

	private performNativeItemTap(listView: ListView, index: number): void {
		if (listView.android) {
			listView.android.performItemClick(listView.android.getChildAt(index), index, listView.android.getAdapter().getItemId(index));
		} else if (listView.ios) {
			// Calling selectRowAtIndexPathAnimatedScrollPosition will not tiger [Will|Did]SelectRowAtIndexPath callbacks.
			listView.ios.delegate.tableViewWillSelectRowAtIndexPath(listView.ios, NSIndexPath.indexPathForItemInSection(index, 0));
		} else {
			throw new Error('Cannot perform native item tap');
		}
	}

	private waitUntilListViewReady(): void {
		TKUnit.waitUntilReady(() => this.getNativeViewCount(this.testView) === this.testView.items.length);
	}

	// Multiple item templates tests
	public test_ItemTemplateSelector_WhenWrongTemplateKeyIsSpecified_TheDefaultTemplateIsUsed() {
		const listView = this.testView;
		listView.height = 200;

		listView.itemTemplate = "<Label text='default' minHeight='100' maxHeight='100'/>";
		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = "age % 2 === 0 ? 'wrong' : 'green'";
		listView.items = ListViewTest.generateItemsForMultipleTemplatesTests(2);
		TKUnit.wait(0.1);

		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);

		TKUnit.assertEqual(firstNativeElementText, 'default', 'first element text');
	}

	public test_ItemTemplateSelector_IsCorrectlyParsedFromString() {
		const listView = this.testView;
		listView.itemTemplateSelector = "age % 2 === 0 ? 'red' : 'green'";
		const items = ListViewTest.generateItemsForMultipleTemplatesTests(2);
		const itemTemplateSelectorFunction = <any>listView.itemTemplateSelector;
		TKUnit.wait(0.1);

		const templateKey0 = itemTemplateSelectorFunction(items[0], 0, items);
		TKUnit.assertEqual(templateKey0, 'red', 'itemTemplateSelector result for first item');

		const templateKey1 = itemTemplateSelectorFunction(items[1], 1, items);
		TKUnit.assertEqual(templateKey1, 'green', 'itemTemplateSelector result for second item');
	}

	public test_ItemTemplateSelector_IsCorrectlyUsedAsAFunction() {
		const listView = this.testView;
		listView.itemTemplateSelector = selectItemTemplate;
		const items = ListViewTest.generateItemsForMultipleTemplatesTests(2);
		const itemTemplateSelectorFunction = <any>listView.itemTemplateSelector;
		TKUnit.wait(0.1);

		const templateKey0 = itemTemplateSelectorFunction(items[0], 0, items);
		TKUnit.assertEqual(templateKey0, 'red', 'itemTemplateSelector result for first item');

		const templateKey1 = itemTemplateSelectorFunction(items[1], 1, items);
		TKUnit.assertEqual(templateKey1, 'green', 'itemTemplateSelector result for second item');
	}

	public test_ItemTemplateSelector_ItemTemplatesAreCorrectlyParsedFromString() {
		const listView = this.testView;
		listView.itemTemplates = this._itemTemplatesString;

		const itemTemplatesArray = <any>listView.itemTemplates;

		TKUnit.assertEqual(itemTemplatesArray.length, 3, 'itemTemplates array length');

		const template0 = <KeyedTemplate>itemTemplatesArray[0];
		TKUnit.assertEqual(template0.key, 'red', 'template0.key');
		TKUnit.assertEqual((<Label>template0.createView()).text, 'red', 'template0 created view text');

		const template1 = <KeyedTemplate>itemTemplatesArray[1];
		TKUnit.assertEqual(template1.key, 'green', 'template1.key');
		TKUnit.assertEqual((<Label>template1.createView()).text, 'green', 'template1 created view text');

		const template2 = <KeyedTemplate>itemTemplatesArray[2];
		TKUnit.assertEqual(template2.key, 'blue', 'template2.key');
		TKUnit.assertEqual((<Label>template2.createView()).text, 'blue', 'template2 created view text');
	}

	public test_ItemTemplateSelector_CorrectTemplateIsUsed() {
		const listView = this.testView;
		listView.height = 200;

		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = "age % 2 === 0 ? 'red' : 'green'";
		listView.items = ListViewTest.generateItemsForMultipleTemplatesTests(4);
		TKUnit.wait(0.1);

		const firstNativeElementText = this.getTextFromNativeElementAt(listView, 0);
		const secondNativeElementText = this.getTextFromNativeElementAt(listView, 1);

		TKUnit.assertEqual(firstNativeElementText, 'red', 'first element text');
		TKUnit.assertEqual(secondNativeElementText, 'green', 'second element text');
	}

	public test_ItemTemplateSelector_DoesNotThrowWhenItemsChangeMidRender() {
		const listView = this.testView;
		listView.height = 200;

		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = "age === 0 ? 'red' : 'green'";
		listView.items = ListViewTest.generateItemsForMultipleTemplatesTests(4);
		listView.items[0].age = 0;
		listView.once('itemLoading', () => {
			if (listView.items && listView.items.length) {
				listView.items[0].age = listView.items[0].age !== 0 ? 0 : 1;
			}
		});
		listView.refresh();
		TKUnit.wait(0.1);
		listView.scrollToIndex(1);
		TKUnit.wait(0.1);
		listView.scrollToIndex(2);
		TKUnit.wait(0.1);
		listView.scrollToIndex(3);
		TKUnit.wait(0.1);
	}

	public test_ItemTemplateSelector_TestVirtualization() {
		const listView = this.testView;
		listView.height = 300;

		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = "age % 2 === 0 ? 'red' : (age % 3 === 0 ? 'blue' : 'green')";
		listView.items = ListViewTest.generateItemsForMultipleTemplatesTests(10);
		TKUnit.wait(0.01);

		// Forward
		listView.items.forEach((item, i, arr) => {
			listView.scrollToIndex(i);
			TKUnit.wait(0.01);
		});

		// Back
		const count = listView.items.length - 1;
		listView.items.forEach((item, i, arr) => {
			listView.scrollToIndex(count - i);
			TKUnit.wait(0.01);
		});

		if (listView.android) {
			//(<any>listView)._dumpRealizedTemplates();
			const realizedItems = <Map<android.view.View, View>>(<any>listView)._realizedItems;
			TKUnit.assertTrue(realizedItems.size <= 6, 'Realized items must be 6 or less');

			const realizedTemplates = <Map<string, Map<android.view.View, View>>>(<any>listView)._realizedTemplates;
			TKUnit.assertEqual(realizedTemplates.size, 3, 'Realized templates');
			TKUnit.assertTrue(realizedTemplates.get('red').size <= 2, 'Red realized items must be 2 or less');
			TKUnit.assertTrue(realizedTemplates.get('green').size <= 2, 'Green realized items must be 2 or less');
			TKUnit.assertTrue(realizedTemplates.get('blue').size <= 2, 'Blue realized items must be 2 or less');
		}
	}

	// Sectioned ListView + multiple item templates tests (fix for #11133)
	public test_SectionedListView_ItemTemplateSelector_CorrectTemplatePerSection() {
		// Verifies that _getItemTemplateInSection resolves the template using the
		// actual row data item (not the section wrapper object).
		const listView = this.testView as ListViewInternal;
		listView.sectioned = true;

		// Section 0 items have age=0 (even → 'red'), section 1 items have age=1 (odd → 'green')
		listView.items = [
			{ title: 'Section A', items: [{ age: 0 }, { age: 2 }] },
			{ title: 'Section B', items: [{ age: 1 }, { age: 3 }] },
		];
		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = (item: any) => (item.age % 2 === 0 ? 'red' : 'green');

		// Section 0, row 0: age=0 → 'red'
		const template00 = listView._getItemTemplateInSection(0, 0);
		TKUnit.assertEqual(template00.key, 'red', 'section 0 row 0 should use red template');

		// Section 0, row 1: age=2 → 'red'
		const template01 = listView._getItemTemplateInSection(0, 1);
		TKUnit.assertEqual(template01.key, 'red', 'section 0 row 1 should use red template');

		// Section 1, row 0: age=1 → 'green'
		const template10 = listView._getItemTemplateInSection(1, 0);
		TKUnit.assertEqual(template10.key, 'green', 'section 1 row 0 should use green template');

		// Section 1, row 1: age=3 → 'green'
		const template11 = listView._getItemTemplateInSection(1, 1);
		TKUnit.assertEqual(template11.key, 'green', 'section 1 row 1 should use green template');
	}

	public test_SectionedListView_ItemTemplateSelector_DifferentTemplatesWithinSameSection() {
		// Verifies mixed templates within a single section are resolved correctly.
		const listView = this.testView as ListViewInternal;
		listView.sectioned = true;

		listView.items = [{ title: 'Mixed', items: [{ age: 0 }, { age: 1 }, { age: 2 }] }];
		listView.itemTemplates = this._itemTemplatesString;
		listView.itemTemplateSelector = (item: any) => (item.age % 2 === 0 ? 'red' : 'green');

		TKUnit.assertEqual(listView._getItemTemplateInSection(0, 0).key, 'red', 'row 0 (age=0) → red');
		TKUnit.assertEqual(listView._getItemTemplateInSection(0, 1).key, 'green', 'row 1 (age=1) → green');
		TKUnit.assertEqual(listView._getItemTemplateInSection(0, 2).key, 'red', 'row 2 (age=2) → red');
	}

	public test_SectionedListView_ItemTemplateSelector_UnknownKeyFallsBackToDefault() {
		// Mirrors test_ItemTemplateSelector_WhenWrongTemplateKeyIsSpecified_TheDefaultTemplateIsUsed
		// but for the sectioned path.
		const listView = this.testView as ListViewInternal;
		listView.sectioned = true;

		listView.items = [{ title: 'Section A', items: [{ age: 0 }] }];
		listView.itemTemplate = "<Label text='default' />";
		listView.itemTemplates = this._itemTemplatesString;
		// Selector always returns a key that does not exist in _itemTemplatesInternal
		listView.itemTemplateSelector = (_item: any) => 'nonexistent';

		const template = listView._getItemTemplateInSection(0, 0);
		// Should fall back to the first (default) template
		TKUnit.assertEqual(template.key, 'default', 'unknown template key should fall back to default');
	}

	private _itemTemplatesString = `
        <template key="red">
            <Label text='red' style.backgroundColor='red' minHeight='100' maxHeight='100'/>
        </template>
        <template key='green'>
            <Label text='green' style.backgroundColor='green' minHeight='100' maxHeight='100'/>
        </template>
        <template key='blue'>
            <Label text='blue' style.backgroundColor='blue' minHeight='100' maxHeight='100'/>
        </template>
        `;

	private static generateItemsForMultipleTemplatesTests(count: number): Array<Item> {
		const items = new Array<Item>();
		for (let i = 0; i < count; i++) {
			items.push({
				text: 'Item ' + i,
				age: i,
				loadedCount: 0,
				unloadedCount: 0,
				onViewLoaded: function onViewLoaded(args) {
					this.loadedCount++;
				},
				onViewUnloaded: function onViewUnloaded(args) {
					this.unloadedCount++;
				},
			});
		}

		return items;
	}
}

interface Item {
	text: string;
	age: number;
	loadedCount: number;
	unloadedCount: number;
	onViewLoaded: (args) => void;
	onViewUnloaded: (args) => void;
}

export function createTestCase(): ListViewTest {
	return new ListViewTest();
}

// >> article-item-template-selector-function
export function selectItemTemplate(item: Item, index: number, items: Array<Item>) {
	return item.age % 2 === 0 ? 'red' : 'green';
}
// << article-item-template-selector-function

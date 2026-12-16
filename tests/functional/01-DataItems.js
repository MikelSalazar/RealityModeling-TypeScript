import { Test, TestEnvironment, TestGroup } from '../index.js';

import { Item } from '../../builds/modules/data/Item.js';
import { Collection } from '../../builds/modules/data/Collection.js';


export let testEnvironment = new TestEnvironment()

let itemTests = new TestGroup('ITEM TESTS', testEnvironment)



new Test ('Basic Item', itemTests, () => {
	let item = new Item(); return item;
});

new Test ('Item with boolean data (false)', itemTests, () => {
	let item = new Item(false); return item;
});

new Test ('Item with boolean data (true)', itemTests, () => {
	let item = new Item(true); return item;
});

new Test ('Item with integer data (0)', itemTests, () => {
	let item = new Item(0); return item;
});

new Test ('Item with integer data (1)', itemTests, () => {
	let item = new Item(1);	return item;
});

new Test ('Item with integer data (-2)', itemTests, () => {
	let item = new Item(-2); return item;
});

new Test ('Item with null data (null)', itemTests, () => {
	let item = new Item(null); return item;
});

new Test ('Item with NaN data (NaN)', itemTests, () => {
	let item = new Item(NaN); return item;
});

new Test ('Item with Infinity data (Infinity)', itemTests, () => {
	let item = new Item(Infinity); return item;
});



let collectionTests = new TestGroup('COLLECTION TESTS', testEnvironment)

new Test ('Basic Collection', collectionTests, () => {
	let collection = new Collection(); return collection;
});

new Test ('Collection with an Item ("A")', collectionTests, () => {
	let collection = new Collection([new Item('A')]); return collection;
});

new Test ('Collection with several Items ("A", "B", "C")', collectionTests, () => {
	let collection = new Collection([
		new Item('A'), new Item('B'), new Item('C')]); 
	return collection;
});

new Test ('Collection with a string value ("A")', collectionTests, () => {
	let collection = new Collection('A'); 
	return collection;
});

new Test ('Collection with an Array (["A", "B", "C"])', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection;
});

new Test ('Collection with an Object ({"A":1, "B":2, "C":3})', collectionTests, () => {
	let collection = new Collection({"A":1, "B":2, "C":3}); 
	return collection;
});

new Test ('Adding an item to basic Collection ("A")', collectionTests, () => {
	let collection = new Collection();
	collection.add(new Item('A'));
	return collection;
});

new Test ('Adding two items to basic Collection ("A", "B" and "C")', collectionTests, () => {
	let collection = new Collection();
	collection.add(new Item('A'));
	collection.add(new Item('B'));
	collection.add(new Item('C'));
	return collection;
});

new Test ('Get the number of items of a Collection', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.count;
});

new Test ('Get an item of a Collection with index (0)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.get(0);
});

new Test ('Get item with an index of a Collection (1)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.get(1);
});

new Test ('Get item with a (cyclical) index of a Collection (3)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.get(3);
});

new Test ('Get item with a (cyclical) index of a Collection (-1)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.get(-1);
});

new Test ('Get item of a Collection with an invalid Key ("1nv4l1d")', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.get("1nv4l1d");
}, 'ERROR');

new Test ('Get the first item', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.first;
});

new Test ('Get the last item', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	return collection.last;
});

new Test ('Remove an item of a Collection with an key ("Item0")', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	console.log('  Removed: ' + collection.remove("Item0"));
	return collection;
});

new Test ('Remove an item of a Collection with an invalid key ("1nv4l1d")', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	console.log('  Removed: ' + collection.remove("1nv4l1d"));
	return collection;
}, 'ERROR');

new Test ('Remove an item of a Collection with an index(1)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	console.log('  Removed: ' + collection.remove(0));
	return collection;
});

new Test ('Remove an item of a Collection with an index(3)', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	console.log('  Removed: ' + collection.remove(3));
	return collection;
});

new Test ('Clean the Collection', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	collection.clear();
	return collection;
});


new Test ('Iterate through a Collection', collectionTests, () => {
	let collection = new Collection(['A', 'B', 'C']); 
	for (let item of collection) console.log('Item: ' + item);
	return collection;
});
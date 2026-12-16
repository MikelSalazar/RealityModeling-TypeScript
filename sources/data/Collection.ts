import { Item } from "./Item.js";
import { Type } from "./Type.js";


/** Defines an advanced data Collection. */
export class Collection <ItemType extends Item> extends Item {

	// --------------------------------------------------------------- METADATA
	
	/** The metadata of the Collection class. */
	static meta: Type = new Type('Collection', Collection);


	// ------------------------------------------------------- PROTECTED FIELDS

	/** The keys of the Collection. */
	protected _keys: string[];

	/** The items of the Collection. */
	protected _items: ItemType[];

	/** The Type of the items of the Collection. */
	protected _itemType: Type;

	/** The number of items of the Collection. */
	protected _count: number;


	// ------------------------------------------------------ PUBLIC PROPERTIES

	/** The keys of the Collection. */
	get keys(): string[] { return [...this._keys]; }

	/** The items of the Collection. */
	get items(): ItemType[] { return [...this._items]; }

	/** The Type of the items of the Collection. */
	get itemType(): Type { return this._itemType; }
	
	/** The number of items of the Collection. */
	get count(): number { return this._count; }

	/** The first item of the Collection. */
	get first(): ItemType { 
		if (this._count == 0) throw Error('The Collection is empty');
		return this._items[0]; 
	}

	/** The last item of the Collection. */
	get last(): ItemType { 
		if (this._count == 0) throw Error('The Collection is empty');
		return this._items[this._count-1];
	}


	// ------------------------------------------------------------ CONSTRUCTOR

	/** Initializes a new Collection instance. 
	 * @param [data] The data of the Collection. */
	constructor(data?: any, itemType: Type = Item.type) {

		// Call the parent class constructor
		super(undefined, itemType);

		// Initialize the fields
		this._keys = []; this._items = []; this._count = 0;

		// The type of items in the collection
		this._itemType  = itemType;

		// If there is data, unmarshall it
		if (data != undefined) this.set(data);
	}


	// ---------------------------------------------------------- PUBLIC FIELDS

	/** Adds a new Item to the Collection. 
	 * @param item The Item to add (or the data to create the item).
	 * @param [key] The key of the Item. */
	add(item: any, key?: string) {

		// Make sure there is an item to add
		if (item == undefined) throw ('Undefined item');

		// If there is no key, create it
		if (key == undefined) {
			let index = this.items.length, name = this._itemType.name; 
			do { key = name + index++; } while (this._keys.includes(key));
		}

		// If the provided item data
		if (!item.type) item = new this._itemType.implementation(item);

		// Add the key, item and increase the counter
		this._keys.push(key); this._items.push(item); this._count++;
	}


	/** Gets an Item in the Collection by its key (or index).
	 * @param key The key (or index) of the Item.
	 * @returns The requested Item. */
	item(key: string | number): ItemType {
		
		// Check if there is any item in the collection
		if (this._count == 0) throw Error('The Collection is empty');

		// Get the index of the item
		let index: number, count = this._count;
		switch (typeof key) {
			case 'number': 
				index = key;
				if (index >= count) index %= count;
				else if (index < 0) index = -(-index % count) + count;
			break;
			case 'string':
				index = this._keys.indexOf(key);
				if (index < 0) throw Error('Invalid item key: "' + key + '"');
			break;
			default: throw Error('Invalid item key type');
		}
		
		// Return the item with the obtained index
		return this._items[index];
	}


	/** Obtains the data of the Collection (marshaling).
	 * @param options The marshaling options.
	 * @returns The data of the Collection. */
	get(options: any = {}): any {

		// Allow the access to particular elements ny index or key
		switch (typeof options) {
			case 'number': case 'string': return this.item(options).get();
			case 'object': 
				if (options.level == undefined) options.level = 0;
				else options.level++

				// Return undefined if there are no items
				if (options.optimize && this._count == 0) return undefined;

				// Create an object to store the data
				let data: any = {};
		
				// Copy the item data
				for (let index = 0; index < this._count; index++)
					data[this._keys[index]] = this._items[index].get(options);
		
				// Return the obtained data
				return data;
			default: throw Error('Invalid "get" options');
		}
	}


	/** Sets the data of the Collection (unmarshaling).
	 * @param data The data of the Collection.
	 * @param options The unmarshaling options (or ar index or key). */
	set(data: any, options: any = {}) {
		switch (typeof options) {
			case 'number': case 'string': this.item(options).set(data); break;
			case 'object':
				// Assign the data properly
				let index = 0;
				switch (typeof data) {
					case 'boolean': case 'number': case 'string':
						if (this.count == 0) this.add(data)
						else for (index = 0; index < this.count; index++) 
							this._items[index].set(data);
						break;
					case 'object':
						if (Array.isArray(data))  {
							for (let value of data) {
								if (index < this._count)
									this._items[index].set(value);
								else this.add(value);
								index++;
							}
						} else {
							for (let key in data) {
								index = this._keys.indexOf(key);
								if (index >= 0) 
									this._items[index].set(data[key]);
								else this.add(data[key], key);
							}
						}
						break;
					default: throw Error('Invalid data');
				}
				break;
			default: throw Error('Invalid "set" options');
		}
	}


	/** Removes an Item in the Collection by its key (or index).
	 * @param key The key (or index) of the Item.
	 * @returns The removed Item. */
	remove(key: string | number): ItemType {

		// Check if there is any item in the collection
		if (this._count == 0) throw Error('The Collection is empty');

		// Get the index of the item
		let index: number;
		switch (typeof key) {
			case 'number': 
				index = key; let count = this._count;
				if (index >= count) index %= count;
				else if (index < 0) index = -(-index % count) + count;
			break;
			case 'string':
				index = this._keys.indexOf(key);
				if (index < 0) throw Error('Invalid item key: "' + key + '"');
			break;
			default: throw Error('Invalid item key type');
		}
		
		// Delete and return the item with the obtained index
		this._count--; this._keys.splice(index,1);
		return this._items.splice(index,1)[0];
	}


	/** Removes all the items of the Collection. */
	clear() { this._keys = []; this._items = []; this._count = 0; }


	/** Iterates through the Collection. */
	*[Symbol.iterator]() { for (const item of this._items) { yield item; } }
}

import { Type } from "./Type.js";


/** Defines a basic data Type. */
export class Item {

	// --------------------------------------------------------------- METADATA

	/** The metadata of the Item class. */
	static type: Type = new Type('Item', Item);


	// ------------------------------------------------------- PROTECTED FIELDS

	/** The type of the data Item. */
	protected _type: Type;

	/** The data of the data Item. */
	protected _data: any;
	

	// ------------------------------------------------------ PUBLIC PROPERTIES

	/** The type of the data Item. */
	get type(): any { return this._type; }

	/** The data of the data Item. */
	get data(): any { return this.get(); }
	set data(data: any) { this.set(data); }

	
	// ------------------------------------------------------------ CONSTRUCTOR

	/** Initializes a new Item instance.
	 * @param [data] The data of the data Item. 
	 * @param [type] The type of the data Item. */
	constructor(data?: any, type: Type = Item.type) {

		// If there is data, unmarshall it
		if (data !== undefined) this.set(data);

		// Save the type of item
		this._type = type;
	}


	// ---------------------------------------------------------- PUBLIC FIELDS

	/** Obtains the data of the data Item (marshaling).
	 * @param options The marshaling options.
	 * @returns The data of the Item. */
	get(options: any = {}): any { return this._data; }


	/** Sets the data of the data Item (unmarshaling).
	 * @param data The data of the Item.
	 * @param options The unmarshaling options. */
	set(data: any, options: any = {}) { this._data = data; }


	/** Converts the instance into its string representation.
	 * @returns The string representation of the instance. */
	toString() {
		let data = this.get(), string = JSON.stringify(data, undefined, ' ');
		if (string == undefined || string.length == 0) string == '(undefined)';
		else if (string.length < 80) string = string.replaceAll(/\n */g, ' ');
		return string;
	}
}
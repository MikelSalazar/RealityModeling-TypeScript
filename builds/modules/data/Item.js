import { Type } from "./Type.js";
/** Defines a basic data Type. */
export class Item {
    // --------------------------------------------------------------- METADATA
    /** The metadata of the Item class. */
    static type = new Type('Item', Item);
    // ------------------------------------------------------- PROTECTED FIELDS
    /** The type of the data Item. */
    _type;
    /** The data of the data Item. */
    _data;
    // ------------------------------------------------------ PUBLIC PROPERTIES
    /** The type of the data Item. */
    get type() { return this._type; }
    /** The data of the data Item. */
    get data() { return this.get(); }
    set data(data) { this.set(data); }
    // ------------------------------------------------------------ CONSTRUCTOR
    /** Initializes a new Item instance.
     * @param [data] The data of the data Item.
     * @param [type] The type of the data Item. */
    constructor(data, type = Item.type) {
        // If there is data, unmarshall it
        if (data !== undefined)
            this.set(data);
        // Save the type of item
        this._type = type;
    }
    // ---------------------------------------------------------- PUBLIC FIELDS
    /** Obtains the data of the data Item (marshaling).
     * @param options The marshaling options.
     * @returns The data of the Item. */
    get(options = {}) { return this._data; }
    /** Sets the data of the data Item (unmarshaling).
     * @param data The data of the Item.
     * @param options The unmarshaling options. */
    set(data, options = {}) { this._data = data; }
    /** Converts the instance into its string representation.
     * @returns The string representation of the instance. */
    toString() {
        let data = this.get(), string = JSON.stringify(data, undefined, ' ');
        if (string == undefined || string.length == 0)
            string == '(undefined)';
        else if (string.length < 80)
            string = string.replaceAll(/\n */g, ' ');
        return string;
    }
}
//# sourceMappingURL=Item.js.map
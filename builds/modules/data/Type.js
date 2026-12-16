/** Defines the metadata of a data Item (extending the basic JS prototype). */
export class Type {
    // ------------------------------------------------------- PROTECTED FIELDS
    /** The name of the Type. */
    _name;
    /** The implementation of the Type. */
    _implementation;
    // ------------------------------------------------------ PUBLIC PROPERTIES
    /** The name of the Type. */
    get name() { return this._name; }
    /** The implementation of the Type. */
    get implementation() { return this._implementation; }
    // ------------------------------------------------------------ CONSTRUCTOR
    /** Initializes a new Type instance.
     * @param name The name of the Type.
     * @param name The implementation of the Type. */
    constructor(name, implementation) {
        this._name = name;
        this._implementation = implementation;
    }
}
//# sourceMappingURL=Type.js.map
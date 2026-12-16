/** Defines the metadata of a data Item (extending the basic JS prototype). */
export class Type {

	// ------------------------------------------------------- PROTECTED FIELDS

	/** The name of the Type. */
	protected _name: string;

	/** The implementation of the Type. */
	protected _implementation: any;


	// ------------------------------------------------------ PUBLIC PROPERTIES

	/** The name of the Type. */
	get name(): string { return this._name; }
	
	/** The implementation of the Type. */
	get implementation(): any { return this._implementation; }
	

	// ------------------------------------------------------------ CONSTRUCTOR

	/** Initializes a new Type instance. 
	 * @param name The name of the Type.
	 * @param name The implementation of the Type. */
	constructor(name: string, implementation?: any) {
		this._name = name; this._implementation = implementation;
	}
}
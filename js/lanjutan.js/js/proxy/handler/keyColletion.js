// const privates = new WeakMap();

// export default function Public() {
//   const me = {
//     // Private data goes here
//   };
//   privates.set(this, me);
// }

// Public.prototype.method = function () {
//   const me = privates.get(this);
//   // Do stuff with private data in `me`
//   // …
// };
// Note: This use case can now be implemented with classes and private fields.


// Set objects are collections of unique values. You can iterate its elements in insertion order. 
// A value in a Set may only occur once; it is unique in the Set's collection.
// const mySet = new Set();
// mySet.add(1);
// mySet.add("some text");
// mySet.add("foo");

// mySet.has(1); // true
// mySet.delete("foo");
// mySet.size; // 2

// for (const item of mySet) {
//   console.log(item);
// }
// // 1
// // "some text"

// // object
// // Animal properties and method encapsulation
// const animalProto = {
//   type: "Invertebrates", // Default value of properties
//   displayType() {
//     // Method which will display the type of animal
//     console.log(this.type);
//   },
// };

// // Create a new animal type called `animal`
// const animal = Object.create(animalProto);
// animal.displayType(); // Logs: Invertebrates

// // Create a new animal type called fish
// const fish = Object.create(animalProto);
// fish.type = "Fishes";
// fish.displayType(); // Logs: Fishes


// const myObj = {};
// const str = "myString";
// const rand = Math.random();
// const anotherObj = {};

// // Create additional properties on myObj
// myObj.type = "Dot syntax for a key named type";
// myObj["date created"] = "This key has a space";
// myObj[str] = "This key is in variable str";
// myObj[rand] = "A random number is the key here";
// myObj[anotherObj] = "This key is object anotherObj";
// myObj[""] = "This key is an empty string";

// console.log(myObj);
// // {
// //   type: 'Dot syntax for a key named type',
// //   'date created': 'This key has a space',
// //   myString: 'This key is in variable str',
// //   '0.6398914448618778': 'A random number is the key here',
// //   '[object Object]': 'This key is object anotherObj',
// //   '': 'This key is an empty string'
// // }
// console.log(myObj.myString); // 'This key is in variable str'

// The user assumption that values means the RGB value suddenly collapses, 
// and it may cause their logic to break. So, if you are an implementor of a class, 
// you would want to hide the internal data structure of your instance from your user, 
// both to keep the API clean and to prevent the user's code from breaking when you do some "harmless refactors". 
// In classes, this is done through private fields.
// A private field is an identifier prefixed with # (the hash symbol).
//  The hash is an integral part of the field's name, which means a private field can never have name clash with a public field or method.
//   In order to refer to a private field anywhere in the class, 
//   you must declare it in the class body (you can't create a private element on the fly). 
//   Apart from this, a private field is pretty much equivalent to a normal property.

// class Color {
//     #values;
//     constructor(r,g,b){
//         this.#values = [r,g,b];
//     }

//     getRed(){
//         return this.#values[0];
//     }

//     setRed(value){
//         return this.#values = value;
//     }
// }

// const red = new Color(255,0,0);
// console.log(red.getRed())

// other 
// class Color{
//     #values;
//     constructor(r,g,b){
//         this.#values = [r,g,b];
//     }

//     redDifference(anotherColor){
//     // #values doesn't necessarily need to be accessed from this:
//     // you can access private fields of other instances belonging
//     // to the same class.
//         return this.#values[0] - anotherColor.#values[0];
//     }
// }

// const red = new Color(255,0,0);
// const crisoms = new Color(220,20,60);
// red.redDifference(crisoms);

// However, if anotherColor is not a Color instance, #values won't exist. 
// (Even if another class has an identically named #values private field, 
// it's not referring to the same thing and cannot be accessed here.) 
// Accessing a nonexistent private element throws an error instead of returning undefined like normal properties do.
//  If you don't know if a private field exists on an object and you wish to access it without using try/catch to handle the error, 
// you can use the in operator.

// class Color{
//     #values;
//     constructor(r,g,b){
//         this.#values = [r,g,b];
//     }
//     redDifference(anotherColor){
//         if(!(#values in anotherColor)){
//             throw new TypeError("Color instance expected");
//         }
//         return this.#values[0] - anotherColor.#values[0];
//     }
// }
// // Note: Keep in mind that the # is a special identifier syntax,
// //  and you can't use the field name as if it's a string. 
// //  "#values" in anotherColor would look for a property name literally called "#values", instead of a private field.

// class Color{
//     static isValid(r,g,b){
//         return r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255;
//     }
// }

// console.log(Color.isValid(255,0,0));
// console.log(Color.isValid(1000,0,0));

// here are a few things that have immediately come to attention.
//  First is that in the constructor, we are calling super(r, g, b). 
//  It is a language requirement to call super() before accessing this. 
//  The super() call calls the parent class's constructor to initialize this — here it's roughly equivalent to this = new Color(r, g, b). 
//  You can have code before super(), but you cannot access this before super() — the language prevents you from accessing the uninitialized this.

// After the parent class is done with modifying this, the derived class can do its own logic.
//  Here we added a private field called #alpha, and also provided a pair of getter/setters to interact with them.

// A derived class inherits all methods from its parent. For example, 
// consider the get red() accessor we added to the Color in the Accessor fields section—even though we haven't declared one in ColorWithAlpha,
//  we can still access red because this behavior is specified by the parent class:

// class Color {
//   #values;
//   // …
//   toString() {
//     return this.#values.join(", ");
//   }
// }

// console.log(new Color(255, 0, 0).toString()); // '255, 0, 0'

// Within derived classes, you can access the parent class's methods by using super. 
// This allows you to build enhancement methods and avoid code duplication.

// class ColorWithAlpha extends Color{
//     #alpha;
//     toString(){
//         return `${super.toString()}, ${this.#alpha}`
//     }
// }

// console.log(new ColorWithAlpha(255,0,0).toString());

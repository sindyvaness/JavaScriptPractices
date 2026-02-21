// Maps
// ES6, 2015
// A JavaScript Map is an object that can store collections of key-value pairs, similar to a dictionary in other programming languages.

/**
 * Map keys can be any type (strings, numbers, objects, etc).
 * Map keys can be any type (strings, numbers, objects, etc).
 * The number of items in a Map is easily retrieved using the size property.
 * Maps are optimized for frequent additions and removals of key-value pairs.
 * Maps are iterable, allowing for direct use of for...of loops or methods like forEach().
 * The original order is preserved during iteration.
 * Keys are unique.
 */



// How to Create a Map
// -------------------
const weekDays = new Map();

// adding key-value pairs vaules
weekDays.set("Monday", "Mon");
weekDays.set("Tuesday", "Tus");
weekDays.set("Wednesday", "Wes");
weekDays.set("Thursday", "Thu");
weekDays.set("Friday", "Fri");
weekDays.set("Saturday", "Sat");
weekDays.set("Sunday", "Sun");

// We can also pass an array of key-value pairs values in the constructor
const vowels = [['a', 1], ['e', 2], ['i', 3], ['o', 4]];

const mapVowels = new Map(vowels);
mapVowels.set(['u', 5]);

// Changing values
// ---------------

weekDays.set("Monday", 'M');

// Getting values
// --------------
console.log(weekDays.get("Monday")); // M

// Maps are Objects
// ----------------

console.log(typeof weekDays); // object
console.log(weekDays instanceof Map); // true

// Size property
// ----------------
console.log(weekDays.size); // 7

// Map methods
// -----------

/**
 * new Map()            --> creates a new map
 * .get(key)            --> returns the value of the key
 * .set(key, value)     --> adds and sets a value 
 * .size                --> property that returns the size of the map
 * .delete(key)         --> removes an element
 * .clear()             --> removes all the elements
 * .has(key)            --> returns true if the key exists in the map
 * .forEach()           --> iterates the map
 * .entries()           --> returns an iterator object (array) with the [key,values] in a map
 * .keys()              --> returns an iterator object (array) with the keys in a map
 */

console.log(weekDays.has("Monday")); // true

// Iterating a map
// ---------------
/**
 * .forEach()
 * for...of
 */

// .forEach()
weekDays.forEach( (key, value) => {
    console.log(`Day: ${key}, short form ${value}`);
});

// for ... of

for (const x of weekDays.entries()) {
    console.log(x); // ['Monday', 'M'] for every entry
}

for (const x of weekDays.keys()) {
    console.log(x); // Monday for every key
}

// WeakMap Object
// --------------

/**
 * The keys must be objects: Primitive values cannot be used as keys in a WeakMap
 * A WeakMap holds weak references to its keys
 */

const person = {
    name: "Avila",
    age: 4
};
const person2 = {
    name: "Sindy",
    age: 40
};

const peopleMap = new Map();
peopleMap.set(person, "Kid");
peopleMap.set(person2, "Mom"); // key is not repeated 

peopleMap.forEach( (key, value) => {

    console.log(`Person: ${key}, name ${value.name}`); // we have 2 person keys
});

console.log(peopleMap.has(person));
console.log(peopleMap.get(person2));

console.log(peopleMap.entries());

// Map.groupBy()
// ES 2024

// Create an Array
const people = [
  { name: "Sindy", age: 40 },
  { name: "Avila", age: 4 },
  { name: "Gabriel", age: 10 },
  { name: "Maura", age: 39 },
  { name: "Nestor", age: 35 },
  { name: "Dilia", age: 63 },
  { name: "Laura", age: 57 },
  { name: "Aron", age:  15},
  { name: "Mark", age: 12 },
  { name: "Belen", age: 89 }
];

// Callback function to Group Elements
function myCallback({ age }) { // we pass the key-value pair
  return age >= 18 ? "Adult" : "Minor";    // we returns the keys for the group
}

// Group by age
const result = Map.groupBy(people, myCallback);
console.log(result);
 
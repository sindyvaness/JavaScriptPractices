// Set list
// ---------
// ES6, 2015

/*
    * A Set is a built-in object that lets you store unique values.
    * That means no duplicates.
    * Values can be any type
    * Order is insertion order
    * No index access !important: You cannot do mySet[0]
    * You must use iteration methods.
    * Lookup time O(1) !important
*/

// Declaring a set
const mySet = new Set(["Sindy", "Vanessa", "Avila", "Gabriela", "Sindy"]); // only one Sindy
console.log(mySet); // Set(4) {'Sindy', 'Vanessa', 'Avila', 'Gabriela'}

// Set Methods
/**
 * .add(value) --> Adds a value.
 * .has(value) --> Checks whether a value exists. It returns true or false not the value
 * .delete(value) --> Deletes a value. It returns true or false.
 * .size --> Returns how many elements the set has. This is a property
 * .clear() --> Removes everything from the set
 */

mySet.add("Nestor");
console.log(mySet.has("Nestor")); // true
console.log(mySet.delete("Nestor")); // true
console.log(mySet.size); // 4

// Iterating over a Set

// for...of
for (const value of mySet) {
    console.log("This is from the for...of" + value);
}

// forEach
mySet.forEach( value => console.log("This is from the forEach " + value));

// values() / keys() / entries()
console.log("Printing the set.values() ", mySet.values() );
console.log("Printing the set.keys() ", mySet.keys() );
console.log("Printing the set.entries() ", mySet.entries() );

// Converting Between Set and Array

const names = [...mySet]; // from set to array
console.log("This is an array " + names);

const newSet = new Set(names);
console.log(newSet);

// removing duplicates from an array
const nums = [1, 2, 2, 3, 4, 4];
const unique = [...new Set(nums)]; // this returns a new array without duplicates
console.log(unique);

// Mathematical Operations
const a = new Set([1, 2]);
const b = new Set([2, 3]);

// union
const union = new Set([...a, ...b]); 
console.log("This is the union: ", union);

// intersection: returns the common values
const intersection = new Set([...a].filter( x => b.has(x))); // from a takes the values that are in b
console.log("This is the intersection: ", intersection);

// difference
const difference = new Set(
    [
        ...[...a].filter( x => !b.has(x)), // since filter returns an array we need to use ... to get only the values
        ...[...b].filter( y => !a.has(y))
    ]
);
// difference.add()
console.log("This is the difference: ", difference);

// Logic Set Methods
// ----------------

/**
 * In JavaScript 2025, 7 new logical methods were added to the Set object:
    union()
    difference()
    intersection()
    isDisjointFrom() --> true if there aren't any common elements
    isSubsetOf() --> returns true if all elements in this set is also elements in the argument set
    isSupersetOf()  -->  returns true if all elements in the argument set are also in this set
    symmetricDifference()
 */

// const a = new Set([1, 2]);
// const b = new Set([2, 3]);
const c = new Set([4, 5, 6, 7, 8]);
const d = new Set([6, 7]);
console.log("Logic Operations ------------------------------");
console.log(a.union(b)); // all the elements in a and b without repeat them
console.log(a.intersection(b)); // anly the common elements
console.log(a.difference(b)); // 1 only what a has but b doesn't
console.log(b.difference(a)); // 3  only what b has but a doesn't
console.log(a.symmetricDifference(b)); // difference in both direction (a --> b and b --> a)
console.log(a.isDisjointFrom(c)); // true, a and c don´t have any common element
console.log(d.isSubsetOf(c)); // true. All elements in d are in c
console.log(d.isSupersetOf(c)); // false. c is super set of d, but not the other way
console.log(c.isSupersetOf(d)); // true

// WeakSet Object
// --------------

/**
 * The values must be objects: Primitive values cannot be used as values in a WealSet
 * A WeakSet holds weak references to its values
 */

const person = {
    name: "Avila",
    age: 4
};
const person2 = {
    name: "Sindy",
    age: 40
};

const peopleSet = new Set();
peopleSet.add(person);
peopleSet.add(person2); // key is not repeated 

peopleSet.forEach( (value) => {

    console.log(`Person: name ${value.name}`); // we have 2 person keys
});

console.log(peopleSet.has(person));

console.log(peopleSet.entries()); // returns [key, value] // the key is the same value

console.log(peopleSet.keys()); // resturns [ values ...]
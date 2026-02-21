// Spread Operator [...] 
/**
 * for:
 * Arrays
 * Strings
 * Maps
 * Sets
 * 
 * We can use it for:
 *  Copy arrays/objects
 *  Mergin arrays/objects
 *  Passing elements as arguments
 *  Creating new modified data structures without mutating originals
 */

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



// Spread operation for arrays: use [...array]
// -------------------------------------------

// for copy an array
const people2 = [...people];
console.log(people);

// for mergin arrays
const people3 = [
    { 
        name: "Kelly", 
        age: 30 
    },
    { 
        name: "Luis", 
        age: 38
    }
];
const merged = [...people, ...people3];
console.log(merged);

// for adding new elements and creating a new array at the same time
const person = {name: "Ana", age: 12};
const people4 = [...merged, person]; // person object is added at the end
console.log(people4);

// for converting string in array
const gretting = "Hello Word";
const greetingArray = [...gretting];
console.log(greetingArray);

// to pass arrays to a function
const printArray = (...array) => {
    console.log(array)
};
printArray(people);

// Spread operation for objects: use {...object}
// ---------------------------------------------

// const person = {name: "Ana", age: 12};
const person2 = { name: "Gabriela", age: 40 };
const address = { country: "Canada", province: "British Columbia"};

// for copy an object
const copyPerson = {...person};
console.log(copyPerson);

// for mergin objects
const mergedObjects = {...person2, ...address};
console.log(mergedObjects);

// for overriding an object or adding new properties
const overridedPerson = {...person2, ...address, lastName: "Guevara", age: 15};
console.log(overridedPerson);
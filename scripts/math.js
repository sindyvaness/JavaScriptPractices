// The Math Object

// static object


// Math Constants Properties
console.log(Math.PI);
console.log(Math.E);
console.log(Math.SQRT2); //  returns the square root of 2 (raiz cuadrada de dos)

// Number to Integer
/**
 * Math.round(x)	Returns x rounded to its nearest integer
 * Math.ceil(x)	    Returns x rounded up to its nearest intege
 * Math.floor(x)	Returns x rounded down to its nearest integer
 * Math.trunc(x)	Returns the integer part of x (new in ES6)
 */

const number = 2.47856;
console.log(Math.round(number)); // 2
console.log(Math.ceil(number)) // 3
console.log(Math.floor(number)); // 2
console.log(Math.trunc(number)); // 2

// Math.sign()
/**
 * If x is positive it returns 1
 * If x is negative it returns -1
 * If x is zero or null, it returns 0
 * If x is undefined, it returns NaN
 */

const x = 10;
const x1 = -3;
const x2 = null;
const x3 = 0;
let x4; // undefined is a NaN

console.log(Math.sign(x)); // 1
console.log(Math.sign(x1)); // -1
console.log(Math.sign(x2)); // 0
console.log(Math.sign(x3)); // 0
console.log(Math.sign(x4)); // NaN
console.log(isNaN(x4)); // true, undefine is a NaN


console.log(x); // -10
console.log(x1); // -3
console.log(x2); // null
console.log(x3); // 0
console.log(x4); // undefined

console.log(x ? true : false); // a positive value is true
console.log(x1 ? true : false); // a negative value is true too
console.log(x2 ? true : false); // null is false
console.log(x3 ? true : false); // zero is false
console.log(x4 ? true : false); // undefined is false


console.log("Math.pow(2, 3) = ", Math.pow(2, 3)); // 8
console.log("Math.sqrt(9) = ", Math.sqrt(9)); // reaiz cuadrada de 9 = 3
console.log("Math.abs(-15.10)", Math.abs(-15.10));

// Math.min() and Math.max()

console.log(Math.min(5, 8, 10, 20, -5, 4, -5, 1)); // -5
console.log(Math.max(5, 8, 10, 20, -5, 4, -5, 1)); // 20

console.log(Math.floor(Math.random() * 100 ) );
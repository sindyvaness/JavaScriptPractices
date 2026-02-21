console.log("Functions");


// key word arguments 
/**
 * arguments is only for functions defined with the word "function"
 * Arrow functions does not have the arguments key word
 */
function printNumbers() {
    for (let i = 0; i < arguments.length; i++) {
        console.log(arguments[i]);
        
    }
};

printNumbers(1, 5, 6, 8);

// Function expressions have the arguments key word
const listNumbers = function() {
    console.log(arguments.length);
}

listNumbers(1, 5, 8, 4, 1);


// For arrow functions we can use the Rest parameter (...rest)

const sumNumbers = (...args) => { // ...args is the rest parameter
    let total = 0;

    for (let i = 0; i < args.length; i++) {
        total += args[i];
    }

    return total;
};

console.log(sumNumbers(4, 5, 8, 1, 2, 7));

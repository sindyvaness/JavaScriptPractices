// JavaScript Loops
/*
    * Loops can execute a block of code a number of times.
*/


// given an array
const names = ["Sindy", "Vanessa", "Avila", "Gabriela", "Nestor", "Luis", "Gabriel", "Alejandro"];

// We can iterate an array with:
/*
    1. For loop
    2. While loop
    3. Do While loop
    
    * The break statement "jumps out" of loops and switches.
    * When break is encountered in a loop, the loop terminates immediately.
    
    * The continue statement skips the current iteration in a loop.
    * The remaining code in the iteration is skipped and processing moves to the next iteration.
*/

// For loop
console.log("With For loop");
for (let i = 0; i < names.length; i++)
{
    console.log(names[i]);

    // The break statement "jumps out" of loops and switches.
    if (names[i] === "Luis") {
        break;
    }
}

// While loop
console.log("With while loop");
let i = 0;
while (i < names.length) {
    
    if (names[i] === "Avila") {
        i++;
        continue; // Avila won´t be printed in the console
    }
    
    console.log(names[i]);
    i++;
}

// Do While loop
console.log("With Do-While loop");
let x = 0;
do {
    console.log(names[x]);
    x++;
} while (x < names.length);
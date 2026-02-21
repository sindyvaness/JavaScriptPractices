console.log("Hi from 04-conditionals.js");

/*
    Conditional Statements
    ----------------------
    * Conditional Statements allow us to perform different actions for different conditions.
    * Conditional statements run different code depending on true or false conditions.

    Conditional statements include:
    * if                        --> to specify a code block to be executed, if a specified condition is true
    * if...else                 --> to specify a code block to be executed, if the same condition is false
    * if...else if...else       --> Use else if to specify a new condition to test, if the first condition is false
    * switch                    --> to specify many alternative code blocks to be executed
    * ternary (? :)             --> (ternary) as a shorthand for if...else
*/


// The switch Statement
// --------------------
let x = 15;
// evaluating a value
switch (x) {
    case 10:
        console.log("This is the value " + x);
        break;
    case 15:
        console.log("This is the value " + x);
        break;
    default:
        break;
}
// evaluating a boolean expression
switch (true) {
    case x < 1:
        console.log("It is a baby");
        break;
    case x > 1 && x < 3:
        console.log("It is a toddler");
        break;
    default:
        break;
}
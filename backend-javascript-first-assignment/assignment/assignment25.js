/*
25. Using the operators from this topic, write one small program that:

assigns blackBunnies = 10 and whiteBunnies = 5
prints whether they are equal (===)
prints the total (+)
prints whether there are more than 12 bunnies in total (&& or > is fine)
prints 'Yes' or 'No' with a ternary if the total is greater than 12
*/

const blackBunnies = 10;
const whiteBunnies = 5;

// Are they equal?
console.log(blackBunnies === whiteBunnies);

// Total
const total = blackBunnies + whiteBunnies;
console.log(total);

// Is total > 12?
console.log(total > 12);

// Ternary check
console.log(total > 12 ? 'Yes' : 'No');
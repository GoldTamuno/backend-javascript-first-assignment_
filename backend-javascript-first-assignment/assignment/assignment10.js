/*
9. Rewrite sumBunnies so it takes two parameters, blackBunnies and whiteBunnies. Call it with sumBunnies(10, 20) and with sumBunnies(7, 3).

10. Rewrite question 9 as:

an anonymous function stored in a variable
an arrow function
Call both and print the results.
*/

//Question 10

// Anonymous function stored in a variable
const sumAnonymous = function(blackBunnies, whiteBunnies) {
  return blackBunnies + whiteBunnies;
};

// Arrow function
const sumArrow = (blackBunnies, whiteBunnies) => blackBunnies + whiteBunnies;

console.log(sumAnonymous(10, 20));
console.log(sumArrow(7, 3));
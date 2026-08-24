/*
21. Write a function that takes a number and uses a ternary operator to return 'even' or 'odd'. Test it with 4, 7, and 0.
*/

function checkEvenOdd(num) {
  return num % 2 === 0 ? 'even' : 'odd';
}

console.log(checkEvenOdd(4)); // outputs even
console.log(checkEvenOdd(7)); // outputs odd
console.log(checkEvenOdd(0)); // outputs even
/*
13. Using this array:

const bunnies = ['Lucy', 'Tom', 'Molly', 'Bella'];
Print:

the first item
the last item (do not hard-code the index 3)
the index of 'Tom'
a copy of the array (do not change the original)
*/

const bunnies = ['Lucy', 'Tom', 'Molly', 'Bella'];

// First item
console.log(bunnies[0]);

// Last item without hard-coding index
console.log(bunnies[bunnies.length - 1]);

// Index of 'Tom'
console.log(bunnies.indexOf('Tom'));

// Copy of array
const bunniesCopy = [...bunnies];
console.log(bunniesCopy);
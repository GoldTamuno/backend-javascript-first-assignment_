/*
Brain Teaser 2 — For vs while, same farm

You have this array:

const bunnies = ['Lucy', 'Tom', 'Molly', 'Bella', 'Mario', 'Luigi'];
Print only the bunnies whose names have more than 4 letters.

First with a for loop
Then with a while loop
Both answers must print the same names.
*/

const bunnies = ['Lucy', 'Tom', 'Molly', 'Bella', 'Mario', 'Luigi'];

// Using for loop
console.log('--- For Loop ---');
for (let i = 0; i < bunnies.length; i++) {
  if (bunnies[i].length > 4) {
    console.log(bunnies[i]);
  }
}

// Using while loop
console.log('--- While Loop ---');
let index = 0;
while (index < bunnies.length) {
  if (bunnies[index].length > 4) {
    console.log(bunnies[index]);
  }
  index++;
}
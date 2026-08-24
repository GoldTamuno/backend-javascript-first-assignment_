/*
Brain Teaser 3 — Nested checkup

const nestedArrays = [
  ['Lucy', 'Tom'],
  ['Molly', 'Bella'],
  ['Mario', 'Luigi'],
];
Using nested loops, print a numbered list like:

1. Lucy
2. Tom
3. Molly
...
The numbers must keep going across all inner arrays, not restart at 1 for each pair.
*/

const nestedArrays = [
  ['Lucy', 'Tom'],
  ['Molly', 'Bella'],
  ['Mario', 'Luigi'],
];

let counter = 1;

for (let i = 0; i < nestedArrays.length; i++) {
  for (let j = 0; j < nestedArrays[i].length; j++) {
    console.log(`${counter}. ${nestedArrays[i][j]}`);
    counter++;
  }
}
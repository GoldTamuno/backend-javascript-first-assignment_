/*
Brain Teaser 4 — Loop + condition + function

Write a function countHappyBunnies(bunnies) that takes an array of objects like:

const bunnies = [
  { name: 'Lucy', isHappy: true },
  { name: 'Tom', isHappy: false },
  { name: 'Molly', isHappy: true },
];
Use a loop inside the function. Return how many bunnies have isHappy === true. Then use a ternary to print 'Most bunnies are happy' if the happy count is greater than or equal to half the array length, otherwise 'Most bunnies are not happy'.
*/

function countHappyBunnies(bunnies) {
  let happyCount = 0;
  for (let i = 0; i < bunnies.length; i++) {
    if (bunnies[i].isHappy === true) {
      happyCount++;
    }
  }
  return happyCount;
}

const bunnyList = [
  { name: 'Lucy', isHappy: true },
  { name: 'Tom', isHappy: false },
  { name: 'Molly', isHappy: true },
];

const totalHappy = countHappyBunnies(bunnyList);
const result = totalHappy >= bunnyList.length / 2 
  ? 'Most bunnies are happy' 
  : 'Most bunnies are not happy';

console.log(result);
/*
23. Write a while loop that counts down from 9 to 1 and prints each number. Then write the same countdown with a for loop.
*/

// while loop countdown
let countdown = 9;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}

// for loop countdown
for (let i = 9; i >= 1; i--) {
  console.log(i);
}
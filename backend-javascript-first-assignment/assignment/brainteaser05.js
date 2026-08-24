/*
Brain Teaser 5 — The loop that almost lies

Predict the output of both snippets. Then fix snippet B so it prints 0 1 2 3 4 like snippet A.

// Snippet A
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// Snippet B
let i = 0;
while (i < 5) {
  console.log(i);
}
After you fix it, write one sentence: when should you pick for, and when should you pick while?
*/

// Snippet A
for (let i = 0; i < 5; i++) {
  console.log(i); //Prediction: 0,1,2,3,4
}

// Snippet B
//let i = 0;
//while (i < 5) {
//  console.log(i); //Prediction: there is no increment for i, so it will cause an infinite loop
//}

//Fixed Snippet B
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}

//When to choose for vs while:
/*Pick a for loop when the number of iterations is known beforehand (such as iterating through an array or fixed range), and pick a while loop when the loop should run until a specific dynamic condition changes without a predetermined iteration count./*

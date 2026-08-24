/*
Brain Teaser 1 — The quiet loop

What does this print, and why does it stop? (Do not run it first. Predict, then check.)

let carrots = 3;

while (carrots) {
  console.log('munch');
  carrots--;
}
Then answer: what would happen if you deleted carrots--;?
*/

let carrots = 3;

while (carrots) {
  console.log('munch');
  carrots--;
}
//Prediction:
//munch
//munch
//munch

/*If carrots-- is deleted:

The loop condition while (3) remains permanently truthy, causing an infinite loop that crashes or hangs the execution environment.*/
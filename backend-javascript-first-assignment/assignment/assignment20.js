/*
20. A bunny's health can be 'healthy', 'sick', or anything else.

Write this check three ways:

if / else if / else
a switch statement
a ternary operator (healthy vs not healthy is enough for the ternary)
*/

let health = 'healthy';

// 1. if / else if / else
if (health === 'healthy') {
  console.log('Bunny is healthy');
} else if (health === 'sick') {
  console.log('Bunny is sick');
} else {
  console.log('Unknown health status');
}

// 2. switch statement
switch (health) {
  case 'healthy':
    console.log('Bunny is healthy');
    break;
  case 'sick':
    console.log('Bunny is sick');
    break;
  default:
    console.log('Unknown health status');
}

// 3. ternary operator
const statusMessage = health === 'healthy' ? 'Bunny is healthy' : 'Bunny is not healthy';
console.log(statusMessage);
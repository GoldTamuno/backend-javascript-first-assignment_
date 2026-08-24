/*
18. Given:

let bunny_age = 3;
let dog_age = '3';
Print the result of each:

bunny_age == dog_age
bunny_age === dog_age
bunny_age != dog_age
bunny_age !== dog_age
In one sentence, explain the difference between == and ===.
*/

let bunny_age = 3;
let dog_age = '3';

console.log(bunny_age == dog_age);   // outputs true
console.log(bunny_age === dog_age);  // outputs false
console.log(bunny_age != dog_age);   // outputs false
console.log(bunny_age !== dog_age);  // outputs true

//Explanation: The == operator does a loose comparison as it performs type coercion before comparison (converting '3' to 3), while === is a does strict comparison as it checks both value and strict data type.
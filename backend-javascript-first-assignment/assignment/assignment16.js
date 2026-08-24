/*
16. Create a JavaScript object called bunny with name, age, and isHappy. Convert it to JSON, store it in bunnyJSON, and print bunnyJSON.
*/

const bunny = {
  name: 'Lucy',
  age: 3,
  isHappy: true
};

const bunnyJSON = JSON.stringify(bunny);
console.log(bunnyJSON);
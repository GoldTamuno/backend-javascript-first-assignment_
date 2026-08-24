/*
17. Start with this JSON string:

let bunnyJSON = '{"name":"Lucy","age":3,"isHappy":true}';
Convert it back to a JavaScript object and print name and age.
*/

let bunnyJSON = '{"name":"Lucy","age":3,"isHappy":true}';

const bunnyObj = JSON.parse(bunnyJSON);
console.log(bunnyObj.name);
console.log(bunnyObj.age);